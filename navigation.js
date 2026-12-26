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
html::after{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:var(--wall,none) center bottom/max(100%,900px) auto no-repeat;opacity:.16}
#map3d{position:relative;height:86vh;height:86svh;margin-top:56px;overflow:hidden;background:linear-gradient(#fff,#dceef3 30%,#bfdde6)}
#map3d canvas{display:block;width:100%;height:100%;touch-action:pan-y}
#map3d>p{position:absolute;left:0;right:0;top:45%;text-align:center;color:#14462f}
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
let R,scene,cam,loading,H,pins=[],yaw=0,dist=1,px=0,pz=0,p=0,now=-1,busy=false,wall=false;
const W=(o,t)=>[(o-103.845)*1000,-(t-1.325)*1000];
const NX=380,NY=250,O0=103.59,O1=104.10,T0=1.16,T1=1.485;
const hAt=(o,t)=>{const i=Math.round((o-O0)/(O1-O0)*(NX-1)),j=Math.round((t-T0)/(T1-T0)*(NY-1));return H&&H[j*NX+i]>0?H[j*NX+i]:0},Y=h=>1.5+h*.09;
async function heights(){const Z=12,n=2**Z,tx=o=>(o+180)/360*n,ty=t=>(1-Math.asinh(Math.tan(t*Math.PI/180))/Math.PI)/2*n;
 const x0=Math.floor(tx(O0)),x1=Math.floor(tx(O1)),y0=Math.floor(ty(T1)),y1=Math.floor(ty(T0)),c=document.createElement("canvas");c.width=(x1-x0+1)*256;c.height=(y1-y0+1)*256;const g=c.getContext("2d",{willReadFrequently:true}),jobs=[];
 for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)jobs.push(new Promise((ok,no)=>{const im=new Image();im.crossOrigin="anonymous";im.onload=()=>{g.drawImage(im,(x-x0)*256,(y-y0)*256);ok()};im.onerror=no;im.src=`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${x}/${y}.png`}));
 await Promise.all(jobs);const d=g.getImageData(0,0,c.width,c.height).data,out=new Float32Array(NX*NY);
 for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const o=O0+(O1-O0)*i/(NX-1),t=T0+(T1-T0)*j/(NY-1),k=(Math.floor((ty(t)-y0)*256)*c.width+Math.floor((tx(o)-x0)*256))*4,h=d[k]*256+d[k+1]+d[k+2]/256-32768;out[j*NX+i]=inSG(o,t)&&h>.6&&!inEl(o,t,LAKE)?h:-1}
 return out}
