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
  const phone='+91 777 606 3322', email='info@irawater.com';
  const links=[
    {href:'tel:+917776063322',text:phone,name:'Call Ira Water',svg:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.35 1.9.66 2.81a2 2 0 0 1-.45 2.11L8.05 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.31 1.85.53 2.81.66A2 2 0 0 1 22 16.92z"/>'},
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

/* Keep the existing cover as slide one; use curated water-sector
   stock photography for all subsequent slides. Horizontal movement only. */
(() => {
 const cover=document.querySelector('.cover');
 const first=document.getElementById('photo');
 if(!cover||!first||cover.querySelector('.ira-hero-track'))return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 if(reduced.matches)return;
 const photos=[
   {src:'https://images.unsplash.com/photo-1533163238111-4a7ced54f2e4?auto=format&fit=crop&w=2400&q=84',alt:'Aerial view of water treatment tanks',position:'center'},
   {src:'https://images.unsplash.com/photo-1761201509055-30c04b68901c?auto=format&fit=crop&w=2400&q=84',alt:'Water conservation reservoir in a green landscape',position:'center'},
   {src:'https://images.unsplash.com/photo-1774789599304-cca1e1ffbb95?auto=format&fit=crop&w=2400&q=84',alt:'Water treatment infrastructure in open fields',position:'center'}
 ];
 const track=document.createElement('div');track.className='ira-hero-track';
 first.parentElement.insertBefore(track,first);
 const original=document.createElement('div');original.className='ira-hero-frame is-current';
 track.appendChild(original);original.appendChild(first);
 const frames=[original];
 for(const data of photos){
   const frame=document.createElement('div');frame.className='ira-hero-frame';
   const img=document.createElement('img');
   img.alt='';img.setAttribute('aria-hidden','true');img.decoding='async';img.loading='eager';
   img.style.objectPosition=data.position;
   img.src=data.src;
   frame.appendChild(img);track.appendChild(frame);frames.push(frame);
 }
 let current=0,locked=false;
 function advance(){
   if(locked||document.hidden||reduced.matches)return;
   const upcoming=(current+1)%frames.length;
   const from=frames[current],to=frames[upcoming];
   locked=true;
   to.style.transition='none';
   to.classList.remove('is-current','is-left');
   void to.offsetWidth;
   to.style.transition='';
   requestAnimationFrame(()=>{
     from.classList.remove('is-current');from.classList.add('is-left');
     to.classList.add('is-current');
     window.setTimeout(()=>{
       from.classList.remove('is-left');
       from.style.transition='none';
       void from.offsetWidth;
       from.style.transition='';
       current=upcoming;locked=false;
     },1270);
   });
 }
 let timer=window.setInterval(advance,7000);
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){window.clearInterval(timer);timer=null;}
  else if(!timer)timer=window.setInterval(advance,7000);
 });
})();

/* Use quality stock imagery for decorative homepage photography only.
   Actual award ceremonies and before/after project evidence are left intact. */
(() => {
 const urls=[
  'https://images.unsplash.com/photo-1774789599304-cca1e1ffbb95?auto=format&fit=crop&w=1500&q=82',
  'https://images.unsplash.com/photo-1533163238111-4a7ced54f2e4?auto=format&fit=crop&w=1500&q=82',
  'https://images.unsplash.com/photo-1761201509055-30c04b68901c?auto=format&fit=crop&w=1500&q=82'
 ];
 const decorative=[...document.querySelectorAll('#services .fcard img, #how .side figure img')];
 decorative.forEach((img,i)=>{
  const url=urls[i%urls.length];
  if(img.src===url)return;
  img.src=url;img.removeAttribute('srcset');img.loading='lazy';
  img.alt=['Water treatment infrastructure','Water management facility','Water reservoir landscape'][i%3]+' — illustrative stock photo';
 });
})();
/* Mark header scrolled to keep logo, nav and contact shortcuts aligned. */
(() => {
 const hdr=document.getElementById('hdr');if(!hdr)return;
 const update=()=>hdr.classList.toggle('ira-scrolled',window.scrollY>140);
 window.addEventListener('scroll',update,{passive:true});update();
})();
