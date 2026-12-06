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
  const gear=document.getElementById('settings');
  if(gear)gear.addEventListener('click',()=>{const o=gear.parentElement.classList.toggle('open');gear.setAttribute('aria-expanded',o);});
  // tapping anywhere else closes the settings again
  if(gear)document.addEventListener('click',e=>{if(!e.target.closest('.rail')){gear.parentElement.classList.remove('open');gear.setAttribute('aria-expanded','false')}});

  // header settles into a quiet bar once the hero is passed
  const head=document.querySelector('header'),hero=document.querySelector('.hero, .photo-hero');
  const io=new IntersectionObserver(([e])=>head.classList.toggle('settled',!e.isIntersecting),{rootMargin:'-64px 0px 0px 0px'});
  if(hero)io.observe(hero);

  // map of the spots people report most (approximate positions)
  if(window.L&&document.querySelector('#map.home-map')){
    const m=L.map(document.querySelector('#map.home-map'),{scrollWheelZoom:false}).setView([51.0555,3.7215],14);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; OpenStreetMap contributors'}).addTo(m).once('tileerror',()=>{const p=document.createElement('p');p.className='map-note';p.textContent=nl?'De kaartachtergrond kon niet laden. De punten tonen de plekken.':'The map background couldn\'t load. The dots show the spots.';m.getContainer().after(p)});
    [['Graslei',51.0545,3.7210],['Korenlei',51.0548,3.7200],['Gravensteen',51.0572,3.7208],['Lieve',51.0585,3.7175],['Coupure',51.0510,3.7135],['Portus Ganda',51.0553,3.7335]]
      .forEach(([t,la,lo])=>L.circleMarker([la,lo],{radius:7,color:'oklch(0.27 0.04 255)',weight:2,fillColor:'oklch(0.60 0.08 125)',fillOpacity:.9}).addTo(m).bindTooltip(t));
  }

  const still=matchMedia('(prefers-reduced-motion: reduce)').matches||root.dataset.calm==='on';
  const fine=matchMedia('(pointer: fine)').matches;

  if(!still && window.gsap && window.ScrollTrigger){
    gsap.registerPlugin(ScrollTrigger);
    // native scrolling; in-page links glide via CSS scroll-behavior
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
    // reveals play on entry and reset once the element drops back below the screen, so they replay; no per-frame scrubbing
    gsap.utils.toArray('.rows li').forEach(li=>gsap.from(li,{x:120,opacity:0,duration:.8,ease,scrollTrigger:{trigger:li,start:'top 88%',toggleActions:'play none none reset'}}));
    // specimen plates drop into the notebook
    gsap.utils.toArray('.specimens .plate, .cards > .card').forEach((pl,i)=>gsap.from(pl,{y:120,rotation:i%2?9:-7,opacity:0,duration:.9,ease:'back.out(1.3)',scrollTrigger:{trigger:pl,start:'top 92%',toggleActions:'play none none reset'}}));
    // section headings rise into place
    gsap.utils.toArray('section h2').forEach(h=>gsap.from(h,{y:40,opacity:0,duration:.7,ease,scrollTrigger:{trigger:h,start:'top 90%',toggleActions:'play none none reset'}}));
  }

  // magnetic primary button: a small pull toward the pointer, mouse only
  if(!still && fine){
    document.querySelectorAll('main .btn.primary').forEach(el=>{
      el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.3}px)`});
      el.addEventListener('pointerleave',()=>{el.style.transform=''});
    });
  }
}
