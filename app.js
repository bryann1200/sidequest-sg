// one example trail; status and weather need live data
const mk=(n,where,level,km,about,notes)=>({n,where,level,km,about,notes,st:"Check NParks for closures",e:[]});
const T=[
mk("Southern Ridges","Mount Faber Park, near HarbourFront MRT","Easy to moderate","About 10 km","Linked parks and elevated walkways, including the Henderson Waves bridge.","Little shade in parts. Start early or late in the day."),
mk("MacRitchie TreeTop Walk","Windsor Nature Park","Moderate to hard","About 7 km","Forest hike to a 250 m suspension bridge above the canopy. Allow 3 to 4 hours.","Bridge closed Mondays except public holidays. Tue to Fri 9am to 5pm, weekends and holidays 8.30am to 5pm, last entry 4.45pm. Watch for monkeys."),
mk("Coney Island","West entrance, off Punggol Promenade Nature Walk","Easy, beginner friendly","About 2.5 km one way","Coastal park trail with boardwalks and beach areas.","Open 7am to 7pm. Bring water and insect repellent.")];
let data={saved:[],log:[],party:[]};try{Object.assign(data,JSON.parse(localStorage.jalan2||"{}"))}catch(e){}
let view="Trails";
const $=id=>document.getElementById(id),esc=t=>String(t).replace(/[&<>"]/g,c=>"&#"+c.charCodeAt(0)+";");
let save=()=>{try{localStorage.jalan2=JSON.stringify(data);return true}catch(e){return false}};
const card=h=>`<div class="card">${h}</div>`,empty=t=>`<p>${t}</p>`;
const photo=t=>t&&((t.media||[]).find(m=>!/^data:video|\.(mp4|mov|webm)$/.test(m))||data.log.filter(x=>x.n==t.n).flatMap(x=>x.pics)[0]);
const fits=t=>{const l=$("fl").value,k=+$("fk").value,g=+$("fg").value;return(!l||(t.level||"").startsWith(l))&&(!k||parseFloat(String(t.km).replace(/[^\d.]/g,""))<=k)&&(!g||(t.gain&&+t.gain<=g))};
const hz=t=>(data.haz||[]).filter(x=>x.n==t.n);
const pop=t=>data.log.filter(x=>x.n==t.n).length+data.party.filter(x=>x.n==t.n).length;
const trail=(t,i)=>`<button class="card open" data-a="detail" data-i="${i}" style="font:inherit;min-height:${190+60*Math.min(pop(t),3)}px;${pop(t)>=3?"grid-column:1/-1;":""}border-radius:24px;text-align:left;justify-content:flex-end;background:${photo(t)?`linear-gradient(#0002,#000b),url(${photo(t)}) center/cover`:"linear-gradient(150deg,#2f9e63,#14607a)"};color:#fff"><b style="font-size:22px">${esc(t.n)}</b><span>${[t.level,t.km,t.where&&esc(t.where)].filter(Boolean).join(" · ")}</span>${(data.done||[]).includes(t.n)?"<span>✅ Completed</span>":""}<span>🚧 ${t.st}</span>${window.wx?`<span>${wx(t)}</span>`:""}${hz(t).length?`<span>⚠️ ${hz(t).length} hazard reported</span>`:""}</button>`;
function sheet(i){const t=T[i],r=(data.all||[]).filter(x=>x.n==t.n),d=$("sheet");
 d.innerHTML=`<button class="btn" data-a="close">Close</button><h1>${esc(t.n)}</h1><p>${[t.level,t.km,t.gain&&t.gain+" m climb"].filter(Boolean).join(" · ")}</p>${t.where?`<div>📍 ${esc(t.where)}</div><a style="color:var(--blue)" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t.lat?t.lat+","+t.lng:t.where+", Singapore")}">Open start point in Maps</a>${t.enter?`<h2>How to get in</h2><div style="white-space:pre-line">${esc(t.enter)}</div>`:""}`:""}<div class="media">${(t.media||[]).map(m=>m.match(/^data:video|\.(mp4|mov|webm)$/)?`<video src="${m}" controls playsinline></video>`:`<img src="${m}" alt="Trail photo">`).join("")}</div><p></p><div style="white-space:pre-line">${esc(t.about)}</div>${t.high?`<h2>Highlights</h2><div style="white-space:pre-line">${esc(t.high)}</div>`:""}${t.notes?`<h2>Take note</h2><div style="white-space:pre-line">${esc(t.notes)}</div>`:""}<h2>Trail status</h2><div>🚧 ${t.st}</div><h2>Essentials</h2><div>${t.e.join("<br>")}<br>Bring water, sunscreen, insect repellent and a poncho.</div><h2>Weather</h2><p>${window.wx&&wx(t)||"Live forecast unavailable here."} <a style="color:var(--blue)" target="_blank" rel="noopener" href="https://www.weather.gov.sg">Check NEA weather</a></p><button class="btn" data-a="offline" data-i="${i}">Save offline card</button><h2>Hazard reports</h2>${hz(t).map(x=>`<p>⚠️ ${esc(x.kind)}, ${x.date}. ${esc(x.note)} ${window.mine&&mine(x)?`<button class="btn" data-a="rmh" data-i="${i}" data-j="${x.id}">Remove</button>`:""}</p>`).join("")||"<p>None on this device.</p>"}<button class="btn" data-a="haz" data-i="${i}">Report hazard</button><h2>Reviews</h2>${r.map(x=>`<p>${"★".repeat(x.stars)} ${x.date}<br>${esc(x.text)} ${window.mine&&mine(x)?`<button class="btn" data-a="rmr" data-i="${i}" data-j="${x.id}">Delete</button>`:""}</p><div class="row pics">${x.pics.map(p=>`<img src="${p}" alt="Hike photo">`).join("")}</div>`).join("")||"<p>No reviews yet.</p>"}<div class="row" style="margin-top:20px"><button class="btn" data-a="invite" data-i="${i}">Create party invite</button><button class="btn" data-a="review" data-i="${i}">Review hike</button><button class="btn" data-a="save" data-i="${i}">${data.saved.includes(t.n)?"Saved ✓":"Save"}</button>${window.can&&can(t)?`<button class="btn" data-a="edit" data-i="${i}">Edit trail</button><button class="btn" data-a="del" data-i="${i}">Delete trail</button>`:""}</div>`;
 if(!d.open)d.showModal()}
function draw(){
 const L=data.log,km=L.reduce((a,x)=>a+x.km,0),k=$("q").value.toLowerCase();
 const I={Home:"M3 11l9-8 9 8M5 10v10h14V10",Trails:"M3 20l6-12 4 7 3-4 5 9z","My hikes":"M6 3h12v18l-6-4-6 4z","Hike log":"M6 3h12v18H6zM9 8h6M9 12h6",Party:"M9 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-7 12-7 12 0M17 8v6M14 11h6",Badges:"M12 15a6 6 0 100-12 6 6 0 000 12zM9 14l-2 7 5-3 5 3-2-7",Account:"M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-8 16-8 16 0"};
 $("nav").innerHTML=Object.keys(I).map(v=>`<button data-v="${v}" aria-pressed="${view==v}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[v]}"/></svg>${v}</button>`).join("");
 $("h").textContent=view=="Home"?"Trails":view;
 $("s").textContent=`${L.length} hikes logged, ${+km.toFixed(1)} km`;
 let h="";
 if(view=="Trails"||view=="My hikes"||view=="Home")h=(view!="My hikes"?`<button class="btn" data-a="add" style="grid-column:1/-1;justify-self:start">＋ Add trail</button>`:"")+([...T].sort((a,b)=>pop(b)-pop(a)).map(t=>{const i=T.indexOf(t);return t.n.toLowerCase().includes(k)&&fits(t)&&(view!="My hikes"||data.saved.includes(t.n))?trail(t,i):""}).join("")||empty("No trails here yet."));
 if(view=="Hike log")h=L.filter(x=>x.n.toLowerCase().includes(k)).map(x=>card(`<div><b>${esc(x.n)}</b><small>${x.date}, ${x.km} km, ${"★".repeat(x.stars)}</small></div><div>${esc(x.text)}</div><div class="row pics">${x.pics.map(p=>`<img src="${p}" alt="Hike photo">`).join("")}</div>`)).join("")||empty("Review a hike with a photo and it appears here.");
 if(view=="Party")h=data.party.map((x,j)=>plan(x,`<button data-a="see" data-i="${j}">Get share card</button><button data-a="rmp" data-i="${j}">Delete</button>`)).join("")||empty("Open a trail to create an invite.");
 if(view=="Badges")h=[["🥾","First steps","Log 1 hike",L.length,1],["📸","Trail photographer","Share 5 photos",L.reduce((a,x)=>a+x.pics.length,0),5],["📏","10 km club","Hike 10 km",km,10],["🎉","Party starter","Plan 1 group hike",data.party.length,1]].map(([i,n,d,v,g])=>card(`<div style="font-size:40px;${v>=g?"":"filter:grayscale(1);opacity:.4"}">${i}</div><div><b>${n}</b><small>${d}: ${v>=g?"earned":+v.toFixed(1)+" of "+g}</small></div>`)).join("");
 $("g").innerHTML=h;
}
const shrink=f=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>{const r=Math.min(1,600/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*r;c.height=im.height*r;c.getContext("2d").drawImage(im,0,0,c.width,c.height);ok(c.toDataURL("image/jpeg",.7))};im.onerror=no;im.src=URL.createObjectURL(f)});
function open(kind,t){
 const d=$("d"),review=kind=="review";
 d.innerHTML=`<form><b>${review?"Review":"Invite friends to"} ${esc(t.n)}</b>${review?`<label>Rating<select name="stars"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></label><label>Distance (km)<input name="km" type="number" min="0.1" step="0.1" required></label><label>How was it?<textarea name="text" rows="3" required></textarea></label><label>Photos (up to 3)<input name="pics" type="file" accept="image/*" multiple required></label>`:`<label>When<input name="when" type="datetime-local" required></label><label>Where to meet<input name="where" maxlength="80" placeholder="e.g. HarbourFront MRT" required></label>`}<p id="err" role="alert"></p><div class="row"><button class="btn">${review?"Share review":"Create invite"}</button><button class="btn" type="button" onclick="d.close()">Cancel</button></div></form>`;
 d.querySelector("form").onsubmit=async e=>{e.preventDefault();const f=e.target.elements;
  if(review){try{const pics=await Promise.all([...f.pics.files].slice(0,3).map(shrink));data.log.unshift({n:t.n,date:new Date().toLocaleDateString("en-SG"),stars:+f.stars.value,km:+f.km.value,text:f.text.value,pics});if(!save()){data.log.shift();$("err").textContent="Couldn’t save. Try fewer photos.";return}view="Hike log";$("sheet").close()}catch(x){$("err").textContent="Couldn’t read that photo.";return}}
  else{data.party.unshift({i:T.indexOf(t),n:t.n,when:f.when.value,where:f.where.value});save();view="Party";d.close();$("sheet").close();draw();showCard(data.party[0]);return}
  d.close();draw()};
 d.showModal();
}
const nice=w=>new Date(w).toLocaleString("en-SG",{weekday:"short",day:"numeric",month:"short",hour:"numeric",minute:"2-digit"});
const plan=(x,btns)=>`<div class="card" style="background:${photo(T.find(t=>t.n==x.n))?`linear-gradient(#0002,#000b),url(${photo(T.find(t=>t.n==x.n))}) center/cover`:"linear-gradient(150deg,#2f9e63,#14607a)"};color:#fff;min-height:190px"><div>🥾 Hike with me</div><div><b style="font-size:24px">${esc(x.n)}</b><div>📍 ${esc(x.where||"To be confirmed")}</div><div>🗓 ${esc(nice(x.when))}</div></div><div class="row">${btns}</div></div>`;
async function showCard(x){const c=document.createElement("canvas"),g=c.getContext("2d");c.width=1080;c.height=1350;
 const bg=g.createLinearGradient(0,0,1080,1350);bg.addColorStop(0,"#2f9e63");bg.addColorStop(1,"#14607a");g.fillStyle=bg;g.fillRect(0,0,1080,1350);g.fillStyle="#fff";
 let y=170;const line=(text,size,gap)=>{g.font=`${size>50?"bold ":""}${size}px -apple-system,sans-serif`;let row="";for(const ch of text){if(g.measureText(row+ch).width>900){const k=row.lastIndexOf(" ");g.fillText(k>0?row.slice(0,k):row,90,y);row=k>0?row.slice(k+1):"";y+=size*1.2}row+=ch}g.fillText(row,90,y);y+=gap};
 const t=T.find(t=>t.n==x.n)||T[0],src=photo(t);
 if(src){const im=new Image();im.crossOrigin="anonymous";im.src=src;try{await im.decode();const k=Math.max(1080/im.width,1350/im.height);g.drawImage(im,(1080-im.width*k)/2,(1350-im.height*k)/2,im.width*k,im.height*k);g.fillStyle="#0008";g.fillRect(0,0,1080,1350);g.fillStyle="#fff"}catch(e){}}
 line("🥾 Hike with me",48,160);line(x.n,88,150);line("📍 "+(x.where||"To be confirmed"),48,100);line("🗓 "+nice(x.when),48,100);line("📏 "+t.km,48,160);line("Bring water, sunscreen and a poncho.",40,80);line("Are you in? Reply to me!",64,0);
 const d=$("d");d.innerHTML=`<img src="${c.toDataURL("image/png")}" alt="Invite: ${esc(x.n)}, ${esc(x.where||"")}, ${esc(nice(x.when))}" style="width:100%;border-radius:20px"><p>Press and hold the card to save or share it.</p><form method="dialog"><button class="btn">Done</button></form>`;d.showModal()}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.v){view=b.dataset.v;draw()}
 const a=b.dataset.a;if(!a)return;const t=T[b.dataset.i];
 if(a=="detail"){sheet(b.dataset.i);return}
 if(["add","del","edit","haz","rmr","rmp","rmh","offline"].includes(a))return;
 if(a=="close"){$("sheet").close();return}
 if(a=="see"){showCard(data.party[b.dataset.i]);return}
 if(a=="save"){const i=data.saved.indexOf(t.n);i<0?data.saved.push(t.n):data.saved.splice(i,1);save();draw();if($("sheet").open)sheet(b.dataset.i)}else open(a,t)});
