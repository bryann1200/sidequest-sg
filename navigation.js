(()=>{let last="";const d0=draw;
draw=()=>{d0();if(view=="Party"||view=="Badges")$("q").style.display="none";
 if(view!=last){last=view;const n=$("nav"),c=n.querySelector('[aria-pressed="true"]');if(c)n.scrollLeft=c.offsetLeft-(n.clientWidth-c.offsetWidth)/2;scrollTo(0,0)}};
$("q").oninput=draw;draw();
addEventListener("popstate",()=>{for(const id of["sheet","d"])if($(id).open)$(id).close()});
})();

// 3D Singapore built from real elevation data; trees and buildings are illustrative
(()=>{const AT={"Southern Ridges":[103.8198,1.2714],"MacRitchie TreeTop Walk":[103.8270,1.3600],"Coney Island":[103.9126,1.4096]};
// clip line runs through the straits, so the real coast comes from the elevation data
const SG=[[103.60,1.24],[103.60,1.33],[103.64,1.37],[103.67,1.43],[103.70,1.45],[103.74,1.455],[103.769,1.450],[103.80,1.474],[103.86,1.435],[103.93,1.432],[103.96,1.425],[104.00,1.445],[104.09,1.43],[104.09,1.30],[103.95,1.27],[103.85,1.20],[103.70,1.17]];
const FOREST=[[103.805,1.365,.032,.028],[103.777,1.352,.012,.014],[103.700,1.390,.035,.035],[104.045,1.405,.04,.025],[103.960,1.410,.038,.012],[103.790,1.285,.025,.008],[103.812,1.273,.01,.006],[103.730,1.445,.018,.008],[103.925,1.410,.012,.005]];
const LAKE=[[103.822,1.344,.011,.006],[103.806,1.400,.012,.009],[103.828,1.371,.008,.009],[103.690,1.375,.010,.016],[103.700,1.420,.012,.006],[103.925,1.342,.008,.004]];
const inEl=(o,t,l)=>l.some(([a,b,x,y])=>((o-a)/x)**2+((t-b)/y)**2<1);
const inSG=(o,t)=>{let c=false;for(let i=0,j=SG.length-1;i<SG.length;j=i++){const[a,b]=SG[i],[d,e]=SG[j];if((b>t)!=(e>t)&&o<(d-a)*(t-b)/(e-b)+a)c=!c}return c};
document.head.insertAdjacentHTML("beforeend",`<style>
html::before{display:none!important}nav{z-index:5}
#map3d{position:relative;height:72vh;height:72svh;margin-top:48px;overflow:hidden;background:none}
#peaks{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}#peaks div{position:absolute}#peaks canvas{display:block;animation:hover 11s ease-in-out infinite alternate}@keyframes hover{to{transform:translate(3px,-6px) rotate(.8deg)}}@media(prefers-reduced-motion:reduce){#peaks canvas{animation:none}}
#map3d canvas{display:block;width:100%;height:100%;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;cursor:grab}
#map3d>p{position:absolute;left:0;right:0;top:45%;text-align:center;color:#4a2f14}
.pin::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#1f7a45;margin-right:7px}
.glassy{background:#ffffffb8;-webkit-backdrop-filter:blur(20px) saturate(180%);backdrop-filter:blur(20px) saturate(180%);border:1px solid #fff9;box-shadow:inset 0 1px 1px #fff,0 8px 24px #0002;color:#111}
#map3d .tools{position:absolute;right:14px;bottom:20px;display:flex;flex-direction:column;gap:8px}
.tools button{width:44px;height:44px;border-radius:50%;font:600 18px -apple-system,sans-serif;cursor:pointer}
.pin{position:absolute;transform:translate(-50%,-130%);border-radius:999px;padding:8px 13px;font:600 13px -apple-system,sans-serif;white-space:nowrap;cursor:pointer}
html body .btn,html body #f summary{box-shadow:inset 0 1px 1px #fff8,inset 0 -6px 14px #ffffff14,0 6px 18px #14462f26}
#home{margin-bottom:56px}#credits{margin:40px 0 24px;font-size:12px;line-height:1.6;color:var(--mute)}#credits a{color:inherit}
#f{margin-top:12px}</style>`);
const sec=document.createElement("section");sec.id="map3d";sec.setAttribute("aria-label","3D map of Singapore trails");
sec.innerHTML=`<p>Building Singapore…</p><div class="tools">${[["in","+","Zoom in"],["out","−","Zoom out"],["l","↺","Turn left"],["r","↻","Turn right"],["0","⌂","Reset view"]].map(([a,i,n])=>`<button class="glassy" data-m="${a}" aria-label="${n}">${i}</button>`).join("")}</div>`;
const main=document.querySelector("main");main.append(sec);
// photo credits move to a footer at the very end
const foot=document.querySelector("#home footer"),credits=document.createElement("footer");credits.id="credits";
if(foot){credits.innerHTML=foot.innerHTML+"<br>Elevation: Mapzen terrain tiles (AWS Open Data). Map trees and buildings are illustrative.";foot.remove()}main.append(credits);
let tilt=0,R,scene,cam,loading,H,pins=[],yaw=0,dist=1,px=0,pz=0,p=0,now=-1,busy=false,wall=false;
const W=(o,t)=>[(o-103.845)*1000,-(t-1.325)*1000];
const NX=380,NY=250,O0=103.59,O1=104.10,T0=1.16,T1=1.485;
const hAt=(o,t)=>{const i=Math.round((o-O0)/(O1-O0)*(NX-1)),j=Math.round((t-T0)/(T1-T0)*(NY-1));return H&&H[j*NX+i]>0?H[j*NX+i]:0},Y=h=>2+h*.16;
async function heights(){const Z=12,n=2**Z,tx=o=>(o+180)/360*n,ty=t=>(1-Math.asinh(Math.tan(t*Math.PI/180))/Math.PI)/2*n;
 const x0=Math.floor(tx(O0)),x1=Math.floor(tx(O1)),y0=Math.floor(ty(T1)),y1=Math.floor(ty(T0)),c=document.createElement("canvas");c.width=(x1-x0+1)*256;c.height=(y1-y0+1)*256;const g=c.getContext("2d",{willReadFrequently:true}),jobs=[];
 for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)jobs.push(new Promise((ok,no)=>{const im=new Image();im.crossOrigin="anonymous";im.onload=()=>{g.drawImage(im,(x-x0)*256,(y-y0)*256);ok()};im.onerror=no;im.src=`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${x}/${y}.png`}));
 await Promise.all(jobs);const d=g.getImageData(0,0,c.width,c.height).data,out=new Float32Array(NX*NY);
 for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const o=O0+(O1-O0)*i/(NX-1),t=T0+(T1-T0)*j/(NY-1),k=(Math.floor((ty(t)-y0)*256)*c.width+Math.floor((tx(o)-x0)*256))*4,h=d[k]*256+d[k+1]+d[k+2]/256-32768;out[j*NX+i]=inSG(o,t)&&h>.6?h:-1}
 for(let n=0;n<3;n++){const src=out.slice();for(let j=1;j<NY-1;j++)for(let i=1;i<NX-1;i++){const k=j*NX+i;if(src[k]>0||!inSG(O0+(O1-O0)*i/(NX-1),T0+(T1-T0)*j/(NY-1)))continue;let c=0;for(const q of[-1,1,-NX,NX,-NX-1,-NX+1,NX-1,NX+1])if(src[k+q]>0)c++;if(c>=5)out[k]=1}}
 const sea=new Uint8Array(NX*NY),todo=[0,NX-1,NX*(NY-1),NX*NY-1];while(todo.length){const k=todo.pop();if(k<0||k>=NX*NY||sea[k]||out[k]>0)continue;sea[k]=1;if(k%NX)todo.push(k-1);if(k%NX<NX-1)todo.push(k+1);todo.push(k-NX,k+NX)}
 for(let k=0;k<NX*NY;k++)if(out[k]<0&&!sea[k])out[k]=1;
 for(let n=0;n<4;n++){const src=out.slice();for(let j=1;j<NY-1;j++)for(let i=1;i<NX-1;i++){const k=j*NX+i;if(src[k]<0)continue;let sum=0,c=0;for(const q of[k,k-1,k+1,k-NX,k+NX])if(src[q]>0){sum+=src[q];c++}out[k]=sum/c}}
 return out}
