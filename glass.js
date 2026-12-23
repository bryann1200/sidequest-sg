(()=>{
const c=document.getElementById("lens"),gl=c.getContext("webgl");return;
const N=12,fs=`precision highp float;
uniform vec2 res,light;uniform float t,dark;uniform vec4 box[${N}];uniform float rad[${N}];
vec3 bg(vec2 p){vec2 u=p/max(res.x,res.y);
 vec3 col=mix(vec3(.95,.97,.96),vec3(.03,.05,.05),dark);
 col=mix(col,vec3(.2,.82,.5),.7*smoothstep(.55,0.,length(u-vec2(.18+.12*sin(t*.3),.2+.1*cos(t*.23)))));
 col=mix(col,vec3(.2,.62,1.),.7*smoothstep(.55,0.,length(u-vec2(.75+.1*cos(t*.27),.65+.12*sin(t*.31)))));
 col=mix(col,vec3(1.,.7,.3),.55*smoothstep(.35,0.,length(u-vec2(.6+.15*sin(t*.19),.12))));
  float h=u.y*14.+sin(u.x*9.)+.6*sin(u.x*21.-u.y*11.);
 float line=smoothstep(.12,0.,abs(fract(h)-.5));
 return mix(col,mix(vec3(.05,.4,.25),vec3(.5,1.,.75),dark),line*.22);}
void main(){vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);vec3 col=bg(p);
 for(int i=0;i<${N};i++){vec4 b=box[i];if(b.z<=0.)continue;float r=min(rad[i],min(b.z,b.w)*.5);
  vec2 q=p-b.xy-b.zw*.5,k=abs(q)-b.zw*.5+r;
  float d=length(max(k,0.))+min(max(k.x,k.y),0.)-r;if(d>0.)continue;
  vec2 n=(k.x>0.&&k.y>0.)?normalize(k):(k.x>k.y?vec2(1,0):vec2(0,1));n*=sign(q);
  float edge=pow(1.-clamp(-d/min(28.,min(b.z,b.w)*.5),0.,1.),2.);
  vec2 o=-n*edge*46.;
  col=vec3(bg(p+o*1.18).r,bg(p+o).g,bg(p+o*.82).b);
  col=mix(col,vec3(1.-dark),.16);
  float s=abs(dot(n,normalize(light-p)));
  col+=smoothstep(-3.,0.,d)*(.25+.75*s*s*s)+edge*pow(s,8.)*.25;}
 gl_FragColor=vec4(col,1);}`;
const pr=gl.createProgram();
for(const [type,src] of [[gl.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}"],[gl.FRAGMENT_SHADER,fs]]){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(pr,s)}
gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const a=gl.getAttribLocation(pr,"a");gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(pr,n),ur=U("res"),ul=U("light"),ut=U("t"),ud=U("dark"),ub=U("box"),uq=U("rad");
document.documentElement.classList.add("gl");document.body.classList.add("gl");
let lx=innerWidth*.3,ly=0;addEventListener("pointermove",e=>{lx=e.clientX;ly=e.clientY});
const still=matchMedia("(prefers-reduced-motion:reduce)"),box=new Float32Array(N*4),rad=new Float32Array(N);
function frame(ms){
 const w=innerWidth,h=innerHeight,s=Math.min(devicePixelRatio||1,1.5);
 if(c.width!=Math.round(w*s)||c.height!=Math.round(h*s)){c.width=Math.round(w*s);c.height=Math.round(h*s);gl.viewport(0,0,c.width,c.height)}
 box.fill(0);let i=0;
 for(const el of document.querySelectorAll("nav,#q,#g>.card,#g>p,.pill")){const r=el.getBoundingClientRect();if(i>=N||r.bottom<0||r.top>h||!r.width)continue;
  box.set([r.left*s,r.top*s,r.width*s,r.height*s],i*4);rad[i]=(el.matches(".pill,#q")?999:28)*s;i++}
 const rgb=getComputedStyle(document.body).backgroundColor.match(/\d+/g)||[255];
 gl.uniform2f(ur,c.width,c.height);gl.uniform2f(ul,lx*s,ly*s);gl.uniform1f(ut,0);gl.uniform1f(ud,+rgb[0]<128?1:0);
 gl.uniform4fv(ub,box);gl.uniform1fv(uq,rad);gl.drawArrays(gl.TRIANGLES,0,3);requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();
