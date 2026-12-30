{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sv=(d,b='0 0 48 48',w=2)=>`<svg viewBox="${b}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const mark={
 Bhor:sv('<path d="M6 34h36M13 34a11 11 0 0 1 22 0M24 9v7M9 18l5 5M39 18l-5 5"/>',undefined,3),
 Shiuli:sv('<circle cx="24" cy="24" r="4.5"/>'+[0,60,120,180,240,300].map(a=>`<path transform="rotate(${a} 24 24)" d="M24 18c-6-5-4-12 1-13 4 3 4 9-1 13"/>`).join(''),undefined,3),
 'Pata Books':sv('<path d="M24 5c14 11 14 24 0 32C10 29 10 16 24 5zM24 16v28M24 27l7-5M24 27l-7-5"/>',undefined,3),
 Ghuri:sv('<path d="M24 4l14 15-14 17-14-17zM10 19h28M24 4v32c0 5 7 4 6 9"/>',undefined,3),
 'Studio Mati':sv('<path d="M7 24h34a17 17 0 0 1-34 0zM16 17V9h16v8"/>',undefined,3)};
const arrow=sv('<path d="M5 24h38M30 11l13 13-13 13"/>',undefined,2.6);
const twice=h=>h+h.replace(/<li/g,'<li aria-hidden="true"').replace(/ alt="[^"]*"/g,' alt=""');
const four=h=>twice(h+h.replace(/<li/g,'<li aria-hidden="true"').replace(/ alt="[^"]*"/g,' alt=""'));

$('#facts').innerHTML=four([['5','brands on this page'],['6','services'],['4','steps to launch'],['24h','to a first reply'],['17','Blender scenes'],['1','designer']].map(([b,t])=>`<li><b>${b}</b>${t}</li>`).join(''));
$('#names').innerHTML=four(Object.entries(mark).map(([n,s])=>`<li>${s}${n}</li>`).join(''));
$('#gal').innerHTML=twice([['g_poster','Ghuri kite sport posters in cobalt and lime'],['g_tote','Pata Books tote bag with two books'],['g_paper','Studio Mati letterhead, envelope and cards'],['g_coffee','Bhor coffee pouch, paper cup and mug'],['g_skin','Shiuli serum bottle, jar and box'],['g_phone','Bhor social feed on a phone']].map(([i,a])=>`<li><img src="img/${i}.webp" width="760" height="860" alt="${a}"></li>`).join(''));
$('#serv').innerHTML=[
 ['Brand identity','Name, mark, colours and the rules that hold them together.','<path d="M24 5l11 17-7 14h-8l-7-14zM24 5v17M20 42h8"/><circle cx="24" cy="25" r="3"/>'],
 ['Social feeds','A grid people recognise before they read the handle.','<rect x="13" y="4" width="22" height="40" rx="4"/><path d="M13 14h22M13 24h22M13 34h22M24 14v20"/>'],
 ['Posters and campaigns','One big idea, large enough to read from a bus.','<path d="M8 20v9h6l17 9V11l-17 9zM36 19c3 3 3 8 0 11M15 29l3 11h5l-3-9"/>'],
 ['Shop signage','Awnings, windows and the sign above the door.','<path d="M7 19l4-11h26l4 11zM7 19c0 6 8 6 8.500 0 0 6 8.500 6 8.500 0 0 6 8.500 6 8.500 0 .5 6 8.500 6 8.500 0M10 25v17h28V25M20 42V31h8v11"/>'],
 ['Packaging','Pouches, bottles and boxes that want to be picked up.','<path d="M24 5l17 9v20l-17 9-17-9V14zM7 14l17 9 17-9M24 23v20M15.500 9.500l17 9"/>'],
 ['Print and stationery','Letters, cards and envelopes with proper paper.','<path d="M12 5h17l8 8v30H12zM29 5v8h8M18 22h13M18 29h13M18 36h8"/>']
].map(([h,p,i],k)=>`<li style="--d:${k*.07}s"><article><div>${sv(i,undefined,1.7)}</div><div><h3>${h}</h3><p>${p}</p></div></article></li>`).join('');
const W=[['bhor','Bhor','Identity and packaging','Coffee pouches, cups, mugs and tins in aubergine, marigold and pink'],['shiuli','Shiuli','Packaging and art direction','Night-flower skincare bottles and jars on pale stone'],['mati','Studio Mati','Identity and signage','Clay lettering above a shelf of ceramic pots'],['ghuri','Ghuri','Outdoor campaign','A kite flyer beside a bus shelter poster that says Catch wind'],['pata','Pata Books','Shopfront and book covers','A green bookshop with a striped awning and full window']];
$('#cols').innerHTML=W.map(([i,n,t,a])=>`<a href="#case"><div class="ph"><div><img src="img/w_${i}.webp" width="1120" height="840" alt="${a}"></div></div><div class="cap"><h3>${n}</h3><p>${t}</p>${arrow}</div></a>`).join('');
$('#case-l').innerHTML=[['Bhor','bhor','Identity system','A sunrise you can read at the back of a cafe','2026'],['Shiuli','shiuli','Packaging','One orange stem became every cap and lid','2026'],['Ghuri','ghuri','Campaign','Two words, two colours and a lot of sky','2025'],['Pata Books','pata','Signage','Six covers that sell each other from the window','2025'],['Studio Mati','mati','Visual identity','A bowl, a line and the colour of the clay','2024']].map(([n,i,k,t,y])=>`<li class="rv"><a href="#contact" data-i="${i}"><h3>${mark[n]}${n}</h3><span class="k">${k}</span><span>${t}</span><span>${y}</span></a></li>`).join('');
$('#kind').innerHTML=twice([['t_1','Arun','Bhor, coffee','I asked for a logo. I got a morning. Regulars now ask to keep the cups.'],['t_4','Mitali','Ghuri, kite sport','Two words on a poster, and I still want to go outside every time I see it.'],['t_3','Felix','Pata Books','She read the books before drawing the covers. All six of them.'],['t_2','Nadia','Studio Mati','The sign looks like it came out of our own kiln, because in the end it did.']].map(([i,n,r,q])=>`<li><img src="img/${i}.webp" width="560" height="640" alt="3D portrait of ${n}"><blockquote><p>“${q}”</p><cite>${n}<small>${r}</small></cite></blockquote></li>`).join(''));

const S=[['Listen','Every project starts with a long chat and a taste, a sniff or a go of whatever you make. I want to know who buys it and who nearly does.','<path d="M15 20a10 10 0 0 1 20 0c0 9-9 9-9 16a5 5 0 0 1-9 3M20 20a5 5 0 0 1 10 0c0 3-3 4-4 6"/>'],['Sketch','Two weeks of paper, scissors and paint. You see three directions, all of them loose enough to argue with.','<path d="M8 40l3-11L33 7l8 8-22 22zM28 12l8 8M11 29l8 8"/>'],['Build','The chosen idea gets modelled in 3D, so you can judge the pouch on a shelf and the sign on a street before paying a printer.','<path d="M24 6l15 8v18l-15 9-15-9V14zM9 14l15 9 15-9M24 23v18"/>'],['Launch','Final files, a short rulebook and a day on site while the sign goes up. Then I come back as a customer.','<path d="M24 4c8 6 10 15 8 25H16c-2-10 0-19 8-25zM16 22l-6 7v7l6-4M32 22l6 7v7l-6-4M21 35l3 8 3-8"/><circle cx="24" cy="17" r="3.500"/>']];
const st=$('#step-t');let cur=-1,tm;
$('#steps').innerHTML=S.map(([n,,i],k)=>`<button class="rv" style="--d:${k*.08}s" aria-pressed="false">${k+1}${sv(i,undefined,1.1)}<strong>${n}</strong></button>`).join('');
const go=k=>{if(k===cur)return;cur=k;$$('#steps button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k));st.classList.add('sw');clearTimeout(tm);tm=setTimeout(()=>{st.textContent=S[k][1];st.classList.remove('sw')},220)};
$$('#steps button').forEach((b,k)=>{b.addEventListener('pointerenter',()=>go(k));b.addEventListener('focus',()=>go(k));b.addEventListener('click',()=>go(k))});go(0);

// blur-in on entry, and again on the way back
const seen=new IntersectionObserver(E=>E.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{rootMargin:'0px 0px -7% 0px'});$$('.rv').forEach(e=>seen.observe(e));

// service cards: one pile, dealt out
const sec=$('.serv'),cards=$$('.serv li');let open=calm;
const pile=()=>{const wide=innerWidth>1000,b=sec.getBoundingClientRect();cards.forEach((c,k)=>{if(open||!wide){c.style.transform='';c.style.zIndex=1;return}
 const x=c.offsetLeft+c.offsetWidth/2,y=c.offsetTop+c.offsetHeight/2;c.style.zIndex=9-k;c.style.transform=`translate(${b.width/2-x}px,${b.height*.42-y}px) rotate(${[-4,3,6,-7,5,-2][k]}deg)`})};
pile();addEventListener('resize',pile);
new IntersectionObserver(([e])=>{if(calm)return;open=e.isIntersecting;pile()},{rootMargin:'0px 0px -34% 0px',threshold:.02}).observe(sec);

// pictures unroll behind a moving wave
const ph=$$('.ph').map(e=>({e,c:e.firstElementChild,p:0}));
if(!calm){let last=0;const f=t=>{requestAnimationFrame(f);const dt=Math.min(.05,(t-last)/1000);last=t;for(const o of ph){const r=o.e.getBoundingClientRect(),vh=innerHeight;if(r.top>vh*1.3||r.bottom<-vh*.3){o.p=r.bottom<0?1:0;continue}
 const goal=Math.min(1,Math.max(0,(vh*.98-r.top)/(Math.min(r.height,vh*.8)*.95)));o.p+=(goal-o.p)*(1-Math.exp(-dt*4.2));if(o.p>.995){if(o.c.style.clipPath)o.c.style.clipPath='';continue}
 const a=7*Math.sin(Math.PI*Math.min(1,o.p*1.02))+1;let s='0 0,100% 0';for(let i=24;i>=0;i--){const x=i/24;s+=`,${(x*100).toFixed(1)}% ${(o.p*104+a*Math.sin(x*7+t*.0024)+a*.4*Math.sin(x*13-t*.0017)-2).toFixed(2)}%`}
 o.c.style.clipPath=`polygon(${s})`}};requestAnimationFrame(f)}

// fast scrolling smears the work pictures vertically, like a real shutter
if(!calm){const d=document.createElement('div');d.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="mb" x="0" y="-10%" width="100%" height="120%"><feGaussianBlur stdDeviation="0 0"/></filter></svg>';document.body.append(d);
 const g=d.querySelector('feGaussianBlur'),im=$$('.ph img');let y0=scrollY,b=0,t0=0,on=false,go=0;
 const f=t=>{const dt=Math.max(8,t-t0);t0=t;const v=Math.abs(scrollY-y0)/dt*16;y0=scrollY;b+=(Math.min(16,Math.max(0,v-10)*.22)-b)*.35;const s=b>.6;if(s)g.setAttribute('stdDeviation','0 '+b.toFixed(1));if(s!==on){on=s;im.forEach(i=>i.style.filter=s?'url(#mb)':'')}
  if(b>.05||v>0)requestAnimationFrame(f);else{go=0;b=0}};
 addEventListener('scroll',()=>{if(!go){go=1;t0=performance.now()-16;requestAnimationFrame(f)}},{passive:true})}

// picture that follows the pointer over the case list
const pk=$('#peek'),pi=pk.firstElementChild;let px=0,py=0,tx=0,ty=0,on=0;
$$('#case-l a').forEach(a=>{a.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;pi.src=`img/w_${a.dataset.i}.webp`;if(!on){px=e.clientX;py=e.clientY}on=1;pk.classList.add('on');tick()});a.addEventListener('pointerleave',()=>{on=0;pk.classList.remove('on')});a.addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY})});
let run=0;function tick(){if(run)return;run=1;const f=()=>{px+=(tx-px)*.14;py+=(ty-py)*.14;const x=Math.min(innerWidth-270,px+26),y=Math.min(innerHeight-200,py+20);pk.style.transform=`translate(${x}px,${y}px) rotate(${Math.max(-9,Math.min(9,(tx-px)*.08))}deg)`;if(on||Math.abs(tx-px)>1)requestAnimationFrame(f);else run=0};f()}

// nav
const nav=$('#nav'),mb=$('#menu'),ml=$('#links');const setM=o=>{mb.setAttribute('aria-expanded',o);ml.classList.toggle('open',o)};
mb.addEventListener('click',()=>setM(mb.getAttribute('aria-expanded')!=='true'));ml.addEventListener('click',()=>setM(false));addEventListener('keydown',e=>{if(e.key==='Escape')setM(false)});document.addEventListener('pointerdown',e=>{if(!nav.contains(e.target))setM(false)});
let ly=0;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-ly)<6)return;const o=mb.getAttribute('aria-expanded')==='true';nav.classList.toggle('up',y>ly&&y>200&&!o);ly=y},{passive:true});
}