// hand-drawn parchment skin: tints, ink contours, coast ripples, trail lines
function skin(){const w=1520,h=1000,c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d"),img=g.createImageData(w,h),d=img.data;
 const at=(x,y)=>{const i=x/(w-1)*(NX-1),j=(1-y/(h-1))*(NY-1),a=Math.min(NX-2,i|0),b=Math.min(NY-2,j|0),u=i-a,v=j-b,q=(m,n)=>Math.max(0,H[n*NX+m]);return q(a,b)*(1-u)*(1-v)+q(a+1,b)*u*(1-v)+q(a,b+1)*(1-u)*v+q(a+1,b+1)*u*v};
 const G=new Float32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)G[y*w+x]=at(x,y);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=y*w+x,e=G[k],l=G[k-1]??e,u=G[k-w]??e,land=e>.3,stain=Math.sin(x*.013+Math.sin(y*.021)*2)*Math.sin(y*.017+x*.004)*9+((x*73+y*151)%17)-8;
  const wet=land&&inEl(O0+(O1-O0)*x/(w-1),T1-(T1-T0)*y/(h-1),LAKE);
   const ramp=[[0,[214,246,232]],[5,[170,232,205]],[18,[108,204,164]],[45,[66,170,130]],[120,[36,128,98]]];let n=1;while(n<4&&e>ramp[n][0])n++;const[a0,c0]=ramp[n-1],[a1,c1]=ramp[n],f=Math.max(0,Math.min(1,(e-a0)/(a1-a0)));let col=c0.map((v,i)=>v+(c1[i]-v)*f),alpha=0;
  if(land){const shade=Math.max(-30,Math.min(55,(e-l+e-u)*14));col=col.map(v=>v+shade);alpha=188;if(Math.floor(e/10)!=Math.floor(l/10)||Math.floor(e/10)!=Math.floor(u/10)){col=[24,82,60];alpha=235}else if((e-l)+(e-u)<-.35&&(x+y)%7<2){col=col.map(v=>v*.62);alpha=220}if(wet){col=[92,184,226];alpha=215}}
  if(land&&(!(l>.3)||!(u>.3)||!(G[k+3]>.3)||!(G[k+w*3]>.3))){col=[14,58,42];alpha=255}
  d.set([col[0],col[1],col[2],alpha],k*4)}
 g.putImageData(img,0,0);const X=o=>(o-O0)/(O1-O0)*w,Z=t=>(1-(t-T0)/(T1-T0))*h;
 g.strokeStyle="#0e3a2a88";g.lineWidth=1.3;for(const off of[0,4]){g.beginPath();SG.forEach(([o,t],i)=>{const x=X(o)+Math.sin(i*7+off)*5,y=Z(t)+Math.cos(i*3+off)*5;if(H[Math.round((t-T0)/(T1-T0)*(NY-1))*NX+Math.round((o-O0)/(O1-O0)*(NX-1))]>0)i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke()}
 g.strokeStyle="#a3271c";g.lineWidth=4;g.setLineDash([11,8]);g.lineCap="round";for(const tr of[[[103.820,1.271],[103.812,1.278],[103.800,1.280],[103.790,1.287],[103.784,1.292]],[[103.827,1.360],[103.813,1.352],[103.805,1.344],[103.819,1.346],[103.827,1.360]],[[103.913,1.410],[103.924,1.411],[103.937,1.411]]]){g.beginPath();tr.forEach(([o,t],i)=>i?g.lineTo(X(o),Z(t)):g.moveTo(X(o),Z(t)));g.stroke()}g.setLineDash([]);
 g.textAlign="center";g.font="700 20px -apple-system,sans-serif";g.lineWidth=5;g.strokeStyle="#ffffffdd";g.fillStyle="#0f3d2c";
 for(const[n,o,t]of[["Bukit Timah",103.776,1.353],["Western Wilds",103.690,1.390],["Pulau Ubin",103.962,1.411],["Pulau Tekong",104.045,1.400],["Sentosa",103.828,1.250],["Southern Ridges",103.800,1.268]]){g.strokeText(n,X(o),Z(t));g.fillText(n,X(o),Z(t))}
 window.mapSkin=c;return c}
function build(){scene=new THREE.Scene();scene.add(new THREE.HemisphereLight(0xfff6df,0x8a6a40,.8));const sun=new THREE.DirectionalLight(0xffe8b8,.55);sun.position.set(-220,200,100);scene.add(sun);
 const gw=(O1-O0)*1000,gh=(T1-T0)*1000,geo=new THREE.PlaneGeometry(gw,gh,NX-1,NY-1),a=geo.attributes.position;
 for(let k=0;k<NX*NY;k++){const h=H[(NY-1-Math.floor(k/NX))*NX+k%NX];a.setZ(k,h>0?Y(h):0)}geo.computeVertexNormals();
 const tex=new THREE.CanvasTexture(skin());tex.anisotropy=R.capabilities?R.capabilities.getMaxAnisotropy():1;
 const cx=W((O0+O1)/2,0)[0],cz=W(0,(T0+T1)/2)[1],land=new THREE.Mesh(geo,new THREE.MeshPhongMaterial({map:tex,transparent:true,alphaTest:.2,shininess:110,specular:0xbfe9ff}));land.rotation.x=-Math.PI/2;land.position.set(cx,0,cz);scene.add(land);
 for(let n=1;n<=5;n++){const edge=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:tex,color:n<5?0xbdeedc:0x4fbf9a,transparent:true,opacity:n<5?.16:.5,depthWrite:false,alphaTest:.05}));edge.rotation.x=-Math.PI/2;edge.position.set(cx,-n*1.1,cz);scene.add(edge)}
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,D=new THREE.Object3D(),trees=new THREE.InstancedMesh(new THREE.ConeGeometry(.9,2.6,6),new THREE.MeshPhongMaterial({color:0x1f8a5c,transparent:true,opacity:.78,shininess:90,specular:0xffffff}),2200);let n=0;
 for(let tries=0;n<2200&&tries<40000;tries++){const[fx,fy,rx,ry]=FOREST[Math.floor(rnd()*FOREST.length)],r=Math.sqrt(rnd()),q=rnd()*6.283,o=fx+Math.cos(q)*rx*r,t=fy+Math.sin(q)*ry*r,h=hAt(o,t);if(!h)continue;const[x,z]=W(o,t),k=.6+rnd()*.6;D.position.set(x,Y(h)+1.2*k,z);D.scale.set(k,k,k);D.updateMatrix();trees.setMatrixAt(n++,D.matrix)}trees.count=n;scene.add(trees);const ink=new THREE.InstancedMesh(trees.geometry,new THREE.MeshBasicMaterial({color:0x0e3a2a,wireframe:true,transparent:true,opacity:.45}),2200);ink.instanceMatrix=trees.instanceMatrix;ink.count=n;scene.add(ink);
 cam=new THREE.PerspectiveCamera(32,1,1,6000)}
