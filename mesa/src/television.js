import './television.css';
import clips from './tv-clips.json';

const icon=name=>`<i aria-hidden="true" class="ph-bold ph-${name}"></i>`;
const pad=n=>String(n).padStart(2,'0');
// The API is only needed when someone actually enters the TV room.
let api;
function youtube(){
  if(window.YT?.Player)return Promise.resolve(window.YT);
  if(!api)api=new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    const previous=window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady=()=>{
      resolve(window.YT);
      previous?.();
    };
    script.src='https://www.youtube.com/iframe_api';
    script.onerror=()=>{api=null;reject(new Error('YouTube indisponível'))};
    document.head.append(script);
  });
  return api;
}
const host='https://www.youtube-nocookie.com';


export function television({desk,work,tune,openList}){
  const back=document.querySelector('#back');
  const bar=document.querySelector('#station-name');
  let current,widget,player,film,captionDefault,playing=false,ownsFullscreen=false;
  function face(v,number){
    current=v;
    if(!work.querySelector('.salon')){
      work.innerHTML=`<div class="salon">
        <div class="room">
          <div class="tv-set">
            <div class="crt"><div class="video-surface"></div></div>
            <button type="button" class="watch" data-tv="play" aria-label="Assistir em tela cheia">
              ${icon('arrows-out')}
            </button>
          </div>
        </div>
        <div class="program"><p></p><h2></h2></div>
        <div class="remote-base">
          <div class="remote" role="group" aria-label="Controle da TV">
            <button data-tv="play" class="cap power"></button>
            <button data-tv="list" class="cap" aria-label="Lista de canais" title="Lista de canais">${icon('list')}<span>Lista</span></button>
            <div class="tuner" aria-hidden="true"></div>
            <div class="rocker">
              <button data-tv="next" aria-label="Próximo canal" title="Próximo canal">${icon('plus')}</button>
              <span aria-hidden="true">CANAL</span>
              <button data-tv="prev" aria-label="Canal anterior" title="Canal anterior">${icon('minus')}</button>
            </div>
            <img class="remote-logo" alt="" src="/brand/vitalegeo-lockup-bege-transp.svg">
          </div>
        </div>
        <a class="yt-link" target="_blank" rel="noopener noreferrer">YouTube ${icon('arrow-up-right')}</a>
      </div>`;
      work.querySelector('.salon').onclick=e=>{
        const action=e.target.closest('[data-tv]')?.dataset.tv;
        if(!action)return;
        e.stopPropagation();
        if(action==='play')toggle();
        if(action==='list')openList();
        if(action==='prev'||action==='next')tune(action==='next'?1:-1);
      };
    }
    const num='CH '+pad(number);
    work.querySelector('.tuner').textContent=num;
    work.querySelector('.program p').textContent='Canal '+pad(number)+'  /  '+v.category;
    work.querySelector('.program h2').textContent=v.title;
    work.querySelector('.yt-link').href=v.url;
    update();
    tuneIn();
  }
  function nextChannel(){
    if(!playing&&!document.hidden&&!desk.classList.contains('listing'))tune(1);
  }
  function resetPlayer(){
    widget?.destroy();
    widget=player=null;
    if(film){
      if(film.src.startsWith('blob:'))URL.revokeObjectURL(film.src);
      film.onended=film.onerror=null;
      film.pause();
      film.removeAttribute('src');
      film.load();
      film=null;
    }
  }
  function preview(start=0){
    const surface=work.querySelector('.video-surface');
    resetPlayer();
    const video=document.createElement('video');
    film=video;
    video.muted=true;
    video.playsInline=true;
    video.autoplay=true;
    video.disablePictureInPicture=true;
    video.tabIndex=0;
    video.setAttribute('role','button');
    const label=()=>video.setAttribute('aria-label',(video.paused?'Reproduzir ':'Pausar ')+current.title);
    const pause=()=>{
      if(video.paused)video.play().catch(()=>{});
      else video.pause();
    };
    video.onclick=pause;
    video.onkeydown=e=>{
      if(e.key===' '||e.key==='Enter'){
        e.preventDefault();
        if(!e.repeat)pause();
      }
    };
    video.onpause=video.onplay=()=>{if(film===video)label()};
    label();
    video.onended=nextChannel;
    video.onerror=()=>{if(film===video)mount(start)};
    const src='/mesa/tv/'+current.id+'.mp4';
    // Some local static servers return 200 instead of a byte range. A blob
    // allows seeking only on return from fullscreen in that development case.
    function attach(url){
      video.src=url;
      if(start>0)video.currentTime=start;
    }
    surface.replaceChildren(video);
    if(start>0&&location.hostname==='127.0.0.1'){
      fetch(src,{headers:{Range:'bytes=0-0'}}).then(async res=>{
        if(res.status!==200){
          if(film===video)attach(src);
          return;
        }
        const bytes=await res.arrayBuffer();
        if(film===video)attach(URL.createObjectURL(new Blob([bytes],{type:'video/mp4'})));
      }).catch(()=>{if(film===video)attach(src)});
    }else attach(src);
  }
  // Muted YouTube playback can turn on a second subtitle track automatically.
  // Apply the default once per channel, preserving later user choices.
  function captionsOff(target){
    if(!captionDefault||target!==player||target.getPlayerState()!==1)return;
    if(!target.getOptions?.().includes('captions'))return;
    captionDefault=false;
    target.unloadModule?.('captions');
  }

  function mount(start=0){
    const surface=work.querySelector('.video-surface');
    resetPlayer();
    captionDefault=true;
    const iframe=document.createElement('iframe');
    iframe.title=current.title;
    iframe.allow='autoplay; encrypted-media; picture-in-picture';
    iframe.referrerPolicy='strict-origin-when-cross-origin';
    const params=new URLSearchParams({
      autoplay:1, mute:playing?0:1, controls:0, playsinline:1,
      fs:0, rel:0, cc_load_policy:0, enablejsapi:1, origin:location.origin
    });
    if(start>=1)params.set('start',Math.floor(start));
    iframe.src=host+'/embed/'+current.id+'?'+params;
    surface.replaceChildren(iframe);
    youtube().then(YT=>{
      if(!iframe.isConnected)return;
      widget=new YT.Player(iframe,{host,events:{
        onReady:({target})=>{
          if(!iframe.isConnected)return;
          player=target;
          if(playing)target.unMute();
          else target.mute();
          captionsOff(target);
          if(target.getPlayerState()===-1)target.playVideo();
        },
        onApiChange:({target})=>captionsOff(target),
        onStateChange:({target,data})=>{
          if(!iframe.isConnected||target!==player)return;
          if(data===1){
            surface.closest('.tv-set').classList.remove('blocked');
            captionsOff(target);
          }
          if(data===0)nextChannel();
        },
        onAutoplayBlocked:()=>{
          if(iframe.isConnected)surface.closest('.tv-set').classList.add('blocked');
        }
      }});
    }).catch(()=>{}); // Direct iframe playback still works if the API script is blocked.
  }
  function tuneIn(){
    const surface=work.querySelector('.video-surface');
    work.querySelector('.tv-set').classList.remove('blocked');
    captionDefault=true;
    if(!playing&&clips.includes(current.id)){
      surface.style.backgroundImage='';
      preview();
      return;
    }
    surface.style.backgroundImage='url("https://i.ytimg.com/vi/'+current.id+'/hqdefault.jpg")';
    if(player){
      surface.querySelector('iframe').title=current.title;
      if(!playing)player.mute();
      player.loadVideoById(current.id);
    }else mount();
  }
  function dispose(){
    resetPlayer();
    current=null;
    if(playing)leave();
  }

  function update(){
    desk.classList.toggle('watching',playing);
    back.setAttribute('aria-label',playing?'Voltar à sala':'Voltar à mesa');
    back.querySelector('span').textContent=playing?'Voltar à sala':'Voltar à mesa';
    bar.textContent=playing?current.title:'TV VitaleGeo';
    const power=work.querySelector('.power');
    power.innerHTML=icon(playing?'stop':'play')+'<span>'+(playing?'Sair':'Assistir')+'</span>';
    power.title=playing?'Voltar à sala':'Assistir em tela cheia';
    power.setAttribute('aria-label',power.title);
  }
  function toggle(){
    if(playing){leave();return}
    playing=true;
    if(player){
      player.unMute();
      player.playVideo();
    }else mount(film?.currentTime||0);
    if(!document.fullscreenElement&&document.fullscreenEnabled){
      ownsFullscreen=true;
      desk.requestFullscreen().catch(()=>{ownsFullscreen=false});
    }
    update();
    work.querySelector('.power').focus({preventScroll:true})
  }
  function leave(){
    if(!playing)return false;
    playing=false;
    if(current&&clips.includes(current.id))preview(player?.getCurrentTime()||0);
    else if(player){
      player.mute();
      captionDefault=true;
      captionsOff(player);
    }else if(current)mount();
    if(ownsFullscreen&&document.fullscreenElement===desk)document.exitFullscreen().catch(()=>{});
    ownsFullscreen=false;
    update();work.querySelector('.power').focus({preventScroll:true});
    return true
  }
  document.addEventListener('fullscreenchange',()=>{
    if(ownsFullscreen&&!document.fullscreenElement){ownsFullscreen=false;leave()}
  });
  return {face,toggle,leave,dispose,get playing(){return playing}}
}
