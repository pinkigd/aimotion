// The river and the hill, in real PBR. From Blender: layout and path (balls.json), the studio the balls
// reflect (studio.png, linear x/(1+x)), and the lacquer's baked normal + ORM maps.
// Material: blue lacquer (dielectric, clearcoat).
// Then a post pass: per-ball motion blur from a velocity buffer, tone mapping, and the colour grade (lut.png).
import * as T from './three.module.min.js';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LOOK={ball:'#447ff5',env:.62,sun:1.5,exposure:.74};
const pbr=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>',`#include <common>
attribute vec4 aOut;attribute vec3 aVel;varying vec4 vA,vB;varying vec3 nO;varying float nF;`).replace('#include <uv_vertex>',`#include <uv_vertex>
float sd=float(gl_InstanceID);nO=normalMatrix*aOut.xyz;nF=aOut.w;
float su=fract(sd*.618);vNormalMapUv.x+=su;vRoughnessMapUv.x+=su;vMetalnessMapUv.x+=su;`).replace('#include <project_vertex>',`#include <project_vertex>
vA=gl_Position;vB=projectionMatrix*(mvPosition-vec4(normalMatrix*aVel,0.));`);
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
layout(location=1) out highp vec4 gVel;varying vec4 vA,vB;varying vec3 nO;varying float nF;`)
  .replace('#include <color_fragment>',`gVel=vec4((vA.xy/vA.w-vB.xy/vB.w)*.5,0.,1.);`)
  .replace('#include <metalnessmap_fragment>',`float metalnessFactor=0.;`)
  .replace('#include <aomap_fragment>',`float oc=mix(1.,smoothstep(-.4,.85,dot(normal,normalize(nO))),nF);
vec3 ocT=mix(vec3(.07,.09,.30),vec3(1.),oc);reflectedLight.indirectDiffuse*=ocT;reflectedLight.indirectSpecular*=oc;reflectedLight.directDiffuse*=ocT;reflectedLight.directSpecular*=oc;clearcoatSpecularIndirect*=oc;clearcoatSpecularDirect*=oc;`)};
const POST=`uniform sampler2D tC,tV,lut;uniform vec2 asp;uniform float scr,ex;varying vec2 u;
vec3 neutral(vec3 c){float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float d=.24,n=1.-d*d/(p+d-.76);c*=n/p;return mix(c,vec3(n),1.-1./(.15*(p-n)+1.));}
vec3 look(vec3 c){c=clamp(c,0.,1.)*31.;float b=floor(c.b),b1=min(b+1.,31.);vec2 q=(c.rg+.5)/vec2(1024.,32.);return mix(texture2D(lut,q+vec2(b/32.,0.)).rgb,texture2D(lut,q+vec2(b1/32.,0.)).rgb,c.b-b);}
void main(){vec2 v=texture2D(tV,u).xy;for(int i=0;i<12;i++){float a=float(i)*2.4,r=.006+.0035*float(i);vec2 q=texture2D(tV,u+vec2(cos(a),sin(a))*r*asp).xy;if(dot(q,q)>dot(v,v))v=q;}
v.y+=scr;float L=length(v);v*=min(1.,.07/max(L,1e-5));float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
vec4 s=vec4(0.);if(L<.0007)s=texture2D(tC,u);else{for(int i=0;i<16;i++)s+=min(texture2D(tC,u+v*((float(i)+j)/16.-.5)),vec4(6.));s/=16.;}
if(s.a<.004){gl_FragColor=vec4(0.);return;}vec3 c=neutral(s.rgb/s.a*ex);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-4)),vec3(.41666))-.055,step(.0031308,c));gl_FragColor=vec4(look(c)*min(s.a,1.),min(s.a,1.));}`;
const SHUTTER=1.5; // frames of movement (at 60 fps) that each picture smears
const E=x=>x<0?0:x>1?1:x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const rnd=s=>()=>{s=(s*16807)%2147483647;return s/2147483647};
const TL=new T.TextureLoader(),[D,nor,orm,stu,lut]=await Promise.all([fetch('balls.json').then(r=>r.json()),...['ball_normal.webp','ball_orm.webp','studio.png','lut.png'].map(f=>TL.loadAsync('img/'+f))]);
for(const t of[nor,orm]){t.wrapS=T.RepeatWrapping;t.colorSpace=T.NoColorSpace;t.anisotropy=4}
lut.colorSpace=T.NoColorSpace;lut.generateMipmaps=false;lut.minFilter=lut.magFilter=T.LinearFilter;lut.flipY=false;lut.needsUpdate=true;
const env=(()=>{const i=stu.image,c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);const p=x.getImageData(0,0,i.width,i.height).data,o=new Float32Array(p.length);
  for(let y=0;y<i.height;y++)for(let u=0;u<i.width;u++){const a=(y*i.width+u)*4,b=((i.height-1-y)*i.width+u)*4;for(let k=0;k<3;k++){const v=Math.min(p[a+k]/255,.955);o[b+k]=v/(1-v)}o[b+3]=1}
  const t=new T.DataTexture(o,i.width,i.height,T.RGBAFormat,T.FloatType);t.mapping=T.EquirectangularReflectionMapping;t.minFilter=t.magFilter=T.LinearFilter;t.colorSpace=T.LinearSRGBColorSpace;t.needsUpdate=true;return t})();
