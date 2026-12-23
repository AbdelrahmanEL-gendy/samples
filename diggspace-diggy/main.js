(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* header */
const hd=$('.hd');const solid=()=>hd.classList.toggle('on',scrollY>12);solid();addEventListener('scroll',solid,{passive:true});
const shut=x=>$$('.has').forEach(l=>{if(l!==x){$('button',l).setAttribute('aria-expanded',false);$('.mega',l).classList.remove('open')}});
$$('.has').forEach(l=>{const b=$('button',l),m=$('.mega',l);b.onclick=()=>{const o=!m.classList.contains('open');shut(l);m.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
if(matchMedia('(hover:hover)').matches){l.onmouseenter=()=>{if(innerWidth>991){shut(l);b.setAttribute('aria-expanded',true)}};l.onmouseleave=()=>{if(innerWidth>991){b.setAttribute('aria-expanded',false);m.classList.remove('open')}l.classList.remove('shut')}}
l.addEventListener('focusout',e=>{if(innerWidth>991&&!l.contains(e.relatedTarget)){m.classList.remove('open');b.setAttribute('aria-expanded',false)}})});
const bg=$('.bg');bg.onclick=()=>{const o=hd.classList.toggle('op');bg.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
addEventListener('keydown',e=>{if(e.key!=='Escape')return;const o=$('.mega.open');if(o){const b=o.previousElementSibling;shut();b.focus()}$$('.has').forEach(l=>l.classList.add('shut'));if(hd.classList.contains('op')){bg.click();bg.focus()}});
/* rails */
$$('.tr').forEach(t=>{const sec=t.parentElement,k=[...t.children],tabs=$$('[data-tab]',sec),[pv,nx]=$$('[data-dir]',sec),num=$('.ps b',sec),step=k.length/tabs.length;let cur=0;
const x=i=>k[i].offsetLeft-k[0].offsetLeft,to=i=>t.scrollTo({left:x(Math.max(0,Math.min(k.length-1,i))),behavior:calm?'auto':'smooth'});
const per=()=>Math.max(1,Math.round(t.clientWidth/(k[1].offsetLeft-k[0].offsetLeft)-.3));
const sync=()=>{const end=t.scrollLeft>=t.scrollWidth-t.clientWidth-4;cur=end&&per()>1?k.length-per():k.reduce((b,_,i)=>Math.abs(x(i)-t.scrollLeft)<Math.abs(x(b)-t.scrollLeft)?i:b,0);if(end&&per()===1)cur=k.length-1;num.textContent=per()>1?`${cur+1} to ${cur+per()}`:cur+1;pv.disabled=t.scrollLeft<4;nx.disabled=end;const ti=Math.floor(cur/step);tabs.forEach((b,i)=>{const on=i===ti;if(on&&b.getAttribute('aria-pressed')!=='true'&&b.parentElement.scrollWidth>b.parentElement.clientWidth)b.parentElement.scrollTo({left:b.offsetLeft-b.parentElement.offsetLeft-20,behavior:calm?'auto':'smooth'});b.setAttribute('aria-pressed',on)})};
let r;t.addEventListener('scroll',()=>{cancelAnimationFrame(r);r=requestAnimationFrame(sync)},{passive:true});addEventListener('resize',sync);sync();
pv.onclick=()=>to(cur-per());nx.onclick=()=>to(cur+per());tabs.forEach((b,i)=>b.onclick=()=>to(i*step));t.goTab=i=>to(i*step)});
$$('[data-go]').forEach(a=>a.addEventListener('click',()=>$('.pb .tr,.fs .tr')?.goTab(+a.dataset.go)));
/* one-off reveals */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.45});$$('.pz,.go ol').forEach(e=>io.observe(e));
/* films */
const lb=$('.lb'),box=$('div',lb);$$('[data-yt]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();box.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${a.dataset.yt}?autoplay=1&rel=0" title="Diggspace film" allow="autoplay;encrypted-media;fullscreen" allowfullscreen></iframe>`;lb.showModal()}));
$('button',lb).onclick=()=>lb.close();lb.onclick=e=>{if(e.target===lb)lb.close()};lb.onclose=()=>box.innerHTML='';
/* Diggy looks at you */
if(!calm&&matchMedia('(pointer:fine)').matches){let q;addEventListener('pointermove',e=>{cancelAnimationFrame(q);q=requestAnimationFrame(()=>$$('.diggy').forEach(s=>{const b=s.getBoundingClientRect();if(b.bottom<0||b.top>innerHeight)return;const dx=e.clientX-(b.left+b.width*.45),dy=e.clientY-(b.top+b.height*.34),d=Math.hypot(dx,dy)||1,m=Math.min(1,d/260);$$('.dg-pupil',s).forEach(p=>p.style.transform=`translate(${dx/d*46*m}px,${dy/d*(dy<0?52:30)*m}px)`)}))},{passive:true})}
/* B: problems by profile */
$$('.pg article button').forEach(b=>b.onclick=()=>{const a=b.closest('article');if(a.classList.contains('open')&&innerWidth>991)return;const o=!a.classList.contains('open');$$('article',a.parentElement).forEach(x=>{x.classList.remove('open');$('button',x).setAttribute('aria-expanded',false)});a.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
const grp=i=>{$$('.pg').forEach((g,j)=>g.hidden=i!==j);$$('[data-grp]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))};$$('[data-grp]').forEach((b,i)=>b.onclick=()=>grp(i));if($('.pg'))$$('[data-go]').forEach(a=>a.addEventListener('click',()=>grp(+a.dataset.go)));
/* C: pick a film */
$$('[data-film]').forEach((b,i,all)=>b.onclick=()=>{all.forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.scr>img').forEach((m,j)=>m.classList.toggle('on',i===j));const p=$('.pl-b');p.dataset.yt=b.dataset.film;p.href='https://www.youtube.com/watch?v='+b.dataset.film;p.setAttribute('aria-label','Play the film '+b.dataset.name)});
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
leaf.style.setProperty('--o',(ha.classList.contains('rdy')?mix(73,100,cl(t*1.6)):0)+'deg');
const z=Math.min(2.4,1+(w/S.w-1)*.42),go2=cl(p/.42);dg.style.transform=`translate(${-(dg.offsetLeft+dg.offsetWidth*z)*1.08*go2*go2}px,${(z-1)*S.H*.1}px) scale(${z})`;dg.style.visibility=go2===1?'hidden':'';rays.style.opacity=ha.classList.contains('rdy')?1-cl(p/.08):0;cp.style.opacity=1-cl((p-.03)/.12);cp.style.visibility=p>.16?'hidden':'';
const q=cl((p-.62)/.2);sh.style.opacity=q;if(!no)rv.style.opacity=q;st.style.setProperty('--ty',mix(40,0,ease(cl((p-.72)/.2)))+'px')};
measure();draw();ha.classList.add('pos');let f;const go=()=>{cancelAnimationFrame(f);f=requestAnimationFrame(draw)};addEventListener('scroll',go,{passive:true});addEventListener('resize',()=>{measure();draw()});
const ready=()=>{ha.classList.add('rdy');draw()};calm?ready():setTimeout(ready,scrollY>50?0:350);document.fonts?.ready.then(()=>{measure();draw()})}
})();
