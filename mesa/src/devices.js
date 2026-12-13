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
  let mode='',pos=0,request,playing=false,launched=false,touch=null;
  const list=()=>records[mode];
  const item=()=>list()[pos];
  const wrap=i=>(i+list().length)%list().length;
  $('#paperLink').addEventListener('click',()=>{
    if(!mode)return;
    const url=new URL($('#paperLink').href);
    try{sessionStorage.setItem('mesa-origin',JSON.stringify({path:url.pathname,hash:location.hash,channel:url.searchParams.get('canal')}))}catch{}
  });
  function end(){
    request?.abort();playing=false;launched=false;mode='';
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
    request?.abort();desk.classList.toggle('running',launched);
    const r=item();memory[mode]=pos;
    const returnButton=$('#back');
    returnButton.setAttribute('aria-label','Voltar à mesa');
    history.replaceState(history.state,'','#'+mode+'/'+(pos+1));
    $('#paperLink').href=mode==='videos'?'/videos/?modo=editorial&canal='+encodeURIComponent(r.id):r.url+'?modo=editorial';
    $('#announce').textContent=r.title;
    $('#listBtn').hidden=launched;
    const nav=$('#transport');
    nav.replaceChildren();
    if(mode==='artigos'){
      const old=$('.spread');
      const scrollTop=old?.querySelector('article')?.scrollTop||0;
      const leaf=old&&dir?old.querySelector(dir>0?'.page-text':'.page-title').cloneNode(true):null;
      work.innerHTML=`<div class="binding"><div class="spread">
        <div class="page-title"><div class="folio"><span>VitaleGeo</span>${html(r.category)}</div>
        <h2>${html(r.title)}</h2><figure><img src="${r.image||r.original||'/mesa/atlas.webp'}" alt=""></figure>
        <p>${html(r.description||'')}</p><small>${icon('clock')} ${r.readingTime||''}</small></div>
        <div class="page-text"><div class="folio"><span>Atlas</span>${pad(pos+1)} / ${list().length}</div>
          <article tabindex="0" aria-label="Texto do artigo"><div class="single"></div><div id="copy">Abrindo o artigo…</div></article>
          <button class="corner" data-do="next" aria-label="Virar página"></button>
        </div>
      </div></div>`;
      $('.single').innerHTML=$('.page-title').innerHTML;
      if(leaf&&!reduced.matches){
        const sheet=document.createElement('div');sheet.className='turn '+(dir<0?'reverse':'');
        leaf.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
        sheet.inert=true;sheet.append(leaf);$('.spread').append(sheet);
        const paragraph=sheet.querySelector('article');
        if(paragraph)paragraph.scrollTop=scrollTop;
        sheet.onanimationend=()=>sheet.remove();
      }
      nav.innerHTML=button('prev','Artigo anterior','arrow-left','<span>Anterior</span>')+
        `<span class="counter">${pad(pos+1)} / ${list().length}</span>`+button('next','Próximo artigo','','<span>Próximo</span>'+icon('arrow-right'));
      readArticle(r);print(pos);
    }else if(mode==='videos'){
      const poster=`<button class="poster" data-do="play" aria-label="Assistir ao vídeo"><img src="https://i.ytimg.com/vi/${r.id}/hqdefault.jpg" alt="">
        <span>${icon('play')}</span><b>CH ${pad(pos+1)}</b></button>`;
      work.innerHTML=`<div class="broadcast">
        <div class="television"><div class="tube">${poster}</div>
        <div class="dial-panel">${brand}<div class="display">CH ${pad(pos+1)}</div>
          <button class="dial" data-do="next" style="--turn:${pos*32-45}deg" aria-label="Girar seletor de canal"></button><div class="speaker"></div>
          <div class="led"></div></div></div>
        <div class="remote">${brand}<div class="rocker">${button('next','Próximo canal','plus')}<span>CH</span>${button('prev','Canal anterior','minus')}</div>
          ${button('play','Assistir ou parar','','<span>'+icon(playing?'stop':'play')+'</span>')}
          ${button('list','Lista de canais','list')}</div></div>
        <div class="now"><small>CANAL ${pad(pos+1)} · ${r.category}</small><h2>${html(r.title)}</h2><a href="${r.url}" target="_blank" rel="noopener noreferrer">YouTube ${icon('arrow-up-right')}</a></div>`;
      if(playing)playVideo();
      nav.innerHTML=Array.from({length:5},(_,i)=>{
        const n=wrap(pos+i-2),v=list()[n];
        return `<button class="channel" data-pos="${n}" title="${html(v.title)}" aria-label="Canal ${n+1}, ${html(v.title)}" aria-current="${pos===n}"><img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" alt=""><span>${pad(n+1)}</span></button>`
      }).join('');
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
  function playVideo(){
    playing=true;
    const v=item(),player=document.createElement('iframe');
    player.src='https://www.youtube-nocookie.com/embed/'+v.id+'?autoplay=1&playsinline=1&rel=0';
    player.title=v.title;player.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.referrerPolicy='strict-origin-when-cross-origin';player.allowFullscreen=true;
    $('.tube').replaceChildren(player);
    $('.remote [data-do="play"]').innerHTML=icon('stop');
  }
  function play(){
    if(mode==='videos'){
      if(playing){playing=false;draw()}else playVideo();
      return
    }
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
  return {start,go,exitLive,get current(){return mode},get index(){return pos}}
}