const geo=new T.SphereGeometry(1,28,20);

function field(cv,n,setup){
  let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){return null}
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,100),mat=new T.MeshPhysicalMaterial({color:LOOK.ball,roughness:1,metalness:1,roughnessMap:orm,metalnessMap:orm,normalMap:nor,normalScale:new T.Vector2(.9,.9),clearcoat:.8,specularIntensity:.45,clearcoatRoughness:.07,envMapIntensity:LOOK.env});mat.onBeforeCompile=pbr;
  R.toneMapping=T.NoToneMapping;const small=innerWidth<760,rt=new T.WebGLRenderTarget(4,4,{count:2,samples:small?2:4,type:T.HalfFloatType,colorSpace:T.NoColorSpace});
  const pq=new T.ShaderMaterial({vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:POST,blending:T.NoBlending,depthTest:false,depthWrite:false,uniforms:{tC:{value:rt.textures[0]},tV:{value:rt.textures[1]},lut:{value:lut},asp:{value:new T.Vector2(1,1)},scr:{value:0},ex:{value:LOOK.exposure}}}),ps=new T.Scene(),pc=new T.OrthographicCamera(-1,1,1,-1,0,1);ps.add(new T.Mesh(new T.PlaneGeometry(2,2),pq));ps.children[0].frustumCulled=false;const pm=new T.PMREMGenerator(R);sc.environment=pm.fromEquirectangular(env).texture;pm.dispose();
  const sun=new T.DirectionalLight('#fff0e2',LOOK.sun);sun.position.set(-3,7,6);sc.add(sun);
  const g=geo.clone(),out=new T.InstancedBufferAttribute(new Float32Array(n*4),4);out.setUsage(T.DynamicDrawUsage);g.setAttribute('aOut',out);
  const vel=new T.InstancedBufferAttribute(new Float32Array(n*3),3);vel.setUsage(T.DynamicDrawUsage);g.setAttribute('aVel',vel);
  const im=new T.InstancedMesh(g,mat,n);im.frustumCulled=false;im.instanceMatrix.setUsage(T.DynamicDrawUsage);sc.add(im);
  const S={cam,n,im,out:out.array,vel:vel.array,vk:0,q:1,ms:16,fr:0,M:im.instanceMatrix.array,mx:9,my:9,tx:9,ty:9,on:0,k:0,F:calm?1:0,W:1,H:1,t:0};
  const step=setup(S);
  const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;S.W=w;S.H=h;R.setPixelRatio(Math.min(devicePixelRatio,innerWidth<760?1.5:1.75)*S.q);R.setSize(w,h,false);R.getDrawingBufferSize(pq.uniforms.asp.value);rt.setSize(pq.uniforms.asp.value.x,pq.uniforms.asp.value.y);pq.uniforms.asp.value.set(h/w,1);cam.aspect=w/h;S.fit();cam.updateProjectionMatrix();cam.updateMatrixWorld()};
  new ResizeObserver(size).observe(cv);size();
  const host=cv.parentElement;host.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();S.tx=(e.clientX-r.left)/r.width*2-1;S.ty=1-(e.clientY-r.top)/r.height*2;if(!S.on){S.mx=S.tx;S.my=S.ty}S.on=1});host.addEventListener('pointerleave',()=>S.on=0);
  let live=false,last=0,raf=0;
  const loop=t=>{raf=live?requestAnimationFrame(loop):0;const raw=t-last;if(raw>0&&raw<400){S.ms+=(raw-S.ms)*.06;if(++S.fr>45&&S.ms>30&&S.q>.5){S.q*=.78;S.fr=0;S.ms=16;size()}} // slow device: fewer pixels
    const dt=Math.min(.05,raw/1000||.016);last=t;S.t+=calm?0:dt;S.F=Math.min(1,S.F+dt/S.dur);const q=1-Math.exp(-dt*5);S.mx+=(S.tx-S.mx)*q;S.my+=(S.ty-S.my)*q;S.k+=((S.on&&!calm?1:0)-S.k)*(1-Math.exp(-dt*3));
    const Y=scrollY;S.vk=calm||S.jump?0:SHUTTER/Math.max(.5,dt*60);pq.uniforms.scr.value=S.jump||calm?0:Math.max(-.03,Math.min(.03,(Y-S.y||0)/S.H*S.vk*.35));S.y=Y;S.jump=0;
    step();im.instanceMatrix.needsUpdate=true;out.needsUpdate=vel.needsUpdate=true;R.setRenderTarget(rt);R.render(sc,cam);R.setRenderTarget(null);R.render(ps,pc)};
  new IntersectionObserver(([e])=>{if(e.isIntersecting){if(!live){live=true;S.jump=1;last=performance.now();if(!raf)raf=requestAnimationFrame(loop)}}else{live=false;if(!calm)S.F=0}},{threshold:0}).observe(cv);
  cv._s=S;return S;
}
const put=(S,i,x,y,z,s,ox,oy,oz,f)=>{const m=S.M,o=i*16,w=i*3;S.vel[w]=(x-m[o+12])*S.vk;S.vel[w+1]=(y-m[o+13])*S.vk;S.vel[w+2]=(z-m[o+14])*S.vk;m[o]=m[o+5]=m[o+10]=s;m[o+15]=1;m[o+12]=x;m[o+13]=y;m[o+14]=z;const q=i*4;S.out[q]=ox;S.out[q+1]=oy;S.out[q+2]=oz;S.out[q+3]=f};

