"use strict";
const M=WalkMath,$=id=>document.getElementById(id),canvas=$("walkPlot"),errorCanvas=$("walkErrorPlot");
const ui={p:$("walkP"),view:$("wFollow"),slider:$("walkStep")};
const S={model:null,mode:"unit",view:"branches",i:0,domain:null,drawn:null,timer:null,drag:null,geo:null};
const fmt=x=>Number.isInteger(x)?x.toLocaleString(((document.documentElement.lang==="en")?"en-US":"es-AR")):Number(x.toPrecision(6)).toLocaleString(((document.documentElement.lang==="en")?"en-US":"es-AR"),{maximumSignificantDigits:6});
const states=()=>S.model[S.mode],current=()=>states()[S.i];
const explanation={
 unit:((document.documentElement.lang==="en")?"Historical motion: if x < P, advance one intersection along line n; if x > P, follow parabola B to the next odd family.":"Movimiento histórico: si x < P, avanzar una intersección en la recta n; si x > P, avanzar por la parábola B hasta la siguiente familia impar."),
 group:((document.documentElement.lang==="en")?"Successive increments of B along a line are grouped into one jump. Endpoints coincide with states of the unit-step walk.":"Los incrementos sucesivos de B en una recta se agrupan en un solo salto. Los extremos coinciden con estados del recorrido unitario."),
 family:((document.documentElement.lang==="en")?"Each state is the first intersection with integer parabola Bₙ that reaches or exceeds x=P. Dotted jumps are not arcs of the original walk. The gray unit-step path serves as a reference.":"Cada estado es la primera intersección con la parábola entera Bₙ que alcanza o supera x=P. Los saltos punteados no representan arcos de la caminata original. La trayectoria unitaria en gris sirve de referencia.")
};
function stop(){if(S.timer!==null){clearInterval(S.timer);S.timer=null;}$("wPlay").textContent=((document.documentElement.lang==="en")?"▶ Play":"▶ Reproducir");}
function fitBranches(){
 const a=current(),bmax=a.B+3,vertex=bmax*bmax,span=Math.max(S.model.p,vertex,a.x,4);
 const x0=-span*.075,x1=span*1.09,y=2*Math.sqrt(Math.max(1,vertex-x0))*1.03;
 S.domain={xmin:x0,xmax:x1,ymin:-y,ymax:y};
}
function fitPath(){
 let lo=S.model.p,hi=lo,top=0;
 // Keep the full historical trajectory available in every mode.
 for(const a of S.model.unit){lo=Math.min(lo,a.x);hi=Math.max(hi,a.x);top=Math.max(top,a.y);}
 const pad=Math.max(3,(hi-lo)*.15);
 S.domain={xmin:Math.max(0,lo-pad),xmax:hi+pad,ymin:0,ymax:Math.max(8,top*1.15+2)};
}
function fit(){if(S.view==="branches")fitBranches();else fitPath();}
function center(){const a=current(),p=S.model.p,w=Math.max(12,Math.abs(a.d)*3,a.n*5),h=Math.max(10,Math.min(w*.65,Math.max(12,a.y*.45+a.n*2)));S.domain={xmin:Math.min(a.x,p)-w*.35,xmax:Math.max(a.x,p)+w*.35,ymin:Math.max(0,a.y-h*.45),ymax:a.y+h*.55};$("wFollow").checked=false;draw();}
function follow(){
 if(!$("wFollow").checked||!S.domain)return;
 const a=current(),d=S.domain,v=a.B*a.B;
 if(S.view==="branches"){
  // Refit only when the current parabola or point no longer fits.
  if(v>d.xmax*.97||a.x<d.xmin||a.y>d.ymax*.93||a.y<d.ymin)fitBranches();
 }else if(a.x<d.xmin||a.x>d.xmax||a.y<d.ymin||a.y>d.ymax)fitPath();
}
function load(p){
 if(!M.valid(p)){$("walkError").hidden=false;return;}
 stop();$("walkError").hidden=true;ui.p.value=p;S.model=M.model(p);S.i=0;$("wFollow").checked=true;fit();refresh();
}
function select(idx){S.i=Math.max(0,Math.min(states().length-1,Math.round(idx)));follow();refresh();}
function setMode(mode){
 if(mode===S.mode)return;stop();const a=current();S.mode=mode;
 const list=states();let best=0,dist=Infinity;for(let j=0;j<list.length;j++){const q=list[j],dd=Math.abs(q.n-a.n)*1e8+Math.abs(q.B-a.B);if(dd<dist){dist=dd;best=j;}}
 S.i=best;follow();refresh();
}
function refresh(){
 const p=S.model.p,a=current(),list=states(),end=S.i===list.length-1;
 $("unitCount").textContent=fmt(S.model.unitMoves);$("groupCount").textContent=fmt(S.model.groupMoves);$("familyCount").textContent=fmt(S.model.familyPoints);
 document.querySelectorAll("[data-mode]").forEach(btn=>{const on=btn.dataset.mode===S.mode;btn.classList.toggle("active",on);btn.setAttribute("aria-pressed",String(on));});
 ui.slider.max=String(list.length-1);ui.slider.value=String(S.i);ui.slider.disabled=list.length===1;
 $("stepOutput").textContent=fmt(S.i)+" / "+fmt(list.length-1);
 $("wFirst").disabled=S.i===0;$("wPrev").disabled=S.i===0;$("wNext").disabled=end;$("wLast").disabled=end;$("wPlay").disabled=list.length===1;
 $("wn").textContent=fmt(a.n);$("wB").textContent=fmt(a.B);$("wx").textContent=fmt(a.x);$("wy").textContent=fmt(a.y);
 $("wd").textContent=(a.d>0?"+":"")+fmt(a.d);$("wd").style.color=a.d===0?"var(--accent)":a.d>0?"#ff8ea8":"var(--blue)";
 $("wLine").textContent="x = "+fmt(a.n*a.n)+" + "+fmt(a.n)+"y";
 $("wParabola").textContent="x = "+fmt(a.B*a.B)+" − y²/4";
 $("wVertex").textContent=((document.documentElement.lang==="en")?"Vertex: (":"Vértice: (")+fmt(a.B*a.B)+", 0)";
 $("wProduct").textContent=fmt(a.n)+" × "+fmt(a.n+a.y)+" = "+fmt(a.x);
 $("modeExplanation").textContent=explanation[S.mode];
 let verdict=$("walkVerdict");verdict.className="verdict";
 if(end){
  if(a.n>1){verdict.classList.add("composite");$("walkStatus").textContent=fmt(p)+((document.documentElement.lang==="en")?" is composite":" es compuesto");$("walkHint").textContent=((document.documentElement.lang==="en")?"Collision: ":"Colisión: ")+fmt(a.n)+" × "+fmt(a.n+a.y)+" = "+fmt(p)+".";}
  else{verdict.classList.add("prime");$("walkStatus").textContent=fmt(p)+((document.documentElement.lang==="en")?" is prime":" es primo");$("walkHint").textContent=((document.documentElement.lang==="en")?"Reached n = 1 without a nontrivial collision.":"Se alcanzó n = 1 sin colisión no trivial.");}
 }else{
  $("walkStatus").textContent=((document.documentElement.lang==="en")?"In progress":"En curso");
  const next=list[S.i+1];
  if(S.mode==="family")$("walkHint").textContent=next.n===1?((document.documentElement.lang==="en")?"Next state: boundary n = 1.":"Próximo estado: límite n = 1."):((document.documentElement.lang==="en")?"Jump to the upper intersection of n = ":"Saltar a la intersección superior de n = ")+fmt(next.n)+((document.documentElement.lang==="en")?" and B = ":" y B = ")+fmt(next.B)+".";
  else if(next.move==="parabola")$("walkHint").textContent=((document.documentElement.lang==="en")?"x > P: follow parabola B = ":"x > P: seguir la parábola B = ")+fmt(a.B)+((document.documentElement.lang==="en")?" toward n = ":" hacia n = ")+fmt(next.n)+".";
  else $("walkHint").textContent=((document.documentElement.lang==="en")?"x < P: advance along line n = ":"x < P: avanzar por la recta n = ")+fmt(a.n)+"; ΔB = "+fmt(next.B-a.B)+".";
 }
 $("stepDetail").textContent=S.mode==="family"?(a.n===1?((document.documentElement.lang==="en")?"Boundary, not evaluated":"Límite, no evaluado"):((document.documentElement.lang==="en")?"Upper intersection":"Intersección superior")):(S.i===0?((document.documentElement.lang==="en")?"Initial state":"Estado inicial"):a.move==="parabola"?((document.documentElement.lang==="en")?"Change family":"Cambio de familia"):"ΔB = "+fmt(a.units)+((document.documentElement.lang==="en")?" along the line":" sobre la recta"));
 renderRows();draw();drawErrors();
}
function renderRows(){
 const list=states(),lo=Math.max(0,Math.min(S.i-4,list.length-9)),hi=Math.min(list.length,lo+9),body=$("walkRows");body.replaceChildren();
 $("windowLabel").textContent=fmt(lo)+"–"+fmt(hi-1);
 for(let k=lo;k<hi;k++){
  const a=list[k],tr=document.createElement("tr");tr.className="walk-row"+(k===S.i?" selected":"");
  const first=document.createElement("td"),btn=document.createElement("button");btn.type="button";btn.textContent=fmt(k);btn.setAttribute("aria-label",((document.documentElement.lang==="en")?"View state ":"Ver estado ")+k);btn.addEventListener("click",e=>{e.stopPropagation();stop();select(k);});first.append(btn);tr.append(first);
  for(const value of [a.n,a.B,a.x,a.y,a.d]){const td=document.createElement("td");td.textContent=fmt(value);tr.append(td);}
  tr.addEventListener("click",()=>{stop();select(k);});body.append(tr);
 }
}
function surface(c){
 const w=c.clientWidth,h=c.clientHeight,dpr=Math.min(3,window.devicePixelRatio||1);
 if(w<40||h<40)return null;c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);const ctx=c.getContext("2d");ctx.scale(dpr,dpr);return {w,h,ctx};
}
function niceStep(span,count){const raw=span/count,p=10**Math.floor(Math.log10(Math.max(raw,1e-12))),q=raw/p;return p*(q<=1?1:q<=2?2:q<=5?5:10);}
function draw(){
 if(!S.model||!S.domain)return;const cv=surface(canvas);if(!cv)return;
 const {w,h,ctx}=cv,m={l:w<430?49:59,r:23,t:25,b:41},pw=w-m.l-m.r,ph=h-m.t-m.b;
 let d={...S.domain};if($("wEqual").checked){
  const dx=(d.xmax-d.xmin)/pw,dy=(d.ymax-d.ymin)/ph;
  if(dx>dy){const c=(d.ymin+d.ymax)/2,span=dx*ph;d.ymin=c-span/2;d.ymax=c+span/2;}
  else{const c=(d.xmin+d.xmax)/2,span=dy*pw;d.xmin=c-span/2;d.xmax=c+span/2;}
 }
 const X=x=>m.l+(x-d.xmin)/(d.xmax-d.xmin)*pw,Y=y=>m.t+(d.ymax-y)/(d.ymax-d.ymin)*ph;
 const IX=x=>d.xmin+(x-m.l)/pw*(d.xmax-d.xmin),IY=y=>d.ymax-(y-m.t)/ph*(d.ymax-d.ymin);
 const visible=(x,y)=>x>=d.xmin&&x<=d.xmax&&y>=d.ymin&&y<=d.ymax;
 S.drawn=d;S.geo={X,Y,IX,IY,pw,ph,m,w,h};
 ctx.fillStyle="#0b1521";ctx.fillRect(0,0,w,h);
 if(d.ymin<0){ctx.fillStyle="#0c1a29";ctx.fillRect(m.l,Math.max(m.t,Y(0)),pw,Math.max(0,Math.min(ph,h-m.b-Y(0))));}
 ctx.font="11px Consolas,monospace";ctx.lineWidth=1;
 const sx=niceStep(d.xmax-d.xmin,Math.max(4,pw/90)),sy=niceStep(d.ymax-d.ymin,Math.max(4,ph/55));
 function ticks(start,end,step,drawTick){let x=Math.ceil(start/step-1e-10)*step;for(let i=0;i<100&&x<=end+step*1e-8;i++,x+=step)drawTick(Math.abs(x)<step*1e-8?0:x);}
 ticks(d.xmin,d.xmax,sx,v=>{ctx.strokeStyle=v===0?"#54708b":"#26394c";ctx.beginPath();ctx.moveTo(X(v),m.t);ctx.lineTo(X(v),h-m.b);ctx.stroke();ctx.fillStyle="#9db3c8";ctx.textAlign="center";ctx.fillText(fmt(v),X(v),h-m.b+17);});
 ticks(d.ymin,d.ymax,sy,v=>{ctx.strokeStyle=v===0?"#8198ad":"#26394c";ctx.beginPath();ctx.moveTo(m.l,Y(v));ctx.lineTo(w-m.r,Y(v));ctx.stroke();ctx.fillStyle="#9db3c8";ctx.textAlign="right";ctx.fillText(fmt(v),m.l-8,Y(v)+3);});
 if(d.ymin<=0&&d.ymax>=0){ctx.strokeStyle="#69869f";ctx.beginPath();ctx.moveTo(m.l,Y(0));ctx.lineTo(w-m.r,Y(0));ctx.stroke();}
 ctx.strokeStyle="#435f78";ctx.strokeRect(m.l,m.t,pw,ph);ctx.fillStyle="#b8ccdc";ctx.textAlign="left";ctx.fillText("y",m.l-19,m.t-9);ctx.textAlign="right";ctx.fillText("x",w-m.r,h-9);ctx.textAlign="left";ctx.fillText($("wEqual").checked?((document.documentElement.lang==="en")?"1:1 geometric scale":"Escala geométrica 1:1"):((document.documentElement.lang==="en")?"Axes fitted separately":"Ejes ajustados por separado"),m.l,h-9);
 ctx.save();ctx.beginPath();ctx.rect(m.l,m.t,pw,ph);ctx.clip();
 const a=current(),p=S.model.p,showNeighbors=$("wFamilies").checked;
 function label(x,y,s,color,opts={}){
  if(!visible(x,y))return;
  ctx.font=(opts.bold?"bold ":"")+"11px Consolas,monospace";const tw=ctx.measureText(s).width,px=X(x)+(opts.dx??7),py=Y(y)+(opts.dy??-10),tx=Math.max(m.l+4,Math.min(w-m.r-tw-4,px)),ty=Math.max(m.t+12,Math.min(h-m.b-5,py));
  ctx.fillStyle="#0b1521ec";ctx.fillRect(tx-3,ty-11,tw+6,15);ctx.fillStyle=color;ctx.textAlign="left";ctx.fillText(s,tx,ty);
 }
 function curve(fn,color,width,lo=d.ymin,hi=d.ymax,dashed=false){
  if(hi<lo)return;ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dashed?[5,5]:[]);ctx.beginPath();
  for(let j=0;j<=260;j++){const y=lo+(hi-lo)*j/260,x=fn(y);if(j===0)ctx.moveTo(X(x),Y(y));else ctx.lineTo(X(x),Y(y));}ctx.stroke();ctx.setLineDash([]);
 }
 const bs=showNeighbors?Array.from({length:7},(_,k)=>a.B+k-3).filter(b=>b>0):[a.B];
 const ns=showNeighbors?Array.from({length:7},(_,k)=>a.n+2*(k-3)).filter(n=>n>0):[a.n];
 // Neighboring parabolas are deliberately much stronger than the faint line families.
 for(const n of ns)if(n!==a.n){
   curve(y=>n*n+n*y,"#56dcca65",1.25,Math.max(0,d.ymin),d.ymax);
   if(d.ymin<0)curve(y=>n*n+n*y,"#56dcca27",1,d.ymin,Math.min(0,d.ymax),true);
 }
 for(const b of bs)if(b!==a.B)curve(y=>b*b-y*y/4,"#f1bc769c",1.8);
 // The target is always a vertical line in the original x,y coordinates.
 ctx.setLineDash([6,5]);ctx.strokeStyle="#f879a2";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X(p),m.t);ctx.lineTo(X(p),h-m.b);ctx.stroke();ctx.setLineDash([]);
 curve(y=>a.n*a.n+a.n*y,"#56dcca",2.8,Math.max(0,d.ymin),d.ymax);
 if(d.ymin<0)curve(y=>a.n*a.n+a.n*y,"#56dcca71",1.8,d.ymin,Math.min(0,d.ymax),true);
 curve(y=>a.B*a.B-y*y/4,"#ffd28d",3.3);
 function mark(x,y,r,color,stroke){
  if(!visible(x,y))return;ctx.beginPath();ctx.arc(X(x),Y(y),r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.6;ctx.stroke();}
 }
 if($("wVertices").checked){
  let last=-Infinity;
  for(const b of bs)if(b!==a.B&&visible(b*b,0)){mark(b*b,0,3.1,"#f1bc76bf");const px=X(b*b);if(px-last>45&&(px<X(a.B*a.B)-50||px>X(a.B*a.B)+132)){label(b*b,0,"B="+fmt(b),"#e2b67d",{dx:-13,dy:d.ymin<0?18:-9});last=px;}}
  mark(a.B*a.B,0,5.8,"#ffd28d","#0a1521");label(a.B*a.B,0,"B="+fmt(a.B)+((document.documentElement.lang==="en")?" · vertex":" · vértice"),"#ffd28d",{bold:true,dx:9,dy:d.ymin<0?19:-19});
 }
 function trace(list,end,color,width,dashed=false,direct=false){
  if(end<1||!list.length)return;ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dashed?[5,4]:[]);ctx.beginPath();ctx.moveTo(X(list[0].x),Y(list[0].y));
  for(let k=1;k<=end;k++){
   const old=list[k-1],s=list[k];
   if(!direct&&old.B===s.B){for(let j=1;j<=5;j++){const y=old.y+(s.y-old.y)*j/5;ctx.lineTo(X(old.B*old.B-y*y/4),Y(y));}}
   else ctx.lineTo(X(s.x),Y(s.y));
  }
  ctx.stroke();ctx.setLineDash([]);
 }
 const list=states();
 if($("wTrace").checked){
  if(S.mode!=="unit")trace(S.model.unit,S.model.unit.length-1,"#9cb0c140",1.2,false,false);
  trace(list,list.length-1,"#c5d4e271",1.5,true,S.mode==="family");
 }
 trace(list,S.i,"#edf5ff",2.5,S.mode==="family",S.mode==="family");
 for(let k=Math.max(0,S.i-120);k<S.i;k++)mark(list[k].x,list[k].y,2.6,"#edf5ff");
 // Projection from current state and cursor marker drawn last.
 ctx.setLineDash([3,4]);ctx.strokeStyle="#d7e6f37a";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(X(a.x),Y(a.y));ctx.lineTo(X(p),Y(a.y));ctx.stroke();ctx.setLineDash([]);
 mark(a.x,a.y,10,"#edf5ff2b");mark(a.x,a.y,5.6,a.d===0&&a.n>1?"#ffd28d":"#f3f8ff","#0b1521");
 label(a.x,a.y,"("+fmt(a.x)+", "+fmt(a.y)+")","#f3f8ff",{bold:true,dx:11,dy:-12});
 if(p>=d.xmin&&p<=d.xmax){ctx.font="bold 11px Consolas,monospace";ctx.fillStyle="#ff9ab8";ctx.textAlign="left";ctx.fillText("P = "+fmt(p),Math.min(w-m.r-60,Math.max(m.l+3,X(p)+6)),m.t+14);}
 if(d.ymin<0&&d.ymax>=0){ctx.fillStyle="#0b1521ec";ctx.fillRect(m.l+3,h-m.b-22,Math.min(pw-8,315),19);ctx.fillStyle="#92a5ba";ctx.font="11px Consolas,monospace";ctx.textAlign="left";ctx.fillText(((document.documentElement.lang==="en")?"y < 0 · mirrored branch, not walked":"y < 0 · rama espejo, no recorrida"),m.l+6,h-m.b-8);}
 ctx.restore();
}
function drawErrors(){
 if(!S.model)return;const cv=surface(errorCanvas);if(!cv)return;const {w,h,ctx}=cv,list=states(),m={l:50,r:19,t:15,b:25};let lo=0,hi=0;
 for(const a of list){lo=Math.min(lo,a.d);hi=Math.max(hi,a.d);}const pad=Math.max(1,(hi-lo)*.12);lo-=pad;hi+=pad;
 const X=k=>m.l+k/Math.max(1,list.length-1)*(w-m.l-m.r),Y=v=>m.t+(hi-v)/(hi-lo)*(h-m.t-m.b);
 ctx.fillStyle="#0a1521";ctx.fillRect(0,0,w,h);ctx.font="11px Consolas,monospace";ctx.textAlign="right";ctx.strokeStyle="#f879a28a";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(m.l,Y(0));ctx.lineTo(w-m.r,Y(0));ctx.stroke();ctx.fillStyle="#adbed0";ctx.fillText("0",m.l-8,Y(0)+3);ctx.fillText(fmt(hi-pad),m.l-8,Y(hi-pad)+3);if(lo+pad!==0)ctx.fillText(fmt(lo+pad),m.l-8,Y(lo+pad)+3);
 ctx.strokeStyle="#81adc9";ctx.lineWidth=1.4;ctx.beginPath();for(let k=0;k<list.length;k++){if(k===0)ctx.moveTo(X(k),Y(list[k].d));else ctx.lineTo(X(k),Y(list[k].d));}ctx.stroke();
 ctx.strokeStyle="#edf5ff85";ctx.beginPath();ctx.moveTo(X(S.i),m.t);ctx.lineTo(X(S.i),h-m.b);ctx.stroke();ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(X(S.i),Y(current().d),4.5,0,Math.PI*2);ctx.fill();
 ctx.fillStyle="#9fb2c5";ctx.textAlign="left";ctx.fillText("0",m.l,h-5);ctx.textAlign="right";ctx.fillText(fmt(list.length-1),w-m.r,h-5);
}
function zoom(f,x,y){if(!S.domain)return;const d=S.drawn??S.domain,a=current();const cx=x??a.x,cy=y??a.y;let nx0=cx+(d.xmin-cx)*f,nx1=cx+(d.xmax-cx)*f,ny0=cy+(d.ymin-cy)*f,ny1=cy+(d.ymax-cy)*f;if(nx1-nx0<.01||ny1-ny0<.01||nx1-nx0>1e10||ny1-ny0>1e10)return;S.domain={xmin:nx0,xmax:nx1,ymin:ny0,ymax:ny1};$("wFollow").checked=false;draw();}
$("walkForm").addEventListener("submit",e=>{e.preventDefault();load(Number(ui.p.value));});
document.querySelectorAll("[data-p]").forEach(btn=>btn.addEventListener("click",()=>load(Number(btn.dataset.p))));
document.querySelectorAll("[data-mode]").forEach(btn=>btn.addEventListener("click",()=>setMode(btn.dataset.mode)));
document.querySelectorAll("[data-view]").forEach(btn=>btn.addEventListener("click",()=>{S.view=btn.dataset.view;document.querySelectorAll("[data-view]").forEach(other=>{const on=other===btn;other.classList.toggle("active",on);other.setAttribute("aria-pressed",String(on));});$("wFollow").checked=true;fit();draw();}));
$("wFirst").addEventListener("click",()=>{stop();select(0);});$("wLast").addEventListener("click",()=>{stop();select(states().length-1);});$("wPrev").addEventListener("click",()=>{stop();select(S.i-1);});$("wNext").addEventListener("click",()=>{stop();select(S.i+1);});
ui.slider.addEventListener("input",()=>{stop();select(Number(ui.slider.value));});
$("wPlay").addEventListener("click",()=>{if(S.timer!==null){stop();return;}if(S.i===states().length-1)select(0);$("wPlay").textContent=((document.documentElement.lang==="en")?"■ Stop":"■ Detener");S.timer=setInterval(()=>{if(S.i<states().length-1)select(S.i+1);if(S.i===states().length-1)stop();},Number($("walkSpeed").value));});
$("walkSpeed").addEventListener("change",()=>{if(S.timer!==null){stop();$("wPlay").click();}});
$("wZoomIn").addEventListener("click",()=>zoom(.7));$("wZoomOut").addEventListener("click",()=>zoom(1.42));$("wFit").addEventListener("click",()=>{$("wFollow").checked=true;fit();draw();});$("wCenter").addEventListener("click",center);
for(const id of ["wFamilies","wVertices","wTrace","wEqual"])$(id).addEventListener("change",draw);
$("wFollow").addEventListener("change",()=>{if($("wFollow").checked){fit();draw();}});
canvas.addEventListener("wheel",e=>{if(!S.geo)return;e.preventDefault();const b=canvas.getBoundingClientRect();zoom(e.deltaY>0?1.14:.88,S.geo.IX(e.clientX-b.left),S.geo.IY(e.clientY-b.top));},{passive:false});
canvas.addEventListener("pointerdown",e=>{if(e.button!==0||!S.geo)return;canvas.setPointerCapture(e.pointerId);S.drag={x:e.clientX,y:e.clientY,d:{...(S.drawn??S.domain)},moved:false};});
canvas.addEventListener("pointermove",e=>{if(!S.drag||!S.geo)return;const a=S.drag,dx=e.clientX-a.x,dy=e.clientY-a.y;if(Math.hypot(dx,dy)>4)a.moved=true;if(!a.moved)return;const d=a.d,w=(d.xmax-d.xmin),h=(d.ymax-d.ymin),x=d.xmin-dx/S.geo.pw*w,y=d.ymin+dy/S.geo.ph*h;S.domain={xmin:x,xmax:x+w,ymin:y,ymax:y+h};$("wFollow").checked=false;draw();});
canvas.addEventListener("pointerup",e=>{if(!S.drag||!S.geo)return;const moved=S.drag.moved;S.drag=null;if(moved)return;const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,list=states();let best=-1,dist=13;for(let k=0;k<list.length;k++){const a=list[k],dd=Math.hypot(S.geo.X(a.x)-x,S.geo.Y(a.y)-y);if(dd<dist){dist=dd;best=k;}}if(best>=0){stop();select(best);}});
canvas.addEventListener("pointercancel",()=>{S.drag=null;});
errorCanvas.addEventListener("click",e=>{const r=errorCanvas.getBoundingClientRect(),x=e.clientX-r.left;stop();select((x-50)/Math.max(1,r.width-69)*(states().length-1));});
$("wExport").addEventListener("click",()=>{const blob=new Blob([M.csv(S.model.p,S.mode,states())],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="primewalk-"+S.model.p+"-"+S.mode+".csv";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);});
new ResizeObserver(draw).observe(canvas);new ResizeObserver(drawErrors).observe(errorCanvas);
load(907);
