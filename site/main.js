import{HOMES}from'./homes.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,q=s=>matchMedia(s).matches;
const move=root.classList.contains('move'),clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),smooth=x=>(x=clamp(x),x*x*(3-2*x));
const narrow=q('(max-width:699px)')&&q('(orientation:portrait)');
const src=n=>`assets/${n}${narrow?'_m':''}.webp`;

/* ---------- type and lazy pictures ---------- */
function split(el){if(el.dataset.done)return;el.dataset.done=1;const t=el.textContent.trim();el.setAttribute('aria-label',t);if(!/^H\d$/.test(el.tagName))el.setAttribute('role','text');
  el.innerHTML=t.split(/\s+/).map((w,i)=>`<span class="w" aria-hidden="true" style="--n:${i}"><i>${w}</i></span>`).join(' ')}
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');seen.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -8% 0px'});
const near=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.src=src(e.target.dataset.src);near.unobserve(e.target)}}),{rootMargin:'120% 60%'});
function dress(scope){
  $$('[data-split]',scope).forEach(el=>{split(el);if(!el.closest('.cap,.chap')){el.classList.add('split');seen.observe(el)}});
  $$('.rise',scope).forEach(el=>{el.style.setProperty('--n',[...el.parentElement.children].filter(x=>x.classList.contains('rise')).indexOf(el));seen.observe(el)});
  $$('img[data-src]',scope).forEach(el=>{el.decoding='async';near.observe(el)});
}
const fill=$('[data-fill]');fill.innerHTML=fill.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>`).join(' ');const words=$$('span',fill);
dress(document);

/* ---------- film: canvas frame sequence ---------- */
const N=120,film=$('.film'),mark=$('.mark'),intro=$('.intro'),caps=$$('.cap').map(e=>[e,...e.dataset.at.split(',').map(Number)]),canvas=$('.stage canvas');
let cur=0,paint=()=>{};
if(move){
  const g=canvas.getContext('2d',{alpha:false}),half=narrow||(q('(pointer:coarse)')&&q('(max-width:1180px)')),step=half?2:1,count=half?61:N,real=i=>Math.min(N-1,i*step);
  const file=i=>`sequence/${narrow?'m':'d'}/${String(narrow?i:real(i)).padStart(3,'0')}.webp`,pics=Array(count),order=[],had=new Set;
  for(const s of[16,8,4,2,1])for(let i=0;i<count;i+=s)if(!had.has(i)){had.add(i);order.push(i)}   // coarse to fine, so scrubbing works early
  let drawn=-1,next=0,done=0;
  const nearest=i=>{for(let d=0;d<count;d++){if(pics[i-d])return i-d;if(pics[i+d])return i+d}return-1};
  paint=()=>{const k=nearest(Math.min(count-1,Math.round(cur/step)));if(k<0||k===drawn)return;drawn=k;const m=pics[k],s=Math.max(canvas.width/m.width,canvas.height/m.height),w=m.width*s,h=m.height*s;g.imageSmoothingQuality='high';g.drawImage(m,(canvas.width-w)/2,(canvas.height-h)/2,w,h);canvas.dataset.frame=real(k)};
  const size=()=>{const d=Math.min(devicePixelRatio||1,1.5),w=Math.round(canvas.clientWidth*d),h=Math.round(canvas.clientHeight*d);if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h;drawn=-1;paint()}};
  const pull=async()=>{while(next<order.length){const i=order[next++],m=new Image;m.src=file(i);try{await m.decode();pics[i]=m;if(Math.abs(i*step-cur)<17){drawn=-1;kick()}}catch{}if(++done===count)canvas.dataset.ready=pics.filter(Boolean).length}};
  new ResizeObserver(size).observe(canvas);size();
  const go=()=>{for(let i=0;i<6;i++)pull()};document.readyState==='complete'?go():addEventListener('load',go,{once:true});
}

/* ---------- one scroll loop for everything that moves ---------- */
const chapters=$('.chapters'),chaps=$$('.chap'),rail=$$('.rail i'),mats=$('.materials'),track=$('#track'),pars=$$('[data-par]'),foot=$('.foot-mark'),bar=$('#bar'),tones=$$('[data-tone]'),links=$$('.bar nav a');
let raf=0,last=0,lastY=scrollY,at=-1,run=0;
const pinned=()=>move&&q('(min-width:900px)')&&!q('(pointer:coarse)');
function measure(){root.classList.toggle('pinned',pinned());run=pinned()?Math.max(0,track.scrollWidth-innerWidth):0;track.style.transform='';if(run)track.parentElement.scrollLeft=0;mats.style.setProperty('--run',run+'px');kick()}
const progress=(el,vh)=>{const r=el.getBoundingClientRect();return[clamp(-r.top/(r.height-vh)),r]};
let soft={ch:0,mt:0};
function frame(now){
  raf=0;const vh=innerHeight,y=scrollY,dt=Math.min(.1,(now-last)/1000);last=now;let busy=false;
  const chase=(from,to,rate,eps)=>{const v=Math.abs(to-from)<eps?to:from+(to-from)*(1-Math.exp(-dt*rate));if(v!==to)busy=true;return v};
  if(move){
    const[fp,fr]=progress(film,vh);if(fr.bottom>-vh||cur<1){
      cur=chase(cur,fp*1.03>1?N-1:fp*1.03*(N-1),10,.05);paint();
      mark.style.opacity=clamp(1-(cur-3)/12);mark.style.transform=`translateY(calc(-100% + ${(-cur*.55).toFixed(2)}vh))`;intro.style.opacity=clamp(1-cur/7);intro.style.visibility=cur>7?'hidden':'';
      for(const[e,a,b]of caps)e.classList.toggle('in',cur>=a&&cur<b)}
    const fb=fill.getBoundingClientRect(),n=Math.round(clamp((vh*.86-fb.top)/(fb.height+vh*.38))*words.length);words.forEach((w,i)=>w.classList.toggle('on',i<n));
    const[cp,cr]=progress(chapters,vh);if(cr.top<vh&&cr.bottom>-vh){
      soft.ch=chase(soft.ch,cp,11,.0004);const t=soft.ch*(chaps.length-.35);   // each home holds, then the next one rises
      chaps.forEach((c,i)=>{const inn=i?smooth((t-i+.45)/.45):1,out=i<chaps.length-1?smooth((t-i-.55)/.45):0,img=$('.pic img',c);
        c.style.visibility=inn>0&&out<1?'visible':'hidden';c.style.clipPath=i&&inn<1?`inset(${((1-inn)*100).toFixed(2)}% 0 0)`:'';
        img.style.transform=`translate3d(0,${((1-inn)*16-out*9).toFixed(2)}%,0) scale(${(1.12-.10*clamp(t-i+.45)+out*.05).toFixed(4)})`;
        c.classList.toggle('in',inn>.72&&out<.06&&cr.top<vh*.45);rail[i].style.setProperty('--v',clamp(t-i+(i?.1:0)).toFixed(3))})}
    if(run){const[mp]=progress(mats,vh);soft.mt=chase(soft.mt,mp,11,.0003);track.style.transform=`translate3d(${(-soft.mt*run).toFixed(1)}px,0,0)`}
    for(const p of pars){const r=p.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<vh)p.style.transform=`translate3d(0,${(((r.top+r.height/2)/vh-.5)*-9).toFixed(2)}%,0)`}
    const f=foot.getBoundingClientRect();if(f.top<vh)foot.firstElementChild.style.transform=`translateY(${((1-clamp((vh-f.top)/f.height))*46).toFixed(2)}%)`;
  }
  const tone=tones.findLast(t=>t.getBoundingClientRect().top<=40)||tones[0],top=y<vh*.35;
  if(Math.abs(y-lastY)>6||top){bar.classList.toggle('hide',y>lastY&&!top&&y>vh);lastY=y}
  bar.classList.toggle('on-light',tone.dataset.tone==='light');bar.classList.toggle('on-dark',tone.dataset.tone==='dark');bar.classList.toggle('top',top);
  const id=tone.id;if(id!==at){at=id;links.forEach(a=>a.classList.toggle('on',a.hash==='#'+id))}
  if(busy)kick();
}
function kick(){if(!raf&&!document.hidden)raf=requestAnimationFrame(frame)}
const wake=()=>{if(!raf)last=performance.now()-16;kick()};
addEventListener('scroll',wake,{passive:true});document.addEventListener('visibilitychange',wake);addEventListener('resize',measure);document.fonts.ready.then(measure);measure();

/* ---------- navigation: far jumps are a cut, not a blur of scrolling ---------- */
const menu=$('#menu'),burger=$('.burger');
burger.onclick=()=>{menu.showModal();burger.setAttribute('aria-expanded','true')};$('.shut',menu).onclick=()=>menu.close();menu.addEventListener('close',()=>burger.setAttribute('aria-expanded','false'));
function settle(){const y=scrollY,vh=innerHeight;const p=el=>progress(el,vh)[0];cur=p(film)*1.03>1?N-1:p(film)*1.03*(N-1);soft.ch=p(chapters);soft.mt=p(mats);lastY=y+1;last=performance.now()-16;if(raf)cancelAnimationFrame(raf);frame(performance.now())}
function jump(el){
  const go=()=>{if(menu.open)menu.close();if(home.open)home.close();el.scrollIntoView({block:'start',behavior:'instant'});settle()};
  const far=Math.abs(el.getBoundingClientRect().top)>innerHeight*1.5||menu.open||home.open;
  if(!move||!far&&!document.startViewTransition){go();return}
  if(!far){el.scrollIntoView({behavior:'smooth'});return}
  if(!document.startViewTransition){go();return}
  root.classList.add('jump');const t=document.startViewTransition(go);t.ready.catch(()=>{});t.finished.finally(()=>root.classList.remove('jump'))}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const el=$(a.hash);if(!el)return;e.preventDefault();jump(el);el.setAttribute('tabindex','-1');el.focus({preventScroll:true})});
for(const c of['#top','#statement'])$(c).style.outline='none';

/* ---------- light study ---------- */
const HOURS=[6,9,12,17,21],SAY=['Lamps, and a pale sea.','The sun finds the rug.','Bright enough to forget the lamps exist.','Low gold, straight through the open front.','Lamps again, and your own reflection.'];
const slide=$('#hours'),shots=$$('#hours-pics img'),out=$('#hour-out'),say=$('#hour-say');let told=0;
function light(){const h=+slide.value;let k=HOURS.findLastIndex(x=>x<=h);k=Math.min(k,HOURS.length-2);const f=clamp((h-HOURS[k])/(HOURS[k+1]-HOURS[k]));
  shots.forEach((s,i)=>s.style.opacity=i<=k?1:i===k+1?smooth(f):0);const m=Math.round(h*4)*15,t=`${String(m/60|0).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;out.value=t;slide.setAttribute('aria-valuetext',t);
  const n=f>.5?k+1:k;if(n!==told){told=n;say.textContent=SAY[n]}}
