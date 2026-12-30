// Page behaviour: scroll progress, clock, statement horizon, demo form. The 3D walk lives in walk.js.
const $=s=>document.querySelector(s),root=document.documentElement;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const walk=$('.walk'),stage=$('.stage'),beats=[...document.querySelectorAll('.beats figure')],statement=$('.statement'),timed=[...document.querySelectorAll('[data-time]')];

const mats=[['Concrete','Board-marked, left raw','#8b8984','#13242c'],['Cedar','Upper rooms and soffit','#9a6a4e','#fff'],['Walnut','Living-room wall','#5d4030','#fff'],['Bronze','Window frames','#33271e','#fff'],['Linen','Sofa and shades','#dccfb9','#13242c'],['Stone','Terrace and pool edge','#5c6468','#fff']];
$('#mats').innerHTML=mats.map(([n,t,b,c])=>`<li style="background:${b};color:${c}"><span><b>${n}</b>${t}</span></li>`).join('');

$('#form').addEventListener('submit',e=>{e.preventDefault();const bad=[...e.target.querySelectorAll('[required]')].find(i=>!i.checkValidity());
  if(bad){$('#said').textContent=bad.id==='f-mail'?'Add a valid email address to try the form.':'Add a name to try the form.';bad.focus();return}
  e.target.reset();$('#said').textContent='That is how it would work. This is a demo, so nothing was sent.'});

// clock: walk runs 05:42 to 12:00, then each section carries its own hour
const min=t=>{const[h,m]=t.split(':');return h*60+ +m},fmt=m=>`${String(m/60|0).padStart(2,'0')}:${String(Math.floor(m%60)).padStart(2,'0')}`;
let shown='';
function clock(m,name){const t=fmt(m);if(t+name===shown)return;shown=t+name;$('#time').textContent=t;$('#hour').textContent=name;$('#sun').style.left=`calc(${(m/1440*100).toFixed(2)}% - 4px)`}

let scene=null,cur=0,last=0,raf=0;
const scrub=root.classList.contains('scrub');
const WHEN=[[.17,.34],[.40,.54],[.75,2]];   // when each caption shows, in walk progress
// walk progress p to path position 0..4, resting at each anchor
const path=p=>ease(.0,.24,p)+ease(.24,.46,p)+ease(.46,.60,p)+ease(.62,.80,p);
function frame(now){
  raf=0;const vh=innerHeight,y=scrollY,span=walk.offsetHeight-vh,target=clamp(y/span),dt=Math.min(.1,(now-last)/1000);last=now;
  cur=Math.abs(target-cur)<.0002?target:cur+(target-cur)*(1-Math.exp(-dt*8));
  if(scrub){
    const p=cur;stage.style.setProperty('--card',ease(.88,1,p));stage.style.setProperty('--intro',1-ease(.01,.07,p));
    let scrim=0;beats.forEach((b,i)=>{const[a,z]=WHEN[i],on=ease(a,a+.04,p)*(1-ease(z-.04,z,p));b.style.setProperty('--on',on);scrim=Math.max(scrim,on)});stage.style.setProperty('--scrim',scrim);
    const r=statement.getBoundingClientRect();statement.style.setProperty('--dawn',`${(100-ease(.05,.85,clamp(-r.top/(r.height-vh)))*100).toFixed(2)}%`);
  }
  const mid=vh*.5,sec=timed.filter(s=>s.getBoundingClientRect().top<mid).pop();
  if(sec)clock(min(sec.dataset.time),sec.dataset.hour);
  else{const w=scrub?cur:clamp(y/(walk.offsetHeight||1)),s=scrub?path(w)/4:w,m=342+s*378;clock(m,m<450?'Dawn':m<690?'Morning':'Noon')}
  const seen=y<walk.offsetHeight;
  if(scene&&seen)scene.draw(path(cur),now/1000);
  if((scene&&seen)||cur!==target)kick();
}
function kick(){if(!raf&&!document.hidden){raf=requestAnimationFrame(frame)}}
for(const e of['scroll','resize','visibilitychange'])addEventListener(e,()=>{if(!raf)last=performance.now()-16;kick()},{passive:true});
kick();

if(scrub){
  $('.go').addEventListener('click',e=>{e.preventDefault();scrollTo({top:(walk.offsetHeight-innerHeight)*.24,behavior:'smooth'})});
  // Poster first; the 3D layer loads after the page has painted.
  const start=async()=>{try{await document.fonts.load('800 100px "Halflight Display"','HALFLIGHT');const{createWalk}=await import('./walk.js');scene=await createWalk($('#gl'),$('#mark'));scene.draw(path(cur),0);root.classList.add('live');kick()}
    catch(err){console.warn('Halflight: 3D walk unavailable, using posters.',err);scene=null;root.classList.remove('live');root.classList.replace('scrub','lite')}};
  document.readyState==='complete'?start():addEventListener('load',start,{once:true});
}
