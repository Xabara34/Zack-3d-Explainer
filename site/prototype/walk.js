// Moves a real camera through a few rendered stills. Each still has a depth map, so it becomes a
// relief mesh in shared world space; consecutive stills are re-projected to one camera and dissolved.
const ORDER=['01_pool_dawn','02_pool_approach','03_threshold_glass','04_living_entry','05_interior_midday'];
const GW=512,GH=288,TAN=18/26,FIT=9/16;
const VS=`#version 300 es
precision highp float;precision highp sampler2D;
uniform sampler2D uD;uniform vec4 uQ,uVQ;uniform vec3 uP,uVP;uniform float uT;uniform vec2 uF;
out vec3 vW;out float vS,vP;
const ivec2 G=ivec2(${GW},${GH});
float inv(ivec2 p){vec2 c=texelFetch(uD,clamp(p,ivec2(0),G-1),0).rg*255.;return(c.x*256.+c.y)/65535.*2.;}
vec3 rot(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){
  ivec2 p=ivec2(gl_VertexID%G.x,gl_VertexID/G.x);vec2 uv=vec2(p)/vec2(G-1);
  vP=texelFetch(uD,p,0).b;
  float d=inv(p),lo=d,hi=d;
  for(int i=0;i<4;i++){ivec2 o=ivec2(i==0?1:i==1?-1:0,i==2?1:i==3?-1:0);float n=inv(p+o);lo=min(lo,n);hi=max(hi,n);}
  vS=smoothstep(.06,.2,(hi-lo)/max(hi,1e-4))*step(.004,hi);
  float z=1./max(d,.004);   // beyond 250 m parallax is invisible, and huge depths cost precision
  vec3 w=rot(uQ,vec3((uv.x*2.-1.)*uT,(1.-uv.y*2.)*uT*${FIT},-1.)*z)+uP;vW=w;
  vec3 c=rot(vec4(-uVQ.xyz,uVQ.w),w-uVP);
  gl_Position=vec4(c.x/uF.x,c.y/uF.y,-c.z-.1,-c.z);
}`;
const FS=`#version 300 es
precision highp float;
in vec3 vW;in float vS,vP;out vec4 o;
uniform sampler2D uC,uM,uX;uniform float uA,uCut,uHole,uHasM,uEdge,uText,uSink,uTime;uniform vec2 uRes;
uniform vec4 uQ;uniform vec3 uP;uniform float uT;
vec3 rot(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){
  // project back into the still's own camera: exact, however steep the relief
  vec3 k3=rot(vec4(-uQ.xyz,uQ.w),vW-uP);vec2 vUv=vec2(k3.x/-k3.z/uT,-k3.y/-k3.z/(uT*${FIT}))*.5+.5;
  vec2 uv=vUv;
  // pool surface: slow ripple on the reflections only
  if(vP>.9){float k=60./(1.15-uv.y);uv.x+=(sin(k+uTime*1.1+uv.x*9.)+sin(k*1.7-uTime*.8))*.0006;}
  vec3 c=texture(uC,uv).rgb;
  if(uText>.001&&uHasM>.5){vec2 s=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uRes;s.y-=uSink;vec4 t=s.y<0.?vec4(0.):texture(uX,s);
    float sky=1.-smoothstep(.02,.98,texture(uM,vUv).r);if(t.a>0.)c=mix(c,t.rgb/t.a,t.a*sky*uText*smoothstep(uCut,uCut-.02,vUv.y));}   // never through the windows
  float e=min(min(vUv.x,1.-vUv.x),min(vUv.y,1.-vUv.y));
  float a=uA*mix(1.,smoothstep(0.,.07,e),uEdge)*(1.-vS*uHole);
  o=vec4(c,a);
}`;
const lerp3=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const hermite=(P,s)=>{const i=Math.min(P.length-2,Math.floor(s)),t=s-i,g=j=>P[Math.max(0,Math.min(P.length-1,j))],t2=t*t,t3=t2*t;
  return P[i].map((_,k)=>{const a=g(i)[k],b=g(i+1)[k],m0=i?(b-g(i-1)[k])/2:b-a,m1=i+2<P.length?(g(i+2)[k]-a)/2:b-a;return(2*t3-3*t2+1)*a+(t3-2*t2+t)*m0+(3*t2-2*t3)*b+(t3-t2)*m1})};
