import {television} from './television.js';
import {turnLeaf} from './folio.js';
import './devices.css';
import './hardware.css';
const $=s=>document.querySelector(s);
const html=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icon=name=>`<i aria-hidden="true" class="ph-bold ph-${name}"></i>`;
const button=(action,text,symbol,content='')=>`<button data-do="${action}" aria-label="${text}" title="${text}">${symbol?icon(symbol):''}${content}</button>`;
const brand='<img class="device-logo" src="/brand/vitalegeo-lockup-bege-transp.svg" alt="VitaleGeo">';
const pad=n=>String(n).padStart(2,'0');
const names={artigos:'Sumário',jogos:'Todos os jogos',ferramentas:'Ferramentas',videos:'Canais'};
const titles={artigos:'Atlas',jogos:'Videogame',ferramentas:'Estojo de campo',videos:'TV VitaleGeo'};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
export function createDevices({records,tone,print,openList,closeList}){
  const desk=$('#desk'),stage=$('#stage'),work=$('#work'),bar=$('#actionbar');
  const memory={};
  const tv=television({desk,work,tune:d=>go(pos+d,d),openList});
  let land;
  let mode='',pos=0,request,launched=false,touch=null;
  const list=()=>records[mode];
  const item=()=>list()[pos];
  const wrap=i=>(i+list().length)%list().length;
  $('#paperLink').addEventListener('click',()=>{
    if(!mode)return;
    const url=new URL($('#paperLink').href);
    try{sessionStorage.setItem('mesa-origin',JSON.stringify({path:url.pathname,hash:location.hash,channel:url.searchParams.get('canal')}))}catch{}
  });
  function end(){
    land?.();land=null;
    request?.abort();tv.dispose();launched=false;mode='';
    stage.hidden=true;stage.inert=false;desk.classList.remove('station','listing','running');
    work.replaceChildren();$('#transport').replaceChildren();bar.hidden=true;
  }
  function start(key,index){
    end();
    if(!key)return false;
    bar.hidden=false;
    $('#paperLink').hidden=!names[key];
    if(!names[key])return false;
    mode=key;desk.classList.add('station');stage.hidden=false;
    pos=index>=0&&index<list().length?index:memory[key]||0;
    $('#station-name').textContent=titles[key];
    $('#listBtn').innerHTML=icon('list')+names[key];
    $('#listBtn').hidden=false;
    draw();
    stage.tabIndex=-1;stage.focus({preventScroll:true});
    return true
  }
  function go(i,dir=0){
    if(!mode)return;
    closeList();launched=false;
    const next=wrap(i);
    if(next===pos)return;
    tone(mode==='artigos'?390:630,.12);
    pos=next;draw(dir);
  }
  function draw(dir=0){
    land?.();land=null;
    request?.abort();desk.classList.toggle('running',launched);
    const r=item();memory[mode]=pos;
    const returnButton=$('#back');
    returnButton.setAttribute('aria-label','Voltar à mesa');
    history.replaceState(history.state,'','#'+mode+'/'+(pos+1));
    $('#paperLink').href=mode==='videos'?'/videos/?modo=editorial&canal='+encodeURIComponent(r.id):r.url+'?modo=editorial';
    $('#announce').textContent=r.title;
    $('#listBtn').hidden=launched;
    const nav=$('#transport');
    const oldNumber=nav.querySelector('.counter')?.textContent;
    nav.replaceChildren();
    if(mode==='artigos'){
      const old=$('.spread');
      const offset=old&&{right:old.querySelector('article').scrollTop,left:old.firstElementChild.scrollTop};
      work.innerHTML=`<div class="binding"><div class="spread">
        <div class="page-title"><div class="folio"><span>VitaleGeo</span>${html(r.category)}</div>
        <h2>${html(r.title)}</h2><figure><img src="${r.image||r.original||'/mesa/atlas.webp'}" alt=""></figure>
        <p>${html(r.description||'')}</p><small>${icon('clock')} ${r.readingTime||''}</small></div>
        <div class="page-text"><div class="folio"><span>Atlas</span>${pad(pos+1)} / ${list().length}</div>
          <article tabindex="0" aria-label="Texto do artigo"><div class="single"></div><div class="article-copy" id="copy">Abrindo o artigo…</div></article>
          <button class="corner" data-do="next" aria-label="Virar página"></button>
        </div>
      </div></div>`;
      $('.single').innerHTML=$('.page-title').innerHTML;
      nav.innerHTML=button('prev','Artigo anterior','arrow-left','<span>Anterior</span>')+
        `<span class="counter">${pad(pos+1)} / ${list().length}</span>`+button('next','Próximo artigo','','<span>Próximo</span>'+icon('arrow-right'));
      if(old&&dir&&!reduced.matches){
        const counter=nav.querySelector('.counter');
        const newNumber=counter.textContent;
        counter.textContent=oldNumber;
        land=turnLeaf(old,$('.spread'),dir,offset,()=>{counter.textContent=newNumber});
      }
      readArticle(r);print(pos);
    }else if(mode==='videos'){
      tv.face(r,pos+1);
    }else{
      const game=mode==='jogos';
      const thumb=(n)=>`<img loading="lazy" alt="" src="${list()[n].image}">`;
      const picker=`<div class="selection">
        <div class="hero-shot">${thumb(pos)}</div>
        <div class="spec"><small>${pad(pos+1)} / ${list().length} &nbsp;·&nbsp; ${html(r.category)}</small>
        <h2>${html(r.title)}</h2><p>${html(r.description||'')}</p>
        ${button('play',game?'Jogar':'Abrir ferramenta',game?'play':'arrow-up-right',game?'Jogar':'Abrir ferramenta')}</div>
        <div class="shelf">${Array.from({length:7},(_,i)=>{
          const n=wrap(pos+i-3);return `<button data-pos="${n}" title="${html(list()[n].title)}" aria-label="${html(list()[n].title)}" aria-current="${n===pos}">${thumb(n)}</button>`
        }).join('')}</div>
      </div>`;
      work.innerHTML=game?`<div class="handheld">
          <div class="grip"><div class="pluspad">${button('prev','Jogo anterior','caret-left')}${button('next','Próximo jogo','caret-right')}${button('prev','Subir','caret-up')}${button('next','Descer','caret-down')}</div><div class="vents"></div></div>
          <div class="glass"><div class="device-top"><span class="led"></span>${brand}<span>VG–01</span></div>${picker}</div>
          <div class="grip"><div class="ab">${button('list','Lista de jogos','','B')}${button('play','Iniciar jogo','','A')}</div><div class="vents"></div></div>
        </div>`:`<div class="instrument"><div class="field-top">${brand}<span>INSTRUMENTOS DE CAMPO</span><i></i></div>${picker}</div>`;
      nav.innerHTML=button('prev',game?'Jogo anterior':'Ferramenta anterior','arrow-left','<span>Anterior</span>')+
        button('list',names[mode],'squares-four',list().length+(game?' jogos':' ferramentas'))+
        button('next',game?'Próximo jogo':'Próxima ferramenta','','<span>Próximo</span>'+icon('arrow-right'));
    }
    stage.querySelectorAll('img').forEach(img=>img.onerror=()=>{
      if(img.closest('figure')){img.onerror=null;img.src='/mesa/atlas.webp'}
      else img.hidden=true
    });
  }
  async function readArticle(r){
    const copy=$('#copy');
    request=new AbortController();
    try{
      const response=await fetch(r.url,{signal:request.signal});
      if(!response.ok)throw Error();
      const template=document.createElement('template');
      template.innerHTML=await response.text();
      const article=template.content.querySelector('.article-body');
      if(!article)throw Error();
      article.querySelectorAll('script,style,link,meta,form,iframe,object,embed,noscript,button').forEach(n=>n.remove());
      for(const node of article.querySelectorAll('*')){
        for(const attr of [...node.attributes]){
          if(/^on|^(id|style|class|srcdoc)$/i.test(attr.name))node.removeAttribute(attr.name)
        }
        if(node.tagName==='IMG'){node.loading='lazy';node.src=new URL(node.getAttribute('src'),response.url)}
        if(node.tagName==='A'){
          const dest=new URL(node.getAttribute('href'),response.url);
          if(!/^https?:$/.test(dest.protocol)){node.removeAttribute('href');continue}
          node.href=dest;node.target='_blank';node.rel='noopener noreferrer';
        }
      }
      copy.replaceChildren(...article.childNodes);
    }catch(e){
      if(e.name!=='AbortError')copy.textContent='O texto não carregou. Abra a versão Editorial para ler.'
    }
  }
  function play(){
    if(!['jogos','ferramentas'].includes(mode))return;
    $('#back').setAttribute('aria-label','Voltar à seleção');
    const frame=document.createElement('iframe');frame.title=item().title;
    frame.src=item().url+'?embutido=1';frame.allowFullscreen=true;
    frame.className='live';launched=true;desk.classList.add('running');
    frame.onload=()=>{
      try{
        frame.contentWindow.addEventListener('keydown',e=>{
          if(e.key==='Escape'&&!frame.contentDocument.fullscreenElement&&!e.defaultPrevented)exitLive()
        });
      }catch{}
    };
    const status=document.createElement('span');status.className='loading-app';status.textContent='Abrindo…';
    frame.addEventListener('load',()=>status.remove(),{once:true});
    work.replaceChildren(frame,status);$('#listBtn').hidden=true;$('#transport').replaceChildren();
    $('#station-name').textContent=item().title;
    $('#back').focus({preventScroll:true});
  }
  function exitLive(){
    if(mode==='videos')return tv.leave();
    if(!launched)return false;
    launched=false;$('#station-name').textContent=titles[mode];draw();return true
  }
  function act(action){
    if(action==='list')openList();
    if(action==='next'||action==='prev')go(pos+(action==='next'?1:-1),action==='next'?1:-1);
    if(action==='play')play()
  }
  stage.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    const action=b.dataset.do,control=b.parentNode.className;
    const keyboard=e.detail===0;
    if(b.dataset.pos!==undefined)go(+b.dataset.pos);
    else act(action);
    if(keyboard&&!b.isConnected&&!launched&&$('#drawer').hidden){
      const next=Array.from(stage.querySelectorAll('button')).find(n=>n.dataset.do===action&&n.parentNode.className===control&&(action||n.getAttribute('aria-current')==='true'));
      next?.focus({preventScroll:true})
    }
  };
  stage.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
  stage.addEventListener('touchend',e=>{
    if(!touch||launched||e.target.closest('button,a,table'))return;
    const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
    if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(dy))act(dx<0?'next':'prev');
    touch=null
  },{passive:true});
  window.addEventListener('keydown',e=>{
    if(!mode||launched||!$('#drawer').hidden||e.altKey||e.ctrlKey||e.metaKey)return;
    if(['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();act(e.key==='ArrowLeft'?'prev':'next');
    }
  });
  $('#listBtn').onclick=openList;
  return {start,go,exitLive,tv,get current(){return mode},get index(){return pos}}
}

