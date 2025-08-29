(function(){
  // Intersection Observer for reveal animations
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const el = entry.target;
        const delay = el.dataset.delay || 0;
        setTimeout(()=>el.classList.add('in-view'), delay);
        io.unobserve(el);
      }
    });
  }, {threshold: .12});
  els.forEach(el=>io.observe(el));

  // Smooth scroll for anchors with data-scroll
  document.querySelectorAll('[data-scroll], [data-scroll-to]').forEach(a=>{
    a.addEventListener('click', e=>{
      const target = a.getAttribute('href')?.startsWith('#') ? a.getAttribute('href') : a.dataset.scrollTo;
      if(target && target.startsWith('#')){
        e.preventDefault();
        document.querySelector(target)?.scrollIntoView({behavior:'smooth'});
      }
    });
  });

  // Navbar active link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar .nav-link').forEach(l=>{
    if(l.getAttribute('href')===path) l.classList.add('active');
  });

  // Form validation (Bootstrap)
  document.querySelectorAll('.needs-validation').forEach(form=>{
    form.addEventListener('submit',e=>{
      if(!form.checkValidity()){
        e.preventDefault(); e.stopPropagation();
      }
      form.classList.add('was-validated');
    }, false);
  });

  // Navbar scroll effect
  const navbar = document.querySelector('.glass-nav');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }
})();