function build(){const V=THREE.Vector3;scene=new THREE.Scene();scene.add(new THREE.HemisphereLight(0xeaf6ff,0x4a6b45,.75));const sun=new THREE.DirectionalLight(0xfff0d0,.8);sun.position.set(-200,220,120);scene.add(sun);
 const geo=new THREE.PlaneGeometry((O1-O0)*1000,(T1-T0)*1000,NX-1,NY-1),a=geo.attributes.position,col=new Float32Array(NX*NY*3),c=new THREE.Color();
 for(let k=0;k<NX*NY;k++){const i=k%NX,j=NY-1-Math.floor(k/NX),o=O0+(O1-O0)*i/(NX-1),t=T0+(T1-T0)*j/(NY-1),h=H[j*NX+i],land=h>0;
  a.setZ(k,land?Y(h):-3);const n=Math.sin(i*12.9+j*78.2)*.5+.5;
  if(!land)c.setHex(0x5f9fb5);else if(inEl(o,t,FOREST))c.setHSL(.31,.42,.24+n*.05);else if(h<3)c.setHSL(.12,.3,.68);else c.setHSL(h>40?.28:.23,h>15?.36:.14,.52+n*.08-Math.min(h,120)/600);
  c.toArray(col,k*3)}
 geo.setAttribute("color",new THREE.BufferAttribute(col,3));geo.computeVertexNormals();const land=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({vertexColors:true}));land.rotation.x=-Math.PI/2;land.position.set(W((O0+O1)/2,0)[0],0,W(0,(T0+T1)/2)[1]);scene.add(land);
 const sea=new THREE.Mesh(new THREE.PlaneGeometry(1600,1200),new THREE.MeshPhongMaterial({color:0x6fb4c9,shininess:80,specular:0x99bbcc,transparent:true,opacity:.86}));sea.rotation.x=-Math.PI/2;sea.position.y=.4;scene.add(sea);
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,D=new THREE.Object3D();
 // instancing keeps thousands of trees and blocks light to draw
 const scatter=(geom,count,pick,place,color)=>{const m=new THREE.InstancedMesh(geom,new THREE.MeshLambertMaterial(),count);let k=0;for(let tries=0;k<count&&tries<count*30;tries++){const[o,t]=pick(),h=hAt(o,t);if(!h||!inSG(o,t))continue;const[x,z]=W(o,t);place(D,x,Y(h),z);D.updateMatrix();m.setMatrixAt(k,D.matrix);m.setColorAt(k,color(c));k++}m.count=k;scene.add(m)};
 const anywhere=()=>[O0+rnd()*(O1-O0),T0+rnd()*(T1-T0)],woods=()=>{const[a,b,x,y]=FOREST[Math.floor(rnd()*rnd()*FOREST.length)],r=Math.sqrt(rnd()),q=rnd()*6.283;return[a+Math.cos(q)*x*r,b+Math.sin(q)*y*r]};
 const tree=(d,x,y,z)=>{const s=.55+rnd()*.7;d.position.set(x,y+s,z);d.scale.set(s,s*(1+rnd()*.6),s);d.rotation.set(0,rnd()*6,0)},leaf=c=>c.setHSL(.27+rnd()*.09,.45+rnd()*.15,.2+rnd()*.14);
 scatter(new THREE.IcosahedronGeometry(1.15,1),9000,woods,tree,leaf);scatter(new THREE.ConeGeometry(.8,2.4,7),2500,woods,tree,leaf);scatter(new THREE.IcosahedronGeometry(.8,0),3500,anywhere,tree,leaf);
 scatter(new THREE.BoxGeometry(1,1,1),3200,()=>{for(;;){const q=anywhere();if(!inEl(...q,FOREST))return q}},(d,x,y,z)=>{const h=.7+rnd()*rnd()*4;d.position.set(x,y+h/2,z);d.scale.set(1.6+rnd()*2.4,h,.8);d.rotation.set(0,rnd()*3.14,0)},c=>c.setHSL(.08,.18,.76+rnd()*.18));
 cam=new THREE.PerspectiveCamera(32,1,1,6000)}
function render(){if(!cam)return;const w=sec.clientWidth,h=sec.clientHeight;if(!w)return;const s=R.getSize(new THREE.Vector2());if(s.x!=w||s.y!=h){R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 const pitch=(89.5-49*p)*Math.PI/180,turn=yaw-.25*p,r=(820/Math.min(1.7,cam.aspect))*dist*(1.12-.12*p);
 cam.position.set(px+Math.sin(turn)*Math.cos(pitch)*r,Math.sin(pitch)*r,pz+Math.cos(turn)*Math.cos(pitch)*r);cam.lookAt(px,0,pz);R.render(scene,cam);place()}
// nearby trails share one pill until zoomed in
function place(){pins.forEach(e=>e.remove());pins=[];const groups=[],w=sec.clientWidth,h=sec.clientHeight;
 for(const t of T){const at=t.lat?[+t.lng,+t.lat]:AT[t.n];if(!at)continue;const[x,z]=W(...at),v=new THREE.Vector3(x,Y(hAt(...at))+4,z).project(cam),q={x:(v.x+1)*w/2,y:(1-v.y)*h/2};
  const g=groups.find(g=>Math.abs(g.q.x-q.x)<140&&Math.abs(g.q.y-q.y)<36);g?g.list.push(t):groups.push({q,x,z,list:[t]})}
 for(const g of groups){const e=document.createElement("button"),one=g.list.length==1;e.className="pin glassy";e.textContent=one?g.list[0].n:g.list.length+" trails";e.style.left=g.q.x+"px";e.style.top=g.q.y+"px";
  e.onclick=()=>{if(one||dist<.2)sheet(T.indexOf(g.list[0]));else{px=g.x;pz=g.z;dist*=.55;render()}};sec.append(e);pins.push(e)}}
function tick(){now=now<0?p:now+(target-now)*.11;if(Math.abs(target-now)<.002)now=target;p=now;render();busy=now!=target;if(busy)requestAnimationFrame(tick)}
let target=0;const kick=()=>{if(cam&&!busy){busy=true;requestAnimationFrame(tick)}};
function start(){if(loading)return;const lib=new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js";s.onload=ok;s.onerror=no;document.head.append(s)});
 loading=Promise.all([lib,heights()]).then(([,h])=>{H=h;R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));sec.prepend(R.domElement);sec.querySelector(":scope>p").remove();build();controls(R.domElement);wallpaper();kick()})
 .catch(()=>{loading=null;const m=sec.querySelector(":scope>p");if(m)m.textContent="The map couldn’t load. Check your connection and scroll again."})}
