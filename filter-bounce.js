// run the bounce from script so it replays on every tap
(()=>{const box=document.querySelector("#f details");if(!box)return;const panel=box.querySelector(".panel"),sum=box.querySelector("summary");panel.style.animation="none";
const still=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
sum.addEventListener("click",()=>{if(!still())sum.animate([{transform:"scale(1)"},{transform:"scale(.96)"},{transform:"scale(1.04)"},{transform:"scale(1)"}],{duration:380,easing:"ease-out"})});
box.addEventListener("toggle",()=>{if(box.open&&!still())panel.animate([{opacity:0,transform:"translateY(-8px) scale(.9)"},{opacity:1,transform:"translateY(2px) scale(1.025)",offset:.6},{transform:"none"}],{duration:420,easing:"cubic-bezier(.25,.8,.25,1)"})})})();
