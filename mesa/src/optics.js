import * as T from 'three';

// High dynamic range studio environment. A mullioned window, a narrow rim
// strip and warm light bounced from the desk give brass its polished edges.
export function studio(renderer){
  const w=512,h=256,data=new Float32Array(w*h*4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const a=(x/w-.5)*Math.PI*2,b=(y/h-.5)*Math.PI;
    const X=Math.cos(a)*Math.cos(b),Y=Math.sin(b),Z=Math.sin(a)*Math.cos(b);
    const u=-Z/(Math.abs(X)+.001),v=Y/(Math.abs(X)+.001);
    const window=X<0&&Math.abs(u-.26)<.55&&v>.16&&v<1.8&&Math.abs(u-.26)>.025&&Math.abs(v-.91)>.035;
    const rim=X>.26&&Y>0&&Math.abs(Z+.7*X)<.13;
    const card=Y>0&&Math.abs(X/Y-.23)<.58&&Math.abs(Z/Y+.54)<.084;
    const sky=Math.max(Y,0)*.43+.045,desk=Math.max(-Y,0)*.25;
    const key=(window?5.1:0)+(card?3.4:0),edge=rim?4.4:0;
    const i=(y*w+x)*4;
    data[i]=sky+desk+key+edge*.64;
    data[i+1]=sky*.91+desk*.45+key*.88+edge*.8;
    data[i+2]=sky*.82+desk*.24+key*.65+edge;
    data[i+3]=1;
  }
  const tex=new T.DataTexture(data,w,h,T.RGBAFormat,T.FloatType);
  tex.mapping=T.EquirectangularReflectionMapping;tex.needsUpdate=true;
  const gen=new T.PMREMGenerator(renderer);
  const result=gen.fromEquirectangular(tex);
  tex.dispose();gen.dispose();
  return result.texture;
}

export function finish(scene,materials){
  const {wood,cover,earth,paper,edge}=materials;
  const treated=new Set();
  scene.traverse(o=>{
    const m=o.material;
    if(!m?.isMeshStandardMaterial||treated.has(m))return;
    treated.add(m);
    const kind=m===wood?'walnut':m===cover?'foil':m===earth.material?'globe':m===paper?'page':m===edge?'nickel':'base';
    m.customProgramCacheKey=()=>kind;
    m.onBeforeCompile=s=>{
      let detail='';
      if(kind==='foil')detail=`
        float stamp=smoothstep(.12,.53,diffuseColor.r);
        roughnessFactor=mix(.56,.23,stamp);
        metalnessFactor=mix(.025,.76,stamp);
        diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.66,.72,.81),vec3(1.,.67,.265),stamp);
      `;
      if(kind==='globe')detail=`
        float water=smoothstep(.025,.096,diffuseColor.b-diffuseColor.r);
        roughnessFactor=mix(.57,.34,water);
        metalnessFactor=.045;
      `;
      if(kind==='walnut')detail=`
        roughnessFactor=clamp(.48-diffuseColor.r*.32,.32,.52);
      `;
      if(kind==='nickel')detail=`
        vec2 xy=vViewPosition.xy;
        roughnessFactor=clamp(roughnessFactor+.028*sin(xy.x*145.+xy.y*65.),.20,.45);
      `;
      s.fragmentShader=s.fragmentShader.replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n'+detail);
      let surface='';
      if(kind==='page')surface=`
        float crease=abs(vMapUv.x-.5);
        outgoingLight*=1.-.40*exp(-crease*95.);
        outgoingLight*=.94+.06*smoothstep(.0,.026,min(vMapUv.y,1.-vMapUv.y));
      `;
      if(kind==='globe')surface=`
        float facing=max(0.,dot(normal,normalize(vViewPosition)));
        outgoingLight+=vec3(.105,.227,.27)*pow(1.-facing,3.5);
        outgoingLight*=.83+.17*facing;
      `;
      if(kind==='foil')surface=`
        float gutter=abs(vMapUv.x-.042);
        outgoingLight*=1.-.40*exp(-gutter*135.);
        outgoingLight+=vec3(.48,.28,.08)*stamp*(.38+.55*pow(abs(sin(vMapUv.y*3.+vMapUv.x*1.3)),5.));
      `;
      s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
        // A soft window shadow in world space stays fixed as the camera moves.
        vec3 site=cameraPosition-vViewPosition*mat3(viewMatrix);
        float ray=site.x-.52*site.z+.45*site.y;
        float band=1.-smoothstep(.12,.58,abs(ray+4.32));
        float pool=1.-smoothstep(3.1,9.1,abs(ray+.9));
        float sun=(.52+.48*pool)*(1.-.43*band);
        outgoingLight*=mix(vec3(.69,.79,.93),vec3(1.13,1.04,.97),sun)*(.75+.27*sun);
        ${surface}
        #include <opaque_fragment>
      `);
    };
  });
}

// Shallow domed cover with a Fresnel edge and moving window reflections.
export function glass(parent){
  const dome=new T.SphereGeometry(1.133,72,20,0,2*Math.PI,0,Math.PI*.5);
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`
      varying vec3 n;varying vec3 eye;varying vec3 local;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        n=normalMatrix*normal;eye=-p.xyz;local=position;
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`
      varying vec3 n;varying vec3 eye;varying vec3 local;
      void main(){
        vec3 N=normalize(n),V=normalize(eye);
        vec3 ray=reflect(-V,N);
        float f=pow(1.-max(dot(V,N),0.),2.8);
        float a=ray.x-ray.y*.51+.235;
        float shine=(1.-smoothstep(.016,.044,abs(a)))*.21+
                    (1.-smoothstep(.07,.103,abs(a-.176)))*.12;
        float border=smoothstep(.959,.999,length(local.xz)/1.133);
        gl_FragColor=vec4(.92,.97,1.,clamp(.028+shine+.45*f+border*.35,0.,.72));
      }`
  });
  const lens=new T.Mesh(dome,mat);
  lens.position.y=.603;lens.scale.y=.174;
  parent.add(lens);
}

export function projectorLight(parent){
  const beam=new T.Mesh(new T.CylinderGeometry(.283,1.05,3.35,48,1,true),new T.ShaderMaterial({
    uniforms:{power:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 st;uniform float power;
      void main(){float edge=pow(abs(cos(6.28318*st.x)),1.5);
      gl_FragColor=vec4(1.,.77,.41,power*pow(st.y,2.2)*(.16+.59*edge));}`
  }));
  beam.rotation.z=-Math.PI*.5;beam.position.set(-3.90,.78,.115);
  beam.visible=false;parent.add(beam);return beam;
}