function render(){if(!cam)return;const w=sec.clientWidth,h=sec.clientHeight;if(!w)return;const s=R.getSize(new THREE.Vector2());if(s.x!=w||s.y!=h){R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 const pitch=Math.max(.42,Math.min(1.48,(68-25*p)*Math.PI/180+tilt)),turn=yaw-.18*p,r=(820/Math.min(1.7,cam.aspect))*dist*(1.12-.12*p);
 cam.position.set(px+Math.sin(turn)*Math.cos(pitch)*r,Math.sin(pitch)*r,pz+Math.cos(turn)*Math.cos(pitch)*r);cam.lookAt(px,0,pz);R.render(scene,cam);const rise=Math.min(1,p*1.6);R.domElement.style.opacity=rise;R.domElement.style.transform=`scale(${.82+.18*rise})`;place()}
// nearby trails share one pill until zoomed in
function place(){pins.forEach(e=>e.remove());pins=[];const groups=[],w=sec.clientWidth,h=sec.clientHeight;
 for(const t of T){const at=t.lat?[+t.lng,+t.lat]:AT[t.n];if(!at)continue;const[x,z]=W(...at),v=new THREE.Vector3(x,Y(hAt(...at))+4,z).project(cam),q={x:(v.x+1)*w/2,y:(1-v.y)*h/2};
  const g=groups.find(g=>Math.abs(g.q.x-q.x)<140&&Math.abs(g.q.y-q.y)<36);g?g.list.push(t):groups.push({q,x,z,list:[t]})}
 for(const g of groups){const e=document.createElement("button"),one=g.list.length==1;e.className="pin glassy";e.textContent=one?g.list[0].n:g.list.length+" trails";e.style.left=g.q.x+"px";e.style.top=g.q.y+"px";
  e.onclick=()=>{if(one||dist<.2)sheet(T.indexOf(g.list[0]));else{px=g.x;pz=g.z;dist*=.55;render()}};sec.append(e);pins.push(e)}}
function tick(){now=now<0?p:now+(target-now)*.11;if(Math.abs(target-now)<.002)now=target;p=now;render();busy=now!=target;if(busy)requestAnimationFrame(tick)}
let target=0;const kick=()=>{if(cam&&!busy){busy=true;requestAnimationFrame(tick)}};
function start(){if(loading)return;const lib=new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js";s.onload=ok;s.onerror=no;document.head.append(s)});
 loading=Promise.all([lib,heights()]).then(([,h])=>{H=h;R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));sec.prepend(R.domElement);sec.querySelector(":scope>p").remove();build();controls(R.domElement);kick()})
 .catch(()=>{loading=null;const m=sec.querySelector(":scope>p");if(m)m.textContent="The map couldn’t load. Check your connection and scroll again."})}
