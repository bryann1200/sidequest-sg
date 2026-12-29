(()=>{
const sb=supabase.createClient("https://xahpadivvspgpjxsmznz.supabase.co","sb_publishable_ki7xN4s63Ki39gtZulErAg_vVZh8cRc");
let user=null;const admin=()=>user&&user.email.toLowerCase()=="minbryan77@gmail.com";
const url=p=>sb.storage.from("media").getPublicUrl(p).data.publicUrl;
const ok=r=>{if(r.error)throw r.error;return r.data};
const d=$("d"),done=`<form method="dialog"><div class="row"><button class="btn">Done</button></div></form>`;
function say(t){d.innerHTML=`<p>${esc(t)}</p>`+done;if(!d.open)d.showModal()}
window.can=t=>!!(t.id&&user&&(t.owner==user.id||admin()));
window.mine=x=>!!(user&&(x.owner==user.id||admin()));
let pending=[],sync;
const save0=save;save=()=>{const r=save0();if(user){clearTimeout(sync);sync=setTimeout(async()=>{const x=await sb.auth.updateUser({data:{saved:data.saved,done:data.done,party:data.party}});if(x.error)say("Couldn’t save to your account. "+x.error.message)},400)}return r};
const sheet0=sheet;sheet=i=>{sheet0(i);const at=$("sheet").querySelector('[data-a="save"]');if(at)at.insertAdjacentHTML("afterend",`<button class="btn" data-a="done" data-i="${i}">${data.done.includes(T[i].n)?"Completed ✓":"Mark completed"}</button>`)};
const lib=()=>window.L?Promise.resolve():new Promise((yes,no)=>{document.head.insertAdjacentHTML("beforeend",'<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css">');const c=document.createElement("script");c.src="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js";c.onload=yes;c.onerror=no;document.head.append(c)});
function steps(){const form=d.querySelector("form"),title=form.querySelector("b"),end=form.querySelector(":scope>.row:last-child"),save=end.querySelector(".btn:not([type])"),err=form.querySelector("#err");
 const pages=[["The basics","Name it and say where it is."],["How to get there","Both are optional."],["About the hike","A short description is enough."]].map(([h,t])=>{const p=document.createElement("div");p.innerHTML=`<p><b>${h}</b><br>${t}</p>`;return p});
 let at=0;for(const el of[...form.children]){if(el==title||el==end||el==err)continue;const n=el.querySelector&&el.querySelector("[name]")?.name;if(n=="enter")at=1;if(n=="level")at=0;if(n=="km")at=2;pages[at].append(el)}
 title.insertAdjacentHTML("afterend",'<div id="bar" style="display:flex;gap:6px;margin-bottom:8px"><i></i><i></i><i></i></div>');form.querySelector("#bar").after(...pages);
 const make=(text,fn)=>{const b=document.createElement("button");b.type="button";b.className="btn";b.textContent=text;b.onclick=fn;return b};let now=0;
 const show=k=>{now=k;pages.forEach((p,i)=>p.style.display=i==k?"":"none");[...form.querySelector("#bar").children].forEach((x,i)=>x.style.cssText=`flex:1;height:5px;border-radius:9px;background:${i<=k?"var(--blue)":"#8884"}`);back.style.display=k?"":"none";next.style.display=k<2?"":"none";save.style.display=k<2?"none":"";d.scrollTop=0;dispatchEvent(new Event("resize"))};
 const ok=()=>[...pages[now].querySelectorAll("input,select,textarea")].every(x=>x.reportValidity());
 const back=make("Back",()=>show(now-1)),next=make("Next",()=>{if(ok())show(now+1)});end.prepend(back,next);
 form.onkeydown=e=>{if(e.key=="Enter"&&e.target.tagName=="INPUT"&&now<2){e.preventDefault();next.click()}};show(0)}
function picker(old){const where=d.querySelector('[name="where"]');where.parentNode.firstChild.textContent="Entry road or area";where.placeholder="e.g. Rifle Range Road";
 where.parentNode.insertAdjacentHTML("afterend",`<label>How to get in (optional)<textarea name="enter" rows="3" placeholder="Landmarks, where to turn, what the entrance looks like"></textarea></label><label>Start point (optional, puts your trail on the map)<input name="pin" placeholder="Paste coordinates or a Google Maps link"></label><div class="row"><a class="btn" id="gm" target="_blank" rel="noopener" href="https://www.google.com/maps/@1.3521,103.8198,12z">Find in Google Maps</a></div><p>In Google Maps, press and hold the spot, copy the numbers and paste them above. Or tap the map below.</p><div id="pick" style="height:240px;border-radius:16px;overflow:hidden"></div><input type="hidden" name="lat"><input type="hidden" name="lng">`);
 const f=d.querySelector("form").elements;let map,mark;
 where.oninput=()=>d.querySelector("#gm").href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(where.value+", Singapore");
 const set=(a,b,move)=>{f.lat.value=a.toFixed(6);f.lng.value=b.toFixed(6);if(!map)return;mark?mark.setLatLng([a,b]):mark=L.circleMarker([a,b],{radius:9,color:"#fff",weight:3,fillColor:"#1f7a45",fillOpacity:1}).addTo(map);if(move)map.setView([a,b],16)};
 f.pin.oninput=()=>{const v=f.pin.value,x=v.match(/!3d(1\.\d+)!4d(10[34]\.\d+)/)||v.match(/(1\.[1-4]\d*)\s*,\s*(10[34]\.\d+)/);f.lat.value=f.lng.value="";if(x){f.pin.setCustomValidity("");set(+x[1],+x[2],true)}else{if(mark){mark.remove();mark=null}f.pin.setCustomValidity(v?"Paste Singapore coordinates like 1.3521, 103.8198. Short links don’t include them.":"")}};
 if(old){f.enter.value=old.enter||"";if(old.lat){f.pin.value=old.lat+", "+old.lng;f.lat.value=old.lat;f.lng.value=old.lng}}
 lib().then(()=>{const el=d.querySelector("#pick");if(!el)return;map=L.map(el).setView([1.3521,103.8198],11);L.tileLayer("https://www.onemap.gov.sg/maps/tiles/Default/{z}/{x}/{y}.png",{minZoom:11,maxZoom:19,attribution:'<a href="https://www.onemap.gov.sg/">OneMap</a> © Singapore Land Authority'}).addTo(map);
  map.on("click",e=>{f.pin.value=e.latlng.lat.toFixed(6)+", "+e.latlng.lng.toFixed(6);f.pin.setCustomValidity("");set(e.latlng.lat,e.latlng.lng)});setTimeout(()=>{map.invalidateSize();if(f.lat.value)set(+f.lat.value,+f.lng.value,true)},500)}).catch(()=>{const el=d.querySelector("#pick");if(el)el.textContent="Map couldn’t load. Paste coordinates instead."})}
async function load(){
 try{const [tr,re,hz]=await Promise.all(["trails","reviews","hazards"].map(n=>sb.from(n).select("*").order("created_at",{ascending:false}).then(ok)));
  for(let i=T.length-1;i>=0;i--)if(T[i].id)T.splice(i,1);
  const all=tr.map(r=>({...r.data,id:r.id,n:r.name,owner:r.owner,status:r.status,paths:r.media,media:r.media.map(url),st:r.status=="pending"?"Waiting for approval":"Check NParks for closures",e:[]}));
  pending=admin()?all.filter(t=>t.status=="pending"):[];
  T.push(...all.filter(t=>!(admin()&&t.status=="pending")));
  data.all=re.map(r=>({id:r.id,owner:r.owner,n:r.trail,date:new Date(r.created_at).toLocaleDateString("en-SG"),stars:r.stars,km:+r.km,text:r.body,paths:r.media,pics:r.media.map(url)}));
  data.log=data.all.filter(x=>user&&x.owner==user.id);
  data.haz=hz.map(h=>({id:h.id,owner:h.owner,n:h.trail,kind:h.kind,note:h.note,date:new Date(h.created_at).toLocaleDateString("en-SG")}));
  $("rev").hidden=!admin();$("rev").textContent=`Review queue (${pending.length})`;draw();
 }catch(e){say("Couldn’t load shared trails. "+e.message)}}
async function upload(files){const out=[];
 for(const f of files){const vid=f.type.startsWith("video"),body=vid?f:await (await fetch(await shrink(f))).blob();
  const ext=vid?(f.type=="video/quicktime"?"mov":f.type=="video/webm"?"webm":"mp4"):"jpg",p=`${user.id}/${crypto.randomUUID()}.${ext}`;
  ok(await sb.storage.from("media").upload(p,body,{contentType:vid?f.type:"image/jpeg"}));out.push(p)}
 return out}
const unfile=async p=>{if(p.length)ok(await sb.storage.from("media").remove(p))};
function auth(){if($("sheet").open)$("sheet").close();if($("d").open)$("d").close();view="Account";draw();return;d.innerHTML=`<form><b>Sign in</b><p>Browsing is free. Sign in to add trails, review hikes and report hazards.</p><label>Email<input name="email" type="email" required autocomplete="email"></label><label>Password<input name="pw" type="password" minlength="8" required autocomplete="current-password"></label><p id="err" role="alert"></p><div class="row"><button class="btn" value="in">Sign in</button><button class="btn" value="up">Create account</button><button class="btn" type="button" onclick="this.closest('dialog').close()">Cancel</button></div></form>`;
 d.querySelector("form").onsubmit=async e=>{e.preventDefault();const f=e.target.elements,c={email:f.email.value,password:f.pw.value};
  const r=e.submitter&&e.submitter.value=="up"?await sb.auth.signUp({...c,options:{emailRedirectTo:location.origin+location.pathname}}):await sb.auth.signInWithPassword(c);
  if(r.error)$("err").textContent=r.error.message;else if(!r.data.session)say("Check your email and tap the confirmation link, then sign in.");else d.close()};
 if(!d.open)d.showModal()}
$("acct").onclick=()=>user?sb.auth.signOut():auth();
function hook(submit){const form=d.querySelector("form");form.onsubmit=async e=>{e.preventDefault();const btn=form.querySelector("button");btn.disabled=true;
 try{await submit(form.elements);d.close();await load()}catch(x){$("err")?$("err").textContent=x.message:say(x.message);btn.disabled=false}}}
const add0=addForm;addForm=old=>{add0(old);picker(old);steps();hook(async f=>{
 const n=f.n.value.trim(),files=[...f.media.files].slice(0,4);
 if(files.some(x=>x.type.startsWith("video")&&x.size>15e6))throw Error("That video is over 15 MB.");
 const paths=files.length?await upload(files):null;
 const row={name:n,data:{where:f.where.value,enter:f.enter.value,lat:f.lat.value,lng:f.lng.value,level:f.level.value,km:f.km.value?f.km.value+" km":"",gain:f.gain.value,about:f.about.value,high:f.high.value,notes:f.notes.value},status:admin()?"approved":"pending",...(paths?{media:paths}:{})};
 const r=old?await sb.from("trails").update(row).eq("id",old.id):await sb.from("trails").insert({...row,media:paths||[]});
 if(r.error){await unfile(paths||[]);throw r.error}
 if(old&&paths)await unfile(old.paths);
 $("sheet").close();if(!admin())setTimeout(()=>say("Sent for approval. It appears for everyone once approved."),300)})};
const open0=open;open=(kind,t)=>{open0(kind,t);if(kind!="review")return;hook(async f=>{
 const paths=await upload([...f.pics.files].slice(0,3));
 const r=await sb.from("reviews").insert({trail:t.n,stars:+f.stars.value,km:+f.km.value,body:f.text.value,media:paths});
 if(r.error){await unfile(paths);throw r.error}view="Hike log";$("sheet").close()})};
const haz0=hazard;hazard=i=>{haz0(i);hook(async f=>{ok(await sb.from("hazards").insert({trail:T[i].n,kind:f.kind.value,note:f.note.value}));$("sheet").close()})};
async function removeTrail(t){
 const rs=data.all.filter(x=>x.n==t.n);
 await unfile([...t.paths,...rs.flatMap(x=>x.paths)]);
 ok(await sb.from("reviews").delete().eq("trail",t.n));ok(await sb.from("hazards").delete().eq("trail",t.n));
 ok(await sb.from("trails").delete().eq("id",t.id))}
function queue(){d.innerHTML=`<b>Review queue</b>${pending.map((t,i)=>`<div style="margin:16px 0"><h3>${esc(t.n)}</h3><p>${esc([t.where,t.level,t.km,t.gain&&t.gain+" m"].filter(Boolean).join(" · "))}</p><p>${t.lat?`<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t.lat+","+t.lng)}">Check start point</a><br>`:""}${esc(t.enter||"")}</p><p>${esc(t.about)}<br>${esc(t.high||"")}<br>${esc(t.notes||"")}</p><div class="media">${t.media.map(m=>/\.(mp4|mov|webm)$/.test(m)?`<video src="${m}" controls playsinline></video>`:`<img src="${m}" alt="Submitted photo">`).join("")}</div><div class="row"><button class="btn" data-q="ok" data-j="${i}">Approve</button><button class="btn" data-q="no" data-j="${i}">Reject and delete</button></div></div>`).join("")||"<p>Nothing waiting.</p>"}<p id="err" role="alert"></p>`+done;if(!d.open)d.showModal()}
$("rev").onclick=async()=>{await load();queue()};
d.addEventListener("click",async e=>{const b=e.target.closest("[data-q]");if(!b)return;b.disabled=true;const t=pending[b.dataset.j];
 try{if(b.dataset.q=="ok")ok(await sb.from("trails").update({status:"approved"}).eq("id",t.id));else await removeTrail(t);await load();queue()}catch(x){$("err").textContent=x.message}});
// shared actions take over from the on-device ones
window.addEventListener("click",async e=>{const b=e.target.closest("button[data-a]");if(!b)return;const a=b.dataset.a;
 if(!user&&["add","review","haz","edit","save","done","invite","see"].includes(a)){e.stopImmediatePropagation();auth();return}
 if(a=="done"){e.stopImmediatePropagation();const n=T[b.dataset.i].n,j=data.done.indexOf(n);j<0?data.done.push(n):data.done.splice(j,1);save();draw();sheet(b.dataset.i);return}
 if(!["del","rmr","rmh"].includes(a))return;e.stopImmediatePropagation();
 if(!b.dataset.sure){b.dataset.sure=1;b.textContent="Tap again";return}
 const i=b.dataset.i;
 try{if(a=="del"){await removeTrail(T[i]);$("sheet").close()}
  else if(a=="rmr"){const x=data.all.find(x=>x.id==b.dataset.j);await unfile(x.paths);ok(await sb.from("reviews").delete().eq("id",x.id))}
  else ok(await sb.from("hazards").delete().eq("id",b.dataset.j));
  await load();if(a!="del")sheet(i)}catch(x){say(x.message)}},true);
// account page replaces the floating buttons
document.head.insertAdjacentHTML("beforeend",`<style>#acct,#rev{display:none!important}
#account{max-width:380px;margin:8vh auto;text-align:center}
#account .avatar{width:76px;height:76px;margin:0 auto 14px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(160deg,#45c47c,#14663f);color:#fff;font-size:30px;box-shadow:inset 0 1px 2px #fff9,0 12px 28px #14663f55}
#account h1{margin:0 0 6px}
#account input{display:block;width:100%;max-width:none;margin-top:12px;padding:15px 20px;border-radius:999px;background:#ffffffb0!important;border:1px solid #0000001a!important;box-shadow:inset 0 1px 1px #fff,0 8px 24px #14462f14!important;font-size:16px}
#account .btn{display:block;width:100%;margin-top:12px;padding:15px}
#account .soft{background:#ffffffa0;color:var(--ink);border:1px solid #0000000f;box-shadow:inset 0 1px 1px #fff,0 8px 24px #14462f1a}
#account::before{content:"";position:fixed;z-index:-1;width:60vmin;height:60vmin;border-radius:50%;background:#8fe0b855;filter:blur(70px);top:10%;left:40%}</style>`);
const acc=document.createElement("section");acc.id="account";document.querySelector("main").append(acc);let shown="";
function account(){const key=[user&&user.id,pending.length,data.saved.length,(data.done||[]).length].join();if(key==shown)return;shown=key;
 acc.innerHTML=user?`<div class="avatar">${esc(user.email[0].toUpperCase())}</div><h1>Your account</h1><p>${esc(user.email)}</p><p>${data.saved.length} saved · ${(data.done||[]).length} completed</p>${admin()?`<button class="btn" data-acc="queue">Review queue (${pending.length})</button>`:""}<button class="btn soft" data-acc="out">Sign out</button>`
 :`<div class="avatar">⛰</div><h1>Sign in</h1><p>Save trails, mark hikes, write reviews and plan parties.</p><form><input name="email" type="email" autocomplete="email" placeholder="Email" aria-label="Email" required><input name="pw" type="password" autocomplete="current-password" minlength="8" placeholder="Password" aria-label="Password" required><button class="btn" value="in">Sign in</button><button class="btn soft" value="up">Create account</button><p role="alert"></p></form>`;
 const form=acc.querySelector("form");if(form)form.onsubmit=async e=>{e.preventDefault();const f=form.elements,c={email:f.email.value,password:f.pw.value},msg=form.querySelector('[role="alert"]');
  const r=e.submitter&&e.submitter.value=="up"?await sb.auth.signUp({...c,options:{emailRedirectTo:location.origin+"/"}}):await sb.auth.signInWithPassword(c);
  msg.textContent=r.error?r.error.message:r.data&&r.data.session?"":"Check your email, tap the confirmation link, then sign in."}}
acc.onclick=e=>{const b=e.target.closest("[data-acc]");if(b)(b.dataset.acc=="out"?$("acct"):$("rev")).click()};
const drawAcc=draw;draw=()=>{drawAcc();const on=view=="Account";acc.style.display=on?"":"none";if(on)account()};
$("q").oninput=draw;view=location.pathname.endsWith("account.html")||location.pathname.endsWith("/account")?"Account":view;draw();
sb.auth.onAuthStateChange((ev,s)=>{const was=user&&user.id;user=s&&s.user;const meta=(user&&user.user_metadata)||{};
  if(ev=="USER_UPDATED"&&was==(user&&user.id))return;
  data.saved=meta.saved||[];data.done=meta.done||[];data.party=meta.party||[];$("acct").textContent=user?"Sign out":"Sign in";setTimeout(load,0)});
})();
