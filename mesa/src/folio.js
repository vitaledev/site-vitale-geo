// A page is one leaf with two printed faces. Until it lands, the previous
// opposite page stays beneath it. Move the actual nodes to preserve decoded art.
export function turnLeaf(previous,spread,direction,offset,onLand){
  const forward=direction>0;
  const compact=matchMedia('(max-width:680px),(max-aspect-ratio:7/9)').matches;
  const [oldLeft,oldRight]=previous.children;
  const [newLeft,newRight]=spread.children;
  const front=compact||forward?oldRight:oldLeft;
  const beneath=forward?oldLeft:oldRight;
  const reverse=forward?newLeft:newRight;
  const leaf=document.createElement('div');
  leaf.className='turn'+(forward?'':' reverse');
  leaf.inert=true;
  previous.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
  for(const page of [oldLeft,oldRight]){
    page.inert=true;
    page.querySelectorAll('img').forEach(img=>img.loading='eager');
  }
  if(!compact){
    reverse.replaceWith(beneath);
    leaf.append(front,reverse);
  }else{
    leaf.append(front);
  }
  spread.append(leaf);
  oldRight.querySelector('article').scrollTop=offset.right;
  oldLeft.scrollTop=offset.left;
  const arc=forward?-1:1;
  const degrees=compact?96:180;
  const frame=(angle,bend)=>({transform:'rotateY('+angle*arc+'deg) skewY('+bend*arc+'deg)'});
  const timing={duration:compact?480:745,easing:'cubic-bezier(.36,.04,.23,1)',fill:'both'};
  const turn=leaf.animate([frame(0,0),frame(degrees*.45,compact?1.2:2.2),frame(degrees,0)],timing);
  for(const face of leaf.children){
    const shade=document.createElement('div');
    shade.className='turn-shade';face.append(shade);
    shade.animate([{opacity:0},{opacity:.84},{opacity:0}],timing);
  }
  let done=false;
  function land(){
    if(done)return;
    done=true;
    if(!compact){
      reverse.querySelector('.turn-shade')?.remove();
      beneath.replaceWith(reverse);
    }
    leaf.remove();
    onLand();
  }
  turn.onfinish=turn.oncancel=land;
  return land;
}
