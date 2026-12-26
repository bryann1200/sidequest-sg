(()=>{let last="";const d0=draw;
draw=()=>{d0();if(view=="Party"||view=="Badges")$("q").style.display="none";
 if(view!=last){last=view;const n=$("nav"),c=n.querySelector('[aria-pressed="true"]');if(c)n.scrollLeft=c.offsetLeft-(n.clientWidth-c.offsetWidth)/2;scrollTo(0,0)}};
$("q").oninput=draw;draw();
addEventListener("popstate",()=>{for(const id of["sheet","d"])if($(id).open)$(id).close()});
})();

// scroll map: flat 2D first, then rises into a 3D map that spins 360 degrees
(()=>{const C=[[103.605,1.270],[103.640,1.240],[103.680,1.295],[103.720,1.300],[103.750,1.308],[103.790,1.270],[103.820,1.262],[103.850,1.270],[103.875,1.295],[103.930,1.305],[103.990,1.325],[104.030,1.355],[104.000,1.390],[103.960,1.385],[103.930,1.400],[103.900,1.418],[103.860,1.420],[103.830,1.465],[103.790,1.460],[103.760,1.445],[103.720,1.448],[103.690,1.420],[103.660,1.400],[103.640,1.350]];
const TR={"Southern Ridges":[[103.820,1.271],[103.812,1.277],[103.808,1.282],[103.800,1.280],[103.790,1.286],[103.784,1.292]],"MacRitchie TreeTop Walk":[[103.820,1.360],[103.812,1.352],[103.804,1.350],[103.808,1.343],[103.820,1.346],[103.826,1.356],[103.820,1.360]],"Coney Island":[[103.912,1.410],[103.920,1.412],[103.928,1.409],[103.938,1.411]]};
const H=(o,t)=>[[103.777,1.355,30,.03],[103.820,1.355,14,.04],[103.805,1.280,16,.018],[103.700,1.340,9,.03]].reduce((s,[a,b,h,r])=>s+h*Math.exp(-((o-a)**2+(t-b)**2)/r**2),0);
const W=(o,t,z)=>[(o-103.818)*1000,(t-1.353)*1000,z];
const inside=(o,t)=>{let c=false;for(let i=0,j=C.length-1;i<C.length;j=i++){const[a,b]=C[i],[d,e]=C[j];if((b>t)!=(e>t)&&o<(d-a)*(t-b)/(e-b)+a)c=!c}return c};
const cells=[],S=.006;for(let o=103.605;o<104.03;o+=S)for(let t=1.24;t<1.465;t+=S)if([[0,0],[S,0],[0,S],[S,S],[S/2,S/2]].some(([x,y])=>inside(o+x,t+y))){const p=[[o,t],[o+S,t],[o+S,t+S],[o,t+S]].map(([a,b])=>W(a,b,H(a,b)));cells.push({p,h:H(o+S/2,t+S/2),slope:(p[1][2]-p[0][2])+(p[3][2]-p[0][2])})}
const shore=C.flatMap((c,i)=>{const d=C[(i+1)%C.length];return[0,.2,.4,.6,.8].map(f=>{const o=c[0]+(d[0]-c[0])*f,t=c[1]+(d[1]-c[1])*f;return W(o,t,H(o,t))})});
const sec=document.createElement("section"),stage=document.createElement("div"),cv=document.createElement("canvas"),hint=document.createElement("p");
sec.id="map3d";sec.style.cssText="height:220vh;margin-top:40px";
stage.style.cssText="position:sticky;top:0;height:100vh;height:100svh;background:#fff";
cv.style.cssText="width:100%;height:100%;display:block;touch-action:pan-y";cv.setAttribute("role","img");cv.setAttribute("aria-label","Map of Singapore with three trail pins");
hint.style.cssText="position:absolute;left:0;right:0;bottom:90px;text-align:center;margin:0;pointer-events:none";
stage.append(cv,hint);sec.append(stage);document.querySelector("main").append(sec);
const g=cv.getContext("2d");let yaw=0,m=0,goal=0,busy=false,pins=[],down=null;
const still=matchMedia("(prefers-reduced-motion:reduce)");
function render(){const w=cv.clientWidth,h=cv.clientHeight,r=devicePixelRatio||1;if(!w)return;
 if(cv.width!=Math.round(w*r)||cv.height!=Math.round(h*r)){cv.width=Math.round(w*r);cv.height=Math.round(h*r)}
 g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);
 const a=m*1.0,cy=Math.cos(yaw),sy=Math.sin(yaw),ca=Math.cos(a),sa=Math.sin(a),k=Math.min(w/470,h/340);
 const P=([x,y,z])=>{const X=x*cy-y*sy,Y=x*sy+y*cy;return[w/2+X*k,h/2-(Y*ca+z*m*sa*1.4)*k,Y]};
 const poly=(pts,fill,line)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=fill;g.fill();g.strokeStyle=line||fill;g.lineWidth=1;g.stroke()};
 if(m>.01)C.map((c,i)=>{const d=C[(i+1)%C.length],q=[W(...c,H(...c)),W(...d,H(...d)),W(...d,-18),W(...c,-18)].map(P);return q}).sort((p,q)=>q[0][2]+q[1][2]-p[0][2]-p[1][2]).forEach(q=>poly(q,"#a9d1ba"));
 g.save();g.beginPath();shore.forEach((c,i)=>{const p=P(c);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath();g.clip();
 cells.map(c=>({c,q:c.p.map(P)})).sort((u,v)=>v.q[0][2]+v.q[2][2]-u.q[0][2]-u.q[2][2]).forEach(({c,q})=>{const l=91-c.h*.9*(.35+.65*m)-c.slope*1.2*m;poly(q,`hsl(143 38% ${Math.max(60,Math.min(95,l))}%)`)});
 g.restore();g.beginPath();shore.forEach((c,i)=>{const p=P(c);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath();g.strokeStyle="#7fb597";g.lineWidth=1.5;g.stroke();
 g.lineCap=g.lineJoin="round";pins=[];
 for(const[n,t]of Object.entries(TR)){const q=t.map(([o,l])=>P(W(o,l,H(o,l)+2)));g.setLineDash([6,5]);g.strokeStyle="#1f7a45";g.lineWidth=3;g.beginPath();q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();g.setLineDash([]);
  const[x,y]=q[0],top=y-12-18*m;g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x,top);g.stroke();g.fillStyle="#1f7a45";g.beginPath();g.arc(x,top,7,0,7);g.fill();
  g.font="700 13px -apple-system,sans-serif";g.textAlign="center";g.lineWidth=4;g.strokeStyle="#fff";g.strokeText(n,x,top-13);g.fillStyle="#14462f";g.fillText(n,x,top-13);pins.push([x,top,n])}
 hint.textContent=goal?"Swipe sideways to spin. Tap a pin to open the trail.":"Keep scrolling"}
function tick(){m+=(goal-m)*(still.matches?1:.075);if(Math.abs(goal-m)<.002){m=goal;if(!goal)yaw=0}render();busy=m!=goal;if(busy)requestAnimationFrame(tick)}
const kick=()=>{if(!busy){busy=true;requestAnimationFrame(tick)}};
document.head.insertAdjacentHTML("beforeend","<style>html.onmap::before{opacity:0!important}html::before{transition:opacity .4s}</style>");
function onScroll(){const b=sec.getBoundingClientRect();document.documentElement.classList.toggle("onmap",sec.style.display!="none"&&b.top<innerHeight*.7);if(!sec.offsetParent)return;const p=-b.top/(b.height-innerHeight||1);goal=p>.3?1:0;kick()}
addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",()=>{onScroll();render()});
cv.onpointerdown=e=>{down={x:e.clientX,y:e.clientY,yaw,moved:false};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!down)return;const dx=e.clientX-down.x;if(Math.hypot(dx,e.clientY-down.y)>8)down.moved=true;if(goal){yaw=down.yaw+dx*.01;render()}};
cv.onpointerup=e=>{if(down&&!down.moved){const b=cv.getBoundingClientRect(),hit=pins.find(([x,y])=>Math.hypot(e.clientX-b.left-x,e.clientY-b.top-y)<30);if(hit){const i=T.findIndex(t=>t.n==hit[2]);if(i>=0)sheet(i)}}down=null};
cv.onpointercancel=()=>down=null;
const d0=draw;draw=()=>{d0();const show=view=="Trails"||view=="Home";sec.style.display=show?"":"none";if(show){render();onScroll()}};
$("q").oninput=draw;draw();
})();