function controls(cv){const f=new Map();let vx=0,vz=0,coast=0;
 const clamp=()=>{px=Math.max(-220,Math.min(220,px));pz=Math.max(-160,Math.min(160,pz));dist=Math.max(.15,Math.min(1.3,dist))};
 let queued=false;const paint=()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;render()})}};
 const glide=()=>{px+=vx;pz+=vz;vx*=.9;vz*=.9;clamp();render();coast=Math.abs(vx)+Math.abs(vz)>.15?requestAnimationFrame(glide):0};
 for(const ev of["touchmove","gesturestart","gesturechange"])cv.addEventListener(ev,e=>e.preventDefault(),{passive:false});
 cv.onpointerdown=e=>{cancelAnimationFrame(coast);vx=vz=0;cv.setPointerCapture(e.pointerId);f.set(e.pointerId,[e.clientX,e.clientY])};
 cv.onpointermove=e=>{const a=f.get(e.pointerId);if(!a)return;const b=[e.clientX,e.clientY];
  if(f.size==1){yaw-=(b[0]-a[0])*.007;tilt=Math.max(-.45,Math.min(.6,tilt+(b[1]-a[1])*.005));vx=vz=0}
  else{const o=[...f].find(([id])=>id!=e.pointerId)[1],before=Math.hypot(a[0]-o[0],a[1]-o[1]),after=Math.hypot(b[0]-o[0],b[1]-o[1])||1;dist*=before/after;let turn=Math.atan2(b[1]-o[1],b[0]-o[0])-Math.atan2(a[1]-o[1],a[0]-o[0]);if(Math.abs(turn)<1)yaw+=turn;const k=.35*dist,dx=(b[0]-a[0])*k,dy=(b[1]-a[1])*k;px-=dx*Math.cos(yaw)+dy*Math.sin(yaw);pz+=dx*Math.sin(yaw)-dy*Math.cos(yaw)}
  clamp();f.set(e.pointerId,b);paint()};
 cv.onpointerup=cv.onpointercancel=e=>{f.delete(e.pointerId);if(!f.size&&Math.abs(vx)+Math.abs(vz)>.5)glide()}}
