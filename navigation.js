(()=>{let last="";const d0=draw;
draw=()=>{d0();if(view=="Party"||view=="Badges")$("q").style.display="none";
 if(view!=last){last=view;const n=$("nav"),c=n.querySelector('[aria-pressed="true"]');if(c)n.scrollLeft=c.offsetLeft-(n.clientWidth-c.offsetWidth)/2;scrollTo(0,0)}};
$("q").oninput=draw;draw();
addEventListener("popstate",()=>{for(const id of["sheet","d"])if($(id).open)$(id).close()});
})();
