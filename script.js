const menu=document.querySelector('.menu-btn');
const nav=document.querySelector('#nav');
menu?.setAttribute('aria-expanded','false');
menu?.addEventListener('click',()=>{
  const opened=nav.classList.toggle('open');
  menu.setAttribute('aria-expanded',String(opened));
  menu.setAttribute('aria-label',opened?'Tutup menu':'Buka menu');
});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open');
  menu?.setAttribute('aria-expanded','false');
  menu?.setAttribute('aria-label','Buka menu');
}));
const year=document.querySelector('#year');
if(year) year.textContent=new Date().getFullYear();

const viewer=document.querySelector('#imageViewer');
const viewerImage=viewer?.querySelector('img');
let previouslyFocused=null;
const closeViewer=()=>{
  if(!viewer||!viewerImage)return;
  viewer.classList.remove('open');
  viewer.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
  viewerImage.removeAttribute('src');
  previouslyFocused?.focus();
};
document.querySelectorAll('.cert img').forEach(img=>{
  img.addEventListener('click',()=>{
    if(!viewer||!viewerImage)return;
    previouslyFocused=img;
    viewerImage.src=img.src;
    viewerImage.alt=img.alt||'Pratinjau sertifikat';
    viewer.classList.add('open');
    viewer.setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
    viewer.querySelector('.viewer-close')?.focus();
  });
});
viewer?.querySelector('.viewer-close')?.addEventListener('click',closeViewer);
viewer?.addEventListener('click',event=>{if(event.target===viewer)closeViewer();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&viewer?.classList.contains('open'))closeViewer();});

const sections=[...document.querySelectorAll('main section[id]')];
const navLinks=[...document.querySelectorAll('#nav a[href^="#"]')];
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      navLinks.forEach(link=>{
        const active=link.getAttribute('href')==='#'+entry.target.id;
        if(active)link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
    });
  },{rootMargin:'-30% 0px -60% 0px'});
  sections.forEach(section=>observer.observe(section));
}
