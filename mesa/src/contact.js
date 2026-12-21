import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Close ambient occlusion plus the soft edge of the farther cast shadow.
// Distances are in the same units as the foot of each model.
export function foot(root,w,d,r,dx,dz,angle,soft=.13,strength=.77){
  const pad=soft*3;
  const geometry=new T.PlaneGeometry(w+2*pad,d+2*pad);
  const material=new T.ShaderMaterial({
    vertexShader:`varying vec2 p;
    void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    uniforms:{shape:{value:new T.Vector3(w/2,d/2,r)},softness:{value:soft},density:{value:strength}},
    fragmentShader:`
    varying vec2 p;
    uniform vec3 shape;uniform float softness;uniform float density;
    void main(){
      vec2 q=abs(p)-shape.xy+shape.z;
      float sd=length(max(q,0.))+min(max(q.x,q.y),0.)-shape.z;
      float pen=1.-smoothstep(-softness,softness*1.8,sd);
      float ao=exp(-max(0.,sd)*3.3/softness);
      gl_FragColor=vec4(.065,.026,.007,density*(pen*.76+ao*.24));
    }`,transparent:true,depthWrite:false
  });
  const obj=new T.Mesh(geometry,material);
  obj.rotation.order='YXZ';obj.rotation.x=-Math.PI/2;obj.rotation.y=angle;
  obj.position.set(dx,.014,dz);
  root.add(obj);
  return obj;
}

// Combine only rigid siblings. Keep the dials, reels and hinges independent.
export function batchRigidParts(groups){
  for(const g of groups){
    const sets=new Map();
    for(const o of g.children){
      if(!o.isMesh||o.isInstancedMesh||!o.castShadow||o.material.transparent||o.children.length)continue;
      if(!sets.has(o.material))sets.set(o.material,[]);
      sets.get(o.material).push(o);
    }
    for(const [m,parts] of sets){
      if(parts.length<3)continue;
      const geometry=mergeGeometries(parts.map(o=>{
        o.updateMatrix();
        const geo=o.geometry.clone().applyMatrix4(o.matrix);
        if(!geo.index)geo.setIndex(Array.from({length:geo.attributes.position.count},(_,i)=>i));
        return geo
      }));
      if(!geometry)continue;
      const joined=new T.Mesh(geometry,m);
      joined.castShadow=joined.receiveShadow=true;
      g.remove(...parts);g.add(joined);
      parts.forEach(o=>o.geometry.dispose());
    }
  }
}
