(function(){var d=document.createElement('div');d.innerHTML="<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\">\n  <symbol id=\"logo\" viewBox=\"0 0 26 26\"><rect width=\"26\" height=\"26\" rx=\"7\" fill=\"#d6b25a\"/><path d=\"M6 19V11m4.7 8V7m4.6 12v-5m4.7 5V9\" stroke=\"#15120a\" stroke-width=\"2.4\" stroke-linecap=\"round\"/></symbol>\n  <symbol id=\"ok\" viewBox=\"0 0 20 20\"><circle cx=\"10\" cy=\"10\" r=\"9\" fill=\"currentColor\" opacity=\".16\"/><path d=\"m6 10.5 2.6 2.5L14 7.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></symbol>\n  <symbol id=\"doc\" viewBox=\"0 0 22 22\"><path d=\"M5 2h8l4 4v14H5z M13 2v4h4 M8 11h6 M8 15h6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/></symbol>\n</svg>";document.body.insertBefore(d.firstChild,document.body.firstChild);})();

(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!window.gsap || reduce) return;
  document.documentElement.classList.add('js');
  gsap.registerPlugin(ScrollTrigger);

  var h = document.querySelector('.split');
  h.innerHTML = h.textContent.split(' ').map(function(w){return '<span class="w">'+w+'</span>'}).join(' ');

  var fmt = function(n){return Math.round(n).toLocaleString('en-US')};
  function count(el,d){var t=+el.dataset.count,o={v:0};gsap.to(o,{v:t,duration:d||1.6,ease:'power2.out',onUpdate:function(){el.textContent=fmt(o.v)}})}

  document.querySelectorAll('#chart .ln, #nhh .ln2').forEach(function(p){var L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L});

  var tl = gsap.timeline({defaults:{ease:'power3.out'}});
  tl.from('.nav .bar',{y:-20,opacity:0,duration:.6})
    .to('.hero .live',{opacity:1,y:0,duration:.5},'-=.3')
    .from('.hero h1 .w',{yPercent:60,opacity:0,duration:.8,stagger:.05},'-=.2')
    .to('.hero .sub',{opacity:1,y:0,duration:.6},'-=.5')
    .to('.hero .cta',{opacity:1,y:0,duration:.6},'-=.45')
    .from('#frame',{y:80,opacity:0,rotateX:18,duration:1.2,ease:'power2.out'},'-=.35')
    .add(function(){document.querySelectorAll('.kpi b').forEach(function(b){count(b,1.4)})},'-=.6')
    .to('#chart .ln',{strokeDashoffset:0,duration:1.4,stagger:.15,ease:'power2.inOut'},'-=.5')
    .from('#chart .area',{opacity:0,duration:.8},'-=.8')
    .from('#chart .dot',{scale:0,transformOrigin:'center',duration:.3,stagger:.1},'-=.2')
    .from('.flag-pin',{opacity:0,y:8,duration:.4})
    .from('.feed > div',{opacity:0,x:12,duration:.35,stagger:.07},'-=.6')
    .from('.checks .trk i',{scaleX:0,duration:.9,stagger:.06,ease:'power2.out'},'-=.5');

  gsap.to('#frame',{rotateX:-6,scale:.97,ease:'none',scrollTrigger:{trigger:'.stage',start:'top 20%',end:'bottom top',scrub:true}});

  var tk=document.querySelector('[data-tick]'),n=228;
  setInterval(function(){n++;tk.textContent=n;gsap.fromTo(tk,{color:'#46b98c'},{color:'#c4c3bd',duration:1.2})},6500);

  (function(){
    var card=document.querySelector('.orb-card'); if(!card) return;
    var rows=card.querySelectorAll('.drow'), hot=card.querySelectorAll('.r-hot .hl'), hotD=card.querySelectorAll('.r-hot .d'), steps=document.querySelectorAll('#how .steps li'), hash=card.querySelector('.hash'), full=hash.dataset.hash, chars='0123456789abcdef';
    gsap.set(rows,{opacity:.35}); gsap.set(hot,{scaleX:0}); gsap.set('.note',{opacity:0,y:24}); gsap.set('.seal',{opacity:0,y:16}); gsap.set(steps,{opacity:.4});
    var h={p:0};
    var tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#how .orbit-wrap',start:'top 72%',end:'bottom 62%',scrub:.8}});
    tl.to(steps[0],{opacity:1,borderColor:'rgba(214,178,90,.55)',duration:.4},0)
      .fromTo('.scan',{top:'-46px'},{top:'100%',duration:2.2},0)
      .to(rows,{opacity:1,duration:.3,stagger:.38},.1)
      .to(steps[0],{opacity:.55,borderColor:'#232830',duration:.3},2.2)
      .to(steps[1],{opacity:1,borderColor:'rgba(240,97,79,.55)',duration:.3},2.2)
      .to(hot,{scaleX:1,duration:.5,stagger:.25,ease:'power2.out'},2.3)
      .to(hotD,{color:'#c4382b',duration:.3,stagger:.25},2.4)
      .to('.note',{opacity:1,y:0,duration:.6,ease:'power2.out'},2.9)
      .to(steps[1],{opacity:.55,borderColor:'#232830',duration:.3},3.8)
      .to(steps[2],{opacity:1,borderColor:'rgba(214,178,90,.55)',duration:.3},3.8)
      .to('.seal',{opacity:1,y:0,duration:.5,ease:'power2.out'},3.9)
      .to(h,{p:1,duration:.9,onUpdate:function(){var n=Math.floor(h.p*full.length);hash.textContent=full.slice(0,n)+full.slice(n).replace(/[0-9a-f]/g,function(){return chars[Math.random()*16|0]})}},4.1);
  })();
  var rvs=gsap.utils.toArray('.rv').filter(function(el){return !el.closest('.hero')});
  gsap.set(rvs,{opacity:0,y:48});
  ScrollTrigger.batch(rvs,{start:'top 90%',once:true,onEnter:function(b){gsap.to(b,{opacity:1,y:0,duration:1.1,ease:'power3.out',stagger:.12,overwrite:true})}});
  gsap.from('.bars .t i',{scaleX:0,duration:1,stagger:.12,ease:'power2.out',scrollTrigger:{trigger:'.bars',start:'top 85%',once:true}});
  gsap.from('.cl li',{opacity:0,x:-8,duration:.4,stagger:.08,scrollTrigger:{trigger:'.cl',start:'top 85%',once:true}});
  document.querySelectorAll('.stat b').forEach(function(b){ScrollTrigger.create({trigger:b,start:'top 90%',once:true,onEnter:function(){count(b,1.8)}})});
  gsap.to('#nhh .ln2',{strokeDashoffset:0,duration:2,ease:'power2.inOut',scrollTrigger:{trigger:'#nhh',start:'top 80%',once:true}});
  gsap.from('#nhh .mk',{opacity:0,duration:.5,delay:1.1,scrollTrigger:{trigger:'#nhh',start:'top 80%',once:true}});
  gsap.from('.ev li',{opacity:0,y:10,duration:.4,stagger:.08,scrollTrigger:{trigger:'.ev',start:'top 90%',once:true}});
  document.querySelectorAll('.sp path').forEach(function(p){var L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;gsap.to(p,{strokeDashoffset:0,duration:1.2,ease:'power2.out',scrollTrigger:{trigger:p,start:'top 92%',once:true}})});
})();
