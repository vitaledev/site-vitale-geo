import {press} from './printing.js';
import * as T from 'three';
import {studio} from './optics.js';
import { arrange } from './objects.js';
const rads=Math.PI/180;
const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
const blend=(a,b,p)=>a+(b-a)*p;
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
export async function sceneView(canvas,actions){
  const distance=26;
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(2*Math.atan(5/distance)/rads,1,.1,85);
  const render=new T.WebGLRenderer({canvas,alpha:false,antialias:true,powerPreference:'high-performance'});
  render.shadowMap.enabled=true;render.shadowMap.type=T.PCFShadowMap;render.shadowMap.autoUpdate=false;
  render.toneMapping=T.ACESFilmicToneMapping;render.toneMappingExposure=.97;
  const loader=new T.TextureLoader();
  const textures={};
  await Promise.all(['grain','madeira','terra','atlas','rosa','capa','bilhete','badge'].map(async name=>{
    const t=await loader.loadAsync('/mesa/'+name+'.webp');t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;textures[name]=t;
  }));
  scene.environment=studio(render);scene.environmentIntensity=.8;
  const light=new T.DirectionalLight(0xffe5c2,2.11);light.position.set(-6,10,-6);
  light.castShadow=true;light.shadow.mapSize.setScalar(innerWidth<700?1024:2048);
  Object.assign(light.shadow.camera,{left:-11,right:11,top:10,bottom:-10,near:.5,far:34});
  light.shadow.normalBias=.012;light.shadow.bias=-.00016;light.shadow.radius=4;
  scene.add(light,new T.HemisphereLight(0xfff5df,0x896a52,.27));
  const fill=new T.DirectionalLight(0x90c2ff,.54);fill.position.set(2,5,4);scene.add(fill);
  const {atlasShade,atlasShadow,passShade,axis,beam,led,flap,curl,paper,roots,models,extras,earth,pivot,pin,needle,spools,latitude}=arrange(scene,textures);
  const input=new T.Vector2(),ray=new T.Raycaster();
  const layouts={},anim={},parallax={x:0,y:0};
  const sin=.407,cos=Math.sqrt(1-sin*sin);
  const def={paises:[.183,.313,.281,.237,2.15,1.01],artigos:[.488,.504,.5,.492,.49,1],videos:[.815,.311,.773,.244,1.1,.96],jogos:[.207,.693,.248,.752,.23,.90],ferramentas:[.798,.70,.755,.748,.39,.98]};
  const focusWidth={paises:3.5,artigos:6.85,videos:4.2,jogos:4.05,ferramentas:3.25};
  let active='',hover='',frame=0,prev=0,aspect=1,portrait=false,lat=0,lon=-.84,goalLat=lat,goalLon=lon,zoneMap,ids;
  let scale=1,progress=0,focus='',pointer=null,dragged=false,transition=true;
  const rotation=new T.Quaternion(),goal=new T.Quaternion(),step=new T.Quaternion();
  const velocity=new T.Vector2(),turnAxis=new T.Vector3();
  let free=false,spinning=false,lastMove=0;
  function stopSpin(){
    velocity.set(0,0);spinning=false;actions.spin?.(false)
  }
  function rotate(dx,dy){
    const dist=Math.hypot(dx,dy);
    if(!dist)return;
    if(!free){rotation.copy(latitude.quaternion).multiply(pivot.quaternion);goal.copy(rotation);free=true}
    // Convert the screen's drag axis to the tilted meridian's coordinates.
    turnAxis.set(dy,dx,0).applyAxisAngle(new T.Vector3(0,0,1),.41).normalize();
    goal.premultiply(step.setFromAxisAngle(turnAxis,dist)).normalize();
    pin.visible=false;invalidate();
  }
  function orient(a,b){
    lat=goalLat=a;lon=goalLon=b;stopSpin();
    if(free){
      goal.setFromEuler(new T.Euler(a,b,0,'XYZ'));
    }
    invalidate()
  }
  const stamp=performance.now();
  const dimensions={};
  for(const k in def)anim[k]=0;
  function layout(){
    aspect=innerWidth/innerHeight;portrait=aspect<1.02;
    const W=aspect*10,H=10;
    
    scale=portrait?Math.min(W/7.28,H/13.62):Math.min(W/15.8,H/10.32);
    render.setPixelRatio(Math.min(devicePixelRatio,innerWidth<850?1.65:1.5,Math.sqrt(3000000/(innerWidth*innerHeight))));
    render.setSize(innerWidth,innerHeight,false);
    cam.aspect=aspect;cam.updateProjectionMatrix();
    const sx=portrait?Math.min(W,6.65):Math.min(W,17.7);
    for(const [key,d] of Object.entries(def)){
      const k=portrait?2:0,sc=scale*d[5]*(portrait&&['videos','paises'].includes(key) ? .91 : 1);
      const x=(d[k]-.5)*sx;
      const y=(d[k+1]-.5)*H;
      const z=(y+d[4]*sc*sin)/cos;
      // Preserve the projected footprint as perspective changes the distance.
      const q=distance/(distance+(d[4]*sc+y*sin)/cos);
      roots[key].position.set(x*q,0,z*q);roots[key].scale.setScalar(sc*q);
      layouts[key]={x:x*q,y:y*q,z:z*q,sc:sc*q};
      const off=({paises:1.76,artigos:2.10,videos:1.48,ferramentas:1.49,jogos:1.55})[key]*sc;
      dimensions[key]={x:.5+x/W,y:.5+y/H,w:sc/W,h:sc/H,l:Math.min(.891,.5+(y+off)/H)};
    }
    extras.visible=true;
    extras.scale.setScalar(portrait?scale*1.13:Math.max(.93,scale));
    if(portrait){
      extras.children[3].visible=extras.children[4].visible=false;
      extras.children[5].visible=false;
      extras.children[0].visible=false;
      extras.children[1].visible=extras.children[2].visible=true;
    }else extras.children.forEach(o=>o.visible=true);
    actions.layout(dimensions,portrait);
    render.shadowMap.needsUpdate=true;invalidate();
  }
  function setPointer(e){
    input.set(e.clientX/innerWidth*2-1,1-2*e.clientY/innerHeight);
    ray.setFromCamera(input,cam)
  }
  function hit(e){
    setPointer(e);
    const near=Object.keys(models).filter(k=>{
      const d=dimensions[k];
      return Math.abs(e.clientX/innerWidth-d.x)<d.w*(k==='artigos'?3.55:2.6)&&Math.abs(e.clientY/innerHeight-d.y)<d.h*2.8;
    });
    const h=ray.intersectObjects(near.map(k=>models[k]),true).find(h=>!h.object.material.transparent);
    let node=h?.object;
    while(node&&!node.userData.item)node=node.parent;
    return node?.userData.item||'';
  }
  function illuminate(key){
    if(key===hover)return;
    hover=key;actions.highlight(key);canvas.style.cursor=key?'pointer':'default';invalidate()
  }
  async function zones(){
    if(zoneMap)return;
    const pic=new Image();pic.src='/mesa/zones.png';
    const result=await fetch('/mesa/ids.json');ids=await result.json();await pic.decode();
    const tmp=document.createElement('canvas');tmp.width=pic.width;tmp.height=pic.height;
    zoneMap=tmp.getContext('2d',{willReadFrequently:true});zoneMap.drawImage(pic,0,0);
  }
  canvas.addEventListener('pointermove',e=>{
    if(pointer&&active==='paises'){
      const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
      if(Math.hypot(dx,dy)>3)dragged=true;
      if(dragged){
        const sensitivity=clamp(2.7/Math.min(innerWidth,innerHeight),.0045,.012);
        const dt=Math.max(10,e.timeStamp-lastMove)/1000;
        velocity.set(dx,dy).multiplyScalar(sensitivity/dt).clampLength(0,4.6);
        rotate(dx*sensitivity,dy*sensitivity);
        lastMove=e.timeStamp;pointer={x:e.clientX,y:e.clientY};canvas.style.cursor='grabbing'
      }
      return
    }
    if(active||e.pointerType!=='mouse')return;
    const key=hit(e);illuminate(key);
    if(!reduced.matches){parallax.x=input.x*.066;parallax.y=-input.y*.046;invalidate()}
  });
  canvas.addEventListener('pointerleave',()=>{if(!active){illuminate('');parallax.x=parallax.y=0;invalidate()}});
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0||!e.isPrimary)return;
    if(active==='paises'){lastMove=e.timeStamp;stopSpin()}
    pointer={x:e.clientX,y:e.clientY};dragged=false;canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointercancel',()=>pointer=null);
  canvas.addEventListener('pointerup',async e=>{
    if(!pointer||!e.isPrimary)return;
    if(active==='paises'){
      canvas.style.cursor='grab';
      if(reduced.matches||e.timeStamp-lastMove>90)velocity.set(0,0)
    }
    const valid=!dragged&&Math.hypot(pointer.x-e.clientX,pointer.y-e.clientY)<12;
    pointer=null;if(!valid)return;
    if(active==='paises'){
      setPointer(e);const uv=ray.intersectObject(earth)[0]?.uv;
      if(!uv)return;
      await zones();
      const [,g,b]=zoneMap.getImageData(Math.floor(uv.x*2048),Math.floor((1-uv.y)*1024),1,1).data;
      const code=ids[g*256+b];if(active==='paises'&&code)actions.country(code)
    }else if(!active){const key=hit(e);if(key)actions.select(key)}
  });
  function invalidate(){if(!frame)frame=requestAnimationFrame(draw)}
  let dx=0,dy=0, reelAngle=0, speed=0, compassTime=0, lastCompass=0, lastCurl=-1;
  const origin=new T.Vector3(),offset=new T.Vector3();
  function draw(time){
    frame=0;
    const dt=Math.min(.07,(time-(prev||time-16))/1000);prev=time;
    const mix=reduced.matches?1:1-Math.exp(-dt*9);
    const target=active?1:0;
    progress=blend(progress,target,mix*.94+(reduced.matches ? .06 : 0));
    if(Math.abs(progress-target)<.002)progress=target;
    if(!progress)focus='';
    const angle=transition&&!reduced.matches?Math.max(0,1-(time-stamp)/1150)**3:0;
    if(!angle)transition=false;
    let moving=Boolean(angle||progress!==target);
    let dirty=false;
    for(const k in models){
      const end=k===(active||hover)?1:0;let u=blend(anim[k],end,mix);
      if(Math.abs(end-u)<.002)u=end;
      if(anim[k]!==u)dirty=true;
      anim[k]=u;
      if(u!==end)moving=true;
      models[k].position.y=u*.105;
    }
    if(bookAngle(dt))moving=true;
    const vx=active?0:parallax.x,vy=active?0:parallax.y;
    dx=blend(dx,vx,mix);dy=blend(dy,vy,mix);
    if(Math.abs(dx-vx)+Math.abs(dy-vy)>.002)moving=true;
    
    if(active==='paises'&&!pointer){
      if(spinning)rotate(dt*.48,0);
      else if(velocity.length()>.04){
        rotate(velocity.x*dt,velocity.y*dt);velocity.multiplyScalar(Math.exp(-dt*3.8));
      }
    }
    if(free){
      rotation.slerp(goal,mix);
      pivot.quaternion.copy(rotation);latitude.quaternion.identity();
      if(rotation.angleTo(goal)>.0007)moving=true;
      else if(!active){free=false;lat=0;lon=-.84}
    }else{
      lat=blend(lat,goalLat,mix);lon=blend(lon,goalLon,mix);
      if(Math.abs(lat-goalLat)+Math.abs(lon-goalLon)>.001)moving=true;
      pivot.rotation.y=lon;
      latitude.rotation.x=lat;
    }
    const r=progress*progress*(3-2*progress);
    let x=0,z=0,height=0,zoom=1-angle*.065;
    if(focus){
      const f=layouts[focus];
      const side=innerWidth>=820 || (innerWidth>innerHeight&&innerHeight<=540);
      const fit=side?Math.min(6.35,10*aspect*.432):Math.min(2.64,10*aspect*.74);
      const magnify=fit/(focusWidth[focus]*f.sc);
      zoom=blend(zoom,magnify,r);
      x+=r*(f.x+(side?2.42*aspect/zoom:0));
      z=r*(f.z+(side?0:2.30*cos/zoom));
      height=r*((def[focus][4]+.105)*f.sc-(side?0:2.30*sin/zoom));
    }
    origin.set(x,height,z);
    offset.set(dx*1.03,cos-angle*.045,sin+dy+angle*.118).normalize().multiplyScalar(distance/zoom);
    cam.position.copy(origin).add(offset);cam.lookAt(origin);cam.updateMatrixWorld();
    // Align the meridian normal with the centre ray in the country view.
    const side=innerWidth>=820||(innerWidth>innerHeight&&innerHeight<=540);
    const face=axis.parent;
    const close=focus==='paises'?r:0;
    face.rotation.order='XYZ';
    face.rotation.x=-Math.acos(sin)+(side?0:Math.atan(2.30/distance)*close);
    face.rotation.y=side?Math.atan(2.42*aspect/distance)*close:0;
    if(dirty)render.shadowMap.needsUpdate=true;
    render.render(scene,cam);
    if(moving)invalidate();
  }
  function bookAngle(dt){
    let live=false;
    const u=anim.artigos;
    if(lastCurl!==u){curl(u);lastCurl=u}
    flap.rotation.z=anim.jogos*.183;
    if(hover==='ferramentas'&&!lastCompass)compassTime=1.3;
    lastCompass=hover==='ferramentas';
    compassTime=reduced.matches?0:Math.max(0,compassTime-dt);
    const t=1.3-compassTime;
    const wobble=compassTime>0?1.17*Math.exp(-3.55*t)*Math.sin(t*13.7):0;
    if(compassTime>0)live=true;
    const running=hover==='videos'&&!active;
    speed=reduced.matches?0:blend(speed,running?3.1:0,1-Math.exp(-dt*(running?7:5)));
    if(speed>.02){reelAngle=(reelAngle+speed*dt)%(2*Math.PI);live=true}
    beam.visible=anim.videos>.015;
    beam.material.uniforms.power.value=anim.videos*(.92+.08*Math.cos(reelAngle*19));
    led.emissiveIntensity=.2+anim.videos*3.7;
    models.artigos.rotation.y=.095-.084*anim.artigos;
    models.jogos.rotation.y=-.235+.18*anim.jogos;
    atlasShade.rotation.y=atlasShadow.rotation.y=models.artigos.rotation.y;
    passShade.rotation.y=models.jogos.rotation.y;
    needle.rotation.y=-.21+.34*anim.ferramentas+wobble;
    for(const spool of spools)spool.rotation.y=-reelAngle;
    if(!active&&anim.paises>0)goalLon=-.84-.55*anim.paises;
    else if(!active){goalLon=-.84;goalLat=0}
    return live;
  }
  window.addEventListener('resize',layout);layout();
  return {
    print:press(paper,textures.atlas.image,invalidate),
    hover:illuminate,
    open(key){
      if(key && focus && key!==focus)progress=0;
      active=key;if(key)focus=key;illuminate('');pin.visible=false;
      canvas.style.cursor=key==='paises'?'grab':'default';
      if(key==='paises')zones().catch(()=>{});
      if(key!=='paises'){stopSpin();if(free)orient(0,-.84);goalLat=0;goalLon=-.84}
      invalidate()
    },
    spin(){
      spinning=!spinning;velocity.set(0,0);actions.spin?.(spinning);invalidate()
    },
    reset(){pin.visible=false;orient(0,-.84)},
    locate(p){
      stopSpin();
      const target=-Math.PI/2-p.lng*rads;
      goalLon=target+Math.round((lon-target)/(2*Math.PI))*2*Math.PI;
      goalLat=p.lat*rads;
      if(free)orient(goalLat,goalLon);
      pivot.add(pin);
      pin.position.set(Math.cos(goalLat)*Math.cos(p.lng*rads),Math.sin(goalLat),-Math.cos(goalLat)*Math.sin(p.lng*rads)).multiplyScalar(1.441);
      pin.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),pin.position.clone().normalize());
      pin.visible=true;invalidate()
    }
  }
}
