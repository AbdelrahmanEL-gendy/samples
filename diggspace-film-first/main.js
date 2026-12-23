(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,G=!calm&&window.gsap&&window.ScrollTrigger&&window.SplitText?window.gsap:null;
/* smooth scroll: Lenis drives the page, GSAP keeps the clock */
let lenis=null;if(G){G.registerPlugin(ScrollTrigger,SplitText);if(window.Lenis){lenis=new Lenis({lerp:.1,anchors:true});lenis.on('scroll',ScrollTrigger.update);G.ticker.add(t=>lenis.raf(t*1e3));G.ticker.lagSmoothing(0)}}
const hold=on=>lenis&&(on?lenis.stop():lenis.start());
$$('a[href="#"]').forEach(a=>a.addEventListener('click',e=>{if(!a.matches('.lg'))e.preventDefault()}));
/* header */
const hd=$('.hd');const solid=()=>hd.classList.toggle('on',scrollY>12);solid();addEventListener('scroll',solid,{passive:true});
const shut=x=>$$('.has').forEach(l=>{if(l!==x){$('button',l).setAttribute('aria-expanded',false);$('.mega',l).classList.remove('open')}});
$$('.has').forEach(l=>{const b=$('button',l),m=$('.mega',l);b.onclick=()=>{const o=!m.classList.contains('open');shut(l);m.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
if(matchMedia('(hover:hover)').matches){l.onmouseenter=()=>{if(innerWidth>991){shut(l);b.setAttribute('aria-expanded',true)}};l.onmouseleave=()=>{if(innerWidth>991){b.setAttribute('aria-expanded',false);m.classList.remove('open')}l.classList.remove('shut')}}
l.addEventListener('focusout',e=>{if(innerWidth>991&&!l.contains(e.relatedTarget)){m.classList.remove('open');b.setAttribute('aria-expanded',false)}})});
const bg=$('.bg');bg.onclick=()=>{const o=hd.classList.toggle('op');bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';hold(o)};
addEventListener('keydown',e=>{if(e.key!=='Escape')return;const o=$('.mega.open');if(o){const b=o.previousElementSibling;shut();b.focus()}$$('.has').forEach(l=>l.classList.add('shut'));if(hd.classList.contains('op')){bg.click();bg.focus()}});
/* rails: drag, arrows, tabs, and a slow turn every 6.5 s */
const TURN=6500,timers=[];
$$('.tr').forEach(t=>{const sec=t.parentElement,k=[...t.children],tabs=$$('[data-tab]',sec),[pv,nx]=$$('[data-dir]',sec),num=$('.ps b',sec),step=k.length/tabs.length;let cur=0,tw=null;
const max=()=>t.scrollWidth-t.clientWidth,x=i=>Math.min(max(),k[i].offsetLeft-k[0].offsetLeft),clear=()=>{if(tw){tw.kill();tw=null;t.style.scrollSnapType=''}};
const to=i=>{const X=x(Math.max(0,Math.min(k.length-1,i)));clear();if(!G){t.scrollTo({left:X,behavior:'auto'});return}t.style.scrollSnapType='none';tw=G.to(t,{scrollLeft:X,duration:Math.min(1.5,.9+Math.abs(X-t.scrollLeft)/6000),ease:'power3.inOut',onComplete:()=>{tw=null;t.style.scrollSnapType=''}})};
const per=()=>Math.max(1,Math.round(t.clientWidth/(k[1].offsetLeft-k[0].offsetLeft)-.3));
const sync=()=>{const end=t.scrollLeft>=max()-4;cur=end&&per()>1?k.length-per():k.reduce((b,_,i)=>Math.abs(x(i)-t.scrollLeft)<Math.abs(x(b)-t.scrollLeft)?i:b,0);if(end&&per()===1)cur=k.length-1;num.textContent=per()>1?`${cur+1} to ${cur+per()}`:cur+1;pv.disabled=t.scrollLeft<4;nx.disabled=end;k.forEach((s,i)=>i===cur&&s.classList.add('act'));const ti=Math.floor(cur/step);tabs.forEach((b,i)=>{const on=i===ti;if(on&&b.getAttribute('aria-pressed')!=='true'&&b.parentElement.scrollWidth>b.parentElement.clientWidth)b.parentElement.scrollTo({left:b.offsetLeft-b.parentElement.offsetLeft-20,behavior:calm?'auto':'smooth'});b.setAttribute('aria-pressed',on)})};
let r;t.addEventListener('scroll',()=>{cancelAnimationFrame(r);r=requestAnimationFrame(sync)},{passive:true});addEventListener('resize',sync);sync();
/* timer */
const T={p:0,off:calm,over:false,see:false,bar:$('.tm b',sec),next(){t.scrollLeft>=max()-4?to(0):to(cur+per())}},au=$('.au',sec),reset=()=>{T.p=0};timers.push(T);
const mode=()=>{sec.classList.toggle('off',T.off);au.setAttribute('aria-label',T.off?'Play the slider':'Pause the slider')};mode();au.onclick=()=>{T.off=!T.off;mode()};
T.busy=()=>T.off||T.over||!T.see||(sec.contains(document.activeElement)&&document.activeElement!==au&&document.activeElement.matches(':focus-visible'));
t.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')T.over=true});t.addEventListener('pointerleave',()=>T.over=false);
['pointerdown','wheel','touchstart'].forEach(n=>t.addEventListener(n,e=>{if(n==='wheel'&&Math.abs(e.deltaX)<Math.abs(e.deltaY))return;clear();reset()},{passive:true}));
new IntersectionObserver(e=>{T.see=e[0].isIntersecting},{threshold:.4}).observe(t);
const hand=i=>{reset();to(i)};pv.onclick=()=>hand(cur-per());nx.onclick=()=>hand(cur+per());tabs.forEach((b,i)=>b.onclick=()=>hand(i*step));t.goTab=i=>hand(i*step)});
if(G)G.ticker.add((_,dt)=>{if(document.hidden||lb.open)return;timers.forEach(T=>{if(T.busy())return;T.p+=Math.min(dt,100)/TURN;if(T.p>=1){T.p=0;T.next()}T.bar.style.transform=`scaleX(${T.p})`})});
$$('[data-go]').forEach(a=>a.addEventListener('click',()=>$('.pb .tr,.fs .tr')?.goTab(+a.dataset.go)));
/* one-off reveals */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.35});$$('.pc,.go li,.scn').forEach(e=>io.observe(e));$$('.pc .leaf').forEach(l=>l.addEventListener('transitionend',()=>{const c=l.closest('.pc');if(c.classList.contains('in'))c.classList.add('dn')}));
/* films */
const lb=$('.lb'),box=$('div',lb);$$('[data-yt]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();box.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1&rel=0" title="Diggspace film" allow="autoplay;encrypted-media;fullscreen" allowfullscreen></iframe>`;lb.showModal();hold(true)}));
$('button',lb).onclick=()=>lb.close();lb.onclick=e=>{if(e.target===lb)lb.close()};lb.onclose=()=>{box.innerHTML='';hold(false)};
/* Diggy looks at you */
if(!calm&&matchMedia('(pointer:fine)').matches){let q;addEventListener('pointermove',e=>{cancelAnimationFrame(q);q=requestAnimationFrame(()=>$$('.diggy').forEach(s=>{const b=s.getBoundingClientRect();if(b.bottom<0||b.top>innerHeight)return;const dx=e.clientX-(b.left+b.width*.45),dy=e.clientY-(b.top+b.height*.34),d=Math.hypot(dx,dy)||1,m=Math.min(1,d/260);$$('.dg-pupil',s).forEach(p=>p.style.transform=`translate(${dx/d*46*m}px,${dy/d*(dy<0?52:30)*m}px)`)}))},{passive:true})}
/* B: problems by profile */
$$('.pg article button').forEach(b=>b.onclick=()=>{const a=b.closest('article');if(a.classList.contains('open')&&innerWidth>991)return;const o=!a.classList.contains('open');$$('article',a.parentElement).forEach(x=>{x.classList.remove('open');$('button',x).setAttribute('aria-expanded',false)});a.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
const grp=i=>{$$('.pg').forEach((g,j)=>g.hidden=i!==j);$$('[data-grp]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))};$$('[data-grp]').forEach((b,i)=>b.onclick=()=>grp(i));if($('.pg'))$$('[data-go]').forEach(a=>a.addEventListener('click',()=>grp(+a.dataset.go)));
/* headings rise line by line, once */
const h1=$('h1');if(G){const rise=(h,o)=>SplitText.create(h,{type:'lines',mask:'lines',linesClass:'lx',autoSplit:true,onSplit:s=>G.from(s.lines,{yPercent:115,duration:1.1,ease:'power4.out',stagger:.1,...o})});
document.fonts.ready.then(()=>{if(h1){h1.style.visibility='visible';rise(h1,{delay:.1})}$$('main h2').filter(h=>!h.closest('.lo')).forEach(h=>rise(h,{scrollTrigger:{trigger:h,start:'top 88%',once:true}}));ScrollTrigger.refresh()});
/* the missing piece glides in on a curve and the four tiles close around it */
const pz=$('.pz');if(pz){const pi=$('.pi',pz),d=(q)=>({x:[-1,-1,1,1][q]*14,y:[-1,1,-1,1][q]*14});const t=G.timeline({scrollTrigger:{trigger:pz,start:'top 62%',once:true}});G.set(pi,{xPercent:-50,yPercent:-50,x:0,y:0});
t.from(pi,{x:()=>pz.offsetWidth*.2,duration:2,ease:'power3.inOut'},0).from(pi,{y:()=>-pz.offsetHeight*.24,duration:2,ease:'sine.inOut'},0).from(pi,{rotation:26,scale:1.1,duration:2,ease:'power2.inOut'},0).from($$('.t',pz),{x:i=>d(i).x,y:i=>d(i).y,duration:1.1,ease:'power2.inOut'},1.05)}
/* Diggy rises into the closing section */
$$('.fd .diggy,.pk .diggy,.kd .diggy').forEach(d=>G.from(d,{yPercent:34,ease:'none',scrollTrigger:{trigger:d.closest('section'),start:'top 85%',end:'top 15%',scrub:.8}}));
/* 10,000 counts up */
$$('.cs dd').filter(e=>/^[\d,]+$/.test(e.textContent)).forEach(e=>{const n=+e.textContent.replace(/,/g,''),o={v:n*.6};G.to(o,{v:n,duration:1.6,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 85%',once:true},onUpdate:()=>e.textContent=Math.round(o.v).toLocaleString('en-US')})})}else if(h1)h1.style.visibility='visible';
/* B: Diggy sends, the phone receives */
const bh=$('.bh');if(bh&&G){const fy=$$('.fy .toast',bh),li=$$('.bp li',bh).reverse(),ph=$('.bp',bh),dg=$('.bdg',bh),arm=$('.bdg .diggy',bh);let tl;
G.from(dg,{yPercent:60,duration:1.1,ease:'power3.out',delay:.25});G.from(ph,{y:320,duration:1.2,ease:'power3.out',delay:.4});
const make=()=>{tl&&tl.kill();const B=bh.getBoundingClientRect(),h=e=>{const r=e.getBoundingClientRect();return{l:r.left-B.left,t:r.top-B.top,w:r.width,h:r.height}};const s={x:dg.offsetLeft+dg.offsetWidth*.84,y:B.height-dg.offsetHeight*.36},stage=$('.bs',bh),off=getComputedStyle(stage).position==='relative'?stage.offsetTop:0,p={x:ph.offsetLeft+ph.offsetWidth/2,y:ph.offsetTop+off+ph.offsetWidth*.42},roof=h($('.bt .ct',bh));
G.set(li,{height:0,autoAlpha:0});tl=G.timeline({repeat:-1,repeatDelay:.6,delay:1.3});
fy.forEach((f,i)=>{const w=f.offsetWidth,hh=f.offsetHeight,at=i*2.5,y0=s.y-off-hh/2,y1=p.y-off-hh/2,top=Math.max(roof.t+roof.h+28-off,Math.min(y0,y1)-150);
tl.set(f,{x:s.x-w/2,y:y0,scale:.2,rotation:-16,autoAlpha:0},at).to(f,{autoAlpha:1,duration:.2},at).to(f,{x:Math.min(p.x-w/2,B.width-w-12),duration:1.7,ease:'power1.inOut'},at).to(f,{y:top,duration:.85,ease:'power2.out'},at).to(f,{y:y1,duration:.85,ease:'power2.in'},at+.85).to(f,{scale:1,rotation:0,duration:.75,ease:'power2.out'},at).to(f,{scale:.5,rotation:6,duration:.6,ease:'power2.in'},at+1.1).to(f,{autoAlpha:0,duration:.14},at+1.6)
.to(li[i],{height:'auto',autoAlpha:1,duration:.6,ease:'power3.out'},at+1.58).to(ph,{keyframes:[{y:5,duration:.12},{y:0,duration:.5,ease:'power2.out'}]},at+1.6)});
tl.to(li,{autoAlpha:0,height:0,duration:.5,ease:'power2.inOut'},'+=2.6')};
document.fonts.ready.then(make);let w=innerWidth,q;addEventListener('resize',()=>{if(innerWidth===w)return;w=innerWidth;clearTimeout(q);q=setTimeout(make,200)});new IntersectionObserver(e=>tl&&(e[0].isIntersecting?tl.play():tl.pause())).observe(bh)}
/* C: the film plays by itself, muted, looping the phone scenes */
const fv=$('.fv');if(fv){const fp=$('.fp'),bar=$('.fk i b'),A=+fv.dataset.a,Z=+fv.dataset.b,S=A-4.2,fk=$('.fk');let pl,stop=calm,see=true,t0=0,jump=false;
const lab=()=>{fk.classList.toggle('off',stop);fv.classList.toggle('hold',stop);fp.setAttribute('aria-label',stop?'Play the film':'Pause the film')},go=()=>{if(!pl||!pl.playVideo)return;stop||!see||lb.open?pl.pauseVideo():pl.playVideo()};lab();
const load=()=>{if(load.d)return;load.d=1;window.onYouTubeIframeAPIReady=()=>{pl=new YT.Player($('.yt',fv),{host:'https://www.youtube-nocookie.com',videoId:fv.dataset.loop,playerVars:{autoplay:1,mute:1,controls:0,rel:0,playsinline:1,start:Math.floor(S),disablekb:1,fs:0,iv_load_policy:3},events:{onReady:e=>{const f=e.target.getIframe();f.tabIndex=-1;f.title='Diggspace film, playing without sound';e.target.mute();go()}}})};const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.append(s)};
fp.onclick=()=>{stop=!stop;lab();stop?go():(load(),go())};if(!calm)load();
/* YouTube shows its own icons for about 4 s after a start or a seek, so every loop starts early, behind the poster */
setInterval(()=>{if(!pl||!pl.getCurrentTime)return;const t=pl.getCurrentTime(),on=pl.getPlayerState()===1,n=performance.now();if(!on)t0=0;else if(!t0)t0=n;if(on)bar.style.transform=`scaleX(${Math.max(0,Math.min(1,(t-S)/(Z-S)))})`;fv.classList.toggle('play',on&&!jump&&n-t0>4100&&t>=A&&t<Z-.6);if(on&&t>=Z-.6&&!jump){jump=true;setTimeout(()=>{pl.seekTo(S,true);t0=0;setTimeout(()=>jump=false,600)},520)}},120);
new IntersectionObserver(e=>{see=e[0].isIntersecting;go()},{threshold:.1}).observe(fv);lb.addEventListener('close',go);$$('[data-yt]').forEach(a=>a.addEventListener('click',()=>setTimeout(go,50)));
if(G){G.fromTo(fv,{clipPath:'inset(0px 0px 0px 0px round 0px 0px 0px 0px)'},{clipPath:()=>{const g=innerWidth>767?80:20,r=fv.offsetHeight/2;return`inset(${g}px ${g}px ${g/2}px ${g}px round 0px ${r}px ${r}px 0px)`},ease:'none',scrollTrigger:{trigger:fv,start:'top top',end:'bottom 25%',scrub:true,invalidateOnRefresh:true}});G.from('.cdg',{yPercent:70,duration:1.2,ease:'power3.out',delay:.5});G.to('.hx',{y:-60,opacity:0,ease:'none',scrollTrigger:{trigger:fv,start:'20% top',end:'70% top',scrub:true}})}}
/* C: each story slides over the last one */
if(G)G.matchMedia().add('(min-width:992px) and (min-height:640px)',()=>{const s=$$('.scn');s.forEach((c,i)=>{const n=s[i+1];if(n)G.to($('.scn-i,.sc-i',c),{scale:.9,opacity:.25,ease:'none',scrollTrigger:{trigger:n,start:'top bottom',end:'top top',scrub:true}});G.from($('.sd',c),{xPercent:26,ease:'none',scrollTrigger:{trigger:c,start:'top bottom',end:'top top',scrub:.6}});G.from($('.kx',c),{y:120,ease:'none',scrollTrigger:{trigger:c,start:'top 70%',end:'top top',scrub:.9}});const b=$('.sb b',c);G.from(b,{scaleX:0,ease:'none',scrollTrigger:{trigger:c,start:'top 60%',end:()=>'+='+innerHeight*1.2,scrub:.4}})})});
/* A: walk through the door */
const ha=$('.ha');if(ha){const st=$('.st',ha),slot=$('.slot',ha),img=$('.portal img',ha),leaf=$('.portal .leaf',ha),fr=$('.fr',ha),sh=$('.shade',ha),rv=$('.rv',ha),dg=$('.dgw',ha),cp=$('.cp',ha),rays=$('.rays',ha);
const mix=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*(3-2*t);let S;
const pin=()=>{const no=calm||innerHeight<(innerWidth<768?660:640);ha.classList.toggle('nopin',no);(no?ha:st).appendChild(rv);if(no)rv.style.opacity=1};
const measure=()=>{pin();const a=st.getBoundingClientRect(),b=slot.getBoundingClientRect();S={W:a.width,H:a.height,x:b.left-a.left,y:b.top-a.top,w:b.width,h:b.height};for(const [k,v] of [['--sx',S.x],['--sy',S.y],['--sw',S.w]])st.style.setProperty(k,v+'px');const fl=132;st.style.setProperty('--sa',S.x+'px');st.style.setProperty('--sb',S.x+S.w+'px');st.style.setProperty('--sc',S.x-S.w*.34+'px');st.style.setProperty('--sd',S.x+S.w*1.34+'px')};
const draw=()=>{const no=ha.classList.contains('nopin'),run=ha.offsetHeight-S.H,p=no?0:cl(-ha.getBoundingClientRect().top/run);ha.classList.toggle('sc',p>0);const t=ease(cl(p/.72));
const R=Math.max(S.W*.96,S.H*.9),ew=R*2,cx=S.W/2,d=R-Math.sqrt(Math.max(0,R*R-(S.W/2+8)**2)),ey=-d-12,eh=S.H-ey+20;
const x=mix(S.x,cx-R,t),y=mix(S.y,ey,t),w=mix(S.w,ew,t),h=mix(S.h,eh,t),bw=mix(18,90,t);
for(const [k,v] of [['--x',x],['--py',y],['--pw',w],['--ph',h]])st.style.setProperty(k,v+'px');fr.style.setProperty('--bw',bw+'px');
/* photo keeps his face in the doorway, then covers the screen */
const s0=S.h*1.12/720,fx=790,fy=300,ax=S.x+S.w*.63-fx*s0,ay=S.y+S.h*.44-fy*s0,s1=Math.max(S.W/1280,S.H/720),bx=cl(S.W*.6-fx*s1,S.W-1280*s1,0),by=(S.H-720*s1)/2,s=mix(s0,s1,t);
const X0=Math.max(x,0),Y0=Math.max(y,0),X1=Math.min(x+w,S.W),Y1=Math.min(y+h,S.H),k=Math.max(s,(X1-X0)/1280,(Y1-Y0)/720),ix=cl(mix(ax,bx,t),X1-1280*k,X0),iy=cl(mix(ay,by,t),Y1-720*k,Y0);
img.style.transform=`translate(${ix-x}px,${iy-y}px) scale(${k})`;
leaf.style.setProperty('--o',(ha.classList.contains('rdy')?mix(73,104,ease(cl(t/.42))):0)+'deg');
const z=Math.min(2.4,1+(w/S.w-1)*.42),go2=cl(p/.42);dg.style.transform=`translate(${-(dg.offsetLeft+dg.offsetWidth*z)*1.08*go2*go2}px,${(z-1)*S.H*.1}px) scale(${z})`;dg.style.visibility=go2===1?'hidden':'';rays.style.opacity=ha.classList.contains('rdy')?1-cl(p/.08):0;cp.style.opacity=1-cl((p-.03)/.12);cp.style.visibility=p>.16?'hidden':'';
leaf.style.visibility=t>.44?'hidden':'';fr.style.opacity=1-cl((t-.5)/.3);ha.classList.toggle('thru',t>.97);const q=cl((p-.62)/.2);sh.style.opacity=q;if(!no)rv.style.opacity=q;st.style.setProperty('--ty',mix(40,0,ease(cl((p-.72)/.2)))+'px')};
measure();draw();ha.classList.add('pos');let f;const go=()=>{cancelAnimationFrame(f);f=requestAnimationFrame(draw)};lenis?lenis.on('scroll',draw):0;addEventListener('scroll',go,{passive:true});addEventListener('resize',()=>{measure();draw()});
const ready=()=>{ha.classList.add('rdy');draw()};calm?ready():setTimeout(ready,scrollY>50?0:350);document.fonts?.ready.then(()=>{measure();draw()})}
})();
