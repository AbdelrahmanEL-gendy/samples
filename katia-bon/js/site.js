(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* ---------- language (persists across pages) ---------- */
  var tEls = document.querySelectorAll('[data-es]');
  tEls.forEach(function(el){ el.dataset.en = el.innerHTML; });
  var btns = document.querySelectorAll('.lang button');
  function setLang(l){
    tEls.forEach(function(el){ el.innerHTML = l === 'es' ? el.dataset.es : el.dataset.en; });
    document.querySelectorAll('[data-ph-es]').forEach(function(el){
      if(!el.dataset.phEn) el.dataset.phEn = el.getAttribute('placeholder')||'';
      el.setAttribute('placeholder', l==='es'?el.dataset.phEs:el.dataset.phEn);
    });
    root.lang = l;
    btns.forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.lang === l ? 'true' : 'false'); });
    try{ localStorage.setItem('kb-lang', l); }catch(e){}
    document.dispatchEvent(new CustomEvent('langchange',{detail:l}));
  }
  btns.forEach(function(b){ b.addEventListener('click', function(){ setLang(b.dataset.lang); }); });
  window.KB = { lang: function(){ return root.lang === 'es' ? 'es' : 'en'; }, setLang: setLang };
  var saved = null; try{ saved = localStorage.getItem('kb-lang'); }catch(e){}
  if(saved === 'es') setLang('es');

  /* ---------- nav + menu ---------- */
  var nav = document.getElementById('nav');
  var hero = document.querySelector('.hero');
  function onScroll(){
    if(hero && nav) nav.classList.toggle('solid', window.scrollY > window.innerHeight * .6);
  }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  var burger = document.getElementById('burger'), mm = document.getElementById('mmenu');
  if(burger){
    burger.addEventListener('click', function(){
      var open = mm.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    mm.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ mm.classList.remove('open'); burger.setAttribute('aria-expanded', false); }); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && mm.classList.contains('open')){ mm.classList.remove('open'); burger.setAttribute('aria-expanded', false); burger.focus(); } });
  }

  /* ---------- forms (demo, no backend) ---------- */
  document.querySelectorAll('form.lead-form').forEach(function(f){
    var ok = f.querySelector('.ok');
    f.addEventListener('submit', function(e){
      e.preventDefault();
      var n = f.querySelector('[name=name]'), em = f.querySelector('[name=email]');
      var es = KB.lang() === 'es';
      ok.classList.add('show');
      if(!n.value.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em.value)){
        ok.style.color = '#9a3b26';
        ok.textContent = es ? 'Por favor escribe tu nombre y un correo válido para que Katia pueda responderte.' : 'Please add your name and a valid email so Katia can reply.';
        (!n.value.trim() ? n : em).focus();
        return;
      }
      ok.style.color = '';
      ok.textContent = es ? 'Gracias, ' + n.value.trim() + '. Katia te contactará pronto.' : 'Thank you, ' + n.value.trim() + '. Katia will be in touch soon.';
      f.reset();
    });
  });

  /* ---------- hero search -> search page ---------- */
  var hs = document.getElementById('hsearch');
  if(hs){ hs.addEventListener('submit', function(e){
    e.preventDefault();
    var p = new URLSearchParams(new FormData(hs));
    location.href = 'search.html?' + p.toString();
  }); }

  /* ---------- neighborhoods index (hover + scroll) ---------- */
  var items = document.querySelectorAll('.hx-item');
  var imgs = document.querySelectorAll('.hx-stage img');
  var cap = document.querySelector('.hx-stage .cap');
  function act(i){
    items.forEach(function(it,j){ it.classList.toggle('on', i===j); });
    imgs.forEach(function(im,j){ im.classList.toggle('on', i===j); });
    if(cap && items[i]) cap.textContent = items[i].querySelector('.nm').firstChild.textContent.trim();
  }
  if(items.length){
    act(0);
    items.forEach(function(it,i){
      it.addEventListener('mouseenter', function(){ act(i); });
      it.querySelector('a').addEventListener('focus', function(){ act(i); });
    });
  }

  /* ---------- motion: Lenis + GSAP ---------- */
  if(reduce || !window.gsap){ document.documentElement.classList.add('no-motion'); return; }
  var gsap = window.gsap; gsap.registerPlugin(window.ScrollTrigger);
  var ST = window.ScrollTrigger;
  var lenis = null;
  if(window.Lenis){
    lenis = new Lenis({ duration: 1.15, easing: function(t){ return Math.min(1, 1.001 - Math.pow(2, -10 * t)); } });
    lenis.on('scroll', ST.update);
    gsap.ticker.add(function(t){ lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(function(a){
      a.addEventListener('click', function(e){
        var id = a.getAttribute('href'); if(id.length < 2) return;
        var t = document.querySelector(id); if(!t) return;
        e.preventDefault(); lenis.scrollTo(t, { offset: id === '#top' ? 0 : -70 });
      });
    });
  }
  var EXPO = 'expo.out';

  /* hero: the bay opens like a window, lines rise */
  var hbg = document.querySelector('.hero .bg');
  if(hbg){
    var tl = gsap.timeline({ defaults:{ ease: EXPO } });
    tl.fromTo(hbg, { clipPath:'inset(18% 26% 18% 26%)' }, { clipPath:'inset(0% 0% 0% 0%)', duration: 1.8 })
      .from(hbg.querySelector('video, .poster'), { scale: 1.25, duration: 2.2 }, 0)
      .from('.hero h1 .ln > span', { yPercent: 110, duration: 1.2, stagger: .12 }, .55)
      .from('.hero .reveal-after', { opacity: 0, y: 16, duration: 1, stagger: .08 }, 1.0)
      .from('.nav', { opacity: 0, y: -12, duration: 1 }, .9);
    gsap.to(hbg, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* headings: wipe up from a mask */
  gsap.utils.toArray('[data-rv="head"]').forEach(function(h){
    gsap.from(h, { clipPath:'inset(0 0 100% 0)', y: 40, duration: 1.2, ease: EXPO, scrollTrigger: { trigger: h, start: 'top 88%' } });
  });
  /* body copy: soft focus pull */
  gsap.utils.toArray('[data-rv="text"]').forEach(function(t){
    gsap.from(t, { opacity: 0, filter: 'blur(6px)', y: 14, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: t, start: 'top 90%' } });
  });
  /* images: open from inset, settle scale */
  gsap.utils.toArray('[data-rv="img"]').forEach(function(w){
    var im = w.querySelector('img');
    gsap.fromTo(w, { clipPath: 'inset(10% 8% 10% 8%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: EXPO, scrollTrigger: { trigger: w, start: 'top 85%' } });
    if(im) gsap.fromTo(im, { scale: 1.18 }, { scale: 1, duration: 1.8, ease: EXPO, scrollTrigger: { trigger: w, start: 'top 85%' } });
  });
  /* lists: sibling stagger, capped */
  gsap.utils.toArray('[data-rv="list"]').forEach(function(l){
    gsap.from(l.children, { opacity: 0, y: 26, duration: .9, ease: 'power3.out', stagger: { each: .08, amount: .4 }, scrollTrigger: { trigger: l, start: 'top 85%' } });
  });
  /* parallax */
  gsap.utils.toArray('[data-speed]').forEach(function(el){
    var s = parseFloat(el.dataset.speed);
    gsap.fromTo(el, { yPercent: -s }, { yPercent: s, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  /* portrait ring draws in */
  var ring = document.querySelector('.portrait .ring');
  if(ring){ gsap.from(ring, { scale: .86, opacity: 0, rotate: -8, duration: 1.6, ease: EXPO, scrollTrigger: { trigger: ring, start: 'top 85%' } }); }
  /* counters */
  gsap.utils.toArray('[data-count]').forEach(function(el){
    var end = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1]||'').length, o = { v: 0 };
    gsap.to(o, { v: end, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: function(){ el.textContent = o.v.toFixed(dec); } });
  });
  /* neighborhoods: scroll drives the active name on desktop */
  if(items.length && window.matchMedia('(min-width: 861px)').matches){
    items.forEach(function(it,i){
      ST.create({ trigger: it, start: 'top 55%', end: 'bottom 55%', onToggle: function(self){ if(self.isActive) act(i); } });
    });
  }
  /* reading progress on sub pages */
  var prog = document.querySelector('.prog');
  if(prog){ gsap.to(prog, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } }); }

  document.addEventListener('langchange', function(){ ST.refresh(); });
  window.addEventListener('load', function(){ ST.refresh(); });
})();

/* Visit tracker (our own Google Sheet). Links carry ?v=<name>; visit once with ?me=1 to exclude yourself. */
(function(){
  var TRACK_URL = 'https://script.google.com/macros/s/AKfycbwY296a7gVMu6rvEfMz94zhsczInNLlhnh0RkESPBY0zXySVPY7eDPb7AjRW1qtUWOZkw/exec';
  if(!TRACK_URL) return;
  var q = new URLSearchParams(location.search), ls = window.localStorage;
  try{
    if(q.get('me') === '1') ls.setItem('kb-me','1');
    if(q.get('me') === '0') ls.removeItem('kb-me');
    if(q.get('v')) ls.setItem('kb-who', q.get('v').slice(0,60));
    if(ls.getItem('kb-me') === '1') return;
  }catch(e){}
  var who = 'unknown'; try{ who = ls.getItem('kb-who') || 'unknown'; }catch(e){}
  var page = location.pathname.split('/').pop() || 'index.html';
  function send(ev, secs){
    var p = new URLSearchParams({ who: who, site: 'katia-bon', page: page + location.hash, ev: ev,
      lang: (window.KB && KB.lang) ? KB.lang() : '', scr: screen.width + 'x' + screen.height,
      ref: ev === 'view' ? document.referrer : '' });
    if(secs) p.set('secs', secs);
    try{ fetch(TRACK_URL + '?' + p.toString(), { mode: 'no-cors', keepalive: true }); }catch(e){}
  }
  var shown = Date.now(), visible = 0, sent = false;
  document.addEventListener('visibilitychange', function(){
    if(document.visibilityState === 'hidden'){ visible += Date.now() - shown; if(!sent){ sent = true; send('leave', Math.round(visible/1000)); } }
    else { shown = Date.now(); sent = false; }
  });
  window.addEventListener('pagehide', function(){
    if(!sent){ if(document.visibilityState !== 'hidden') visible += Date.now() - shown; sent = true; send('leave', Math.round(visible/1000)); }
  });
  send('view');
})();