sec.querySelector(".tools").onclick=e=>{const a=e.target.closest("[data-m]")?.dataset.m;if(!a)return;if(a=="in")dist=Math.max(.15,dist*.7);if(a=="out")dist=Math.min(1.3,dist/.7);if(a=="l")yaw-=.6;if(a=="r")yaw+=.6;if(a=="0"){tilt=yaw=px=pz=0;dist=1}render()};
// the sidebar selector glides to Trails when the trail list scrolls into view
function spy(){if(view!="Home")return;const nav=$("nav"),name=$("h").getBoundingClientRect().top<innerHeight*.55?"Trails":"Home",b=nav.querySelector(`[data-v="${name}"]`),pill=nav.querySelector(".pill");
 if(!b||!pill||b.getAttribute("aria-pressed")=="true")return;nav.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x==b));pill.dataset.at=name;Object.assign(pill.style,{left:b.offsetLeft+"px",top:b.offsetTop+"px",width:b.offsetWidth+"px",height:b.offsetHeight+"px"});
 if(nav.scrollWidth>nav.clientWidth)nav.scrollTo({left:b.offsetLeft-40,behavior:"smooth"})}
function onScroll(){spy();if(sec.style.display=="none")return;const b=sec.getBoundingClientRect();if(b.top<innerHeight*2)start();
 const q=Math.max(0,Math.min(1,(innerHeight-b.top)/(innerHeight*.6)));target=q*q*(3-2*q);gather(target);if(b.top<innerHeight)kick()}
