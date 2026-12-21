import {foot,batchRigidParts} from './contact.js';
import {finish,glass,projectorLight} from './optics.js';
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
const PI=Math.PI,TAU=PI*2;
export function arrange(scene,tex){
  const mat=(color,metalness=0,roughness=.68,map=null)=>new T.MeshStandardMaterial({color,metalness,roughness,map});
  const gold=mat(0xffc66e,.83,.21),brass=mat(0xb17539,.8,.29),steel=mat(0x9da399,.81,.39),edge=mat(0xf3e5ce,.8,.26),black=mat(0x151817,.35,.33),caseMat=mat(0x294544,.41,.33),leather=mat(0x4e221b),ivory=mat(0xf0dfb8),navy=mat(0x102645),red=mat(0xc8221c,.17,.32);
  function group(parent,x=0,y=0,z=0,angle=0){const g=new T.Group();parent.add(g);g.position.set(x,y,z);g.rotation.y=angle;return g}
  function mesh(parent,geo,m,x=0,y=0,z=0,shadow=true){
    const o=new T.Mesh(geo,m);parent.add(o);o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;return o
  }
  const box=(g,x,y,z,w,h,d,m,r=.015)=>mesh(g,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,x,y,z);
  const cyl=(g,x,y,z,r,h,m,top=r,n=56)=>mesh(g,new T.CylinderGeometry(top,r,h,n),m,x,y,z);
  function ring(g,x,y,z,r,wire,m){const o=mesh(g,new T.TorusGeometry(r,wire,10,80),m,x,y,z);o.rotation.x=PI/2;return o}
  function plane(g,x,y,z,w,d,m){const o=mesh(g,new T.PlaneGeometry(w,d),m,x,y,z,false);o.rotation.x=-PI/2;return o}
  function rod(g,a,b,r,m,rt=r,n=16){
    const start=new T.Vector3(...a),end=new T.Vector3(...b);
    const o=cyl(g,0,0,0,r,start.distanceTo(end),m,rt,n);
    o.position.copy(start).lerp(end,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),end.sub(start).normalize());return o
  }
  const image=(key,tone=0xffffff)=>mat(tone,.02,.8,tex[key]);
  function decal(g,x,y,z,r,m){
    const o=mesh(g,new T.CircleGeometry(r,96),m,x,y,z,false);o.rotation.x=-PI/2;return o
  }
  function marks(g,r,h,count,len,w,m){
    const part=new T.InstancedMesh(new T.BoxGeometry(w,.008,1),m,count),helper=new T.Object3D();
    for(let i=0;i<count;i++){
      const a=i*TAU/count;
      helper.rotation.y=a;
      helper.position.set(Math.sin(a)*r,h,Math.cos(a)*r);
      helper.scale.z=len*(i%5===0?1:.54);helper.updateMatrix();
      part.setMatrixAt(i,helper.matrix);
    }
    g.add(part);return part
  }
  const fade=document.createElement('canvas');fade.width=fade.height=256;const ctx=fade.getContext('2d');
  const grad=ctx.createRadialGradient(128,128,0,128,128,128);
  for(const [k,v] of [[0,.95],[.48,.81],[.65,.56],[.79,.24],[1,0]])grad.addColorStop(k,'rgba(23,9,1,'+v+')');
  ctx.fillStyle=grad;ctx.fillRect(0,0,256,256);
  const shadowMap=new T.CanvasTexture(fade);
  function contact(g,x,z,w,d,opacity=.78,y=.012){
    const o=plane(g,x,y,z,w,d,new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false,opacity,toneMapped:false}));o.receiveShadow=false;return o
  }
  tex.madeira.wrapS=tex.madeira.wrapT=T.RepeatWrapping;
  tex.madeira.repeat.set(3.42,3.42);
  tex.grain.wrapS=tex.grain.wrapT=T.RepeatWrapping;
  tex.grain.colorSpace=T.NoColorSpace;
  tex.grain.repeat.set(2,2);
  caseMat.bumpMap=leather.bumpMap=tex.grain;
  leather.bumpScale=.013;caseMat.bumpScale=.004;
  const wood=mat(0xc0b4a5,.035,.50,tex.madeira);wood.bumpMap=tex.madeira;wood.bumpScale=.055;
  const table=plane(scene,0,0,0,54,40.5,wood);table.rotation.order='YXZ';table.rotation.y=.085;
  const roots={},models={};
  for(const key of ['paises','artigos','jogos','ferramentas','videos']){
    const root=roots[key]=group(scene);root.userData.key=key;
    models[key]=group(root);models[key].userData.item=key;
  }
  // Brass meridian ring, turned base and independent terrestrial axis.
  const globe=models.paises;
  foot(roots.paises,2.32,2.32,1.16,.06,.07,0,.18,.96);
  foot(roots.paises,3.17,3.16,1.58,.67,.75,0,.48,.70);
  const turned=mat(0x4c271b,.13,.32);
  for(const [y,r,t,h,m] of [[.07,1.07,1.05,.13,turned],[.15,1.04,1.04,.06,gold],[.23,1.02,.9,.11,turned],[.33,.9,.74,.09,turned],[.405,.74,.45,.06,brass],[.48,.41,.22,.11,gold],[.64,.2,.15,.26,brass]]) cyl(globe,0,y,0,r,h,m,t);
  ring(globe,0,.35,0,.83,.026,gold);
  const holder=group(globe,0,2.15,0);
  holder.rotation.x=-Math.acos(.407);
  const axis=group(holder);axis.rotation.z=-.41;
  ring(axis,0,0,0,1.57,.045,brass).rotation.x=0;
  ring(axis,0,0,0,1.615,.018,gold).rotation.x=0;
  ring(axis,0,0,0,1.515,.018,gold).rotation.x=0;
  for(const s of [-1,1]){
    cyl(axis,0,s*1.51,0,.075,.27,gold);
    cyl(axis,0,s*1.64,0,.107,.08,brass);
    mesh(axis,new T.SphereGeometry(.082,16,12),gold,0,s*1.72,0);
  }
  const meridian=group(axis);
  meridian.rotation.x=PI/2;
  marks(meridian,1.567,.047,180,.088,.009,gold);
  for(const s of [-1,1]){
    cyl(axis,0,s*1.68,0,.091,.031,gold);
    cyl(axis,0,s*1.565,0,.121,.025,black);
  }
  const yoke=group(globe,0,2.15,0);
  yoke.rotation.x=.105;
  ring(yoke,0,0,0,1.49,.029,brass);
  ring(yoke,0,.029,0,1.49,.011,gold);
  ring(yoke,0,-.027,0,1.49,.011,gold);
  for(const side of [-1,1]){
    const ax=group(globe,side*1.462,2.15,0);
    cyl(ax,0,0,0,.051,.19,gold).rotation.z=PI/2;
    cyl(ax,side*.11,0,0,.076,.057,brass).rotation.z=PI/2;
  }
  const latitude=group(axis),pivot=group(latitude),earth=mesh(pivot,new T.SphereGeometry(1.414,128,80),mat(0xeaffff,.095,.37,tex.terra));
  earth.material.bumpMap=tex.terra;earth.material.bumpScale=.009;
  const pin=group(pivot);
  cyl(pin,0,.045,0,.011,.14,brass).rotation.x=0;
  mesh(pin,new T.SphereGeometry(.047,24,18),red,0,.103,0);
  ring(pin,0,-.022,0,.067,.009,gold);pin.visible=false;
  pivot.rotation.y=-.72;
  // Bound atlas. Both leaves share the same printed chart and curved spine.
  const book=models.artigos;
  const atlasShade=foot(roots.artigos,6.32,4.38,.09,.061,.088,.095,.126,.83);
  const atlasShadow=foot(roots.artigos,6.28,4.31,.16,.248,.237,.095,.25,.54);
  book.rotation.y=.095;
  box(book,0,.118,0,6.25,.16,4.38,leather,.07);
  box(book,0,.19,0,.26,.21,4.46,leather,.09);
  for(const s of [-1,1])for(const k of [-1,1]){
    box(book,s*2.96,.206,k*2.156,.291,.031,.068,gold,.014);
    box(book,s*3.088,.206,k*2.02,.056,.031,.297,gold,.014);
  }
  const pageMats=[mat(0xbca476),mat(0xead6a7),mat(0xd3bc8e),mat(0xf3e4bf)];
  for(const side of [-1,1]){
    for(let i=0;i<9;i++){
      const leaf=box(book,side*1.535,.208+i*.026,0,3.006-(i%3)*.012,.025,4.223-(i%4)*.018,pageMats[i%4],.009);
      leaf.rotation.y=side*(i%3)*.003;
    }
  }
  const geo=new T.PlaneGeometry(6.08,4.2,104,50);
  const v=geo.attributes.position;
  for(let i=0;i<v.count;i++){
    const x=Math.abs(v.getX(i)),z=v.getY(i);
    v.setZ(i,.433+.37*(1-Math.exp(-x*5.5))*Math.exp(-x*.80)+.013*Math.sin(z*4+x*2)*x/3+.054*Math.pow(Math.max(0,x-2.62+Math.abs(z)*.26),3))
  }
  geo.computeVertexNormals();
  const paper=image('atlas',0xe3dcc7);paper.side=T.DoubleSide;
  const pages=mesh(book,geo,paper);pages.rotation.x=-PI/2;
  const flatLeaf=v.array.slice();
  function curl(u){
    for(let i=0;i<v.count;i++){
      const x=flatLeaf[3*i],y=flatLeaf[3*i+1],corner=Math.max(0,x-y*.62-2.8);
      const lift=corner*corner*u*.226;
      v.setXYZ(i,x-lift*.42,y+lift*.21,flatLeaf[3*i+2]+lift)
    }
    v.needsUpdate=true;geo.computeVertexNormals()
  }
  // Satin bookmark, wrapped over the block and cut into a swallowtail.
  const silk=mat(0x9b1815,.07,.38);
  const weave=new T.PlaneGeometry(.228,1,8,32),wv=weave.attributes.position;
  for(let i=0;i<wv.count;i++){
    const x=wv.getX(i),t=.5-wv.getY(i);
    const tail=Math.max(0,t-.85)*(1-Math.abs(x)*8.78);
    wv.setXYZ(i,x+.05+t*.13,.022+.268*(1-Math.tanh((t-.33)*9))*.5+.006*Math.sin(x*35),1.99+t-.78*tail)
  }
  weave.computeVertexNormals();silk.side=T.DoubleSide;mesh(book,weave,silk);
  box(book,1.61,.25,-2.19,.24,.05,.49,red,.008);
  // A partially slipped boarding pass and gold-stamped leather passport.
  const pass=models.jogos;pass.rotation.y=-.235;
  const passShade=foot(roots.jogos,2.19,2.93,.08,.088,.116,-.235,.177,.82);
  foot(roots.jogos,3.54,1.86,.02,.51,.07,.385,.07,.62);
  const ticket=group(pass,.45,.045,-.1,.62);
  box(ticket,0,0,0,3.54,.036,1.86,ivory,.012);plane(ticket,0,.021,0,3.54,1.86,image('bilhete'));
  box(pass,0,.11,0,2.15,.08,2.94,navy,.04);
  box(pass,.008,.19,0,2.08,.103,2.87,ivory,.04);
  const flap=group(pass,-1.056,.27,0);
  box(flap,1.056,.003,0,2.16,.086,2.95,navy,.04);
  box(pass,-1.058,.195,0,.098,.22,2.92,navy,.044);
  for(let i=0;i<3;i++)box(pass,-1.070,.222,(i-1)*1.186,.072,.186,.048,brass);
  const cover=image('capa');cover.roughness=.52;cover.metalness=.1;cover.bumpMap=tex.grain;cover.bumpScale=.015;
  plane(flap,1.064,.049,0,2.10,2.89,cover);
  box(flap,1.024,-.039,0,2.02,.013,2.83,ivory,.005);
  for(const x of [-.98,.97])box(pass,x,.156,1.459,.066,.11,.012,brass,.003);
  // Pocket compass with inset printed dial, magnetic needle and bail.
  const compass=models.ferramentas;compass.rotation.y=-.24;
  foot(roots.ferramentas,2.75,2.75,1.375,.08,.11,0,.148,.91);
  foot(roots.ferramentas,2.72,2.72,1.36,.29,.33,0,.23,.62);
  const R=1.30;
  ring(compass,0,.23,-1.65,.265,.058,gold);
  rod(compass,[0,.22,-1.20],[0,.22,-1.51],.131,brass);
  for(let i=0;i<4;i++)rod(compass,[0,.22,-1.3-i*.046],[0,.22,-1.33-i*.046],.144,gold);
  cyl(compass,0,.225,0,R,.405,brass);
  ring(compass,0,.335,0,R,.05,gold);
  ring(compass,0,.12,0,R,.04,gold);
  cyl(compass,0,.43,0,1.33,.084,gold);
  cyl(compass,0,.486,0,1.225,.055,black);

  ring(compass,0,.525,0,1.192,.022,gold);
  ring(compass,0,.491,0,1.287,.029,brass);
  marks(compass,1.30,.478,136,.061,.013,brass);
  ring(compass,0,.50,0,1.322,.011,edge);
  for(let i=0;i<4;i++){
    const a=(i+.5)*PI/2,x=1.256*Math.cos(a),z=1.256*Math.sin(a);
    cyl(compass,x,.494,z,.028,.022,steel,.028,12);
    box(compass,x,.506,z,.04,.005,.008,black,0).rotation.y=a;
  }
  cyl(compass,0,.544,0,1.197,.047,brass);
  decal(compass,0,.569,0,1.16,image('rosa'));
  ring(compass,0,.584,0,1.158,.023,gold);
  ring(compass,0,.553,0,1.219,.017,edge);
  const needle=group(compass,0,.62,0);
  for(const sign of [-1,1])rod(needle,[0,0,0],[0,0,sign*.93],.113,sign<0?red:navy,.001,4);
  cyl(needle,0,.083,0,.108,.13,gold);cyl(needle,0,.159,0,.051,.03,black);
  glass(compass);
  ring(needle,0,.148,0,.092,.009,edge);
  for(let i=0;i<3;i++)ring(compass,0,.284,-1.65,.246+.017*i,.005,brass);
  // 16mm projector. Reel apertures are cut through the rotating spools.
  const projector=models.videos;projector.rotation.y=-.28;
  foot(roots.videos,3.04,1.86,.21,.18,.15,-.28,.215,.97);
  foot(roots.videos,3.27,2.34,.55,.6,.38,-.28,.38,.70);
  for(const x of [-1.07,1.07])for(const z of [-.48,.54])cyl(projector,x,.15,z,.156,.24,black);
  box(projector,0,.27,0,2.92,.16,1.59,black,.065);
  box(projector,0,.74,0,2.87,.94,1.52,caseMat,.14);
  box(projector,0,.83,.755,2.61,.54,.085,black,.035);
  box(projector,0,1.14,.15,2.94,.18,1.42,caseMat,.075);
  box(projector,0,1.20,.34,2.74,.075,.92,brass,.035);
  box(projector,0,1.25,.34,2.68,.07,.90,black,.028);
  box(projector,-.493,1.293,.536,1.473,.023,.461,brass,.016);
  plane(projector,-.493,1.306,.536,1.436,.429,image('badge'));
  for(const x of [-1.27,1.27]){
    cyl(projector,x,1.292,.637,.033,.02,gold);
    box(projector,x,1.304,.637,.043,.005,.007,black,0).rotation.y=.67;
  }
  box(projector,.33,.779,.807,1.08,.238,.034,brass);
  box(projector,.33,.78,.831,.97,.153,.025,black);
  for(let i=0;i<10;i++)box(projector,-.084+i*.092,.78,.85,.014,i%3?.048:.10,.014,ivory,0);
  for(let i=0;i<5;i++)box(projector,1.432,.71,-.43+i*.196,.019,.46,.071,black);
  for(const x of [-1.31,1.31])box(projector,x,.418,.75,.041,.204,.03,gold);
  rod(projector,[-.86,1.45,-1.266],[.86,1.45,-1.266],.018,black);
  for(const x of [-.812,.812])cyl(projector,x,1.29,.17,.099,.09,brass);

  for(let i=0;i<8;i++)box(projector,-1.12+i*.136,.82,.804,.067,.38,.025,steel);
  for(const [x,m] of [[1.03,red],[.747,ivory],[.464,steel]]){
    cyl(projector,x,1.311,.559,.118,.053,brass);
    cyl(projector,x,1.365,.559,.092,.064,m,.083);
    ring(projector,x,1.399,.559,.064,.004,edge);
  }
  for(const [x,r,len,m] of [[-1.49,.525,.36,black],[-1.69,.46,.16,brass],[-1.89,.412,.32,black],[-2.07,.47,.094,gold],[-2.14,.439,.091,black],[-2.2,.36,.048,mat(0x476782,.4,.18)]])rod(projector,[x-len/2,.78,.115],[x+len/2,.78,.115],r,m,r,48);
  for(let i=0;i<7;i++)rod(projector,[-1.73-i*.041,.78,.115],[-1.749-i*.041,.78,.115],.426,steel,.426,48);
  const beam=projectorLight(projector);
  const led=mat(0xef6424,.11,.25);led.emissive.set(0xff510a);led.emissiveIntensity=.16;
  cyl(projector,.293,1.316,.566,.030,.038,led);
  const spools=[];
  for(const s of [-1,1]){
    const reel=group(projector,s*.849,1.41,-.515);spools.push(reel);
    cyl(reel,0,0,0,.78,.11,steel);
    cyl(reel,0,.122,0,.736,.161,black);
    for(let i=0;i<8;i++)ring(reel,0,.202,0,.35+i*.044,.008,brass);
    const shape=new T.Shape();shape.absarc(0,0,.809,0,TAU);
    for(let i=0;i<6;i++){
      const hole=new T.Path();hole.absarc(.502*Math.cos(i*TAU/6),.502*Math.sin(i*TAU/6),.191,0,TAU,true);shape.holes.push(hole);
    }
    const disk=mesh(reel,new T.ExtrudeGeometry(shape,{depth:.04,bevelSize:.01,bevelThickness:.012,bevelSegments:2,curveSegments:32}),edge,0,.232,0);disk.rotation.x=-PI/2;
    ring(reel,0,.28,0,.77,.017,steel);ring(reel,0,.28,0,.224,.018,brass);
    for(let j=0;j<6;j++){
      const a=j*TAU/6;
      ring(reel,.502*Math.cos(a),.279,.502*Math.sin(a),.191,.012,steel);
    }
    marks(reel,.708,.279,48,.052,.012,brass);
    cyl(reel,0,.3,0,.19,.095,black);cyl(reel,0,.36,0,.125,.055,gold);cyl(reel,0,.405,0,.049,.067,steel);
  }
  // Desk edges. The map leaves, pencil, straightedge and clips frame the controls.
  const extras=group(scene);
  function loose(x,z,r,w=4.7){
    const m=group(extras,x,.038,z,r);
    box(m,0,0,0,w,.033,w*.657,ivory,.012);
    plane(m,0,.018,0,w,w*.657,image('atlas',0xe5d9b9));
    return m
  }
  loose(-2.6,-5.53,-.42,5.85);loose(7.31,4.8,.32,5.55);loose(-7.84,4.84,.27);
  function pencil(x,z,angle,col){
    const g=group(extras,x,.13,z,angle);
    rod(g,[-1.68,0,0],[1.56,0,0],.087,col,.087,6);
    rod(g,[-2.03,0,0],[-1.68,0,0],.023,ivory,.087,6);
    rod(g,[-2.13,0,0],[-2.03,0,0],.003,black,.025,8);
    rod(g,[1.56,0,0],[1.80,0,0],.09,gold);
    rod(g,[1.80,0,0],[1.98,0,0],.08,red);
    rod(g,[1.63,0,0],[1.66,0,0],.096,brass);
    contact(g,0,.03,4.95,.34,.62,-.067)
  }
  pencil(.65,3.29,.21,mat(0xefac38));pencil(1.36,3.69,.12,mat(0x243f3a));
  const dividers=group(extras,1.32,.137,-3.56,.34);
  for(const s of [-1,1]){
    rod(dividers,[-1.1,0,0],[.86,0,s*.43],.092,gold,.064,6);
    rod(dividers,[.86,0,s*.43],[1.45,0,s*.56],.066,steel,.003);
    rod(dividers,[-1.47,0,0],[-1.12,0,0],.078,brass);
  }
  cyl(dividers,-1.1,0,0,.18,.19,gold);cyl(dividers,-1.1,.112,0,.08,.05,black);
  for(let i=0;i<3;i++){
    const m=group(extras,8.85,0,-1.24+i*.9,-.35);
    rod(m,[-1.9,.4,0],[2.3,.4,0],.402,pageMats[i]);
    rod(m,[-.47,.4,0],[-.22,.4,0],.409,leather);
  }
  const edgeStack=group(extras,-9.4,0,-1,.28);
  for(let i=0;i<3;i++){
    const g=group(edgeStack,0,.04+i*.41,0,i*.045);
    box(g,0,.204,0,2.65,.325,4.14,ivory);
    for(const y of [.04,.36])box(g,0,y,0,2.72,.07,4.26,i===1?leather:caseMat);
    box(g,1.32,.2,0,.18,.395,4.26,i===1?leather:caseMat,.065);
    for(const z of [-1.8,-1.63,1.63,1.8])box(g,1.32,.2,z,.204,.413,.045,gold);
  }
  batchRigidParts([projector,...spools,book,pass,compass,globe,axis,dividers, ...edgeStack.children]);
  finish(scene,{paper,edge,wood,earth,cover});
  return {atlasShade,atlasShadow,passShade,beam,led,flap,curl,paper,roots,models,extras,axis,earth,pivot,pin,needle,spools,latitude};
}
