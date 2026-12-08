(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = !!window.gsap;

  /* ---------- Orbit (runs in every mode; static when motion is reduced) ---------- */
  function orbit(){
    var root = document.querySelector('[data-orbit]'); if(!root) return;
    var svg = root.querySelector('.orbit_svg');
    var outer = [].slice.call(root.querySelectorAll('[data-track="outer"] .orbit_node'));
    var inner = [].slice.call(root.querySelectorAll('[data-track="inner"] .orbit_node'));
    var ringO = svg.querySelector('[data-ring="outer"]'), ringI = svg.querySelector('[data-ring="inner"]'), ringC = svg.querySelector('[data-ring="core"]');
    var comet = svg.querySelector('[data-comet]'), beam = svg.querySelector('[data-beam]');
    var core = root.querySelector('[data-core]'), pulse = root.querySelector('.orbit_core-pulse');
    var status = document.querySelector('[data-status]');
    /* comet: a tail of short arc segments, faint to bright, that rotates with its group */
    var TAIL = 14, segs = [];
    for(var q=0;q<TAIL;q++){var c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('class','orbit_comet');c.setAttribute('cx','200');c.setAttribute('cy','200');c.setAttribute('r','176');c.style.opacity=((q+1)/TAIL)*((q+1)/TAIL)*.95;c.style.strokeWidth=(1+1.4*(q+1)/TAIL).toFixed(2);comet.appendChild(c);segs.push(c)}
    var S = {w:0, rO:0, rI:0, aO:0, aI:0, spread:1, mult:1, target:1, boost:0, running:true, active:null};
    var base = function(n){return +n.getAttribute('data-angle') || 0};

    function layout(){
      S.w = root.clientWidth;
      var half = 0; outer.forEach(function(n){half = Math.max(half, n.offsetWidth/2)});
      S.rO = Math.min(S.w*0.44, S.w/2 - half - 4);
      S.rI = S.rO*(S.w < 400 ? 0.58 : 0.63);
      var k = 400/S.w;
      ringO.setAttribute('r', (S.rO*k).toFixed(1));
      ringI.setAttribute('r', (S.rI*k).toFixed(1));
      ringC.setAttribute('r', (core.offsetWidth/2*1.32*k).toFixed(1));
      var C = 2*Math.PI*S.rO*k, seg = C*0.16/TAIL;
      segs.forEach(function(c,q){c.setAttribute('r',(S.rO*k).toFixed(1)); c.style.strokeDasharray=(seg+0.6).toFixed(2)+' '+C.toFixed(1); c.style.strokeDashoffset=(-q*seg).toFixed(2)});
      place();
    }
    function pos(n, a, r){var t=(a+base(n))*Math.PI/180; return {x:Math.cos(t)*r*S.spread, y:Math.sin(t)*r*S.spread}}
    function place(){
      outer.forEach(function(n){var p=pos(n,S.aO,S.rO); n.style.transform='translate3d('+p.x.toFixed(2)+'px,'+p.y.toFixed(2)+'px,0)'});
      inner.forEach(function(n){var p=pos(n,S.aI,S.rI); n.style.transform='translate3d('+p.x.toFixed(2)+'px,'+p.y.toFixed(2)+'px,0)'});
      if(S.active){
        var p = pos(S.active, S.aI, S.rI), k = 400/S.w, len = Math.hypot(p.x,p.y), cr = core.offsetWidth/2 + 4;
        beam.setAttribute('x1', (200 + p.x*k).toFixed(1)); beam.setAttribute('y1', (200 + p.y*k).toFixed(1));
        beam.setAttribute('x2', (200 + p.x/len*cr*k).toFixed(1)); beam.setAttribute('y2', (200 + p.y/len*cr*k).toFixed(1));
      }
    }
    layout();
    var rt; addEventListener('resize', function(){clearTimeout(rt); rt=setTimeout(layout,120)});
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
    if(reduce || !hasGsap) return;

    /* entrance: rings draw, core lands, chips spread out from the core */
    [ringO, ringI, ringC].forEach(function(c){var L = 2*Math.PI*(+c.getAttribute('r')); c.style.strokeDasharray = L; c.style.strokeDashoffset = L});
    S.spread = 0.25;
    gsap.set(outer.concat(inner), {opacity:0}); gsap.set(core, {scale:.6, opacity:0}); gsap.set(comet, {opacity:0});
    var intro = gsap.timeline({paused:true, defaults:{ease:'power3.out'}})
      .to([ringO, ringI, ringC], {strokeDashoffset:0, duration:1.6, stagger:.12, ease:'power2.inOut'}, 0)
      .to(core, {scale:1, opacity:1, duration:.9, ease:'back.out(1.6)'}, .2)
      .to(S, {spread:1, duration:1.6, ease:'expo.out'}, .35)
      .to(outer.concat(inner), {opacity:1, duration:.6, stagger:.05}, .4)
      .to(comet, {opacity:1, duration:.8}, 1)
      .add(function(){ [ringO, ringI, ringC].forEach(function(c){c.style.strokeDasharray='none'}); S.firing = true; }, 1.6);
    ScrollTrigger.create({trigger:root, start:'top 82%', once:true, onEnter:function(){intro.play()}});

    /* continuous motion: one ticker, interruptible speed */
    gsap.to(comet, {rotation:360, svgOrigin:'200 200', duration:9, ease:'none', repeat:-1});
    ScrollTrigger.create({trigger:root, start:'top bottom', end:'bottom top',
      onToggle:function(st){S.running = st.isActive},
      onUpdate:function(st){S.boost = Math.min(Math.abs(st.getVelocity())/500, 5)}});
    var vis = root.closest('.method_visual') || root;
    vis.addEventListener('mouseenter', function(){S.target = .2});
    vis.addEventListener('mouseleave', function(){S.target = 1});
    gsap.ticker.add(function(time, dt){
      if(!S.running) return;
      var s = Math.min(dt, 50)/1000;
      S.mult += (S.target - S.mult)*0.06;
      S.boost *= 0.93;
      var m = S.mult*(1 + S.boost);
      S.aO += 6*s*m;      /* 60 s per turn */
      S.aI -= 9*s*m;      /* 40 s per turn, opposite way */
      place();
    });

    /* detection beat: a signal chip lights, a beam runs into Ursa, the core answers */
    var labels = ['Reading 4,088,243 filings', 'Cross-checking against six checks'];
    var i = 0;
    function fire(){
      if(!S.running || !S.firing){ gsap.delayedCall(1, fire); return; }
      var n = inner[i++ % inner.length];
      S.active = n; place();
      var L = Math.hypot(beam.x2.baseVal.value - beam.x1.baseVal.value, beam.y2.baseVal.value - beam.y1.baseVal.value);
      n.classList.add('is-active');
      if(status) swap('Contradiction check: ' + n.textContent.trim().toLowerCase());
      gsap.timeline({onComplete:function(){ n.classList.remove('is-active'); S.active = null; if(status) swap(labels[i % 2]); gsap.delayedCall(1.4, fire); }})
        .set(beam, {opacity:1, strokeDasharray:L, strokeDashoffset:L})
        .to(beam, {strokeDashoffset:0, duration:.55, ease:'power2.in'})
        .fromTo(pulse, {scale:1, opacity:.9}, {scale:1.9, opacity:0, duration:.9, ease:'power2.out'})
        .fromTo(core, {scale:1.06}, {scale:1, duration:.5, ease:'power2.out'}, '<')
        .to(beam, {opacity:0, duration:.5}, '+=.5');
    }
    function swap(t){ gsap.to(status, {opacity:0, duration:.2, onComplete:function(){status.textContent = t; gsap.to(status, {opacity:1, duration:.3})}}); }
    gsap.delayedCall(2.2, fire);
  }

  if(!hasGsap){ orbit(); return; }
  gsap.registerPlugin(ScrollTrigger);
  if(reduce){ orbit(); return; }
  document.documentElement.classList.add('js-motion');

  /* ---------- Hero ---------- */
  var h = document.querySelector('[data-split]');
  if(h) h.innerHTML = h.textContent.trim().split(/\s+/).map(function(w){return '<span class="hero_word">'+w+'</span>'}).join(' ');
  var fmt = function(n){return Math.round(n).toLocaleString('en-US')};
  function count(el, d){var t = +el.getAttribute('data-count'), o = {v:0}; gsap.to(o, {v:t, duration:d||1.6, ease:'power2.out', onUpdate:function(){el.textContent = fmt(o.v)}})}
  function prep(p){var L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L}
  document.querySelectorAll('[data-chart] [data-line], [data-nhh] [data-line]').forEach(prep);

  gsap.timeline({defaults:{ease:'power3.out'}})
    .from('.navbar_bar', {y:-20, opacity:0, duration:.6})
    .to('[data-hero]', {opacity:1, y:0, duration:.6, stagger:.12}, '-=.3')
    .from('.hero_word', {yPercent:60, opacity:0, duration:.8, stagger:.05}, .35)
    .from('[data-frame]', {y:80, opacity:0, rotateX:18, duration:1.2, ease:'power2.out'}, '-=.35')
    .add(function(){document.querySelectorAll('.terminal_kpi-value').forEach(function(b){count(b, 1.4)})}, '-=.6')
    .to('[data-chart] [data-line]', {strokeDashoffset:0, duration:1.4, stagger:.15, ease:'power2.inOut'}, '-=.5')
    .from('[data-chart] [data-area]', {opacity:0, duration:.8}, '-=.8')
    .from('[data-chart] [data-dot]', {scale:0, transformOrigin:'center', duration:.3, stagger:.1}, '-=.2')
    .from('[data-flag]', {opacity:0, y:8, duration:.4})
    .from('.terminal_feed-row', {opacity:0, x:12, duration:.35, stagger:.07}, '-=.6')
    .from('.terminal_track-fill', {scaleX:0, duration:.9, stagger:.06, ease:'power2.out'}, '-=.5');
  gsap.to('[data-frame]', {rotateX:-6, scale:.97, ease:'none', scrollTrigger:{trigger:'.hero_stage', start:'top 20%', end:'bottom top', scrub:true}});
  var mq = document.querySelector('.marquee_list'); if(mq) mq.innerHTML += mq.innerHTML;
  gsap.to('.marquee_list', {xPercent:-50, duration:38, ease:'none', repeat:-1});

  var tk = document.querySelector('[data-tick]'), n = 228;
  if(tk) setInterval(function(){n++; tk.textContent = n; gsap.fromTo(tk, {color:'#46b98c'}, {color:'#c4c3bd', duration:1.2})}, 6500);

  /* ---------- Method ---------- */
  orbit();
  var steps = gsap.utils.toArray('[data-step]');
  if(steps.length){
    gsap.set(steps, {opacity:.45});
    var st = gsap.timeline({defaults:{ease:'none', duration:.3}, scrollTrigger:{trigger:'.method_component', start:'top 70%', end:'bottom 55%', scrub:.8}});
    steps.forEach(function(s, k){
      st.to(s, {opacity:1, borderColor:'rgba(214,178,90,.55)'}, k);
      if(k < steps.length - 1) st.to(s, {opacity:.6, borderColor:'#232830'}, k + .9);
    });
  }

  /* ---------- Reveals ---------- */
  var rvs = gsap.utils.toArray('[data-animate]');
  gsap.set(rvs, {opacity:0, y:48});
  ScrollTrigger.batch(rvs, {start:'top 90%', once:true, onEnter:function(b){gsap.to(b, {opacity:1, y:0, duration:1.1, ease:'power3.out', stagger:.12, overwrite:true})}});

  gsap.from('.rules_bar-fill', {scaleX:0, duration:1, stagger:.12, ease:'power2.out', scrollTrigger:{trigger:'.rules_bars', start:'top 85%', once:true}});
  gsap.from('.rules_check-item', {opacity:0, x:-8, duration:.4, stagger:.08, scrollTrigger:{trigger:'.rules_checklist', start:'top 85%', once:true}});
  document.querySelectorAll('.stats_number').forEach(function(b){ScrollTrigger.create({trigger:b, start:'top 90%', once:true, onEnter:function(){count(b, 1.8)}})});
  gsap.to('[data-nhh] [data-line]', {strokeDashoffset:0, duration:2, ease:'power2.inOut', scrollTrigger:{trigger:'[data-nhh]', start:'top 80%', once:true}});
  gsap.from('[data-nhh] [data-marker]', {opacity:0, duration:.5, delay:1.1, scrollTrigger:{trigger:'[data-nhh]', start:'top 80%', once:true}});
  gsap.from('.record_event', {opacity:0, y:10, duration:.4, stagger:.08, scrollTrigger:{trigger:'.record_timeline', start:'top 90%', once:true}});
  document.querySelectorAll('.files_spark path').forEach(function(p){prep(p); gsap.to(p, {strokeDashoffset:0, duration:1.2, ease:'power2.out', scrollTrigger:{trigger:p, start:'top 92%', once:true}})});
})();