slide.addEventListener('input',()=>{cancelAnimationFrame(glide);touched=true;light()});let glide=0,touched=false;
function goto(h,ms=1100){cancelAnimationFrame(glide);const a=+slide.value,t0=performance.now();if(!move){slide.value=h;light();return}const f=t=>{const u=clamp((t-t0)/ms);slide.value=a+(h-a)*smooth(u);light();if(u<1)glide=requestAnimationFrame(f)};glide=requestAnimationFrame(f)}
$$('.ticks button').forEach(b=>{b.style.setProperty('--h',b.dataset.h);b.setAttribute('aria-label',`Show ${b.dataset.h}:00`);b.onclick=()=>{touched=true;goto(+b.dataset.h)}});
// the first time it is on screen, the day starts by itself
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();Promise.all(shots.map(s=>s.decode().catch(()=>{}))).then(()=>setTimeout(()=>{if(!touched)goto(9,2200)},500))}},{threshold:.6}).observe($('.light'));
light();

/* ---------- index rows with a following picture ---------- */
$('#rows').innerHTML=HOMES.map((h,i)=>`<li><button type="button" data-open="${h.id}" data-i="${i}"><b>${h.name}</b><span>${h.when}</span><span>${h.place}</span><em>View</em></button></li>`).join('');
const peek=$('.peek'),pk=$$('img',peek);
if(q('(hover:hover)')&&q('(min-width:900px)')){
  let x=0,y=0,tx=0,ty=0,r=0;const f=()=>{x+=(tx-x)*.14;y+=(ty-y)*.14;peek.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;r=Math.abs(tx-x)+Math.abs(ty-y)>.3?requestAnimationFrame(f):0};
  $('#rows').addEventListener('pointermove',e=>{const w=peek.offsetWidth,h=peek.offsetHeight;tx=clamp(e.clientX+30,0,innerWidth-w-20);ty=clamp(e.clientY-h/2,80,innerHeight-h-10);if(!peek.classList.contains('on')||!move){x=tx;y=ty}if(!r)r=requestAnimationFrame(f)});
  $$('#rows button').forEach((b,i)=>b.addEventListener('pointerenter',()=>{if(!pk[i].src)pk[i].src=src(HOMES[i].peek);pk.forEach((p,j)=>p.classList.toggle('on',i===j));peek.classList.add('on')}));
  $('#rows').addEventListener('pointerleave',()=>peek.classList.remove('on'));addEventListener('scroll',()=>peek.classList.remove('on'),{passive:true});
}