$("q").oninput=draw;draw();

// liquid selector that flows with your finger
const nav=$("nav"),pill=document.createElement("i"),base=draw;
pill.className="pill";pill.setAttribute("aria-hidden","true");
let held=null,dragging=false;
function flow(b){if(!b)return;
 const moved=pill.dataset.at!=b.dataset.v;pill.dataset.at=b.dataset.v;
 Object.assign(pill.style,{left:b.offsetLeft+"px",top:b.offsetTop+"px",width:b.offsetWidth+"px",height:b.offsetHeight+"px"});
 if(dragging&&!matchMedia("(prefers-reduced-motion:reduce)").matches)pill.animate([{transform:"scale(1)"},{transform:"scale(.92,1.25)"},{transform:"scale(1.04,.94)"},{transform:"scale(1)"}],450)}
const current=()=>nav.querySelector('[aria-pressed="true"]');
draw=()=>{base();nav.append(pill);pill.offsetWidth;flow(current())};
$("q").oninput=draw;
const under=e=>{const b=document.elementFromPoint(e.clientX,e.clientY)?.closest("nav button");if(b){held=b;flow(b)}};
nav.onpointerdown=e=>{dragging=true;held=null;nav.setPointerCapture(e.pointerId);under(e)};
nav.onpointermove=e=>{if(!dragging&&e.pointerType!="mouse")return;
 if(dragging){const r=nav.getBoundingClientRect();if(e.clientX>r.right-36)nav.scrollLeft+=8;if(e.clientX<r.left+36)nav.scrollLeft-=8}
 under(e)};
