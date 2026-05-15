/* Smooth-scroll fallback for in-page anchors */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const id = a.getAttribute('href');
    if(id.length>1){
      const t = document.querySelector(id);
      if(t){
        e.preventDefault();
        t.scrollIntoView({behavior:'smooth', block:'start'});
      }
    }
  });
});

/* Reveal on scroll */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      en.target.classList.add('in');
      io.unobserve(en.target);
    }
  });
},{ threshold:.15, rootMargin:'0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
