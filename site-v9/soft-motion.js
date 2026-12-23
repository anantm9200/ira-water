/* Light scroll reveals; never intercepts or changes existing V9 interaction logic. */
(() => {
  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const nodes=[...document.querySelectorAll('.sec .head, .sec .ico-badge, .sec .lede, .sec figure')].filter(el=>!el.classList.contains('rv') && !el.closest('.sheet') && !el.closest('.cover'));
  const observer=new IntersectionObserver(entries=>{
    for(const e of entries){
      if(!e.isIntersecting)continue;
      e.target.classList.remove('ira-pending');
      e.target.classList.add('ira-visible');
      observer.unobserve(e.target);
    }
  },{threshold:0.06,rootMargin:'0px 0px -24px 0px'});
  for(const el of nodes){
    el.classList.add('ira-soft');
    if(el.getBoundingClientRect().top > window.innerHeight * 0.93){
      el.classList.add('ira-pending');
      observer.observe(el);
    }else el.classList.add('ira-visible');
  }
})();
