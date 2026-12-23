(()=>{const still=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
let last=view;const d0=draw;
draw=()=>{d0();
 if(view!=last){last=view;if(!still())document.querySelector("main").animate([{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:380,easing:"cubic-bezier(.32,.72,0,1)"})}};
$("q").oninput=draw;draw();
// sheets slide away instead of vanishing
window.addEventListener("click",e=>{const b=e.target.closest('[data-a="close"]');if(!b||still())return;e.stopImmediatePropagation();const s=$("sheet");s.classList.add("bye");setTimeout(()=>{s.close();s.classList.remove("bye")},280)},true);
})();
