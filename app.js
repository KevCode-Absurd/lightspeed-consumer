(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let len;const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));

/* light and dark */
const tb=$('.theme'),KEY='km-theme';
const label=()=>{const d=root.dataset.theme==='dark';tb.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');tb.querySelector('span').textContent=d?'Light':'Dark';
  $('meta[name=theme-color]').content=getComputedStyle(root).getPropertyValue('--bg').trim()};
const flip=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem(KEY,root.dataset.theme)}catch{}label()};
tb.onclick=()=>{if(document.startViewTransition&&!calm){const r=tb.getBoundingClientRect();root.style.setProperty('--vx',r.left+r.width/2+'px');root.style.setProperty('--vy',r.top+r.height/2+'px');root.classList.add('vt');document.startViewTransition(flip).finished.finally(()=>root.classList.remove('vt'))}else{root.classList.add('fade');flip();setTimeout(()=>root.classList.remove('fade'),500)}};label();

/* menu */
const menu=$('.menu'),mb=$('.menu-open'),rest=$$('main,footer');
const setMenu=o=>{menu.classList.toggle('on',o);menu.inert=!o;mb.setAttribute('aria-expanded',o);rest.forEach(e=>e.inert=o);root.classList.toggle('lock',o);len&&(o?len.stop():len.start());o?$('.menu-close').focus():mb.focus({preventScroll:true})};
menu.inert=true;mb.onclick=()=>setMenu(true);$('.menu-close').onclick=()=>setMenu(false);
$$('.menu nav a').forEach(a=>a.onclick=()=>setMenu(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('on'))setMenu(false)});

/* words that darken as you read */
$$('[data-read],[data-door]').forEach(p=>{const w=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim())f.append(t);else{const s=document.createElement('span');s.className='w';s.textContent=t;f.append(s)}});c.replaceWith(f)}else w(c)})};w(p);p._w=$$('.w',p)});

/* sections arrive once */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.rise,.line,.grow').forEach(e=>io.observe(e));

