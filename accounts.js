(()=>{
const sb=supabase.createClient("https://xahpadivvspgpjxsmznz.supabase.co","sb_publishable_ki7xN4s63Ki39gtZulErAg_vVZh8cRc");
let user=null;const admin=()=>user&&user.email.toLowerCase()=="minbryan77@gmail.com";
const url=p=>sb.storage.from("media").getPublicUrl(p).data.publicUrl;
const ok=r=>{if(r.error)throw r.error;return r.data};
const d=$("d"),done=`<form method="dialog"><div class="row"><button class="btn">Done</button></div></form>`;
function say(t){d.innerHTML=`<p>${esc(t)}</p>`+done;if(!d.open)d.showModal()}
window.can=t=>!!(t.id&&user&&(t.owner==user.id||admin()));
window.mine=x=>!!(user&&(x.owner==user.id||admin()));
let pending=[];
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
function auth(){d.innerHTML=`<form><b>Sign in</b><p>Browsing is free. Sign in to add trails, review hikes and report hazards.</p><label>Email<input name="email" type="email" required autocomplete="email"></label><label>Password<input name="pw" type="password" minlength="8" required autocomplete="current-password"></label><p id="err" role="alert"></p><div class="row"><button class="btn" value="in">Sign in</button><button class="btn" value="up">Create account</button><button class="btn" type="button" onclick="this.closest('dialog').close()">Cancel</button></div></form>`;
 d.querySelector("form").onsubmit=async e=>{e.preventDefault();const f=e.target.elements,c={email:f.email.value,password:f.pw.value};
  const r=e.submitter&&e.submitter.value=="up"?await sb.auth.signUp({...c,options:{emailRedirectTo:location.origin+location.pathname}}):await sb.auth.signInWithPassword(c);
  if(r.error)$("err").textContent=r.error.message;else if(!r.data.session)say("Check your email and tap the confirmation link, then sign in.");else d.close()};
 if(!d.open)d.showModal()}
$("acct").onclick=()=>user?sb.auth.signOut():auth();
function hook(submit){const form=d.querySelector("form");form.onsubmit=async e=>{e.preventDefault();const btn=form.querySelector("button");btn.disabled=true;
 try{await submit(form.elements);d.close();await load()}catch(x){$("err")?$("err").textContent=x.message:say(x.message);btn.disabled=false}}}
const add0=addForm;addForm=old=>{add0(old);hook(async f=>{
 const n=f.n.value.trim(),files=[...f.media.files].slice(0,4);
 if(files.some(x=>x.type.startsWith("video")&&x.size>15e6))throw Error("That video is over 15 MB.");
 const paths=files.length?await upload(files):null;
 const row={name:n,data:{where:f.where.value,level:f.level.value,km:f.km.value?f.km.value+" km":"",gain:f.gain.value,about:f.about.value,high:f.high.value,notes:f.notes.value},status:admin()?"approved":"pending",...(paths?{media:paths}:{})};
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
function queue(){d.innerHTML=`<b>Review queue</b>${pending.map((t,i)=>`<div style="margin:16px 0"><h3>${esc(t.n)}</h3><p>${esc([t.where,t.level,t.km,t.gain&&t.gain+" m"].filter(Boolean).join(" · "))}</p><p>${esc(t.about)}<br>${esc(t.high||"")}<br>${esc(t.notes||"")}</p><div class="media">${t.media.map(m=>/\.(mp4|mov|webm)$/.test(m)?`<video src="${m}" controls playsinline></video>`:`<img src="${m}" alt="Submitted photo">`).join("")}</div><div class="row"><button class="btn" data-q="ok" data-j="${i}">Approve</button><button class="btn" data-q="no" data-j="${i}">Reject and delete</button></div></div>`).join("")||"<p>Nothing waiting.</p>"}<p id="err" role="alert"></p>`+done;if(!d.open)d.showModal()}
$("rev").onclick=async()=>{await load();queue()};
d.addEventListener("click",async e=>{const b=e.target.closest("[data-q]");if(!b)return;b.disabled=true;const t=pending[b.dataset.j];
 try{if(b.dataset.q=="ok")ok(await sb.from("trails").update({status:"approved"}).eq("id",t.id));else await removeTrail(t);await load();queue()}catch(x){$("err").textContent=x.message}});
// shared actions take over from the on-device ones
window.addEventListener("click",async e=>{const b=e.target.closest("button[data-a]");if(!b)return;const a=b.dataset.a;
 if(!user&&["add","review","haz","edit"].includes(a)){e.stopImmediatePropagation();auth();return}
 if(!["del","rmr","rmh"].includes(a))return;e.stopImmediatePropagation();
 if(!b.dataset.sure){b.dataset.sure=1;b.textContent="Tap again";return}
 const i=b.dataset.i;
 try{if(a=="del"){await removeTrail(T[i]);$("sheet").close()}
  else if(a=="rmr"){const x=data.all.find(x=>x.id==b.dataset.j);await unfile(x.paths);ok(await sb.from("reviews").delete().eq("id",x.id))}
  else ok(await sb.from("hazards").delete().eq("id",b.dataset.j));
  await load();if(a!="del")sheet(i)}catch(x){say(x.message)}},true);
sb.auth.onAuthStateChange((ev,s)=>{user=s&&s.user;$("acct").textContent=user?"Sign out":"Sign in";setTimeout(load,0)});
})();
