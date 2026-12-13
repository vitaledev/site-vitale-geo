(() => {
  for(const btn of document.querySelectorAll('.pagination-nav-btn')){
    if(!btn.hasAttribute('aria-label'))btn.setAttribute('aria-label',btn.textContent.trim());
  }
  const design=document.documentElement.dataset.design;
  if(design)document.body.dataset.view=design;
  if(location.pathname==='/'&&design==='mesa')return;
  const params=new URLSearchParams(location.search);
  if(params.get('embutido')==='1'&&window.self!==window.top){
    document.body.classList.add('embedded');
    const controls=document.createElement('div');
    controls.className='embedded-settings';
    for(const button of document.querySelectorAll('.floating-pill-nav button')){
      if(/tela cheia|fullscreen/i.test(button.title+' '+button.getAttribute('aria-label')))continue;
      if(!button.getAttribute('aria-label')&&button.title)button.setAttribute('aria-label',button.title);
      controls.append(button)
    }
    const main=document.querySelector('main');
    if(controls.children.length&&main)main.prepend(controls);
    return
  }
  const channel=params.get('canal');
  if(location.pathname==='/videos/'&&/^[a-zA-Z0-9_-]{11}$/.test(channel||'')){
    const player=document.createElement('iframe');player.src='https://www.youtube-nocookie.com/embed/'+channel;
    player.referrerPolicy='strict-origin-when-cross-origin';player.allowFullscreen=true;player.title='VitaleGeo';
    player.style.cssText='width:min(96%,900px);aspect-ratio:16/9;margin:24px auto;display:block;border:none';
    document.querySelector('main')?.prepend(player);
  }
  const mesa=document.body.dataset.view==='mesa';
  const home=document.querySelector('.atlas-logo,.floating-pill-nav a[href="/"],.brand-logo');
  const mount=document.querySelector('.atlas-actions')||home?.parentElement;
  if(!mount)return;
  const switcher=document.createElement('div');
  switcher.className='edition';
  switcher.setAttribute('role','group');
  switcher.setAttribute('aria-label','Visual do site');
  for(const [name,mode] of [['Editorial','editorial'],['Mesa 3D','mesa']]){
    const a=document.createElement('a');
    const destination=new URL(location.href);
    destination.searchParams.set('modo',mode);
    a.href=destination.href;
    if(!mesa&&mode==='mesa'){
      try{
        const last=JSON.parse(sessionStorage.getItem('mesa-origin'));
        if(last?.path===location.pathname&&last.channel===channel&&/^#(artigos|videos|ferramentas|jogos)\/\d+$/.test(last.hash))a.href='/?modo=mesa'+last.hash;
      }catch{}
    }
    a.textContent=name;
    if((mode==='mesa')===mesa){
      a.setAttribute('aria-current','true');
      a.href=location.href;
    }
    switcher.append(a);
  }
  if(mount.classList.contains('atlas-actions'))mount.prepend(switcher);
  else home?.after(switcher);
  if(mesa){
    home?.setAttribute('aria-label','Voltar à mesa');
    home?.setAttribute('title','Voltar à mesa');
    document.querySelectorAll('#primary-links a[href="/"],.floating-pill-nav .hidden a[href="/"]').forEach(a=>a.textContent='Mesa');
  }
})();
