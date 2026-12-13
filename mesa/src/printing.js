import {CanvasTexture,SRGBColorSpace} from 'three';
// Print the selected story on the curved right leaf. The left leaf retains the original chart.
export function press(material,map,invalidate){
  const canvas=document.createElement('canvas');
  canvas.width=2048;canvas.height=1350;
  const c=canvas.getContext('2d'),texture=new CanvasTexture(canvas);
  texture.colorSpace=SRGBColorSpace;texture.anisotropy=4;
  let current;
  function lines(text,width){
    const rows=[];
    for(const word of text.split(/\s+/)){
      const i=rows.length-1;
      if(i<0||c.measureText(rows[i]+' '+word).width>width)rows.push(word);
      else rows[i]+=' '+word;
    }
    return rows;
  }
  function rule(y){c.fillStyle='#946444';c.fillRect(1120,y,810,3)}
  return async(r,n)=>{
    if(!r||current===r)return;
    current=r;
    const photo=new Image();
    if(r.image?.startsWith('/')){photo.src=r.image;await photo.decode().catch(()=>{})}
    if(current!==r)return;
    c.drawImage(map,0,0);c.fillStyle='#f0ddb6';c.fillRect(1024,0,1024,1350);
    c.strokeStyle='#79563a';c.lineWidth=3;c.strokeRect(1060,50,936,1240);
    c.font='bold 28px Georgia';c.fillStyle='#854129';c.textAlign='left';
    c.fillText(r.category.toLocaleUpperCase('pt-BR'),1120,136,630);
    c.textAlign='right';c.fillText(String(n+1).padStart(2,'0'),1930,136);
    rule(166);
    c.fillStyle='#153b3b';c.textAlign='left';
    let size=78,rows;
    do{c.font='bold '+size+'px Georgia';rows=lines(r.title,814);size-=2}while(rows.length*size>342&&size>35);
    let y=207+size;
    for(const row of rows){c.fillText(row,1120,y,810);y+=size*1.08}
    y-=size*.39;
    c.font='italic 38px Georgia';
    const summary=lines(r.description||'',815).slice(0,6);
    const bottom=1160-summary.length*49;
    if(bottom>y+60){
      c.save();c.globalCompositeOperation='multiply';
      if(photo.naturalWidth){
        const s=Math.min(810/photo.naturalWidth,(bottom-y)/photo.naturalHeight);
        c.drawImage(photo,1525-photo.naturalWidth*s/2,y,photo.naturalWidth*s,photo.naturalHeight*s)
      }else c.drawImage(map,120,430,1750,740,1120,y,810,bottom-y);
      c.restore();c.strokeRect(1120,y,810,bottom-y);
    }
    c.fillStyle='#443221';
    summary.forEach((row,i)=>c.fillText(row,1120,bottom+64+i*49,810));
    rule(1208);c.font='bold 20px Georgia';c.textAlign='center';c.fillText('V I T A L E G E O',1525,1252);
    material.map=texture;texture.needsUpdate=true;invalidate();
  }
}