/* characters answer when pressed */
$$('.who').forEach(b=>{let t;b.onclick=()=>{$$('.who.say').forEach(x=>x!==b&&x.classList.remove('say'));b.classList.toggle('say');b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');clearTimeout(t);t=setTimeout(()=>b.classList.remove('say'),5200)}});

/* accordion rows */
$$('.row>button').forEach(b=>b.onclick=()=>{const r=b.parentElement,o=!r.classList.contains('open');$$('.row.open',r.parentElement).forEach(x=>{x.classList.remove('open');$('button',x).setAttribute('aria-expanded',false);$('.more',x).inert=true});if(o){r.classList.add('open');b.setAttribute('aria-expanded',true);$('.more',r).inert=false}});
$$('.row:not(.open) .more').forEach(m=>m.inert=true);

/* the door: my tile grows to fill the screen, and I walk across while you read */
const open=$('.open');let door=null;if(open&&!calm){open.classList.add('live');const D=$('.door',open),slot=$('.slot',open),W=$('.walkme',open),tag=$('.tag',open),ws=$('[data-door]',open)._w,ha=$('.h-a',open),hb=$('.h-b',open),lp=(a,b,t)=>a+(b-a)*t,io3=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;let p=-1,k=0,wx=0,f=1,t0=0;
  door=()=>{const r=open.getBoundingClientRect(),vw=root.clientWidth,vh=innerHeight;if(r.bottom<0){root.classList.remove('dr','hp');return false}t0||=performance.now();const intro=1-(1-clamp((performance.now()-t0-350)/1300))**4;
    const goal=clamp(-r.top/(r.height-vh));if(p<0)p=goal;p+=(goal-p)*.14;const o=io3(clamp(p/.4)),rd=clamp((p-.36)/.5),L=slot.offsetLeft,T=slot.offsetTop,w=slot.offsetWidth,hh=slot.offsetHeight;
    const top=lp(lp(T+hh,T,intro),0,o),bot=lp(vh-T-hh,0,o),lf=lp(L,0,o),rt=lp(vw-L-w,0,o);D.style.clipPath=`inset(${top.toFixed(1)}px ${rt.toFixed(1)}px ${bot.toFixed(1)}px ${lf.toFixed(1)}px)`;D.style.setProperty('--t',clamp((o-.8)/.2).toFixed(3));
    root.classList.toggle('dr',top<30&&r.bottom>34);root.classList.toggle('hp',r.bottom>34);open.style.setProperty('--o',clamp(1-o*2.4).toFixed(3));tag.style.transform=`translate3d(${lf+14}px,${top+14}px,0)`;
    const g=parseFloat(getComputedStyle(D).paddingLeft),gx=rd*(vw-g*2-44),dx=gx-wx;wx+=dx*.12;const mv=o>.98&&Math.abs(dx)>.8;if(mv){k+=.22;if(Math.abs(dx)>4)f=dx<0?-1:1}
    const s=lp(w*.42/35,1,o),x=lp(L+w/2,g+22+wx,o)-17.5,y=lp(T+hh-hh*.08+(1-intro)*hh,vh*.88+1,o)-54;W.style.transform=`translate3d(${x.toFixed(1)}px,${(y-(mv?Math.abs(Math.sin(k))*4:0)).toFixed(1)}px,0) scale(${(s*f).toFixed(3)},${s.toFixed(3)})`;
    ha.style.transform=`translate3d(${(-o*46).toFixed(2)}vw,0,0)`;hb.style.transform=`translate3d(${(o*46).toFixed(2)}vw,0,0)`;const n=rd*ws.length*1.12;ws.forEach((e,i)=>e.classList.toggle('lit',i<n));
    return intro<1||Math.abs(goal-p)>.0006||Math.abs(dx)>.5}}

/* the lift: scroll takes me down through a business, one floor at a time */
const deep=$('.deep');let lift=null;if(deep&&!calm){deep.classList.add('live');const world=$('.world',deep),rooms=$$('.room',deep),arts=$$('article',deep),bt=$$('.floors button',deep),st=$('.stage',deep),n=rooms.length;let p=-1,cur=0,step=0,cy=0;
  const size=()=>{step=rooms[1].offsetTop-rooms[0].offsetTop;cy=(innerWidth<760?st.clientHeight*.33:st.clientHeight*.52)-rooms[0].offsetHeight/2};size();addEventListener('resize',size);
  bt.forEach((b,i)=>b.onclick=()=>{const y=deep.offsetTop+(deep.offsetHeight-innerHeight)*i/(n-1);len?len.scrollTo(y,{duration:1.3}):scrollTo({top:y,behavior:'smooth'})});
  lift=()=>{const r=deep.getBoundingClientRect(),vh=innerHeight;root.classList.toggle('sea',r.top<34&&r.bottom>34);if(r.top>vh||r.bottom<0)return false;const raw=clamp(-r.top/(r.height-vh))*(n-1),f=Math.floor(raw),t=raw-f,ease=f+(t<.5?4*t*t*t:1-(-2*t+2)**3/2);if(p<0)p=ease;const d=ease-p;p+=d*.14;
    world.style.transform=`translate3d(0,${(cy-p*step).toFixed(1)}px,0)`;$('.lift',deep).style.setProperty('--sw',(d*9).toFixed(2)+'deg');
    const i=Math.round(p);if(i!==cur){cur=i;arts.forEach((a,k)=>a.classList.toggle('on',k===i));bt.forEach((b,k)=>k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}rooms.forEach((m,k)=>m.classList.toggle('on',k===i));return Math.abs(d)>.002}}

/* one frame loop: only runs while something moves */
const walks=$$('.line .me').map(el=>({el,sec:el.closest('section'),line:el.parentElement,x:0,k:0,on:false}));
const tiles=$$('.tile').map(el=>({el,d:+el.dataset.d,x:0,y:0}));
let mx=0,my=0,raf=0;const kick=()=>{raf||=requestAnimationFrame(tick)};
function tick(){raf=0;let busy=false;const vh=innerHeight;
  $$('[data-read]').forEach(p=>{const r=p.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const q=calm?1:clamp((vh*.86-r.top)/(r.height+vh*.34)),n=q*p._w.length;p._w.forEach((s,i)=>s.classList.toggle('lit',i<n))});
  walks.forEach(w=>{const r=w.sec.getBoundingClientRect(),q=(vh*.72-r.top)/r.height,on=q>0&&q<1.04;if(on!==w.on){w.on=on;w.el.classList.toggle('on',on);if(on&&q<.2)w.x=0}
    if(!on)return;const goal=clamp(q)*(w.line.clientWidth-(w.line.querySelector('.who')?118:44)),dx=goal-w.x;
    if(calm)w.x=goal;else w.x+=dx*.09;const mv=!calm&&Math.abs(dx)>.6;if(mv){busy=true;w.k+=clamp(Math.abs(dx)*.02,.12,.3);if(Math.abs(dx)>4)w.f=dx<0?-1:1}
    w.el.style.transform=`translate3d(${w.x.toFixed(1)}px,${mv?(-Math.abs(Math.sin(w.k))*4).toFixed(1):0}px,0) scaleX(${w.f||1})`});
  if(!calm)tiles.forEach(t=>{const r=scrollY;if(r>vh*1.4)return;const gx=mx*t.d*26,gy=my*t.d*18-(open&&open.classList.contains('live')?r*t.d*.06:r*t.d*.34);t.x+=(gx-t.x)*.08;t.y+=(gy-t.y)*.12;if(Math.abs(gx-t.x)+Math.abs(gy-t.y)>.3)busy=true;t.el.style.transform=`translate3d(${t.x.toFixed(1)}px,${t.y.toFixed(1)}px,0)`});
  if(door&&door())busy=true;
  if(lift&&lift())busy=true;
  if(busy)kick()}
addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);
if(matchMedia('(hover:hover)').matches)addEventListener('mousemove',e=>{if(scrollY>innerHeight)return;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;kick()},{passive:true});
document.fonts?.ready.then(kick);kick();

/* one dot for each fund: press a measure and I walk to where I stand */
const fu=$('.funds');if(fu){const box=$('.fdots',fu),me=$('.fme',fu),out=$('output',fu),N=184,R=8,ds=[];for(let i=0;i<N;i++){const d=document.createElement('i');d.style.transitionDelay=(i/R|0)*22+'ms';box.append(d);ds.push(d)}
  let now=0,fr=0;const show=b=>{const p=+b.dataset.p,n=Math.round(N*p/100);$$('.fpick button',fu).forEach(x=>x.setAttribute('aria-pressed',x===b));$('.fn',fu).textContent=b.dataset.n;$('.ft',fu).textContent=b.dataset.t;$('.fy',fu).textContent=b.dataset.you;$('.fm',fu).textContent=b.dataset.mid;
    ds.forEach((d,i)=>d.classList.toggle('on',i<n));me.style.left=((n-1)/R|0)/23*100+'%';cancelAnimationFrame(fr);const a=now,t0=performance.now();const f=t=>{const q=calm?1:clamp((t-t0)/900),v=a+(p-a)*(1-(1-q)**3);out.textContent=Math.round(v)+'%';if(q<1)fr=requestAnimationFrame(f);else now=p};fr=requestAnimationFrame(f)};
  const bs=$$('.fpick button',fu);bs.forEach(b=>b.onclick=()=>{if(b.getAttribute('aria-pressed')==='true'){ds.forEach(d=>d.classList.remove('on'));me.style.left='0%';now=0;setTimeout(()=>show(b),calm?0:420)}else show(b)});
  if(calm)show(bs[0]);else{out.textContent='0%';new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();show(bs[0])}},{threshold:.35}).observe($('.fplot',fu))}}

/* smooth wheel scrolling; touch keeps the phone's own */
if(!calm&&window.Lenis){root.style.scrollBehavior='auto';len=new Lenis({autoRaf:true,lerp:.11,allowNestedScroll:true,anchors:{offset:-76}})}
window.KM={$,$$,calm,clamp};
})();