nav.onpointerup=()=>{dragging=false;if(held){view=held.dataset.v;draw()}};
nav.onpointercancel=nav.onpointerleave=()=>{if(dragging&&nav.matches(":active"))return;dragging=false;flow(current())};
addEventListener("resize",()=>flow(current()));
draw();

// trails added on this device (IndexedDB holds photos and videos)
let db=null;
const req=indexedDB.open("jalan",1);
req.onupgradeneeded=()=>req.result.createObjectStore("trails",{keyPath:"id"});
req.onsuccess=()=>{db=req.result;const q=db.transaction("trails").objectStore("trails").getAll();q.onsuccess=()=>{draw()}};
const read=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)});
function addForm(old){const d=$("d"),area=(n,l,r="")=>`<label>${l}<textarea name="${n}" rows="3" ${r}></textarea></label>`;
 d.innerHTML=`<form><b>Add a trail</b><label>Trail name<input name="n" maxlength="60" required></label><label>Location<input name="where" maxlength="80" placeholder="Where it starts" required></label><label>Difficulty<select name="level" required><option value="">Choose one</option><option>Easy, beginner friendly</option><option>Moderate, some experience</option><option>Hard, experienced hikers</option></select></label><label>Distance in km (recommended)<input name="km" type="number" min="0.1" step="0.1"></label><label>Elevation gain in m (optional)<input name="gain" type="number" min="0"></label>${area("about","About the trail","required")}${area("high","Highlights (views, wildlife and more)")}${area("notes","Essential things to note")}<label>Photos and videos (up to 4, videos under 15 MB)<input name="media" type="file" accept="image/*,video/*" multiple></label><p id="err" role="alert"></p><div class="row"><button class="btn">Add trail</button><button class="btn" type="button" onclick="this.closest('dialog').close()">Cancel</button></div></form>`;
 d.querySelector("form").onsubmit=async e=>{e.preventDefault();const f=e.target.elements,fail=m=>$("err").textContent=m;
  const n=f.n.value.trim();if(!n)return fail("Give the trail a name.");
  if(!old&&T.some(t=>t.n.toLowerCase()==n.toLowerCase()))return fail("A trail with that name already exists.");
  const files=[...f.media.files].slice(0,4);if(files.some(x=>x.type.startsWith("video")&&x.size>15e6))return fail("That video is over 15 MB. Try a shorter clip.");
  if(!db)return fail("This browser can’t save trails right now.");
  try{const media=await Promise.all(files.map(x=>x.type.startsWith("video")?read(x):shrink(x)));
   const t={id:old?old.id:Date.now(),n,where:f.where.value,level:f.level.value,km:f.km.value?f.km.value+" km":"",gain:f.gain.value,about:f.about.value,high:f.high.value,notes:f.notes.value,st:"Status not checked",e:[],media:old&&!media.length?old.media:media};
   const tx=db.transaction("trails","readwrite");tx.objectStore("trails").put(t);
   tx.oncomplete=()=>{old?T.splice(T.indexOf(old),1,t):T.push(t);d.close();$("sheet").close();draw()};tx.onerror=tx.onabort=()=>fail("Couldn’t save. Try fewer or smaller files.")}
  catch(x){fail("Couldn’t read one of those files.")}};
 if(old){const f=d.querySelector("form").elements;for(const k of["n","where","level","gain","about","high","notes"])f[k].value=old[k]||"";f.km.value=parseFloat(old.km)||"";f.n.readOnly=true}
 d.showModal()}
