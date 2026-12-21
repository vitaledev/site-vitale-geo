import {createDevices} from './devices.js';
const $=s=>document.querySelector(s);
const points=[...document.querySelectorAll('[data-key]')];
const desk=$('#desk'),drawer=$('#drawer'),query=$('#query'),category=$('#category'),results=$('#results'),more=$('#more');
const catalog=fetch('/mesa/catalog.json').then(r=>r.json());
const descriptions={
  artigos:['Atlas aberto','Artigos','Buscar por assunto ou lugar','/blog/'],
  ferramentas:['Bússola','Ferramentas','Buscar uma ferramenta','/ferramentas/'],
  jogos:['Passaporte','Jogos','Buscar um jogo','/jogos/'],
  videos:['Projetor','Vídeos','Buscar um vídeo','/videos/'],
  paises:['Globo terrestre','Países','Buscar país ou capital','/blog/'],
  busca:['VitaleGeo','Buscar no acervo','Países, artigos, ferramentas e jogos','/blog/']
};
let openBook=0;
let view,active='',country=null,records,show=12,fx,enabled=false,initialFocus;
function tone(f=490,d=.24){
  if(!enabled)return;
  fx ||= new AudioContext();
  if(fx.state==='suspended')fx.resume();
  const a=fx.createOscillator(),v=fx.createGain(),now=fx.currentTime;
  a.type='sine';a.frequency.setValueAtTime(f,now);a.frequency.exponentialRampToValueAtTime(f*.72,now+d);
  v.gain.setValueAtTime(.04,now);v.gain.exponentialRampToValueAtTime(.0001,now+d);
  a.connect(v).connect(fx.destination);a.start();a.stop(now+d);
}
function layout(sizes){
  for(const link of points){
    const {x,l}=sizes[link.dataset.key];
    link.style.left=x*100+'%'; link.style.top=l*100+'%';
  }
}
function highlight(key){points.forEach(link=>link.classList.toggle('lit',link.dataset.key===key))}
const normalize=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function el(tag,txt='',cls=''){const node=document.createElement(tag);node.textContent=txt;node.className=cls;return node}
function icon(name){return el('i','','ph-bold ph-'+name)}
function choice(p){
  if(!p)return;
  country=p;query.value='';category.value='';show=12;
  view?.locate(p);renderList();tone(790);$('.scroll').scrollTop=0;
}
function renderList(append=false){
  const key=active,words=normalize(query.value.trim()).split(/\s+/);
  let pool=key==='busca'?['artigos','ferramentas','jogos','paises','videos'].flatMap(k=>records[k].map(r=>({...r,k}))):records[key];
  const info=$('#country-card');info.replaceChildren();
  if(country){
    const back=el('button','Todos os países','all-countries');back.prepend(icon('arrow-left'));back.onclick=()=>{country=null;view?.open('paises');renderList()};
    const facts=el('div','','facts');
    for(const [label,value] of [['Capital',country.capital],['Continente',country.continente],['Área',country.area_km2.toLocaleString('pt-BR')+' km²']]){
      const item=el('div');item.append(el('small',label),el('strong',value));facts.append(item)
    }
    info.append(back,el('h3',country.nome),facts);
    const name=normalize(country.nome).replace(/[^a-z0-9]+/g,'[^a-z0-9]+');
    const regex=new RegExp('(?:^|[^a-z])'+name+'(?:[^a-z]|$)');
    pool=records.artigos.filter(r=>regex.test(normalize(r.title+' '+r.description)));
  } else pool=pool.filter(r=>(!category.value||category.value===(r.category||r.continente))&&words.every(s=>normalize([r.title,r.nome,r.capital,r.description,r.category,r.tags?.join(' ')].join(' ')).includes(s)));
  $('#count').textContent=country?(pool.length?'Artigos relacionados':'Nenhum artigo encontrado para este país.'):(pool.length+' '+(pool.length===1?'resultado':'resultados'));
  if(!append){results.replaceChildren();$('.scroll').scrollTop=0}
  if(!pool.length&&!country){
    const clear=el('button','Limpar busca','all-countries');clear.onclick=()=>{query.value='';category.value='';renderList()};results.append(clear)
  }
  for(const r of pool.slice(append?show-12:0,show)){
    const link=el(r.nome?'button':'a','','result');
    if(r.nome){
      link.onclick=async()=>{
        if(active!=='paises'){history.pushState({mesa:true},'','#paises');await display()}
        choice(r)
      };
      const small=el('img','','iso');small.src='/mesa/flags/'+r.iso2+'.svg';small.alt='';small.loading='lazy';
      small.onerror=()=>small.replaceWith(el('span',r.iso2.toUpperCase(),'iso'));
      const desc=el('div');desc.append(el('small',r.continente),el('strong',r.nome));link.append(small,desc)
    }else{
      link.href=r.url;
      link.onclick=e=>{
        if(e.ctrlKey||e.metaKey||e.shiftKey)return;
        const k=country?'artigos':r.k||key;
        const i=records[k].findIndex(x=>x.url===r.url);
        if(i<0)return;
        e.preventDefault();
        if(devices.current===k)devices.go(i);
        else {history.pushState({mesa:true},'','#'+k+'/'+(i+1));display()}
      }
      const img=r.image||r.id&&('https://i.ytimg.com/vi/'+r.id+'/mqdefault.jpg');
      if(img){
        const pic=el('img');pic.loading='lazy';pic.src=img;pic.alt='';pic.onerror=()=>pic.remove();link.append(pic)
      }
      const desc=el('div');desc.append(el('small',[r.k&&descriptions[r.k][1],r.category,r.readingTime].filter(Boolean).join(' · ')),el('strong',r.title));
      link.append(desc);
    }
    link.append(icon('arrow-up-right'));results.append(link);
  }
  more.hidden=show>=pool.length;
}
function openList(){
  desk.classList.add('listing');drawer.hidden=false;$('#shade').hidden=false;
  $('#stage').inert=$('#actionbar').inert=true;
  $('#panel-title').focus({preventScroll:true});
}
function closeList(){
  desk.classList.remove('listing');drawer.hidden=true;$('#shade').hidden=true;
  $('#stage').inert=$('#actionbar').inert=false;
  if(devices.current&&!$('#listBtn').hidden)$('#listBtn').focus({preventScroll:true})
}
function up(){
  if(devices.current&&!drawer.hidden){closeList();return}
  if(!devices.exitLive())dismiss()
}
function dismiss(){
  if(!active)return;
  if(history.state?.mesa)history.back();
  else {history.replaceState(null,'',location.pathname);display()}
}
async function display(){
  const [key,num]=location.hash.slice(1).split('/');
  closeList();
  $('#back').setAttribute('aria-label','Voltar à mesa');$('#station-name').textContent='';$('#listBtn').hidden=true;
  active=Object.hasOwn(descriptions,key)?key:'';
  desk.dataset.active=active;preview();
  const open=!!active;
  for(const s of ['header','.points','.foot'])$(s).inert=open;
  menu(false);country=null;
  view?.open(active==='busca'?'artigos':active);
  const immersive=devices.start(active,Number(num)-1);
  drawer.hidden=!open||immersive;
  if(!open){initialFocus?.focus({preventScroll:true});return}
  tone(570);
  const [item,label,ph,href]=descriptions[active];
  $('#eyebrow').textContent=item;$('#panel-title').textContent=label;$('#to-page').href=href;
  $('#to-page').firstChild.textContent=active==='paises'||active==='busca'?'Ver todos os artigos ':'Abrir '+label.toLowerCase()+' ';
  query.placeholder=ph;query.setAttribute('aria-label',ph);
  query.value='';show=12;
  const filters=active!=='busca';
  category.hidden=!filters;
  category.replaceChildren(new Option(active==='paises'?'Continentes':'Categorias',''));
  if(filters){
    const all=new Set(records[active].map(r=>r.category||r.continente));
    for(const c of all)category.add(new Option(c,c))
  }
  renderList();
  if(immersive)return;
  if(active==='busca')query.focus();else $('#panel-title').focus({preventScroll:true})
}
function launch(key){
  initialFocus=points.find(l=>l.dataset.key===key)||$('#search');
  history.pushState({mesa:true},'','#'+key);display();
}
function menu(open){$('#links').hidden=!open;$('#menu').setAttribute('aria-expanded',String(open))}
// The lightweight render stays usable while the GPU prepares the scene.
function preview(){
  if(!desk.classList.contains('flat'))return;
  const ratio=innerWidth/innerHeight;
  const mobile=ratio<=1,small=ratio<=.65,wide=ratio<=1.39;
  const centers=small?[[28,24,35],[50,49,64],[77,24,33],[25,75,85],[75,75,85]]:
    mobile?[[33,24,36],[50,49,65],[71,24,34],[30,75,85],[70,75,85]]:
    wide?[[18,31,45],[49,50,66],[81,31,42],[21,69,80],[80,70,81]]:
    [[18,31,49],[49,50,71],[81,31,45],[21,69,83],[80,70,84]];
  const side=innerWidth>=820 || (ratio>1 && innerHeight<=540);
  const image=$('#preview');
  image.style.transform='none';
  points.forEach((link,i)=>{
    const [x,y,label]=centers[i];
    link.style.left=x+'%';link.style.top=label+'%';
    link.style.setProperty('--hit-w',(mobile?(i===1?64:30):(i===1?34:16))+'vw');
    link.style.setProperty('--hit-h',(label-y)*1.8+'vh');
    if(link.dataset.key===(active==='busca'?'artigos':active)){
      const z=mobile?1.35:1.65;
      image.style.transform='translate('+Math.min(0,(side?26:50)-x*z)+'%,'+Math.min(0,(side?50:25)-y*z)+'%) scale('+z+')';
    }
  });
}
window.addEventListener('resize',preview);
records=await catalog;
const devices=createDevices({records,tone,openList,closeList,print:i=>{openBook=i;view?.print(records.artigos[i],i)}});
$('#shade').onclick=closeList;
function spinUI(on){
  $('#spin').setAttribute('aria-pressed',String(on));
  $('#spin').replaceChildren(icon(on?'pause':'play'),on?' Pausar':' Girar')
}
$('#spin').onclick=()=>view?.spin();
$('#north').onclick=()=>{view?.reset();country=null;query.value='';category.value='';renderList()};
desk.classList.add('ready');
$('#menu').onclick=()=>menu($('#links').hidden);
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#links,#menu'))menu(false)});
window.addEventListener('keydown',e=>{
  if(e.key==='Escape'){menu(false);up()}
  if(e.key==='/'&&!active){e.preventDefault();launch('busca')}
});
$('#search').onclick=()=>launch('busca');
$('#random').onclick=()=>{const pool=records.artigos;location.assign(pool[Math.floor(Math.random()*pool.length)].url)};
$('#close').onclick=$('#back').onclick=up;
$('#filters').onsubmit=e=>e.preventDefault();
query.oninput=category.onchange=()=>{country=null;show=12;renderList()};
more.onclick=()=>{show+=12;renderList(true)};
$('#sound').onclick=()=>{
  enabled=!enabled;tone(650);
  const b=$('#sound');b.setAttribute('aria-pressed',String(enabled));b.setAttribute('aria-label',enabled?'Desativar som':'Ativar som');
  b.replaceChildren(icon(enabled?'speaker-high':'speaker-slash'));
};
async function fullscreen(){
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else if(document.fullscreenEnabled)await desk.requestFullscreen();
    else desk.classList.toggle('expanded');
  }catch{desk.classList.toggle('expanded')}
  fullUI()
}
function fullUI(){
  const expanded=!!document.fullscreenElement||desk.classList.contains('expanded');
  for(const s of ['#full','#expand']){
    $(s).replaceChildren(icon(expanded?'arrows-in':'arrows-out'));
    $(s).title=expanded?'Sair da tela cheia':'Tela cheia';$(s).setAttribute('aria-label',$(s).title)
  }
  desk.classList.toggle('wide',expanded);
}
$('#full').onclick=fullscreen;
$('#expand').onclick=()=>{
  if(active==='videos'&&!devices.tv.playing&&!document.fullscreenElement)devices.tv.toggle();
  else if(active==='videos'&&devices.tv.playing)devices.tv.leave();
  else fullscreen()
};
document.addEventListener('fullscreenchange',fullUI);

for(const link of points){
  const k=link.dataset.key;
  link.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();launch(k)});
  link.onpointerenter=link.onfocus=()=>view?.hover(k);
  link.onblur=link.onpointerleave=()=>view?.hover('');
}

window.addEventListener('popstate',display);
display();
try{
  const {sceneView}=await import('./scene.js');
  view=await sceneView($('#world'),{select:launch,highlight,layout,spin:spinUI,country:code=>choice(records.paises.find(p=>p.iso2===code))});
  view.print(records.artigos[openBook],openBook);
  if(active)view.open(active==='busca'?'artigos':active);
  if(country)view.locate(country);
  requestAnimationFrame(()=>desk.classList.remove('flat'));
  $('#world').addEventListener('webglcontextlost',()=>{
    desk.classList.add('flat');preview();
  });
  $('#world').addEventListener('webglcontextrestored',()=>{
    window.dispatchEvent(new Event('resize'));
    requestAnimationFrame(()=>desk.classList.remove('flat'));
  });
}catch(error){
  console.warn('Visualização sem WebGL',error);
  desk.classList.add('flat','ready');
}