const slerp=(a,b,t)=>{let d=a.reduce((s,v,i)=>s+v*b[i],0);if(d<0){b=b.map(v=>-v);d=-d}const h=Math.acos(Math.min(1,d)),s=Math.sin(h);const r=s<1e-5?a.map((v,i)=>v+(b[i]-v)*t):a.map((v,i)=>(Math.sin((1-t)*h)*v+Math.sin(t*h)*b[i])/s);const n=Math.hypot(...r);return r.map(v=>v/n)};
const smooth=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};

async function picture(url){const i=new Image;i.src=url;await i.decode();return i}

export async function createWalk(canvas,mark){
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});if(!gl)throw Error('no WebGL2');
  if(!gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS))throw Error('no vertex textures');
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
  const U=new Proxy({},{get:(o,k)=>o[k]??=gl.getUniformLocation(pr,k)});
  gl.bindVertexArray(gl.createVertexArray());
  const ix=new Uint32Array((GW-1)*(GH-1)*6);let n=0;for(let y=0;y<GH-1;y++)for(let x=0;x<GW-1;x++){const a=y*GW+x;ix.set([a,a+GW,a+1,a+1,a+GW,a+GW+1],n);n+=6}
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
  const aniso=gl.getExtension('EXT_texture_filter_anisotropic');
  const tex=(src,data)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,src);const f=(k,v)=>gl.texParameteri(gl.TEXTURE_2D,k,v);f(gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);f(gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    if(data){f(gl.TEXTURE_MIN_FILTER,gl.NEAREST);f(gl.TEXTURE_MAG_FILTER,gl.NEAREST)}else{gl.generateMipmap(gl.TEXTURE_2D);f(gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(aniso)f(aniso.TEXTURE_MAX_ANISOTROPY_EXT,4)}return t};
  const cams=await(await fetch('../assets/cameras.json')).json(),shots=[];
  const load=async(name,i)=>{const[c,d,m]=await Promise.all([picture(`../assets/${name}.jpg`),picture(`../assets/${name}_d.png`),i<2?picture(`../assets/${name}_s.jpg`):null]);shots[i]={c:tex(c),d:tex(d,1),m:m&&tex(m),...cams[name]}};
  await load(ORDER[0],0);
  // the rest arrive in walking order; the camera waits at the last one it has
  (async()=>{for(let i=1;i<ORDER.length;i++)await load(ORDER[i],i).catch(()=>{throw Error('missing '+ORDER[i])})})().catch(e=>console.warn(e));
  const P=ORDER.map(k=>cams[k].pos),Q=ORDER.map(k=>cams[k].quat);

  // wordmark as a texture in the same place as the HTML heading, so the house can stand in front of it
  const ink=document.createElement('canvas'),word=gl.createTexture();
  function letter(w,h){
    ink.width=w;ink.height=h;const g=ink.getContext('2d'),k=w/canvas.clientWidth,st=getComputedStyle(mark),fs=parseFloat(st.fontSize),box=canvas.getBoundingClientRect(),r=mark.getBoundingClientRect();
    g.font=`800 ${fs*k}px "AZGARD Display"`;g.textAlign='center';const m=g.measureText('AZGARD'),top=(r.top-box.top)*k,ht=r.height*k,asc=m.fontBoundingBoxAscent,desc=m.fontBoundingBoxDescent,pad=parseFloat(st.paddingTop)*k,base=top+pad+(ht-pad-(asc+desc))/2+asc;
    const s=g.createLinearGradient(0,top,0,top+ht);s.addColorStop(.15,'#fffaf0');s.addColorStop(.7,'#f8e3bd');s.addColorStop(1,'#f0c48d');g.fillStyle=s;g.fillText('AZGARD',w/2,base);
    gl.bindTexture(gl.TEXTURE_2D,word);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,ink);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
    for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
  }
  let W=0,H=0,px=0,py=0,tx=0,ty=0;
  if(matchMedia('(pointer:fine)').matches)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
  canvas.addEventListener('webglcontextlost',()=>document.documentElement.classList.remove('live'));
  gl.uniform1i(U.uC,0);gl.uniform1i(U.uD,1);gl.uniform1i(U.uM,2);gl.uniform1i(U.uX,3);
  gl.enable(gl.DEPTH_TEST);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  const bind=(u,t)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t)};
  function pass(s,alpha,edge,hole=0){gl.uniform1f(U.uHole,hole);gl.uniform1f(U.uCut,s===shots[0]?.57:.42);bind(0,s.c);bind(1,s.d);bind(2,s.m||s.c);bind(3,word);gl.uniform1f(U.uHasM,s.m?1:0);gl.uniform4fv(U.uQ,s.quat);gl.uniform3fv(U.uP,s.pos);gl.uniform1f(U.uT,s.tan);gl.uniform1f(U.uA,alpha);gl.uniform1f(U.uEdge,edge);gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_INT,0)}
  return{draw(s,time){
    const dpr=Math.min(devicePixelRatio||1,1.5),w=Math.round(canvas.clientWidth*dpr),h=Math.round(canvas.clientHeight*dpr);
    if(w!==W||h!==H){canvas.width=W=w;canvas.height=H=h;gl.viewport(0,0,w,h);gl.activeTexture(gl.TEXTURE3);letter(w,h)}
    let have=0;while(shots[have+1])have++;s=Math.min(s,have);
    px+=(tx-px)*.05;py+=(ty-py)*.05;
    const i=Math.min(Math.floor(s),Math.max(0,ORDER.length-2)),f=s-i,pos=hermite(P,s),q=slerp(Q[i],Q[i+1],f);
    // pointer parallax: a few centimetres indoors, more at a distance
    const amp=s<1?.5-.38*s:.12,right=[1-2*(q[1]*q[1]+q[2]*q[2]),2*(q[0]*q[1]+q[3]*q[2]),0];
    pos[0]+=right[0]*px*amp;pos[1]+=right[1]*px*amp;pos[2]-=py*amp*.4;
    const a=w/h,T=TAN*(1-.13*smooth(0,.2,s)*(1-smooth(.75,1,s))),F=a>=16/9?[T,T/a]:[T*FIT*a,T*FIT];
    gl.uniform3fv(U.uVP,pos);gl.uniform4fv(U.uVQ,q);gl.uniform2fv(U.uF,F);gl.uniform2f(U.uRes,w,h);gl.uniform1f(U.uTime,time);
    gl.uniform1f(U.uText,1-smooth(.35,.8,s));gl.uniform1f(U.uSink,smooth(0,1.1,s)*.42);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.disable(gl.BLEND);
    const A=shots[i],B=shots[i+1],mix=i<3?smooth(.12,.62,f):smooth(.2,.8,f),edge=1-smooth(.85,1,f);pass(A,1,0);
    if(f<=0||!B)return;
    const over=(...a)=>{gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.BLEND);pass(...a)};
    if(i<3){ // same light: whatever one still cannot see behind an edge, the other fills in
      if(mix<1){over(B,smooth(0,.12,f),edge,1);over(A,1-mix,0,smooth(0,.12,f))}else over(B,1,edge,1-smooth(.9,1,f));
    }else over(B,mix,edge,1-smooth(.85,1,f));
  }}
}
