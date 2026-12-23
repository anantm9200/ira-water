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


/* Contact shortcuts stay separate from the original V9 header markup. */
(() => {
  const bar=document.querySelector('#hdr .bar');
  if(!bar || bar.querySelector('.ira-header-contacts')) return;
  const phone='+91 777 606 3331', email='info@irawater.com';
  const links=[
    {href:'tel:+917776063331',text:phone,name:'Call Ira Water',svg:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.35 1.9.66 2.81a2 2 0 0 1-.45 2.11L8.05 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.31 1.85.53 2.81.66A2 2 0 0 1 22 16.92z"/>'},
    {href:'mailto:info@irawater.com',text:email,name:'Email Ira Water',svg:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'}
  ];
  const group=document.createElement('div');
  group.className='ira-header-contacts';
  group.setAttribute('aria-label','Contact Ira Water');
  for(const info of links){
    const a=document.createElement('a');
    a.href=info.href;a.setAttribute('aria-label',info.name+': '+info.text);a.title=info.text;
    a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+info.svg+'</svg><span class="ira-contact-label"></span>';
    a.querySelector('.ira-contact-label').textContent=info.text;
    group.appendChild(a);
  }
  const menuBtn=bar.querySelector('.menu-btn');
  if(menuBtn)bar.insertBefore(group,menuBtn);else bar.appendChild(group);
  const mobile=document.querySelector('.sheet .foot-s');
  if(mobile){
    const contact=document.createElement('div');contact.className='ira-menu-contacts';
    contact.setAttribute('aria-label','Contact Ira Water');
    for(const info of links){
      const a=document.createElement('a');a.href=info.href;a.textContent=info.text;
      contact.appendChild(a);
    }
    mobile.prepend(contact);
  }
})();