// ---- river: beads around the Blender path. Each has a place along it (t), an angle (a) and a distance (R);
// the whole band turns by D.twist from end to end. flat = a ribbon, else a rope.
field(document.getElementById('river'),D.river.length,S=>{
  const P=D.path,N=P.length-1,r=rnd(7),B=D.river.map(b=>({t:b[0],a:b[1],R:b[2],s:b[3],d:r(),x:r()*2-1,y:r()*2-1,z:r(),q:.45+r()*.8}));
  S.dur=2.1;let hw=6.5,hh=3.2,tilt=0,zoom=1;
  S.fit=()=>{const a=S.W/S.H,w=a>1.15?13.2:8.2;S.cam.fov=24;const h=w/a,dist=h/2/Math.tan(12*Math.PI/180);S.cam.position.set(0,0,dist);S.cam.far=dist+40;hw=w/2;hh=h/2;tilt=a>1.15?0:.16;zoom=a>1.15?1:.95;S.lift=a>1.15?.3:.75};
  const c=[0,0];const at=t=>{const u=Math.min(N-.001,Math.max(0,t*N)),k=u|0,f=u-k,A=P[k],Q=P[k+1];let x=(A[0]+(Q[0]-A[0])*f)*zoom,y=(A[2]+(Q[2]-A[2])*f)*zoom;
    y+=.20*Math.sin(t*8-S.t*.75)+.10*Math.sin(t*15+S.t*.5);if(tilt){const C=Math.cos(tilt),s=Math.sin(tilt);[x,y]=[x*C-y*s,x*s+y*C]}
    y+=S.lift;const mx=S.mx*hw,my=S.my*hh,g=S.k*Math.exp(-((x-mx)**2)/3.2),dy=my-y;y+=g*Math.max(-.85,Math.min(.85,dy*.45));c[0]=x;c[1]=y};
  return()=>{const mx=S.mx*hw,my=S.my*hh;
    for(let i=0;i<S.n;i++){const b=B[i];at(b.t+.006);const x1=c[0],y1=c[1];at(b.t-.006);let tx=x1-c[0],ty=y1-c[1];const L=Math.hypot(tx,ty)||1;tx/=L;ty/=L;const cx=(x1+c[0])/2,cy=(y1+c[1])/2;
      const a=b.a+b.t*D.twist+.25+.6*Math.sin(S.t*.32)+.22*Math.sin(b.t*5-S.t*.45),ca=Math.cos(a),sa=Math.sin(a),dx=-ty*ca,dy=tx*ca,R=b.R*(1+.03*Math.sin(b.t*22+S.t*1.3));let ox=dx,oy=dy,oz=sa;
      if(D.flat){const nx=ty*sa,ny=-tx*sa,l=Math.hypot(nx*ca,ny*ca,ca*ca+.5);ox=nx*ca/l;oy=ny*ca/l;oz=(ca*ca+.5)/l} // face of the ribbon, always the side we see
      let x=cx+dx*R,y=cy+dy*R,z=sa*R;
      if(z>-.3){const d=(x-mx)**2+(y-my)**2,p=S.k*Math.exp(-d/.75);x+=ox*p*.34;y+=oy*p*.34;z+=oz*p*.5}
      const f=E(S.F*1.75-b.d*.75),g=1-f,sw=S.t*.5+b.d*20;
      const sx=b.x*hw*1.15,sy=b.y*hh*1.25+Math.sin(sw)*.2,sz=-3+b.z*5;
      put(S,i,x*f+sx*g,y*f+sy*g,z*f+sz*g,b.s*(f+g*b.q*Math.min(1,S.F*7)),ox,oy,oz,f)}
  }});

