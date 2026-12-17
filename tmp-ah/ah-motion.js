(function(){
  if(window.__ahMotion) return; window.__ahMotion=1;
  var doc=document.documentElement;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer=matchMedia('(hover: hover) and (pointer: fine)').matches;
  var clamp=function(v,a,b){a=a==null?0:a;b=b==null?1:b;return Math.max(a,Math.min(b,v))};
  var outCubic=function(t){return 1-Math.pow(1-t,3)};
  var outExpo=function(t){return t>=1?1:1-Math.pow(2,-10*t)};
  var inOut=function(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2};
  var lerp=function(a,b,t){return a+(b-a)*t};

  /* ---------- smooth scroll: same settings as the reference ---------- */
  var lenis=null, loaderActive=true;
  doc.classList.add('ah-js');
  var skipLoader=reduce;
  try{ if(sessionStorage.getItem('ah_seen')) skipLoader=true; sessionStorage.setItem('ah_seen','1'); }catch(e){}
  if(!skipLoader) doc.classList.add('ah-loading');
  var block=function(e){e.preventDefault()};
  if(!skipLoader){ addEventListener('wheel',block,{passive:false}); addEventListener('touchmove',block,{passive:false}); }
  function startLenis(){ if(reduce||!window.Lenis) return; lenis=new Lenis({duration:1.2,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))},smoothWheel:true}); if(loaderActive) lenis.stop(); }
  if(!reduce){ var ls=document.createElement('script'); ls.src='https://unpkg.com/lenis@1.1.13/dist/lenis.min.js'; ls.onload=startLenis; document.head.appendChild(ls); }
  var VIDEO='https://abdelrahmanel-gendy.github.io/samples/tmp-ah/hero-nyc-1080p.mp4',
      POSTER='https://cdn.prod.website-files.com/6b11b55b88d3835194a690f2/6b233b47758c6b14c242c993_ah-hero-nyc-still.jpg';
  function init(){
  /* hero video: tablet and desktop only, phones keep the still */
  var slot=document.querySelector('.hero_video-slot');
  if(slot&&matchMedia('(min-width:768px)').matches){
    var hv=document.createElement('video'); hv.className='hero_video'; hv.crossOrigin='anonymous'; hv.muted=true; hv.loop=true; hv.playsInline=true;
    hv.setAttribute('muted',''); hv.setAttribute('playsinline',''); hv.setAttribute('aria-hidden','true'); hv.poster=POSTER; hv.preload='auto'; hv.src=VIDEO;
    slot.appendChild(hv); if(!reduce){ hv.autoplay=true; var pp=hv.play(); if(pp&&pp.catch) pp.catch(function(){}); }
  }
  /* loader markup: grey name, light fill, counter */
  var ln=document.querySelector('.loader_name');
  if(ln){ var inner=document.createElement('div'); inner.className='loader_inner'; ln.parentNode.insertBefore(inner,ln); inner.appendChild(ln);
    var lf=document.createElement('div'); lf.className='loader_fill'; lf.textContent=ln.textContent; inner.appendChild(lf);
    var lp=document.createElement('div'); lp.className='loader_pct'; lp.innerHTML='Loading <span>0</span>%'; inner.appendChild(lp); }
  /* glass pills, scroll line, word-reveal targets */
  document.querySelectorAll('.frame_menu,.frame_wordmark').forEach(function(el){el.classList.add('glass')});
  var hs=document.createElement('div'); hs.className='hero_scroll'; hs.setAttribute('aria-hidden','true'); hs.innerHTML='Scroll<i></i>'; var hsec=document.querySelector('.section_hero'); if(hsec) hsec.appendChild(hs);
  document.querySelectorAll('.heading-l.is-services,.heading-xl.is-who,.heading-xl.is-testimonials,.section_media .heading-xl,.heading-xl.is-call,.call_text').forEach(function(el){el.setAttribute('data-words','');el.removeAttribute('data-reveal')});

  /* ---------- loader: fill, then TV-on reveal. Whole thing about 1s, once per session ---------- */
  var loader=document.querySelector('.loader');
  function finishLoader(){ loaderActive=false; doc.classList.add('is-loaded'); removeEventListener('wheel',block); removeEventListener('touchmove',block); if(lenis) lenis.start(); setTimeout(function(){ if(loader) loader.remove(); },500); }
  if(skipLoader || !loader){ doc.classList.add('no-loader'); finishLoader(); }
  else{
    var fill=loader.querySelector('.loader_fill'), pct=loader.querySelector('.loader_pct span');
    var t0=performance.now(), FILL0=120, FILL1=560, CRT0=600, CRT_D=440;
    var cv=null, cx=null, W=0, H=0, dpr=Math.min(2,devicePixelRatio||1);
    function armCRT(){
      cv=document.createElement('canvas'); loader.appendChild(cv); cx=cv.getContext('2d');
      W=innerWidth; H=innerHeight; cv.width=W*dpr; cv.height=H*dpr; cx.scale(dpr,dpr);
      loader.classList.add('crt-armed');
    }
    function drawCRT(p){
      cx.globalCompositeOperation='source-over'; cx.clearRect(0,0,W,H);
      var mx=W/2, my=H/2, flick=.9+Math.random()*.1;
      if(p<.42){
        cx.fillStyle='#000'; cx.fillRect(0,0,W,H);
        cx.globalCompositeOperation='lighter';
        if(p<.16){                                   /* hot dot */
          var r=4+18*(p/.16), g=cx.createRadialGradient(mx,my,0,mx,my,r*3);
          g.addColorStop(0,'rgba(255,255,255,'+flick+')'); g.addColorStop(.25,'rgba(237,232,223,.5)'); g.addColorStop(1,'rgba(237,232,223,0)');
          cx.fillStyle=g; cx.beginPath(); cx.arc(mx,my,r*3,0,7); cx.fill();
        }else{                                       /* dot stretches into a lens-shaped scan line */
          var q=outCubic((p-.16)/.26), half=W*.5*q, th=2+3*(1-q);
          cx.save(); cx.translate(mx,my); cx.scale(Math.max(half,1)/40,1);
          var lg=cx.createRadialGradient(0,0,0,0,0,40);
          lg.addColorStop(0,'rgba(255,255,255,'+flick+')'); lg.addColorStop(.6,'rgba(237,232,223,.55)'); lg.addColorStop(1,'rgba(237,232,223,0)');
          cx.fillStyle=lg; cx.beginPath(); cx.ellipse(0,0,40,th,0,0,7); cx.fill();
          cx.globalAlpha=.35; cx.beginPath(); cx.ellipse(0,0,40,th*6,0,0,7); cx.fill(); cx.restore();
          var sg=cx.createLinearGradient(mx,my-60,mx,my+60);        /* vertical star flare */
          sg.addColorStop(0,'rgba(255,255,255,0)'); sg.addColorStop(.5,'rgba(255,255,255,'+(.55*(1-q*.6))+')'); sg.addColorStop(1,'rgba(255,255,255,0)');
          cx.fillStyle=sg; cx.fillRect(mx-1,my-60,2,120);
        }
      }else{                                         /* black cover opens from the centre, edges bowed */
        var op=(p-.42)/.58, gap=outExpo(op)*H*.62, bow=.38*(1-outCubic(op)), a=1-op*.2;
        cx.fillStyle='#000';
        cx.beginPath(); cx.moveTo(0,0); cx.lineTo(W,0); cx.lineTo(W,my-gap*(1-bow)); cx.quadraticCurveTo(mx,my-gap*(1+bow),0,my-gap*(1-bow)); cx.closePath(); cx.fill();
        cx.beginPath(); cx.moveTo(0,H); cx.lineTo(W,H); cx.lineTo(W,my+gap*(1-bow)); cx.quadraticCurveTo(mx,my+gap*(1+bow),0,my+gap*(1-bow)); cx.closePath(); cx.fill();
        cx.globalCompositeOperation='lighter'; cx.lineWidth=1.5; cx.shadowColor='rgba(237,232,223,.9)'; cx.shadowBlur=18;
        cx.strokeStyle='rgba(237,232,223,'+(.85*(1-op)*flick*a)+')';
        cx.beginPath(); cx.moveTo(W,my-gap*(1-bow)); cx.quadraticCurveTo(mx,my-gap*(1+bow),0,my-gap*(1-bow)); cx.stroke();
        cx.beginPath(); cx.moveTo(W,my+gap*(1-bow)); cx.quadraticCurveTo(mx,my+gap*(1+bow),0,my+gap*(1-bow)); cx.stroke();
        cx.shadowBlur=0;
      }
    }
    (function step(now){
      var t=now-t0;
      var f=clamp((t-FILL0)/(FILL1-FILL0));
      if(fill){ var e=inOut(f); fill.style.clipPath=fill.style.webkitClipPath='inset('+(100-e*100).toFixed(1)+'% 0 0)'; }
      if(pct) pct.textContent=Math.round(f*100);
      if(t>=CRT0){ if(!cv) armCRT(); var p=clamp((t-CRT0)/CRT_D); drawCRT(p); if(p>=1){ removeEventListener('wheel',block); removeEventListener('touchmove',block); finishLoader(); return; } }
      requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- menu ---------- */
  var btn=document.querySelector('.frame_menu'), menu=document.querySelector('.menu');
  btn.setAttribute('role','button'); btn.setAttribute('aria-expanded','false'); btn.setAttribute('aria-label','Open menu');
  function setMenu(open){ doc.classList.toggle('menu-open',open); menu.classList.toggle('is-open',open); btn.setAttribute('aria-expanded',open); btn.setAttribute('aria-label',open?'Close menu':'Open menu'); if(lenis){open?lenis.stop():lenis.start()} }
  btn.addEventListener('click',function(e){e.preventDefault();setMenu(!menu.classList.contains('is-open'))});
  btn.addEventListener('keydown',function(e){if(e.key===' '){e.preventDefault();btn.click()}});
  menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('is-open')){setMenu(false);btn.focus()}});

  /* ---------- blur-in reveal for supporting content ---------- */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});
  document.querySelectorAll('[data-reveal]').forEach(function(el){io.observe(el)});

  /* ---------- word reveal: same maths as the reference intro, scaled by MOTION ---------- */
  var MOTION=.55, wordBlocks=[];
  document.querySelectorAll('[data-words]').forEach(function(el){
    var text=el.textContent.replace(/\s+/g,' ').trim(); el.setAttribute('aria-label',text); el.innerHTML=''; el.classList.add('ah-words');
    var words=[]; text.split(' ').forEach(function(w,i,arr){ var s=document.createElement('span'); s.className='word'; s.setAttribute('aria-hidden','true'); s.textContent=w; el.appendChild(s); words.push(s); if(i<arr.length-1) el.appendChild(document.createTextNode(' ')); });
    el.removeAttribute('data-reveal'); wordBlocks.push({el:el,words:words,meta:null,start:undefined});
  });
  function measureWords(b){
    var rows=[];
    b.words.forEach(function(w){ w.style.transform='none'; var t=w.getBoundingClientRect().top, row=null; for(var i=0;i<rows.length;i++){ if(Math.abs(rows[i].top-t)<8){row=rows[i];break} } if(!row){row={top:t,words:[]};rows.push(row)} row.words.push(w); });
    rows.sort(function(a,c){return a.top-c.top});
    var meta=[], maxRaw=.0001;
    rows.forEach(function(row,ri){ var n=Math.max(1,row.words.length-1), side=ri%2===0?-1:1;
      row.words.forEach(function(w,wi){ var l=wi/n, curve=Math.sin(l*Math.PI), raw=ri*.09+l*.18; maxRaw=Math.max(maxRaw,raw);
        meta.push({w:w,x:side*(260+(1-l)*210+curve*90)*MOTION,y:(-105-curve*95+ri*6)*MOTION,rot:side*(10-l*14),lift:(-38-curve*22)*MOTION,raw:raw}); }); });
    meta.forEach(function(m){m.order=m.raw/maxRaw*.54}); b.meta=meta;
  }
  function measureAll(){ wordBlocks.forEach(measureWords) }
  measureAll(); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(measureAll);
  var rt; addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(measureAll,250)});
  function updateWords(vh){
    var mobile=innerWidth<768;
    wordBlocks.forEach(function(b){
      if(!b.meta) return; var r=b.el.getBoundingClientRect();
      if(reduce){ b.meta.forEach(function(m){m.w.style.opacity=1;m.w.style.transform='none'}); return; }
      if(mobile){
        if(b.start===undefined && !loaderActive && r.top<vh && r.bottom>0) b.start=performance.now();
        b.words.forEach(function(w,i){ var f=b.start===undefined?0:inOut(clamp((performance.now()-b.start-i*110)/950)); w.style.opacity=f.toFixed(3); w.style.transform='none'; w.style.color=''; });
        return;
      }
      if(r.top>vh*1.2||r.bottom<-vh*.2) return;
      var progress=clamp((vh-r.top)/(vh-vh*.4));
      b.meta.forEach(function(m){
        var lp=clamp((progress-m.order)/.46), mo=outCubic(clamp(lp/.72)), fd=inOut(clamp((lp-.02)/.72)), br=inOut(clamp((lp-.18)/.82)), arc=Math.sin(mo*Math.PI)*m.lift;
        m.w.style.opacity=fd.toFixed(3);
        m.w.style.color='rgba(237,232,223,'+(.10+br*.90).toFixed(3)+')';
        m.w.style.transform='translate3d('+(m.x*(1-mo)).toFixed(2)+'px,'+(m.y*(1-mo)+arc).toFixed(2)+'px,0) rotate('+(m.rot*(1-mo)).toFixed(2)+'deg)';
      });
    });
  }

  /* ---------- press: two rows drifting in opposite directions ---------- */
  var strips=[];
  var pressRow=document.querySelector('.press_row');
  if(pressRow){
    var logos=[].slice.call(pressRow.children), wrap=document.createElement('div'); wrap.className='press_marquee';
    [1,-1].forEach(function(dir,ri){
      var strip=document.createElement('div'); strip.className='press_strip'; var stage=document.createElement('div'); stage.className='press_stage';
      for(var k=0;k<4;k++) logos.forEach(function(l,li){ var c=l.cloneNode(true); if(k>0||ri>0){c.setAttribute('tabindex','-1');c.setAttribute('aria-hidden','true')} stage.appendChild(c); });
      strip.appendChild(stage); wrap.appendChild(strip); strips.push({stage:stage,dir:dir,x:ri?-200:0});
    });
    pressRow.replaceWith(wrap);
  }
  var lastT=performance.now();
  function updateStrips(now){
    var dt=Math.min(64,now-lastT); lastT=now; if(reduce) return;
    var boost=lenis?Math.min(6,Math.abs(lenis.velocity||0)*.25):0;
    strips.forEach(function(s){ var w=s.stage.scrollWidth/4; s.x-=s.dir*(36+boost*36)*dt/1000; if(s.x<=-w) s.x+=w; if(s.x>0) s.x-=w; s.stage.style.transform='translate3d('+s.x.toFixed(2)+'px,0,0)'; });
  }

  /* ---------- media: cards scale toward 1 as they reach the viewport centre ---------- */
  var mediaGrid=document.querySelector('.media_grid'), mediaStages=[];
  if(mediaGrid){
    mediaGrid.className='media_track';
    [].slice.call(mediaGrid.querySelectorAll('.media_item')).forEach(function(it){
      it.removeAttribute('data-reveal'); var st=document.createElement('div'); st.className='media_stage'; it.parentNode.insertBefore(st,it); st.appendChild(it);
      var k=it.querySelector('.media_kind'); if(k) k.classList.add('glass'); mediaStages.push({st:st,card:it});
    });
  }
  function updateMedia(vh){
    var desk=innerWidth>=768, c=vh*.5;
    mediaStages.forEach(function(m){
      if(!desk){ m.card.style.transform=''; m.st.style.height=''; return; }
      var r=m.st.getBoundingClientRect(); if(r.bottom<-vh||r.top>vh*2) return;
      var p=Math.min(Math.abs(r.top+r.height/2-c)/c,1), s=reduce?1:1-p*.4;
      m.card.style.transform='translateY(-50%) scale('+s.toFixed(4)+')';
      m.st.style.height=(82*s+8).toFixed(2)+'vh';
    });
  }

  /* ---------- numbers: dolly into depth (planes travel from far Z to the frame) ---------- */
  var numSec=document.querySelector('.section_numbers'), numItems=numSec?[].slice.call(numSec.querySelectorAll('.numbers_grid>div')):[], numImg=numSec?numSec.querySelector('.numbers_bg img'):null;
  numItems.forEach(function(n){n.removeAttribute('data-reveal')});
  function updateNumbers(vh){
    if(!numSec) return; var desk=innerWidth>=768;
    var r=numSec.getBoundingClientRect(); if(r.bottom<-50||r.top>vh+50) return;
    var s=clamp((vh-r.top)/(vh+r.height));                     /* 0 entering, 1 leaving */
    if(numImg) numImg.style.transform=reduce?'':'scale('+lerp(1.18,1,outCubic(clamp(s/.7))).toFixed(4)+')';
    numItems.forEach(function(n,i){
      if(reduce){ n.style.opacity=1; n.style.transform='none'; return; }
      var e=outCubic(clamp((s-.12-i*.07)/.42));
      if(desk){ n.style.transform='translate3d(0,'+lerp(60,0,e).toFixed(1)+'px,'+lerp(-900,0,e).toFixed(1)+'px) rotateX('+lerp(14,0,e).toFixed(2)+'deg)'; }
      else{ n.style.transform='translate3d(0,'+lerp(24,0,e).toFixed(1)+'px,0)'; }
      n.style.opacity=clamp(e*1.4).toFixed(3);
    });
  }

  /* ---------- hero: bottom fade + blur as it leaves, parallax layers, section label ---------- */
  var hero=document.querySelector('.section_hero'), heroContent=document.querySelector('.hero_content');
  var label=document.querySelector('.frame_label'), secs=[].slice.call(document.querySelectorAll('[data-label]'));
  var layers=reduce?[]:[].slice.call(document.querySelectorAll('[data-speed]'));
  function updateHero(vh,y){
    var sc=Math.max(0,y), p=outCubic(clamp((sc-vh*.02)/(vh*.18)));
    hero.style.setProperty('--hf-o',sc<=vh*.02?0:(.14+p*.86).toFixed(3));
    hero.style.setProperty('--hf-b',sc<=vh*.02?'0px':(.45+p*2.8).toFixed(2)+'px');
    heroContent.style.opacity=Math.max(0,1-sc/(vh*.6)).toFixed(3);
    doc.classList.toggle('is-deep',sc>60);
  }

  function tick(now){
    if(lenis && !loaderActive) lenis.raf(now);
    var vh=innerHeight, y=scrollY;
    updateHero(vh,y);
    var cur=secs[0]; for(var i=0;i<secs.length;i++){ if(secs[i].getBoundingClientRect().top<=vh*.5) cur=secs[i]; }
    if(label && label.textContent!==cur.dataset.label) label.textContent=cur.dataset.label;
    if(label) label.classList.toggle('is-hidden',cur.classList.contains('section_book'));
    layers.forEach(function(l){ var r=l.parentElement.getBoundingClientRect(); if(r.bottom<-200||r.top>vh+200) return; var c=(r.top+r.height/2)-vh/2; l.style.transform='translate3d(0,'+(c*-parseFloat(l.dataset.speed)).toFixed(1)+'px,0)'; });
    updateWords(vh); updateStrips(now); updateMedia(vh); updateNumbers(vh);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  /* ---------- cursor: tilted frame that follows with lag ---------- */
  if(!reduce && finePointer){
    doc.classList.add('has-cursor');
    var cur=document.querySelector('.cursor'), dot=cur.querySelector('.cursor_dot'), ring=cur.querySelector('.cursor_ring');
    var mx=-100,my=-100,rx=-100,ry=-100,seen=false;
    addEventListener('mousemove',function(e){ mx=e.clientX; my=e.clientY; dot.style.transform='translate3d('+mx+'px,'+my+'px,0)'; if(!seen){seen=true;rx=mx;ry=my;cur.classList.add('is-visible')} },{passive:true});
    document.addEventListener('mouseleave',function(){cur.classList.remove('is-visible');seen=false});
    document.addEventListener('mouseover',function(e){cur.classList.toggle('is-hover',!!e.target.closest('a,button,[role=button],input,select,textarea,label'))});
    (function loop(){
      var dx=mx-rx, dy=my-ry; rx+=dx*.16; ry+=dy*.16;
      var ry3=clamp(dx*.28,-16,16), rx3=clamp(-dy*.28,-16,16);
      ring.style.transform='translate3d('+rx.toFixed(2)+'px,'+ry.toFixed(2)+'px,0) perspective(320px) rotateY('+ry3.toFixed(2)+'deg) rotateX('+rx3.toFixed(2)+'deg)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- hero: video displaced by a mouse trail (WebGL, desktop only) ---------- */
  var video=document.querySelector('.hero_video');
  if(!reduce && finePointer && innerWidth>=768 && video){ try{ heroTrail(video, document.querySelector('.hero_media')); }catch(e){} }
  function heroTrail(video,host){
    var c=document.createElement('canvas'); c.className='hero_gl'; c.setAttribute('aria-hidden','true'); host.appendChild(c);
    var gl=c.getContext('webgl',{antialias:false,premultipliedAlpha:false}); if(!gl) return;
    function sh(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(s);return s}
    function prog(fs){var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0,1);}'));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);return p}
    var sim=prog('precision highp float;varying vec2 v;uniform sampler2D prev;uniform vec2 m,d;uniform float asp,on;void main(){vec2 o=texture2D(prev,v).rg-.5;o*=.94;vec2 q=vec2((v.x-m.x)*asp,v.y-m.y);float k=1.-smoothstep(0.,.25,length(q));o+=d*7.*k*on;o=clamp(o,-.5,.5);gl_FragColor=vec4(o+.5,0.,1.);}');
    var show=prog('precision highp float;varying vec2 v;uniform sampler2D vid,trail;uniform vec2 cover;void main(){vec2 off=(texture2D(trail,v).rg-.5)*.04;vec2 uv=(v-.5)*cover+.5+off;gl_FragColor=vec4(texture2D(vid,clamp(uv,0.,1.)).rgb,1.);}');
    var buf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,buf); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    function attr(p){var a=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)}
    function tex(w,h,data){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(w)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,data);return t}
    var N=128, init=new Uint8Array(N*N*4); for(var i=0;i<init.length;i+=4){init[i]=128;init[i+1]=128;init[i+3]=255}
    var T=[tex(N,N,init),tex(N,N,init)], F=T.map(function(t){var f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return f});
    var vt=tex(); var cur=0, m=[.5,.5], pm=[.5,.5], on=0, visible=true, ready=false;
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();m=[(e.clientX-r.left)/r.width,1-(e.clientY-r.top)/r.height];on=1},{passive:true});
    new IntersectionObserver(function(es){visible=es[0].isIntersecting}).observe(host);
    function size(){var d=Math.min(1.5,devicePixelRatio||1);c.width=Math.round(c.clientWidth*d);c.height=Math.round(c.clientHeight*d)} size(); addEventListener('resize',size);
    var uS={prev:gl.getUniformLocation(sim,'prev'),m:gl.getUniformLocation(sim,'m'),d:gl.getUniformLocation(sim,'d'),asp:gl.getUniformLocation(sim,'asp'),on:gl.getUniformLocation(sim,'on')};
    var uD={vid:gl.getUniformLocation(show,'vid'),trail:gl.getUniformLocation(show,'trail'),cover:gl.getUniformLocation(show,'cover')};
    (function frame(){
      requestAnimationFrame(frame);
      if(!visible || video.readyState<2) return;
      /* simulate */
      gl.useProgram(sim); attr(sim); gl.bindFramebuffer(gl.FRAMEBUFFER,F[1-cur]); gl.viewport(0,0,N,N);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,T[cur]); gl.uniform1i(uS.prev,0);
      gl.uniform2f(uS.m,m[0],m[1]); gl.uniform2f(uS.d,m[0]-pm[0],m[1]-pm[1]); gl.uniform1f(uS.asp,c.width/c.height); gl.uniform1f(uS.on,on);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4); pm=m.slice(); cur=1-cur;
      /* draw video through the trail */
      gl.bindTexture(gl.TEXTURE_2D,vt); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,video);
      gl.useProgram(show); attr(show); gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.viewport(0,0,c.width,c.height);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,vt); gl.uniform1i(uD.vid,0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,T[cur]); gl.uniform1i(uD.trail,1);
      var ca=c.width/c.height, va=video.videoWidth/video.videoHeight; gl.uniform2f(uD.cover,ca>va?1:ca/va,ca>va?va/ca:1);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      if(!ready){ready=true;doc.classList.add('gl-ready')}
    })();
  }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
