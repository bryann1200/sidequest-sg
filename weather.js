// NEA 2-hour forecast: works once the app is hosted where it may call data.gov.sg
let forecast={};
const AREA={"Southern Ridges":"Bukit Merah","MacRitchie TreeTop Walk":"Central Water Catchment","Coney Island":"Punggol"};
function wx(t){const f=forecast[AREA[t.n]];return f?`⛅ Next 2 hours: ${esc(f)}`:""}
fetch("https://api-open.data.gov.sg/v2/real-time/api/two-hr-forecast").then(r=>r.json()).then(j=>{for(const x of j.data.items[0].forecasts)forecast[x.area]=x.forecast;draw()}).catch(()=>{});
// offline card: a picture of the trail essentials to keep in Photos
function offlineCard(t){const c=document.createElement("canvas"),g=c.getContext("2d");c.width=1080;c.height=1600;g.fillStyle="#14462f";g.fillRect(0,0,1080,1600);g.fillStyle="#fff";let y=120;
 const put=(text,size=40)=>{g.font=`${size>40?"bold ":""}${size}px -apple-system,sans-serif`;let row="";for(const word of String(text).split(/\s+/)){const next=row?row+" "+word:word;if(row&&g.measureText(next).width>920){g.fillText(row,80,y);y+=size*1.3;row=word}else row=next}g.fillText(row,80,y);y+=size*2.2};
 put(t.n,68);put("📍 "+(t.where||"Location not given"));put([t.level,t.km,t.gain&&t.gain+" m climb"].filter(Boolean).join(" · "));put(t.about||"");if(t.notes)put("Take note: "+t.notes);put("Bring water, sunscreen, repellent and a poncho.");put("Emergency: 995",56);
 const d=$("d");d.innerHTML=`<img src="${c.toDataURL("image/png")}" alt="Offline card for ${esc(t.n)}" style="width:100%;border-radius:20px"><p>Press and hold to save it to your photos.</p><form method="dialog"><button class="btn">Done</button></form>`;d.showModal()}
document.addEventListener("click",e=>{const b=e.target.closest('button[data-a="offline"]');if(b)offlineCard(T[b.dataset.i])});
