(function(){
"use strict";
const M=window.ClockMath,$=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)];
const colors={accent:"#56dcca",gold:"#f1bc76",blue:"#7aa7ff",muted:"#92a5ba",grid:"#253449",white:"#edf3f8",pink:"#f879a2",gray:"#8e9daf"};
let p=907,b=7,axis="b",limit=29,view=null,model=[],timer=null,plotInfo={},cycleInfo=null,notice="";
const fmt=(n,d=3)=>Number(n).toLocaleString(((document.documentElement.lang==="en")?"en-US":"es-AR"),{maximumFractionDigits:d});
const signed=n=>n>0?"+"+n:String(n);
function maxB(){return $("cRange").value==="root"?Math.max(3,M.bound(p)):Number($("cRange").value);}
function coord(v){return axis==="b"?v:1/v;}
function full(){
 if(limit===3)return axis==="b"?[2.75,3.25]:[1/3.25,1/2.75];
 return axis==="b"?[3,limit]:[1/limit,1/3];
}
function clampView(a,z){const f=full(),w=Math.min(z-a,f[1]-f[0]);a=Math.max(f[0],Math.min(a,f[1]-w));return [a,a+w];}
function fit(){view=full();}
function zoom(f){const t=coord(b),w=(view[1]-view[0])*f,min=(full()[1]-full()[0])/256;if(w<min)return;view=clampView(t-w/2,t+w/2);drawPlots();}
function assureSelected(){if(coord(b)<view[0]-1e-12||coord(b)>view[1]+1e-12){const w=view[1]-view[0];view=clampView(coord(b)-w/2,coord(b)+w/2);}}
function canvas(el){const rect=el.getBoundingClientRect(),w=Math.max(1,rect.width),h=Math.max(1,rect.height),d=Math.min(devicePixelRatio||1,2);
 const nw=Math.round(w*d),nh=Math.round(h*d);if(el.width!==nw||el.height!==nh){el.width=nw;el.height=nh;}const c=el.getContext("2d");c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);return {c,w,h};
}
function line(c,x1,y1,x2,y2,color,width=1,dash=[]){c.beginPath();c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.setLineDash([]);}
function dot(c,x,y,r,color,stroke){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();if(stroke){c.lineWidth=1.5;c.strokeStyle=stroke;c.stroke();}}
function txt(c,s,x,y,color=colors.muted,align="left",size=11){c.font=size+"px system-ui,sans-serif";c.fillStyle=color;c.textAlign=align;c.textBaseline="middle";c.fillText(s,x,y);}
function drawCurve(c,points,xx,yy,col,width=1){c.beginPath();c.strokeStyle=col;c.lineWidth=width;let open=false;for(const [x,y] of points){if(!Number.isFinite(y)){open=false;continue;}if(open)c.lineTo(xx(x),yy(y));else{c.moveTo(xx(x),yy(y));open=true;}}c.stroke();}
function axisPlot(id,isSigned){
 const el=$(id),{c,w,h}=canvas(el),l=49,r=w-19,t=19,bot=h-37;
 const [min,max]=view,xx=x=>l+(x-min)/(max-min)*(r-l),yy=y=>bot-(y+(isSigned?1:0))/(isSigned?2:1)*(bot-t);
 c.fillStyle="#0c1521";c.fillRect(0,0,w,h);
 const ticks=isSigned?[-1,-.5,0,.5,1]:[0,.25,.5,.75,1];
 for(const v of ticks){line(c,l,yy(v),r,yy(v),v===0&&isSigned?colors.muted:colors.grid);txt(c,fmt(v,2),l-8,yy(v),colors.muted,"right");}
 for(let i=0;i<=5;i++){const v=min+(max-min)*i/5;line(c,xx(v),t,xx(v),bot,colors.grid);txt(c,fmt(v,axis==="b"?2:5),xx(v),bot+13,colors.muted,"center",10);}
 txt(c,axis==="b"?((document.documentElement.lang==="en")?"b (odd)":"b (impar)"):"z = 1/b",r,bot+29,colors.muted,"right",11);
 txt(c,isSigned?"R/b":"W",13,9,colors.muted,"left",11);
 const chosen=coord(b),visible=model.filter(q=>coord(q.b)>=min-1e-12&&coord(q.b)<=max+1e-12);
 c.save();c.beginPath();c.rect(l-1,t-6,r-l+2,bot-t+12);c.clip();
 if(!isSigned){
  line(c,l,yy(1),r,yy(1),colors.gold,1,[4,4]);
  if($("cBands").checked)for(const ar of [2,4,6,8]){
   const pts=[];for(let i=0;i<=500;i++){const v=min+(max-min)*i/500,bb=axis==="b"?v:1/v;pts.push([v,M.band(bb,ar)]);}
   drawCurve(c,pts,xx,yy,["#7aa7ff","#648ae0","#957bde","#b68be4"][ar/2-1]+"b9",1.25);
  }
  notice="";
  if($("cSignal").checked){
   const z0=axis==="z"?min:1/max,z1=axis==="z"?max:1/min,cycles=(z1-z0)*p/2;
   if(cycles>(r-l)/2){notice=((document.documentElement.lang==="en")?"Continuous signal is too dense at this scale. Zoom in to distinguish peaks; integer clocks remain visible.":"Señal continua demasiado densa en esta escala. Acercá la vista para distinguir los máximos; los relojes enteros siguen visibles.");}
   else{const steps=Math.max(400,Math.ceil(cycles*24)),pts=[];for(let i=0;i<=steps;i++){const z=z0+(z1-z0)*i/steps;pts.push([axis==="z"?z:1/z,M.wave(p,z)]);}drawCurve(c,pts,xx,yy,"#8e9daf70",1.1);}
  }
 }
 for(const q of visible){
  const x=xx(coord(q.b)),y=yy(isSigned?q.signed:q.w),selected=q.b===b,col=q.hit?colors.gold:colors.accent;
  if(isSigned)line(c,x,yy(0),x,y,q.hit?colors.gold:"#56dcca59",1);
  dot(c,x,y,selected?5.7:q.hit?4.9:visible.length>130?2.1:3.3,col,selected?colors.white:null);
 }
 if(chosen>=min&&chosen<=max)line(c,xx(chosen),t,xx(chosen),bot,colors.white,1,[3,4]);
 c.restore();
 if(!isSigned){
  const q=M.clock(p,b);
  if(chosen>=min&&chosen<=max){
   const label="b="+b+" · W="+fmt(q.w,4),x=Math.min(r-5,Math.max(l+5,xx(chosen))),y=Math.max(t+12,Math.min(bot-12,yy(q.w)-13));
   txt(c,label,x,y,colors.white,x>(l+r)/2?"right":"left",11);
  }
  const suffix=limit>M.bound(p)?((document.documentElement.lang==="en")?" The view includes clocks beyond √P; not all are certification candidates.":" La vista incluye relojes fuera de √P; no todos son candidatos a certificar."):"";
  $("plotStatus").textContent=(notice||((document.documentElement.lang==="en")?"Discrete points are odd clocks; a band maximum is insufficient unless it coincides exactly with a clock.":"Los puntos discretos son relojes impares; el máximo de una banda no basta si no coincide exactamente con un reloj."))+suffix;
 }
 plotInfo[id]={xx,yy,visible,isSigned,l,r,t,bot};
}
function drawPlots(){if(!view)return;axisPlot("clockPlot",false);axisPlot("signedPlot",true);}
function drawDial(el,q,compact=false){
 const {c,w,h}=canvas(el),cx=w/2,cy=h/2+(compact?0:2),radius=Math.max(12,Math.min(w,h)*(compact?.35:.355));
 const theta=Math.PI*q.signed;
 c.beginPath();c.arc(cx,cy,radius,0,2*Math.PI);c.fillStyle="#0a1420";c.fill();c.lineWidth=1.3;c.strokeStyle=colors.grid;c.stroke();
 line(c,cx,cy-radius,cx,cy+radius,colors.grid,1,[3,3]);line(c,cx-radius,cy,cx+radius,cy,colors.grid,1,[3,3]);
 const tickCount=q.b;
 for(let i=0;i<tickCount;i++){const a=2*Math.PI*i/tickCount;line(c,cx+Math.sin(a)*(radius-5),cy-Math.cos(a)*(radius-5),cx+Math.sin(a)*radius,cy-Math.cos(a)*radius,colors.muted,.8);}
 dot(c,cx,cy-radius,4.5,colors.gold);
 const px=cx+Math.sin(theta)*radius*.88,py=cy-Math.cos(theta)*radius*.88;
 line(c,cx,cy,px,py,q.hit?colors.gold:colors.accent,2.8);dot(c,px,py,compact?3.7:5,q.hit?colors.gold:colors.accent);dot(c,cx,cy,3,colors.white);
 if(!compact){txt(c,"R = 0 · W = 1",cx,cy-radius-13,colors.gold,"center",11);txt(c,((document.documentElement.lang==="en")?"Negative R":"R negativo"),cx-radius*.55,cy+radius+13,colors.muted,"center",10);txt(c,((document.documentElement.lang==="en")?"Positive R":"R positivo"),cx+radius*.55,cy+radius+13,colors.muted,"center",10);}
}
function drawCycle(){
 const el=$("cyclePlot"),{c,w,h}=canvas(el),l=43,r=w-17,t=16,bot=h-32,first=Math.max(3,Math.min(p-(b-1),M.LIMIT-2*(b-1))),last=first+2*(b-1);
 const xx=v=>l+(v-first)/(last-first)*(r-l),yy=v=>bot-v*(bot-t);
 for(const v of [0,.5,1]){line(c,l,yy(v),r,yy(v),v===1?colors.gold:colors.grid,1,v===1?[4,4]:[]);txt(c,fmt(v,1),l-7,yy(v),colors.muted,"right");}
 const pts=[];for(let i=0;i<=Math.min(4000,Math.max(240,b*5));i++){const v=first+(last-first)*i/Math.min(4000,Math.max(240,b*5));pts.push([v,M.wave(v,1/b)]);}drawCurve(c,pts,xx,yy,"#8e9daf80",1.5);
 for(let i=0;i<b;i++){const v=first+2*i,q=M.clock(v,b);dot(c,xx(v),yy(q.w),v===p?5.5:q.hit?4.5:b>100?2:3,q.hit?colors.gold:colors.accent,v===p?colors.white:null);}
 line(c,xx(p),t,xx(p),bot,colors.white,1,[3,4]);txt(c,first,l,bot+14,colors.muted,"left");txt(c,last,r,bot+14,colors.muted,"right");txt(c,"P = "+p,Math.max(l+16,Math.min(r-16,xx(p))),bot+14,colors.white,"center");
 cycleInfo={first,last,l,r,xx};
}
function wheel(){return all("[data-clock]").filter(e=>e.checked).map(e=>Number(e.dataset.clock));}
function renderSignatures(){
 const bs=wheel(),period=M.periods(bs);
 $("sPeriod").textContent=fmt(period.p,0);$("sSteps").textContent=fmt(period.steps,0);$("sFine").textContent=fmt(period.fine,0);
 $("sStep").disabled=p+period.p>M.LIMIT;$("sFineStep").disabled=p+period.fine>M.LIMIT;
 const host=$("signatureDials");host.replaceChildren();
 for(const n of bs){const q=M.clock(p,n),btn=document.createElement("button"),can=document.createElement("canvas"),strong=document.createElement("strong"),span=document.createElement("span");btn.type="button";btn.title=((document.documentElement.lang==="en")?"Explore clock ":"Explorar reloj ")+n;strong.textContent="b = "+n;span.textContent="R = "+signed(q.residue)+" · W = "+fmt(q.w,3);btn.append(strong,can,span);btn.addEventListener("click",()=>{if(n>limit){$("cRange").value="99";rebuild(true);}select(n);});host.append(btn);drawDial(can,q,true);}
 $("signatureHead").innerHTML="<tr><th>P</th><th>mod 4</th>"+bs.map(n=>"<th>mod "+n*n+"</th>").join("")+((document.documentElement.lang==="en")?"<th>Result</th></tr>":"<th>Resultado</th></tr>");
 const values=[p-period.fine,p,p+period.fine,p+2*period.fine].filter(v=>M.valid(v));
 $("signatureRows").innerHTML=values.map(v=>{const a=M.classify(v);return '<tr'+(v===p?' class="selected"':'')+'><td><button type="button" data-signature-p="'+v+'">'+v+'</button></td>'+M.signature(v,bs).map(i=>"<td>"+i+"</td>").join("")+"<td>"+(a.prime?((document.documentElement.lang==="en")?"Prime":"Primo"):((document.documentElement.lang==="en")?"Composite (":"Compuesto (")+a.divisors[0]+" × "+v/a.divisors[0]+")")+"</td></tr>";}).join("");
 const repeats=values.length; $("signatureNote").textContent=repeats<2?((document.documentElement.lang==="en")?"No other integer with the same fine signature lies within the laboratory limit.":"No hay otro entero de la misma firma fina dentro del límite del laboratorio."):((document.documentElement.lang==="en")?"These ":"Estos ")+repeats+((document.documentElement.lang==="en")?" integers share exactly the fine signature. They need not share primality: the signature only describes the selected clocks.":" enteros comparten exactamente la firma fina. No necesariamente comparten primalidad: la firma solo informa sobre los relojes elegidos.");
}
function renderSelected(){
 const q=M.clock(p,b);$("cSelect").value=b;$("cSelected").textContent=b;$("cR").textContent=signed(q.residue);$("cW").textContent=fmt(q.w,6);$("cFine").textContent=q.phase;$("cLocalPeriod").textContent=2*b;
 $("cHitBox").className="verdict "+(q.hit?"composite":"prime");
 $("cHit").textContent=q.hit?(q.nontrivial?((document.documentElement.lang==="en")?"Nontrivial collision":"Colisión no trivial"):((document.documentElement.lang==="en")?"Trivial collision":"Colisión trivial")):((document.documentElement.lang==="en")?"No collision":"Sin colisión");
 $("cHitHint").textContent=q.hit?p+" = "+b+" × "+q.quotient+(q.nontrivial?"":((document.documentElement.lang==="en")?" · does not establish compositeness":" · no certifica un compuesto")):((document.documentElement.lang==="en")?"R ≠ 0: this family does not divide P.":"R ≠ 0: esta familia no divide P.");
 $("cRepeat").disabled=p+2*b>M.LIMIT;
 drawDial($("clockDial"),q);drawCycle();all("#cRows tr").forEach(tr=>tr.classList.toggle("selected",Number(tr.dataset.b)===b));drawPlots();
}
function select(n){b=Math.max(3,Math.min(limit,M.oddFloor(n)));assureSelected();renderSelected();}
function rebuild(reset=false){
 const prev=limit;limit=maxB();model=M.samples(p,limit);b=Math.max(3,Math.min(limit,b));if(reset||!view||prev!==limit)fit();else{view=clampView(...view);assureSelected();}
 const a=M.classify(p);$("cVerdict").textContent=a.prime?((document.documentElement.lang==="en")?"Prime":"Primo"):((document.documentElement.lang==="en")?"Composite":"Compuesto");$("cVerdict").style.color=a.prime?colors.accent:colors.gold;$("cVerdictDetail").textContent=a.prime?((document.documentElement.lang==="en")?"No odd divisors up to √P":"Sin divisores impares hasta √P"):p+" = "+a.divisors[0]+" × "+p/a.divisors[0];
 $("cCount").textContent=a.count;$("cBound").textContent="√P = "+fmt(Math.sqrt(p),4);$("cFrequency").textContent=fmt(p/2,1);$("cPeriod").textContent="Tz = 2/"+p+" ≈ "+fmt(2/p,8);
 $("clockP").value=p;$("pPrev").disabled=p<=3;$("pNext").disabled=p>=M.LIMIT;$("cSelect").max=limit;$("cSelect").disabled=limit===3;
 $("cRows").innerHTML=model.map(q=>'<tr data-b="'+q.b+'"'+(q.b===b?' class="selected"':'')+'><td><button type="button" data-b="'+q.b+'">'+q.b+'</button></td><td>'+signed(q.residue)+'</td><td>'+fmt(q.signed,4)+'</td><td>'+fmt(q.w,6)+'</td><td class="'+(q.hit?"hit":"")+'">'+(q.hit?(q.nontrivial?((document.documentElement.lang==="en")?"Yes":"Sí"):"Trivial"):"—")+'</td></tr>').join("");
 renderSelected();renderSignatures();
}
function apply(v,reset=false){if(!M.valid(v)){$("clockError").hidden=false;return;}p=v;$("clockError").hidden=true;rebuild(reset);}
function pause(){if(timer!==null){clearInterval(timer);timer=null;}$("pPlay").textContent=((document.documentElement.lang==="en")?"▶ Animate":"▶ Animar");}
$("clockForm").addEventListener("submit",e=>{e.preventDefault();pause();apply(Number($("clockP").value),true);});
all("[data-p]").forEach(el=>el.addEventListener("click",()=>{pause();apply(Number(el.dataset.p),true);}));
$("pPrev").onclick=()=>{pause();apply(p-2);};$("pNext").onclick=()=>{pause();apply(p+2);};
$("pPlay").onclick=()=>{if(timer!==null){pause();return;}if(p>=M.LIMIT)return;$("pPlay").textContent=((document.documentElement.lang==="en")?"⏸ Pause":"⏸ Pausar");timer=setInterval(()=>{if(p>=M.LIMIT){pause();return;}apply(p+2);},320);};
all("[data-axis]").forEach(el=>el.addEventListener("click",()=>{axis=el.dataset.axis;all("[data-axis]").forEach(x=>{x.classList.toggle("active",x===el);x.setAttribute("aria-pressed",String(x===el));});fit();drawPlots();}));
$("cRange").onchange=()=>rebuild(true);$("cSelect").oninput=e=>select(Number(e.target.value));
$("cSignal").onchange=drawPlots;$("cBands").onchange=drawPlots;$("cZoomIn").onclick=()=>zoom(.5);$("cZoomOut").onclick=()=>zoom(2);$("cFit").onclick=()=>{fit();drawPlots();};
$("cRepeat").onclick=()=>{pause();apply(p+2*b);};
$("cRows").addEventListener("click",e=>{const row=e.target.closest("tr[data-b]");if(row)select(Number(row.dataset.b));});
for(const id of ["clockPlot","signedPlot"])$(id).addEventListener("click",e=>{const info=plotInfo[id];if(!info||!info.visible.length)return;const rect=$(id).getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;let best=Infinity,chosen=b;for(const q of info.visible){const d=(info.xx(coord(q.b))-x)**2+(info.yy(info.isSigned?q.signed:q.w)-y)**2*.25;if(d<best){best=d;chosen=q.b;}}select(chosen);});
$("cyclePlot").addEventListener("click",e=>{if(!cycleInfo)return;const r=$("cyclePlot").getBoundingClientRect(),{first,last,l,r:rr}=cycleInfo,v=first+2*Math.round((last-first)/2*Math.max(0,Math.min(1,(e.clientX-r.left-l)/(rr-l))));pause();apply(v);});
all("[data-clock]").forEach(el=>el.addEventListener("change",()=>{if(wheel().length===0)el.checked=true;renderSignatures();}));
$("sStep").onclick=()=>{pause();apply(p+M.periods(wheel()).p);};$("sFineStep").onclick=()=>{pause();apply(p+M.periods(wheel()).fine);};
$("signatureRows").addEventListener("click",e=>{const btn=e.target.closest("[data-signature-p]");if(btn){pause();apply(Number(btn.dataset.signatureP),true);}});
$("cExport").onclick=()=>{const a=document.createElement("a"),url=URL.createObjectURL(new Blob([M.csv(p,limit)],{type:"text/csv;charset=utf-8;"}));a.href=url;a.download="prime-clocks-"+p+".csv";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);};
let pending=false;function redraw(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;drawPlots();drawDial($("clockDial"),M.clock(p,b));drawCycle();for(const [i,can] of [...$("signatureDials").querySelectorAll("canvas")].entries())drawDial(can,M.clock(p,wheel()[i]),true);});}
window.addEventListener("resize",redraw);
const requested=Number(new URLSearchParams(location.search).get("p"));
if(M.valid(requested))p=requested;
rebuild(true);
})();
