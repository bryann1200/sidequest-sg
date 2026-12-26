(()=>{const f=$("f"),box=document.createElement("details"),sum=document.createElement("summary"),panel=document.createElement("div"),clear=document.createElement("button"),sels=[...f.querySelectorAll("select")];
panel.className="panel";clear.type="button";clear.className="btn";clear.textContent="Clear filters";
panel.append(...sels,clear);box.append(sum,panel);f.append(box);
const label=()=>{const n=sels.filter(s=>s.value).length;sum.textContent=`Filter${n?" ("+n+")":""} ▾`};
sels.forEach(s=>s.addEventListener("change",label));
clear.onclick=()=>{sels.forEach(s=>s.value="");label();draw()};
document.addEventListener("pointerdown",e=>{if(!box.contains(e.target))box.open=false});
const d0=draw;draw=()=>{d0();const show=view=="Trails"||view=="My hikes"||view=="Home";f.style.display=show?"":"none";if(!show)box.open=false};
$("q").oninput=draw;label();draw()})();
