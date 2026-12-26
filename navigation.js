(()=>{let last="";const d0=draw;
draw=()=>{d0();if(view=="Party"||view=="Badges")$("q").style.display="none";
 if(view!=last){last=view;const n=$("nav"),c=n.querySelector('[aria-pressed="true"]');if(c)n.scrollLeft=c.offsetLeft-(n.clientWidth-c.offsetWidth)/2;scrollTo(0,0)}};
$("q").oninput=draw;draw();
addEventListener("popstate",()=>{for(const id of["sheet","d"])if($(id).open)$(id).close()});
})();

// real satellite and terrain map: flat at first, tilts into 3D as you scroll
(()=>{const AT={"Southern Ridges":[103.8198,1.2714],"MacRitchie TreeTop Walk":[103.8270,1.3600],"Coney Island":[103.9126,1.4096]};
const CDN="https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl";
document.head.insertAdjacentHTML("beforeend",`<link rel="stylesheet" href="${CDN}.css"><style>
html::before{display:none!important}
nav{z-index:5}
#map3d{position:relative;height:88vh;height:88svh;margin-top:56px;overflow:hidden;background:#dbe7ea}
#map3d .canvas{position:absolute;inset:0}
#map3d .fade{position:absolute;left:0;right:0;top:0;height:120px;background:linear-gradient(#fff,#fff0);pointer-events:none;z-index:1}
.glassy{background:#ffffffb8;-webkit-backdrop-filter:blur(22px) saturate(180%);backdrop-filter:blur(22px) saturate(180%);border:1px solid #fff9;box-shadow:inset 0 1px 1px #fff,0 8px 24px #0003;color:#111}
#map3d .tools{position:absolute;right:14px;bottom:44px;z-index:2;display:flex;flex-direction:column;gap:8px}
.tools button{width:44px;height:44px;border-radius:50%;font:600 18px -apple-system,sans-serif;cursor:pointer}
.pin{border-radius:999px;padding:8px 14px;font:600 13px -apple-system,sans-serif;cursor:pointer;white-space:nowrap}
.pin::before{content:"";display:inline-block;width:9px;height:9px;border-radius:50%;background:#1f7a45;margin-right:7px}
</style>`);
const sec=document.createElement("section");sec.id="map3d";sec.setAttribute("aria-label","3D map of Singapore trails");
sec.innerHTML=`<div class="canvas"></div><div class="fade"></div><div class="tools">${[["in","+","Zoom in"],["out","−","Zoom out"],["left","↺","Turn left"],["right","↻","Turn right"],["reset","⌂","Reset view"]].map(([a,i,l])=>`<button class="glassy" data-m="${a}" aria-label="${l}">${i}</button>`).join("")}</div>`;
document.querySelector("main").append(sec);
let map,loading,marks=[],free=false,target=0,now=-1,running=false;
const fit=()=>{const w=document.documentElement.clientWidth,x=sec.parentElement.getBoundingClientRect().left;sec.style.width=w+"px";sec.style.marginLeft=-x+"px";if(map)map.resize()};
const flat=()=>({center:[103.82,1.352],zoom:sec.clientWidth<700?9.9:10.8});
const view3d=p=>({pitch:60*p,bearing:-18*p,zoom:flat().zoom+.35*p});
function tick(){now=now<0?target:now+(target-now)*.12;if(Math.abs(target-now)<.002)now=target;if(map&&!free)map.jumpTo(view3d(now));running=now!=target;if(running)requestAnimationFrame(tick)}
function onScroll(){if(sec.style.display=="none")return;const b=sec.getBoundingClientRect();
 if(b.top<innerHeight*2)start();if(b.top>=innerHeight){free=false;return}
 const p=Math.max(0,Math.min(1,(innerHeight*.75-b.top)/(innerHeight*.65)));target=p*p*(3-2*p);if(!running){running=true;requestAnimationFrame(tick)}}
// trails that sit close together share one pill until you zoom in
function pins(){if(!map)return;marks.forEach(m=>m.remove());const groups=[];
 for(const t of T){const at=t.lat?[+t.lng,+t.lat]:AT[t.n];if(!at)continue;const q=map.project(at),g=groups.find(g=>Math.abs(g.q.x-q.x)<150&&Math.abs(g.q.y-q.y)<40);g?g.list.push({t,at}):groups.push({q,list:[{t,at}]})}
 marks=groups.map(g=>{const el=document.createElement("button"),one=g.list.length==1,at=g.list[0].at;el.className="pin glassy";el.textContent=one?g.list[0].t.n:g.list.length+" trails";
  el.onclick=e=>{e.stopPropagation();if(one){const i=T.indexOf(g.list[0].t);if(i>=0)sheet(i)}else if(map.getZoom()>15.5){const i=T.indexOf(g.list[Math.floor(Math.random()*g.list.length)].t);sheet(i)}else{free=true;map.easeTo({center:at,zoom:map.getZoom()+2,duration:900})}};
  return new maplibregl.Marker({element:el,anchor:"bottom"}).setLngLat(at).addTo(map)})}
function start(){if(loading)return;loading=new Promise((yes,no)=>{const s=document.createElement("script");s.src=CDN+".js";s.onload=yes;s.onerror=no;document.head.append(s)}).then(()=>{
 const dem=()=>({type:"raster-dem",tiles:["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],encoding:"terrarium",tileSize:256,maxzoom:14});
 map=new maplibregl.Map({container:sec.querySelector(".canvas"),...flat(),minZoom:9.5,maxZoom:16,maxPitch:65,maxBounds:[[103.3,1.0],[104.35,1.7]],cooperativeGestures:true,
  style:{version:8,sources:{sat:{type:"raster",tiles:["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"],tileSize:256,maxzoom:18,attribution:"Imagery © Esri, Maxar, Earthstar Geographics · Terrain: Mapzen, AWS"},dem:dem(),shade:dem()},
   layers:[{id:"sat",type:"raster",source:"sat"},{id:"hills",type:"hillshade",source:"shade",paint:{"hillshade-exaggeration":.45}}],terrain:{source:"dem",exaggeration:2.6}}});
 map.on("moveend",pins);map.on("load",()=>{pins();now=-1;onScroll()});
 map.on("movestart",e=>{if(e.originalEvent)free=true})}).catch(()=>{loading=null;sec.querySelector(".canvas").innerHTML="<p style='padding:140px 24px;color:#111;text-align:center'>The map couldn’t load. Check your connection and scroll again.</p>"})}
sec.querySelector(".tools").onclick=e=>{const b=e.target.closest("[data-m]");if(!b||!map)return;const a=b.dataset.m;
 if(a=="reset"){free=false;map.easeTo({...flat(),...view3d(target),duration:800});return}free=true;
 if(a=="in")map.zoomIn();else if(a=="out")map.zoomOut();else map.easeTo({bearing:map.getBearing()+(a=="left"?-45:45),duration:600})};
addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",()=>{fit();onScroll()});
const d0=draw;draw=()=>{d0();const show=view=="Home"||view=="Trails";sec.style.display=show?"":"none";if(show){fit();pins();onScroll()}};
$("q").oninput=draw;draw();
})();