const fit=()=>{const x=main.getBoundingClientRect().left;sec.style.width=document.documentElement.clientWidth+"px";sec.style.marginLeft=-x+"px"};
addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",()=>{fit();render();onScroll()});
// Liquid Glass bounce on every button (the sidebar keeps its own selector)
addEventListener("pointerdown",e=>{const b=e.target.closest("button,.btn,summary");if(!b||b.closest("nav")||b.classList.contains("pin")||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 b.animate([{scale:"1"},{scale:".94"},{scale:"1.035"},{scale:".99"},{scale:"1"}],{duration:420,easing:"ease-out"})},true);
// floating glass summits behind the page, which gather into the map
const layer=document.createElement("div");layer.id="peaks";layer.setAttribute("aria-hidden","true");document.body.append(layer);
function summit(seed,size){const c=document.createElement("canvas"),r=2,h=size*.8;c.width=size*r;c.height=h*r;c.style.width=size+"px";const g=c.getContext("2d");g.scale(r,r);
 const R9=9,S=28,pt=(i,j)=>{const a=j/S*6.283+seed,f=i/R9,rad=size*.44*f*(1+.18*Math.sin(a*3+seed*5)*f),z=size*.42*Math.pow(1-f,1.5)*(1+.3*Math.sin(a*2+seed)*f*(1-f)*3);return[size/2+Math.cos(a)*rad,h*.66+Math.sin(a)*rad*.42-z,Math.sin(a)]},quad=[];
 for(let i=0;i<R9;i++)for(let j=0;j<S;j++)quad.push([pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1),i,j]);
 quad.sort((a,b)=>a[1][2]+a[2][2]-b[1][2]-b[2][2]).forEach(([a,b,d,e,i,j])=>{g.beginPath();[a,b,d,e].forEach((q,n)=>n?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();const light=55+22*Math.cos(j/S*6.283+seed+2.4)+(R9-i)*2;g.fillStyle=`hsla(148,42%,${light}%,.5)`;g.fill();g.strokeStyle="#ffffff70";g.lineWidth=.6;g.stroke()});
 g.setLineDash([3,4]);g.strokeStyle="#a3271c99";g.lineWidth=1.4;g.beginPath();for(let i=R9;i>=0;i--){const q=pt(i,7+Math.round(Math.sin(i+seed)*2));i==R9?g.moveTo(q[0],q[1]):g.lineTo(q[0],q[1])}g.stroke();return c}
const spots=[[.86,.10,170],[.30,.34,110],[.93,.48,130],[.55,.72,150],[.16,.82,190],[.80,.88,120]].map(([x,y,size],i)=>{const box=document.createElement("div"),c=summit(i*1.7+.4,size);c.style.animationDelay=-i*2.3+"s";box.style.cssText=`left:calc(${x*100}vw - ${size/2}px);top:calc(${y*100}vh - ${size*.4}px)`;box.append(c);layer.append(box);return{box,x,y}});
function gather(q){const b=sec.getBoundingClientRect(),cx=innerWidth/2,cy=b.top+b.height/2,on=sec.style.display!="none"?q:0;
 for(const{box,x,y}of spots){box.style.transform=`translate(${(cx-x*innerWidth)*on}px,${(cy-y*innerHeight)*on}px) scale(${1-.7*on})`;box.style.opacity=.55*(1-Math.max(0,on-.55)/.45)}}
const d0=draw;draw=()=>{d0();gather(0);const show=view=="Home"||view=="Trails";sec.style.display=show?"":"none";credits.style.display=show?"":"none";if(show){fit();onScroll();render()}};
$("q").oninput=draw;draw();setTimeout(()=>{if(sec.style.display!="none")start()},1500);
})();