// ---- hill: a dome that swells under the pointer
field(document.getElementById('hill'),D.hill.length,S=>{
  const r=rnd(23),B=D.hill.map(b=>({x:b[0],y:b[2],z:-b[1],s:b[3]*D.hillBall,d:r(),u:r()*2-1,v:r(),w:r(),p:0})),v=new T.Vector3();
  S.dur=2.6;let wx=1.5;
  S.fit=()=>{const a=S.W/S.H;wx=Math.max(.8,Math.min(2,a*.78));S.cam.fov=38;S.cam.position.set(0,3.9,8.6);S.cam.lookAt(0,1.75,0)};
  return()=>{for(let i=0;i<S.n;i++){const b=B[i],br=1+.018*Math.sin(S.t*1.1+b.d*6);let R=D.hillR*br;
      v.set(b.x*R*wx,b.y*R,b.z*R).project(S.cam);const d=((v.x-S.mx)*S.cam.aspect)**2+(v.y-S.my)**2;const goal=S.k*Math.exp(-d/.16);b.p+=(goal-b.p)*.09;R+=b.p*1.05;
      const f=E(S.F*1.9-b.d*.6-(1-b.y)*.3),g=1-f,x=b.x*R*wx,y=b.y*R,z=b.z*R;
      const sx=b.u*7,sy=-2.4+b.v*1.2+Math.sin(Math.min(1,S.F*1.8)*Math.PI)*b.w*3.4,sz=-2+b.w*4;
      put(S,i,x*f+sx*g,y*f+sy*g,z*f+sz*g,b.s*(.35+.65*f)*(1+b.p*.16)*Math.min(1,S.F*6),b.x/wx,b.y,b.z,f*.85)}
  }});