// a still of the model becomes the soft page wallpaper
function wallpaper(){if(wall||!sec.clientWidth)return;const keep=p;p=.8;render();try{document.documentElement.style.setProperty("--wall",`url(${R.domElement.toDataURL("image/png")})`);wall=true}catch(e){}p=keep;render()}
function controls(cv){const f=new Map();cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);f.set(e.pointerId,[e.clientX,e.clientY])};
 cv.onpointermove=e=>{const a=f.get(e.pointerId);if(!a)return;const b=[e.clientX,e.clientY];
  if(f.size==1)yaw-=(b[0]-a[0])*.006;else{const o=[...f].find(([id])=>id!=e.pointerId)[1];dist=Math.max(.15,Math.min(1.3,dist*(Math.hypot(a[0]-o[0],a[1]-o[1])/(Math.hypot(b[0]-o[0],b[1]-o[1])||1))));
   const k=.45*dist,dx=(b[0]-a[0])*k,dy=(b[1]-a[1])*k;px=Math.max(-220,Math.min(220,px-dx*Math.cos(yaw)-dy*Math.sin(yaw)));pz=Math.max(-160,Math.min(160,pz+dx*Math.sin(yaw)-dy*Math.cos(yaw)))}
  f.set(e.pointerId,b);render()};
 cv.onpointerup=cv.onpointercancel=e=>f.delete(e.pointerId)}
sec.querySelector(".tools").onclick=e=>{const a=e.target.closest("[data-m]")?.dataset.m;if(!a)return;if(a=="in")dist=Math.max(.15,dist*.7);if(a=="out")dist=Math.min(1.3,dist/.7);if(a=="l")yaw-=.6;if(a=="r")yaw+=.6;if(a=="0"){yaw=px=pz=0;dist=1}render()};
// the sidebar selector glides to Trails when the trail list scrolls into view
function spy(){if(view!="Home")return;const nav=$("nav"),name=$("h").getBoundingClientRect().top<innerHeight*.55?"Trails":"Home",b=nav.querySelector(`[data-v="${name}"]`),pill=nav.querySelector(".pill");
 if(!b||!pill||b.getAttribute("aria-pressed")=="true")return;nav.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x==b));pill.dataset.at=name;Object.assign(pill.style,{left:b.offsetLeft+"px",top:b.offsetTop+"px",width:b.offsetWidth+"px",height:b.offsetHeight+"px"});
 if(nav.scrollWidth>nav.clientWidth)nav.scrollTo({left:b.offsetLeft-40,behavior:"smooth"})}
function onScroll(){spy();if(sec.style.display=="none")return;const b=sec.getBoundingClientRect();if(b.top<innerHeight*2)start();
 const q=Math.max(0,Math.min(1,(innerHeight*.8-b.top)/(innerHeight*.7)));target=q*q*(3-2*q);if(b.top<innerHeight)kick()}
const fit=()=>{const x=main.getBoundingClientRect().left;sec.style.width=document.documentElement.clientWidth+"px";sec.style.marginLeft=-x+"px"};
addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",()=>{fit();render();onScroll()});
// Liquid Glass bounce on every button (the sidebar keeps its own selector)
addEventListener("pointerdown",e=>{const b=e.target.closest("button,.btn,summary");if(!b||b.closest("nav")||b.classList.contains("pin")||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 b.animate([{scale:"1"},{scale:".94"},{scale:"1.035"},{scale:".99"},{scale:"1"}],{duration:420,easing:"ease-out"})},true);
const d0=draw;draw=()=>{d0();const show=view=="Home"||view=="Trails";sec.style.display=show?"":"none";credits.style.display=show?"":"none";if(show){fit();onScroll();render()}};
$("q").oninput=draw;draw();setTimeout(()=>{if(sec.style.display!="none")start()},1500);
})();
