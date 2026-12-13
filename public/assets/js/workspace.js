(() => {
  // Render help in the top layer, outside map panes and clipped game stages.
  const game = document.body.dataset.atlas === 'jogos';
  const help = document.querySelector('.hover-info-container');
  const panel = help?.querySelector('.hover-info-popover');
  const button = help?.querySelector('button.hover-info-trigger');
  if (panel && button && 'showPopover' in panel) {
    let timer, pinned=false, dismissed=false;
    panel.id ||= 'atlas-help';
    panel.popover='manual';
    panel.tabIndex=-1;
    button.setAttribute('aria-controls',panel.id);
    button.setAttribute('aria-expanded','false');
    const closeBtn = document.createElement('button');
    closeBtn.type='button';
    closeBtn.className='close-help';
    closeBtn.textContent='×';
    closeBtn.setAttribute('aria-label','Fechar ajuda');
    panel.prepend(closeBtn);
    function position() {
      if (!panel.matches(':popover-open')) return;
      const rect=button.getBoundingClientRect();
      const left=Math.max(12,Math.min(rect.right-panel.offsetWidth,innerWidth-panel.offsetWidth-12));
      const below=rect.bottom+10;
      const y=below+panel.offsetHeight<innerHeight-12 ? below : rect.top-panel.offsetHeight-10;
      panel.style.left=left+'px';
      panel.style.top=Math.max(12,Math.min(innerHeight-panel.offsetHeight-12,y))+'px';
    }
    function open(){
      clearTimeout(timer);
      if(dismissed) return;
      if(!panel.matches(':popover-open')) panel.showPopover();
      button.setAttribute('aria-expanded','true');
      position();
    }
    function close(restore=false){
      clearTimeout(timer);
      pinned=false;
      dismissed=true;
      if(panel.matches(':popover-open')) panel.hidePopover();
      button.setAttribute('aria-expanded','false');
      if(restore) button.focus({preventScroll:true});
    }
    help.addEventListener('pointerenter',e=>{
      if(e.pointerType==='mouse'){ dismissed=false; open(); }
    });
    help.addEventListener('pointerleave',()=>{
      if(!pinned) timer=setTimeout(()=>close(),220);
    });
    panel.addEventListener('pointerenter',()=>clearTimeout(timer));
    button.addEventListener('focus',()=>{if(button.matches(':focus-visible'))open()});
    button.addEventListener('blur',()=>{dismissed=false});
    button.addEventListener('click',e=>{
      e.stopImmediatePropagation();
      if(pinned) return close();
      pinned=true; dismissed=false; open();
      if(e.detail===0) panel.focus();
    },true);
    closeBtn.addEventListener('click',()=>close(true));
    document.addEventListener('pointerdown',e=>{if(panel.matches(':popover-open') && !help.contains(e.target)) close()});
    document.addEventListener('focusin',e=>{if(panel.matches(':popover-open') && !help.contains(e.target)) close()});
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape' && panel.matches(':popover-open')) {e.stopPropagation(); close(true)}
    },true);
    window.addEventListener('resize',position);
    window.addEventListener('scroll',position,{passive:true});
    if(game){
      // Keep live values and their IDs so existing game logic can update them.
      const record=document.querySelector('#record-display');
      const streak=document.querySelector('#daily-streak-pill');
      if(record || streak){
        const stats=document.createElement('div');
        stats.className='atlas-stats';
        if(record){
          const separator=record.previousElementSibling;
          if(separator?.textContent.trim()==='|') separator.hidden=true;
          stats.append(record);
        }
        if(streak) stats.append(streak);
        panel.append(stats);
      }
    }
  }

  function fold(element,title){
    if (!element || element.closest('details')) return;
    const details=document.createElement('details');
    details.className='atlas-fold';
    const summary=document.createElement('summary');
    summary.textContent=title;
    element.before(details);
    details.append(summary,element);
  }
  if(game){
    // On narrow displays, one native selector replaces the repeated mode row.
    const modes = Array.from(document.querySelectorAll('#stage-active [id^="mode-btn-"]'));
    const row = modes[0]?.parentElement;
    if (row && modes.length > 1 && modes.length === row.children.length && modes.every(b=>b.parentElement===row)) {
      const picker = document.createElement('select');
      picker.className='mode-picker';
      picker.setAttribute('aria-label','Modo de jogo');
      modes.forEach(b=>picker.add(new Option(b.textContent.trim(),b.id)));
      const sync = () => {
        const active=modes.find(b=>b.classList.contains('text-white'));
        if(active) picker.value=active.id;
      };
      picker.addEventListener('change',()=>document.getElementById(picker.value).click());
      row.before(picker);
      row.classList.add('mode-buttons');
      new MutationObserver(sync).observe(row,{subtree:true,attributes:true,attributeFilter:['class']});
      sync();
    }
    fold(document.querySelector('#country-capital')?.closest('.grid.border-t'),'Dados do país');
    fold(document.querySelector('#territory-name')?.closest('.justify-between')?.querySelector('.grid.border-t'),'Dados do território');
  } else {
    const header=document.querySelector('main header:has(h1)');
    const examples=document.querySelector('main .preset-btn')?.parentElement;
    if(examples && examples.querySelectorAll('.preset-btn').length>4 && !examples.querySelector('input,select')){
      fold(examples,'Exemplos prontos');
    }
    const summary=header?.querySelector('h1 + p');
    if(summary && panel && summary.textContent.trim().length>95 && !summary.id) {
      panel.querySelector('h4')?.after(summary);
    }
    document.querySelectorAll('main section[aria-label]').forEach(section=>{
      const title=section.getAttribute('aria-label');
      if (/^(Metodologia|Composição da nova nação|Ranking |Tabela |Diretório |Catálogo |Detalhamento de destinos|Comparativo completo|Distribuição das raízes|Histórico |Dados técnicos|Curiosidades|Perguntas frequentes)/i.test(title) && !section.querySelector('canvas,.leaflet-container,svg[id]')) fold(section,title);
    });
  }
})();
