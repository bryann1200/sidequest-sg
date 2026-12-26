(()=>{let last="";const d0=draw;
draw=()=>{d0();if(view=="Party"||view=="Badges")$("q").style.display="none";
 if(view!=last){last=view;const n=$("nav"),c=n.querySelector('[aria-pressed="true"]');if(c)n.scrollLeft=c.offsetLeft-(n.clientWidth-c.offsetWidth)/2;scrollTo(0,0)}};
$("q").oninput=draw;draw();
addEventListener("popstate",()=>{for(const id of["sheet","d"])if($(id).open)$(id).close()});
})();

// scroll map: flat 2D first, then rises into a 3D map that spins 360 degrees
(()=>{const C=[[103.605,1.270],[103.640,1.240],[103.680,1.295],[103.720,1.300],[103.750,1.308],[103.790,1.270],[103.820,1.262],[103.850,1.270],[103.875,1.295],[103.930,1.305],[103.990,1.325],[104.030,1.355],[104.000,1.390],[103.960,1.385],[103.930,1.400],[103.900,1.418],[103.860,1.420],[103.830,1.465],[103.790,1.460],[103.760,1.445],[103.720,1.448],[103.690,1.420],[103.660,1.400],[103.640,1.350]];
const H=(o,t)=>[[103.777,1.355,30,.03],[103.820,1.355,14,.04],[103.805,1.280,16,.018],[103.700,1.340,9,.03]].reduce((s,[a,b,h,r])=>s+h*Math.exp(-((o-a)**2+(t-b)**2)/r**2),0);
const W=(o,t,z)=>[(o-103.818)*1000,(t-1.353)*1000,z];
const inside=(o,t)=>{let c=false;for(let i=0,j=C.length-1;i<C.length;j=i++){const[a,b]=C[i],[d,e]=C[j];if((b>t)!=(e>t)&&o<(d-a)*(t-b)/(e-b)+a)c=!c}return c};
const cells=[],S=.009;for(let o=103.605;o<104.03;o+=S)for(let t=1.24;t<1.465;t+=S)if([[0,0],[S,0],[0,S],[S,S],[S/2,S/2]].some(([x,y])=>inside(o+x,t+y))){const p=[[o,t],[o+S,t],[o+S,t+S],[o,t+S]].map(([a,b])=>W(a,b,H(a,b)));cells.push({p,h:H(o+S/2,t+S/2),slope:(p[1][2]-p[0][2])+(p[3][2]-p[0][2])})}
const shore=C.flatMap((c,i)=>{const d=C[(i+1)%C.length];return[0,.2,.4,.6,.8].map(f=>{const o=c[0]+(d[0]-c[0])*f,t=c[1]+(d[1]-c[1])*f;return W(o,t,H(o,t))})});
const sec=document.createElement("section"),stage=document.createElement("div"),cv=document.createElement("canvas"),hint=document.createElement("p");
sec.id="map3d";sec.style.cssText="margin:40px 0 90px";
stage.style.cssText="position:relative;height:min(62vh,560px);border-radius:32px;overflow:hidden;background:linear-gradient(#eaf6fb,#fff 75%);box-shadow:0 24px 60px #14462f26;transform-origin:50% 100%";
cv.style.cssText="width:100%;height:100%;display:block;touch-action:pan-y";cv.setAttribute("role","img");cv.setAttribute("aria-label","Map of Singapore with three trail pins");
hint.style.cssText="position:absolute;left:0;right:0;bottom:14px;text-align:center;margin:0;pointer-events:none";
stage.append(cv,hint);sec.append(stage);document.querySelector("main").append(sec);
const g=cv.getContext("2d");
// mountain wallpaper with Singapore trail landmarks
function ridge(base,amp,seed,color){let p="M0 900L0 "+base;for(let x=0;x<=1600;x+=20)p+="L"+x+" "+Math.round(base-amp*(Math.sin(x/170+seed)*.55+Math.sin(x/71+seed*3)*.25+Math.sin(x/29+seed*7)*.07+.4));return`<path d="${p}L1600 900Z" fill="${color}"/>`}
const trees=(y,c)=>{let o="";for(let x=0;x<1620;x+=26)o+=`<circle cx="${x}" cy="${y+Math.sin(x)*12}" r="${22+9*Math.sin(x*2.3)}" fill="${c}"/>`;return o+`<rect y="${y}" width="1600" height="${900-y}" fill="${c}"/>`};
const svgWrap=(body,fit)=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="${fit}">${body}</svg>`);
const sky=`<circle cx="1270" cy="230" r="60" fill="#ffe2a8"/>`;
const city=`<g fill="#c3dbe0"><path d="M1010 520v-150h34v150zM1062 520v-156h34v156zM1114 520v-150h34v150z"/><path d="M996 366q80-26 170-6l-6 14q-80-14-160 6z"/><path d="M900 520v-90h30v90zM940 520v-120h26v120z"/></g>`;
const bridge=`<g fill="none" stroke="#8a6a4c" stroke-width="7"><path d="M120 640q45-55 90 0t90 0t90 0t90 0"/><path d="M110 650H500"/></g><g stroke="#2f6b4c" stroke-width="3" fill="none"><path d="M1030 625q160 55 320 0M1030 655q160 55 320 0"/><path d="M1070 637v30M1130 648v31M1190 652v31M1250 649v30M1310 638v30M1030 590v110M1350 590v110"/></g>`;
const wall=sky+ridge(520,120,1,"#d9ebe6")+city+ridge(600,130,4,"#bddcca")+ridge(680,110,2.2,"#98c7a9")+bridge+ridge(790,90,5.3,"#6ba983")+trees(850,"#3f8561");
document.head.insertAdjacentHTML("beforeend",`<style>html::before{opacity:1!important;background:url("${svgWrap(wall,"xMidYMax slice")}") center bottom/cover no-repeat!important}#sheet{color:var(--ink)}main>#h,main>#s{text-shadow:0 0 12px #fff}</style>`);
// ridges that part like curtains as the 3D map arrives
const curtains=[["#98c7a9",430,1,-1],["#6ba983",520,3,1],["#3f8561",640,5,-1]].map(([c,base,seed,side])=>{const im=document.createElement("img");im.src=svgWrap(ridge(base,200,seed,c),"none");im.alt="";im.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none";return{im,side}});
hint.before(...curtains.map(c=>c.im));let yaw=0,m=0,goal=0,busy=false,pins=[],down=null;
let spin=0;const AT={"Southern Ridges":[103.8198,1.2714],"MacRitchie TreeTop Walk":[103.8270,1.3600],"Coney Island":[103.9126,1.4096]};
const still=matchMedia("(prefers-reduced-motion:reduce)");
function render(){const w=cv.clientWidth,h=cv.clientHeight,r=Math.min(devicePixelRatio||1,1.5);if(!w)return;
 if(cv.width!=Math.round(w*r)||cv.height!=Math.round(h*r)){cv.width=Math.round(w*r);cv.height=Math.round(h*r)}
 g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);
 const turn=yaw+(1-m)*Math.PI*2,a=m*1.0,cy=Math.cos(turn),sy=Math.sin(turn),ca=Math.cos(a),sa=Math.sin(a),k=Math.min(w/470,h/340)*(.45+.55*m);
 const P=([x,y,z])=>{const X=x*cy-y*sy,Y=x*sy+y*cy;return[w/2+X*k,h/2-(Y*ca+z*m*sa*1.4)*k,Y]};
 const poly=(pts,fill,line)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=fill;g.fill();g.strokeStyle=line||fill;g.lineWidth=1;g.stroke()};
 if(m>.01)C.map((c,i)=>{const d=C[(i+1)%C.length],q=[W(...c,H(...c)),W(...d,H(...d)),W(...d,-18),W(...c,-18)].map(P);return q}).sort((p,q)=>q[0][2]+q[1][2]-p[0][2]-p[1][2]).forEach(q=>poly(q,"#a9d1ba"));
 g.save();g.beginPath();shore.forEach((c,i)=>{const p=P(c);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath();g.clip();
 cells.map(c=>({c,q:c.p.map(P)})).sort((u,v)=>v.q[0][2]+v.q[2][2]-u.q[0][2]-u.q[2][2]).forEach(({c,q})=>{const l=91-c.h*.9*(.35+.65*m)-c.slope*1.2*m;poly(q,`hsl(143 38% ${Math.max(60,Math.min(95,l))}%)`)});
 g.restore();g.beginPath();shore.forEach((c,i)=>{const p=P(c);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath();g.strokeStyle="#7fb597";g.lineWidth=1.5;g.stroke();
 g.lineCap=g.lineJoin="round";pins=[];
 for(const t of T){const at=t.lat?[+t.lng,+t.lat]:AT[t.n];if(!at)continue;
  const[x,y]=P(W(at[0],at[1],H(...at)+2)),top=y-12-18*m;g.lineWidth=2;g.strokeStyle="#1f7a45";g.beginPath();g.moveTo(x,y);g.lineTo(x,top);g.stroke();g.fillStyle="#1f7a45";g.beginPath();g.arc(x,top,7,0,7);g.fill();
  g.font="700 13px -apple-system,sans-serif";g.textAlign="center";g.lineWidth=4;g.strokeStyle="#fff";g.strokeText(t.n,x,top-13);g.fillStyle="#14462f";g.fillText(t.n,x,top-13);pins.push([x,top,t.n])}
 hint.textContent=goal>.9?"Swipe sideways to spin. Tap a pin to open the trail.":"Keep scrolling"}
function tick(){m+=(goal-m)*(still.matches?1:.14);if(Math.abs(goal-m)<.004)m=goal;if(!down){yaw+=spin;spin*=.93;if(Math.abs(spin)<.001)spin=0}render();busy=m!=goal||!!spin;if(busy)requestAnimationFrame(tick)}
const kick=()=>{if(!busy){busy=true;requestAnimationFrame(tick)}};
function onScroll(){if(sec.style.display=="none")return;const b=sec.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight-b.top)/(b.height*.95)));goal=p*p*(3-2*p);
 if(still.matches)goal=1;
 curtains.forEach(({im,side},i)=>{const f=Math.min(1,Math.max(0,goal-.15)*(1.45-i*.12));im.style.transform=`translate(${side*f*60}%,${f*100}%) scale(${1+f*.6})`;im.style.opacity=1-f*f});
 stage.style.transform=`perspective(1200px) rotateX(${(1-goal)*24}deg) scale(${.88+.12*goal})`;if(b.top<innerHeight&&b.bottom>0)kick()}
addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",()=>{onScroll();render()});
cv.onpointerdown=e=>{spin=0;down={x:e.clientX,y:e.clientY,yaw,moved:false};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!down)return;const dx=e.clientX-down.x;if(Math.hypot(dx,e.clientY-down.y)>8)down.moved=true;if(m>.9){const next=down.yaw+dx*.01;spin=next-yaw;yaw=next;kick()}};
cv.onpointerup=e=>{if(down&&!down.moved){const b=cv.getBoundingClientRect(),hit=pins.find(([x,y])=>Math.hypot(e.clientX-b.left-x,e.clientY-b.top-y)<30);if(hit){const i=T.findIndex(t=>t.n==hit[2]);if(i>=0)sheet(i)}}down=null;kick()};
cv.onpointercancel=()=>down=null;
const d0=draw;draw=()=>{d0();const show=view=="Trails"||view=="Home";sec.style.display=show?"":"none";if(show){render();onScroll()}};
$("q").oninput=draw;draw();
})();