document.addEventListener("click",e=>{const b=e.target.closest("button"),a=b&&b.dataset.a;
 if(a=="add")addForm();
 if(a=="del"){if(b.textContent!="Tap again to delete"){b.textContent="Tap again to delete";return}
  const t=T[b.dataset.i];db.transaction("trails","readwrite").objectStore("trails").delete(t.id);T.splice(b.dataset.i,1);$("sheet").close();draw()}});

function hazard(i){const d=$("d");d.innerHTML=`<form><b>Report a hazard</b><label>Type<select name="kind"><option>Closure</option><option>Fallen tree</option><option>Monkeys or wildlife</option><option>Slippery or flooded</option><option>Other</option></select></label><label>Details<input name="note" maxlength="120" required></label><div class="row"><button class="btn">Report</button><button class="btn" type="button" onclick="this.closest('dialog').close()">Cancel</button></div></form>`;
 d.querySelector("form").onsubmit=e=>{e.preventDefault();const f=e.target.elements;(data.haz??=[]).unshift({n:T[i].n,kind:f.kind.value,note:f.note.value,date:new Date().toLocaleDateString("en-SG")});save();d.close();draw();sheet(i)};d.showModal()}
document.addEventListener("click",e=>{const b=e.target.closest("button"),a=b&&b.dataset.a;if(!a)return;const i=b.dataset.i;
 if(a=="edit")addForm(T[i]);
 if(a=="haz")hazard(i);
 const list={rmr:data.log,rmh:data.haz,rmp:data.party}[a];
 if(list){if(!b.dataset.sure){b.dataset.sure=1;b.textContent="Tap again";return}list.splice(a=="rmp"?i:b.dataset.j,1);save();draw();if($("sheet").open)sheet(i)}});
for(const id of["fl","fk","fg"])$(id).onchange=()=>draw();