/* ---------- residence pages ---------- */
const home=$('#home'),page=$('#h-scroll');let opener=null;
function build(h){const nx=HOMES[(HOMES.indexOf(h)+1)%HOMES.length];
  page.innerHTML=`<div class="h-hero"><div class="pic"><img src="${src(h.hero)}" alt="${h.name}"></div><h2 id="h-name" data-split>${h.name}</h2></div>
  <section class="h-lead"><p>${h.lead}</p><div><dl>${h.facts.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><p class="fine">Demonstration residence. Details are illustrative.</p></div></section>
  <section class="plan"><div><h3>Walk the plan</h3><p class="how">Choose a room to see it.</p><svg viewBox="${h.view}" role="group" aria-label="Floor plan of ${h.name}">${h.rooms.map((r,i)=>`<rect class="room ${r.cls}" data-r="${i}" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" tabindex="0" role="button" aria-pressed="false" aria-label="${r.name||'Court'}"/><text x="${r.x+r.w/2}" y="${r.y+r.h/2+.28}"${r.w<6&&r.h>8?` transform="rotate(-90 ${r.x+r.w/2} ${r.y+r.h/2})"`:''}>${r.name}</text>`).join('')}</svg></div><figure><img alt=""><img alt=""><figcaption aria-live="polite"></figcaption></figure></section>
  <section class="h-gal"><h3>Through the house</h3><div tabindex="0" role="group" aria-label="Pictures of ${h.name}">${h.gallery.map(([n,c])=>`<figure><img loading="lazy" src="assets/${n}.webp" alt="${c}"><figcaption>${c}</figcaption></figure>`).join('')}</div></section>
  <section class="h-end"><button type="button" data-open="${nx.id}"><span>Next residence</span>${nx.name}</button><a class="cta" href="#viewing" data-for="${h.name}"><span>Arrange a viewing</span></a></section>`;
  dress(page);const im=$$('.plan img',page),cap=$('.plan figcaption',page),rooms=$$('.room',page);let on=0,cn=-1;
  const show=i=>{if(i===cn)return;cn=i;const r=h.rooms[i];rooms.forEach((e,j)=>{e.classList.toggle('on',i===j);e.setAttribute('aria-pressed',i===j)});cap.textContent=r.cap;const to=im[1-on],was=im[on];to.className='';to.alt=r.cap;to.src=`assets/${r.img}.webp`;const go=()=>{if(cn!==i)return;was.className='was';void to.offsetWidth;to.className='on';on=1-on};to.decode().then(go,go)};
  rooms.forEach((e,i)=>{e.addEventListener('click',()=>show(i));e.addEventListener('keydown',k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();show(i)}})});show(h.rooms.findIndex(r=>r.name.startsWith('Living')));page.scrollTop=0}
async function open(id,from){const h=HOMES.find(x=>x.id===id);if(!h)return;const was=home.open;if(!was)opener=document.activeElement;
  const pre=new Image;pre.src=src(h.hero);await Promise.race([pre.decode().catch(()=>{}),new Promise(r=>setTimeout(r,900))]);
  const go=()=>{peek.classList.remove('on');if(from)from.style.viewTransitionName='';build(h);if(!home.open)home.showModal();document.body.style.overflow='hidden';$('.h-hero img',page).style.viewTransitionName=from?'shot':''};
  if(move&&document.startViewTransition){if(from)from.style.viewTransitionName='shot';else root.classList.add('jump');const t=document.startViewTransition(go);t.ready.catch(()=>{});t.finished.finally(()=>{root.classList.remove('jump');const i=$('.h-hero img',page);if(i)i.style.viewTransitionName=''})}else go();
  $('.shut',home).focus({preventScroll:true});if(!was)try{history.pushState({home:id},'')}catch{}}
function shut(){if(!home.open)return;const go=()=>home.close();if(move&&document.startViewTransition){const t=document.startViewTransition(go);t.ready.catch(()=>{})}else go()}
home.addEventListener('close',()=>{document.body.style.overflow='';page.innerHTML='';opener?.focus?.({preventScroll:true});if(history.state?.home)try{history.back()}catch{}});
home.addEventListener('cancel',e=>{e.preventDefault();shut()});$('.shut',home).onclick=shut;addEventListener('popstate',()=>shut());
document.addEventListener('click',e=>{const v=e.target.closest('[data-for]');if(v){const r=$(`[name=home][value="${v.dataset.for}"]`);r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}))}
  const b=e.target.closest('[data-open],.open');if(!b)return;const c=b.closest('.chap');open(b.dataset.open||c.dataset.home,c?$('.pic img',c):null)},true);

/* ---------- demo form ---------- */
const form=$('#form'),said=$('#said');
form.addEventListener('change',e=>{if(e.target.name==='home'){const h=HOMES.find(x=>x.name===e.target.value);$(`[name=hour][value=${h.hour.toLowerCase()}]`).checked=true}});
form.addEventListener('submit',e=>{e.preventDefault();const bad=$$('[required]',form).find(i=>!i.checkValidity());
  if(bad){said.value=bad.id==='f-mail'?'Please add a valid email address.':'Please add your name.';bad.focus();return}
  const d=new FormData(form);said.value=`${d.get('home')} at ${d.get('hour')}. On a live site this request would now reach the AZGARD team. This is a demonstration, so nothing was sent.`;$$('.field input,.field textarea',form).forEach(i=>i.value='')});
