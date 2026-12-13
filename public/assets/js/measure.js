// Only send the fixed event vocabulary. No queries, answer text or form values.
(() => {
  const key = 'vg:analytics';
  const layer = window.dataLayer = window.dataLayer || [];
  const preference = document.querySelector('[data-measure]');
  const status = document.querySelector('[data-measure-status]');
  let enabled = false;
  try { enabled = localStorage.getItem(key) === 'yes'; } catch {}
  if (preference) {
    preference.checked = enabled;
    preference.addEventListener('change', () => {
      try {
        localStorage.setItem(key, preference.checked ? 'yes' : 'no');
        location.reload();
      } catch {
        preference.checked = enabled;
        status.textContent = 'O navegador bloqueou a gravação desta preferência.';
      }
    });
  }
  if (!enabled) return;
  if (location.hostname === 'www.vitalegeo.com.br' || location.hostname === 'vitalegeo.com.br') {
    layer.push({'gtm.start':Date.now(),event:'gtm.js'});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-K62X299R';
    document.head.append(script);
  }
  const emit = (event, destination = '') => layer.push({event, content_path:location.pathname, destination});
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (a && a.origin === location.origin && a.pathname !== location.pathname) {
      emit('vg_navigate', a.pathname);
    } else if (a && a.hostname === 'www.youtube.com') emit('vg_youtube');
    if (e.target.closest('.share-post')) emit('vg_share_click');
    if (e.target.closest('.hover-info-trigger')) emit('vg_help_click');
  },true);
  const article = document.querySelector('.article-body');
  if (article && 'IntersectionObserver' in window && article.lastElementChild) {
    const observer = new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){
        emit('vg_article_end');
        observer.disconnect();
      }
    });
    observer.observe(article.lastElementChild);
  }
  if (document.body.dataset.atlas) {
    const start = e => {
      if (!e.target.closest('main button,main select,main input,main canvas,main .leaflet-container') || e.target.closest('.hover-info-container')) return;
      emit(document.body.dataset.atlas === 'jogos' ? 'vg_game_interaction' : 'vg_tool_interaction');
      document.removeEventListener('click', start,true);
    };
    document.addEventListener('click',start,true);
  }
})();
