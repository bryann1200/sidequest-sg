(()=>{let last="";const d0=draw;
draw=()=>{d0();if(view=="Party"||view=="Badges")$("q").style.display="none";
 if(view!=last){last=view;const n=$("nav"),c=n.querySelector('[aria-pressed="true"]');if(c)n.scrollLeft=c.offsetLeft-(n.clientWidth-c.offsetWidth)/2;scrollTo(0,0)}};
$("q").oninput=draw;draw();
addEventListener("popstate",()=>{for(const id of["sheet","d"])if($(id).open)$(id).close()});
})();

// explore the Singapore map: drag, zoom, tap a pin
(()=>{const btn=document.createElement("button"),box=document.createElement("div");
btn.className="btn";btn.textContent="Explore map";btn.style.cssText="position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:9";
box.hidden=true;box.style.cssText="position:fixed;inset:0;z-index:8;background:#fff;overflow:hidden;touch-action:none;perspective:1400px";
document.body.append(box,btn);
let z=1,x=0,y=0,svg,down=null,moved=false;const fingers=new Map();
const paint=()=>{if(svg)svg.style.transform=`translate(${x}px,${y}px) scale(${z}) rotateX(${Math.max(-6,Math.min(22,14+y/30))}deg) rotateY(${Math.max(-14,Math.min(14,x/25))}deg)`};
const zoom=k=>{z=Math.max(.7,Math.min(5,z*k));paint()};
async function load(){const r=await fetch("background.svg");if(!r.ok)throw 0;box.innerHTML=await r.text();svg=box.querySelector("svg");
 svg.style.cssText="position:absolute;inset:0;width:100%;height:100%;transition:transform .15s ease-out";
 for(const g of svg.querySelectorAll("[data-trail]")){const px=+g.dataset.x,py=+g.dataset.y,name=g.dataset.trail;
  g.insertAdjacentHTML("beforeend",`<circle cx="${px}" cy="${py-33}" r="30" fill="transparent"/><text x="${px}" y="${py-50}" text-anchor="middle" font-size="20" font-weight="700" fill="#14462f" stroke="#fff" stroke-width="5" paint-order="stroke">${name}</text>`);
  g.style.cursor="pointer";g.setAttribute("tabindex","0");g.setAttribute("role","button");
  g.onkeydown=e=>{if(e.key=="Enter")open_(name)}}
 z=innerWidth<700?2:1;x=y=0;paint()}
const open_=name=>{const i=T.findIndex(t=>t.n==name);if(i>=0)sheet(i)};
btn.onclick=async()=>{if(!box.hidden){box.hidden=true;btn.textContent="Explore map";return}
 box.hidden=false;btn.textContent="Close map";try{await load()}catch(e){box.innerHTML="<p style='padding:30px;color:#111'>Couldn’t load the map. Check that background.svg is uploaded.</p>"}};
box.onpointerdown=e=>{fingers.set(e.pointerId,[e.clientX,e.clientY]);moved=fingers.size>1;down=[e.clientX,e.clientY,e.target.closest("[data-trail]")]};
box.onpointermove=e=>{const p=fingers.get(e.pointerId);if(!p)return;const n=[e.clientX,e.clientY];
 if(fingers.size==2){const q=[...fingers].find(([id])=>id!=e.pointerId)[1];zoom(Math.hypot(n[0]-q[0],n[1]-q[1])/(Math.hypot(p[0]-q[0],p[1]-q[1])||1))}
 else{if(Math.hypot(n[0]-down[0],n[1]-down[1])>8)moved=true;if(moved){x+=n[0]-p[0];y+=n[1]-p[1];paint()}}
 fingers.set(e.pointerId,n)};
box.onpointerup=e=>{fingers.delete(e.pointerId);if(!moved&&down&&down[2])open_(down[2].dataset.trail)};
box.onpointercancel=e=>fingers.delete(e.pointerId);
box.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.12:.89)};
addEventListener("popstate",()=>{box.hidden=true;btn.textContent="Explore map"});
})();
