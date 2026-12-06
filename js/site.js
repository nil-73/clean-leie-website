{
  // mobile menu
  const b=document.getElementById('menu'),n=document.getElementById('nav');
  b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  n.addEventListener('click',e=>{if(e.target.closest('a')){n.classList.remove('open');b.setAttribute('aria-expanded','false')}});

  // light/dark mode: follows the device until the visitor picks one, then remembers it
  const root=document.documentElement,modeBtn=document.getElementById('mode'),devDark=matchMedia('(prefers-color-scheme: dark)');
  const isDark=()=>root.dataset.mode?root.dataset.mode==='dark':devDark.matches;
  const nl=root.lang==='nl';
  const showMode=()=>{const d=isDark(),t=d?(nl?'Lichte modus':'Light mode'):(nl?'Donkere modus':'Dark mode');modeBtn.setAttribute('aria-label',t);modeBtn.title=t;modeBtn.setAttribute('aria-pressed',d)};
  if(modeBtn){showMode();devDark.addEventListener('change',showMode);
    modeBtn.addEventListener('click',()=>{root.dataset.mode=isDark()?'light':'dark';try{localStorage.setItem('mode',root.dataset.mode)}catch(e){}showMode()});}

  // other settings: each button flips one data attribute on <html> and is remembered
  document.querySelectorAll('.tool[data-pref]').forEach(btn=>{
    const k=btn.dataset.pref,on=btn.dataset.on,sync=()=>btn.setAttribute('aria-pressed',root.dataset[k]===on);
    sync();
    btn.addEventListener('click',()=>{
      if(root.dataset[k]===on)delete root.dataset[k];else root.dataset[k]=on;
      try{root.dataset[k]?localStorage.setItem(k,on):localStorage.removeItem(k)}catch(e){}
      sync();
      if(k==='calm')location.reload(); // motion libraries start once per page load
    });
  });
  const lang=document.getElementById('lang'),soon=document.getElementById('soon');
  if(lang)lang.addEventListener('click',()=>{soon.hidden=!soon.hidden});
  const gear=document.getElementById('settings');
  if(gear)gear.addEventListener('click',()=>{const o=gear.parentElement.classList.toggle('open');gear.setAttribute('aria-expanded',o);if(!o)soon.hidden=true});

  // header settles into a quiet bar once the hero is passed
  const head=document.querySelector('header'),hero=document.querySelector('.hero, .photo-hero');
  const io=new IntersectionObserver(([e])=>head.classList.toggle('settled',!e.isIntersecting),{rootMargin:'-64px 0px 0px 0px'});
  if(hero)io.observe(hero);

  // map of the spots people report most (approximate positions)
  if(window.L&&document.querySelector('#map.home-map')){
    const m=L.map(document.querySelector('#map.home-map'),{scrollWheelZoom:false}).setView([51.0555,3.7215],14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; OpenStreetMap contributors'}).addTo(m);
    [['Graslei',51.0545,3.7210],['Korenlei',51.0548,3.7200],['Gravensteen',51.0572,3.7208],['Lieve',51.0585,3.7175],['Coupure',51.0510,3.7135],['Portus Ganda',51.0553,3.7335]]
      .forEach(([t,la,lo])=>L.circleMarker([la,lo],{radius:7,color:'oklch(0.27 0.04 255)',weight:2,fillColor:'oklch(0.60 0.08 125)',fillOpacity:.9}).addTo(m).bindTooltip(t));
  }

  const still=matchMedia('(prefers-reduced-motion: reduce)').matches||root.dataset.calm==='on';
  const fine=matchMedia('(pointer: fine)').matches;

  if(!still && window.gsap && window.ScrollTrigger){
    gsap.registerPlugin(ScrollTrigger);
    // smooth inertia scrolling, driven by GSAP's ticker
    if(window.Lenis){
      const lenis=new Lenis({lerp:.16,wheelMultiplier:1.05});
      // in-page links glide to their section (Lenis takes over native smooth scroll)
      document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=document.querySelector(a.getAttribute('href'));if(!t)return;e.preventDefault();lenis.scrollTo(t,{offset:-80,duration:1.2});history.pushState(null,'',a.getAttribute('href'))});
      lenis.on('scroll',ScrollTrigger.update);
      gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
    }
    // load-in: hero text rises, the specimen plate drops and settles
    const ease='power3.out';
    if(document.querySelector('.hero')){
    gsap.from('.hero .eyebrow, .hero h1, .hero .lede, .hero .actions',{y:48,opacity:0,duration:.9,ease,stagger:.12});
    gsap.from('.hero .plate',{y:-90,rotation:-7,opacity:0,duration:1.1,ease:'back.out(1.4)',delay:.35});
    // hero parallax and exit
    gsap.to('.hero .plate',{yPercent:-14,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
    gsap.to('.hero > div',{y:-60,opacity:.2,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
    }
    // inner pages: the page title rises in once
    if(document.querySelector('.photo-hero-text'))gsap.from('.photo-hero-text > *',{y:40,opacity:0,duration:.8,ease,stagger:.1});
    // pinned harms: each slides in while the heading stays put
    gsap.utils.toArray('.rows li').forEach(li=>gsap.from(li,{x:'18vw',opacity:.12,ease:'none',scrollTrigger:{trigger:li,start:'top 95%',end:'top 55%',scrub:true}}));
    // specimen plates are pinned up into the notebook
    gsap.utils.toArray('.specimens .plate, .cards > .card').forEach((pl,i)=>gsap.from(pl,{y:160,rotation:i%2?11:-8,opacity:0,ease:'none',scrollTrigger:{trigger:pl,start:'top 100%',end:'top 60%',scrub:true}}));
    // section headings grow into place
    gsap.utils.toArray('section h2').forEach(h=>gsap.from(h,{scale:.82,opacity:.2,transformOrigin:'left center',ease:'none',scrollTrigger:{trigger:h,start:'top 95%',end:'top 65%',scrub:true}}));
  }

  // magnetic primary button: a small pull toward the pointer, mouse only
  if(!still && fine){
    document.querySelectorAll('main .btn.primary').forEach(el=>{
      el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.3}px)`});
      el.addEventListener('pointerleave',()=>{el.style.transform=''});
    });
  }
}
