"use strict";
const M=CollisionMath,$=id=>document.getElementById(id);
const elements={n:$("numberInput"),grid:$("gridMode"),slider:$("candidateSlider"),plot:$("collisionPlot")};
const state={p:91,odd:true,view:"factors",equal:true,list:[],pairs:[],idx:0,domain:null,scan:null,down:null};
const canvas=elements.plot,ctx=canvas.getContext("2d");
const colors={bg:"#0c1622",grid:"#26374a",minor:"#1c2a3a",axis:"#6d879f",text:"#9fb4c7",curve:"#56dcca",hit:"#f1bc76",candidate:"#7aa7ff",selected:"#dcecff"};
let geometry=null;
const formatNumber=x=>Number.isInteger(x)?x.toLocaleString(((document.documentElement.lang==="en")?"en-US":"es-AR")):x.toLocaleString(((document.documentElement.lang==="en")?"en-US":"es-AR"),{maximumSignificantDigits:7});
const exact=q=>q.d===1?formatNumber(q.n):M.fmt(q)+" ≈ "+formatNumber(q.value);
const fmt=M.fmt;
const current=()=>M.inspect(state.p,state.list[state.idx],state.odd);
const point=(b,c)=>M.inView(b,c,state.view);
function stopScan(){if(state.scan!==null){clearInterval(state.scan);state.scan=null;}$("scanButton").textContent=((document.documentElement.lang==="en")?"▶ Scan":"▶ Recorrer");}
function setNumber(n){if(!M.valid(n)){$("numberError").hidden=false;return;}stopScan();$("numberError").hidden=true;state.p=n;elements.n.value=n;
  elements.grid.options[0].disabled=n%2===0;if(n%2===0)elements.grid.value="all";else if(state.odd===false&&elements.grid.dataset.manual!=="true")elements.grid.value="odd";
  state.odd=elements.grid.value==="odd";state.list=M.candidates(n,state.odd);state.pairs=M.pairs(n);const interior=state.pairs.filter(a=>a.nontrivial);const pick=interior[interior.length-1]?.b??state.list[state.list.length-1];state.idx=Math.max(0,state.list.indexOf(pick));state.domain=null;refresh(true);
}
function updateGrid(){stopScan();const b=state.list[state.idx];elements.grid.dataset.manual="true";state.odd=elements.grid.value==="odd"&&state.p%2===1;state.list=M.candidates(state.p,state.odd);state.idx=nearestIndex(b);refresh(true);}
function nearestIndex(b){let best=0;for(let i=1;i<state.list.length;i++)if(Math.abs(state.list[i]-b)<Math.abs(state.list[best]-b))best=i;return best;}
function setCandidate(idx,autopan=true){state.idx=Math.max(0,Math.min(state.list.length-1,Math.round(idx)));refresh(autopan);}
function baseDomain(all=false){
  const r=Math.sqrt(state.p);
  if(state.view==="factors"){
    if(all)return {xmin:0,xmax:Math.max(3,r*1.2),ymin:0,ymax:Math.max(4,state.p*1.1)};
    return {xmin:0,xmax:Math.max(3,r*1.45),ymin:0,ymax:Math.max(4,r*1.65)};
  }
  if(all)return {xmin:0,xmax:Math.max(3,(state.p+1)*.57),ymin:0,ymax:Math.max(3,(state.p-1)*.57)};
  return {xmin:Math.max(0,r*.64),xmax:Math.max(3,r*1.85),ymin:0,ymax:Math.max(3,r*1.5)};
}
function panToCandidate(){const a=current(),pt=point(a.b,a.c.value);let d=state.domain;
  if(!d)d=state.domain=baseDomain();
  const w=d.xmax-d.xmin,h=d.ymax-d.ymin;
  if(pt.x>d.xmax-w*.03){d.xmax=pt.x+w*.12;d.xmin=d.xmax-w;}
  if(pt.x<d.xmin+w*.03){d.xmin=Math.max(0,pt.x-w*.12);d.xmax=d.xmin+w;}
  if(pt.y>d.ymax-h*.03){d.ymax=pt.y+h*.12;d.ymin=d.ymax-h;}
  if(pt.y<d.ymin+h*.03){d.ymin=Math.max(0,pt.y-h*.12);d.ymax=d.ymin+h;}
}
function refresh(autopan=false){
  if(!state.domain)state.domain=baseDomain();
  if(autopan)panToCandidate();
  const a=current(),interior=state.pairs.filter(x=>x.nontrivial);
  $("candidateOutput").value=String(a.b);$("candidateOutput").textContent=formatNumber(a.b);elements.slider.max=String(state.list.length-1);elements.slider.value=String(state.idx);elements.slider.disabled=state.list.length===1;
  $("rangeStart").textContent="1";$("rangeEnd").textContent=formatNumber(state.list.at(-1));$("prevCandidate").disabled=state.idx===0;$("nextCandidate").disabled=state.idx===state.list.length-1;$("scanButton").disabled=state.list.length===1;
  $("valB").textContent=formatNumber(a.b);$("valC").textContent=exact(a.c);$("valRemainder").textContent=formatNumber(a.rem);$("valNearest").textContent=formatNumber(a.nearest);$("valDistance").textContent=exact(a.distance);$("valFermatB").textContent=exact(a.B);$("valH").textContent=exact(a.h);
  $("valHit").textContent=a.hit?(a.nontrivial?((document.documentElement.lang==="en")?"Yes · nontrivial":"Sí · no trivial"):((document.documentElement.lang==="en")?"Yes · trivial":"Sí · trivial")):"No";$("valHit").className=a.hit?"yes":"no";
  $("identity").textContent=a.hit?`${a.b} × ${fmt(a.c)} = ${state.p} · (${fmt(a.B)})² − (${fmt(a.h)})² = ${state.p}`:((document.documentElement.lang==="en")?`b × c = ${state.p}; b × c₀ = ${a.b*a.nearest}. Product difference: ${state.p-a.b*a.nearest}.`:`b × c = ${state.p}; b × c₀ = ${a.b*a.nearest}. Diferencia de producto: ${state.p-a.b*a.nearest}.`);
  $("verdict").className="verdict "+(interior.length?"composite":"prime");$("verdictTitle").textContent=interior.length?((document.documentElement.lang==="en")?`${formatNumber(state.p)} is composite`:`${formatNumber(state.p)} es compuesto`):((document.documentElement.lang==="en")?`${formatNumber(state.p)} is prime`:`${formatNumber(state.p)} es primo`); $("verdictDetail").textContent=interior.length?((document.documentElement.lang==="en")?`${interior.length} nontrivial factor pair(s). ${interior[0].b} × ${fmt(interior[0].c)} = ${state.p}.`:`${interior.length} par(es) no trivial(es) de factores. ${interior[0].b} × ${fmt(interior[0].c)} = ${state.p}.`):((document.documentElement.lang==="en")?"There are no nontrivial impacts in the complete walk.":"No hay impactos no triviales en el recorrido completo.");
  $("factorSummary").textContent=((document.documentElement.lang==="en")?`${state.pairs.length} ordered pair(s) b ≤ c, including (1, P).`:`${state.pairs.length} par(es) ordenados b ≤ c, incluyendo (1, P).`);
  $("fermatNote").textContent=state.odd?((document.documentElement.lang==="en")?"For odd P and odd b,c, B and h belong to the integer lattice.":"Para P impar y b,c impares, B y h pertenecen a la retícula entera."):((document.documentElement.lang==="en")?"In the full lattice B and h may be half-integers; impacts are valid only when B − h and B + h are positive integers.":"En la retícula completa B y h pueden ser semienteros; solo son impactos válidos si B − h y B + h son enteros positivos.");
  renderRows();draw();
}
function renderRows(){
 const root=$("factorRows");root.replaceChildren();
 for(const a of state.pairs){const tr=document.createElement("tr");tr.dataset.b=String(a.b);if(a.b===state.list[state.idx])tr.className="selected";
   for(const item of [a.nontrivial?((document.documentElement.lang==="en")?"Nontrivial":"No trivial"):"Trivial",fmt(M.frac(a.b)),fmt(a.c),fmt(a.B),fmt(a.h)]){const td=document.createElement("td");td.textContent=item;tr.append(td);}
   const last=document.createElement("td"),btn=document.createElement("button");btn.type="button";btn.textContent=((document.documentElement.lang==="en")?"View":"Ver");btn.setAttribute("aria-label",((document.documentElement.lang==="en")?`View impact ${a.b}, ${fmt(a.c)}`:`Ver impacto ${a.b}, ${fmt(a.c)}`));btn.addEventListener("click",e=>{e.stopPropagation();stopScan();setCandidate(nearestIndex(a.b));});last.append(btn);tr.append(last);tr.addEventListener("click",()=>{stopScan();setCandidate(nearestIndex(a.b));});root.append(tr);
 }
}
function gridStep(span,pixelLength,idealStep){
 const desired=span/Math.max(2,Math.floor(pixelLength/37));
 if(desired<=idealStep)return idealStep;
 const power=10**Math.floor(Math.log10(desired)),scaled=desired/power;
 let chosen=(scaled<=1?1:scaled<=2?2:scaled<=5?5:10)*power;
 return Math.ceil(chosen/idealStep)*idealStep;
}
function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(3,window.devicePixelRatio||1);if(w<100||h<100||!state.domain)return;
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.scale(dpr,dpr);
 ctx.fillStyle=colors.bg;ctx.fillRect(0,0,w,h);
 const m={l:w<440?49:61,r:22,t:24,b:47},pw=w-m.l-m.r,ph=h-m.t-m.b;
 const d={...state.domain};
 if(state.equal){
  const px=(d.xmax-d.xmin)/pw,py=(d.ymax-d.ymin)/ph;
  if(px<py){const span=py*pw,c=(d.xmin+d.xmax)/2;d.xmin=Math.max(0,c-span/2);d.xmax=d.xmin+span;}
  else if(py<px){const span=px*ph,c=(d.ymin+d.ymax)/2;d.ymin=Math.max(0,c-span/2);d.ymax=d.ymin+span;}
 }
 const dx=d.xmax-d.xmin,dy=d.ymax-d.ymin;
 const X=x=>m.l+(x-d.xmin)/dx*pw,Y=y=>h-m.b-(y-d.ymin)/dy*ph,invX=x=>d.xmin+(x-m.l)/pw*dx,invY=y=>d.ymin+(h-m.b-y)/ph*dy;
 geometry={w,h,m,pw,ph,X,Y,invX,invY,domain:d};
 const visible=(p,pad=0)=>p.x>=d.xmin-pad&&p.x<=d.xmax+pad&&p.y>=d.ymin-pad&&p.y<=d.ymax+pad;
 const factor=state.view==="factors",lattice=factor?(state.odd?2:1):(state.odd?1:.5),offset=factor&&state.odd?1:0;
 const sx=gridStep(dx,pw,lattice),sy=gridStep(dy,ph,lattice);
 function grid(start,end,step,offset,fn){let i=Math.ceil((start-offset)/step)*step+offset;for(let guard=0;i<=end+1e-8&&guard<200;i+=step,guard++)fn(i);}
 ctx.font="11px Consolas, monospace";ctx.lineWidth=1;
 grid(d.xmin,d.xmax,sx,offset,v=>{const x=X(v);ctx.strokeStyle=colors.grid;ctx.beginPath();ctx.moveTo(x,m.t);ctx.lineTo(x,h-m.b);ctx.stroke();ctx.fillStyle=colors.text;ctx.textAlign="center";ctx.fillText(formatNumber(v),x,h-m.b+17);});
 grid(d.ymin,d.ymax,sy,offset,v=>{const y=Y(v);ctx.strokeStyle=colors.grid;ctx.beginPath();ctx.moveTo(m.l,y);ctx.lineTo(w-m.r,y);ctx.stroke();ctx.fillStyle=colors.text;ctx.textAlign="right";ctx.fillText(formatNumber(v),m.l-8,y+3);});
 ctx.strokeStyle=colors.axis;ctx.strokeRect(m.l,m.t,pw,ph);ctx.fillStyle=colors.text;ctx.textAlign="left";ctx.font="bold 12px Consolas, monospace";ctx.fillText(factor?"c":"h",m.l-22,m.t-8);ctx.textAlign="right";ctx.fillText(factor?"b":"B",w-m.r,h-10);
 ctx.font="10px Consolas, monospace";ctx.textAlign="left";ctx.fillText((sx>lattice||sy>lattice)?((document.documentElement.lang==="en")?"Grouped grid · step ":"Malla agrupada · paso ")+formatNumber(sx)+" × "+formatNumber(sy):((document.documentElement.lang==="en")?"Grid step ":"Malla de paso ")+formatNumber(lattice)+(factor&&state.odd?((document.documentElement.lang==="en")?" (odd)":" (impares)"):""),m.l,h-10);
 ctx.save();ctx.beginPath();ctx.rect(m.l,m.t,pw,ph);ctx.clip();
 // Draw exact curve as a sampled visual. Hit classification never uses these samples.
 ctx.strokeStyle=colors.curve;ctx.lineWidth=2.4;ctx.beginPath();
 let x0=factor?Math.max(d.xmin,1e-9,state.p/Math.max(d.ymax,1e-9)):Math.max(d.xmin,Math.sqrt(state.p));let x1=factor?d.xmax:Math.min(d.xmax,Math.sqrt(state.p+d.ymax*d.ymax));
 if(x1>=x0){for(let i=0;i<=700;i++){const x=x0+(x1-x0)*i/700,y=factor?state.p/x:Math.sqrt(Math.max(0,x*x-state.p));if(i===0)ctx.moveTo(X(x),Y(y));else ctx.lineTo(X(x),Y(y));}ctx.stroke();}
 // Reference diagonal and root.
 ctx.strokeStyle="#829bb366";ctx.lineWidth=1;ctx.setLineDash([5,5]);ctx.beginPath();if(factor){ctx.moveTo(X(d.xmin),Y(d.xmin));ctx.lineTo(X(d.xmax),Y(d.xmax));}else{const r=Math.sqrt(state.p);ctx.moveTo(X(r),Y(d.ymin));ctx.lineTo(X(r),Y(d.ymax));}ctx.stroke();ctx.setLineDash([]);
 const root=point(Math.sqrt(state.p),Math.sqrt(state.p));if(visible(root)){ctx.fillStyle="#56dcca";ctx.beginPath();ctx.arc(X(root.x),Y(root.y),3.3,0,2*Math.PI);ctx.fill();}
 // Every visible nontrivial candidate pair, and the selected trivial pair if applicable.
 const candidate=current(),a=point(candidate.b,candidate.c.value),nearest=point(candidate.b,candidate.nearest);
 function circle(p,r,fill,stroke){ctx.beginPath();ctx.arc(X(p.x),Y(p.y),r,0,2*Math.PI);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.8;ctx.stroke();}}
 for(const hit of state.pairs){
   const pt=point(hit.b,hit.c.value);
   if(visible(pt)){circle(pt,hit.nontrivial?5:4,hit.nontrivial?colors.hit:"#b9a5a0",colors.bg);if(hit.b!==candidate.b&&hit.nontrivial)label(pt,`(${hit.b}, ${fmt(hit.c)})`,colors.hit);}
   if(factor&&hit.b!==hit.c.value){const mirror={x:hit.c.value,y:hit.b};if(visible(mirror))circle(mirror,3.3,hit.nontrivial?colors.hit:"#b9a5a0",colors.bg);}
 }
 if(visible(a)||visible(nearest)){
   ctx.strokeStyle=colors.candidate;ctx.lineWidth=1;ctx.setLineDash([5,4]);ctx.beginPath();ctx.moveTo(X(a.x),Y(d.ymin));ctx.lineTo(X(a.x),Y(a.y));ctx.lineTo(X(d.xmin),Y(a.y));ctx.stroke();ctx.setLineDash([]);
   if(!candidate.hit){
    ctx.strokeStyle=colors.candidate;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(X(a.x),Y(a.y));ctx.lineTo(X(nearest.x),Y(nearest.y));ctx.stroke();
    circle(nearest,5,colors.bg,colors.candidate);
   }
   circle(a,7,candidate.hit?colors.hit:colors.candidate,colors.selected);
   const prefix=factor?"b,c":"B,h",coords=factor?[String(candidate.b),fmt(candidate.c)]:[fmt(candidate.B),fmt(candidate.h)];
   label(a,`${prefix} = (${coords.join(", ")})`,candidate.hit?colors.hit:colors.candidate,true);
 }
 ctx.restore();
 function label(p,s,color,strong=false){ctx.font=(strong?"bold ":"")+"11px Consolas, monospace";const tw=ctx.measureText(s).width,px=X(p.x),py=Y(p.y),tx=Math.max(m.l+3,Math.min(px+10,w-m.r-tw-8)),ty=py-12<m.t+13?py+19:py-12;ctx.fillStyle="#0b1522e8";ctx.fillRect(tx-4,ty-11,tw+8,16);ctx.fillStyle=color;ctx.textAlign="left";ctx.fillText(s,tx,ty);}
}
function zoom(factor,cx,cy){const d=geometry?.domain??state.domain;if(!d)return;const mx=cx??(d.xmin+d.xmax)/2,my=cy??(d.ymin+d.ymax)/2;
 let left=mx-(mx-d.xmin)*factor,right=mx+(d.xmax-mx)*factor,bottom=my-(my-d.ymin)*factor,top=my+(d.ymax-my)*factor;
 if(right-left<.005||top-bottom<.005||right-left>state.p*4+20||top-bottom>state.p*4+20)return;
 if(left<0){right-=left;left=0;}if(bottom<0){top-=bottom;bottom=0;}state.domain={xmin:left,xmax:right,ymin:bottom,ymax:top};draw();
}
$("numberForm").addEventListener("submit",e=>{e.preventDefault();setNumber(Number(elements.n.value));});
document.querySelectorAll("[data-n]").forEach(btn=>btn.addEventListener("click",()=>setNumber(Number(btn.dataset.n))));
elements.grid.addEventListener("change",updateGrid);
elements.slider.addEventListener("input",()=>{stopScan();setCandidate(Number(elements.slider.value));});
$("prevCandidate").addEventListener("click",()=>{stopScan();setCandidate(state.idx-1);});
$("nextCandidate").addEventListener("click",()=>{stopScan();setCandidate(state.idx+1);});
$("scanButton").addEventListener("click",()=>{if(state.scan!==null){stopScan();return;}setCandidate(0);$("scanButton").textContent=((document.documentElement.lang==="en")?"■ Stop":"■ Detener");state.scan=setInterval(()=>{if(state.idx>=state.list.length-1){stopScan();return;}setCandidate(state.idx+1);if(state.idx===state.list.length-1)stopScan();},180);});
document.querySelectorAll("[data-view]").forEach(btn=>btn.addEventListener("click",()=>{stopScan();state.view=btn.dataset.view;for(const other of document.querySelectorAll("[data-view]")){const on=other===btn;other.classList.toggle("active",on);other.setAttribute("aria-pressed",String(on));}state.domain=baseDomain();panToCandidate();draw();}));
$("equalScale").addEventListener("click",()=>{state.equal=!state.equal;$("equalScale").setAttribute("aria-pressed",String(state.equal));$("equalScale").classList.toggle("active",state.equal);draw();});
$("zoomIn").addEventListener("click",()=>zoom(.75));$("zoomOut").addEventListener("click",()=>zoom(1.33));$("resetView").addEventListener("click",()=>{state.domain=baseDomain();draw();});$("fitAll").addEventListener("click",()=>{state.domain=baseDomain(true);draw();});
canvas.addEventListener("wheel",e=>{if(!geometry)return;e.preventDefault();const r=canvas.getBoundingClientRect();zoom(e.deltaY>0?1.14:.88,geometry.invX(e.clientX-r.left),geometry.invY(e.clientY-r.top));},{passive:false});
canvas.addEventListener("pointerdown",e=>{if(e.button!==0||!geometry)return;canvas.setPointerCapture(e.pointerId);state.down={x:e.clientX,y:e.clientY,domain:{...(geometry?.domain??state.domain)},moved:false};});
canvas.addEventListener("pointermove",e=>{if(!state.down||!geometry)return;const a=state.down,dx=e.clientX-a.x,dy=e.clientY-a.y;if(Math.hypot(dx,dy)>4)a.moved=true;if(!a.moved)return;const d=a.domain,w=d.xmax-d.xmin,h=d.ymax-d.ymin;let x=Math.max(0,d.xmin-dx/geometry.pw*w),y=Math.max(0,d.ymin+dy/geometry.ph*h);state.domain={xmin:x,xmax:x+w,ymin:y,ymax:y+h};draw();});
canvas.addEventListener("pointerup",e=>{if(!state.down)return;const moved=state.down.moved;state.down=null;if(moved||!geometry)return;const r=canvas.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;if(px<geometry.m.l||px>geometry.w-geometry.m.r||py<geometry.m.t||py>geometry.h-geometry.m.b)return;stopScan();
 let nearestHit=null,best=13;for(const a of state.pairs){const pt=point(a.b,a.c.value),dist=Math.hypot(geometry.X(pt.x)-px,geometry.Y(pt.y)-py);if(dist<best){nearestHit=a;best=dist;}}
 let b;if(nearestHit)b=nearestHit.b;else if(state.view==="factors"){const x=geometry.invX(px);b=x>Math.sqrt(state.p)?state.p/x:x;}else b=geometry.invX(px)-geometry.invY(py);
 setCandidate(nearestIndex(b));
});
canvas.addEventListener("pointercancel",()=>{state.down=null;});
$("exportCsv").addEventListener("click",()=>{const blob=new Blob([M.csv(state.p,state.odd)],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=((document.documentElement.lang==="en")?`prime-collisions-${state.p}-${state.odd?"odd":"full"}.csv`:`prime-colisiones-${state.p}-${state.odd?"impares":"completa"}.csv`);document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);});
new ResizeObserver(draw).observe(canvas);
setNumber(91);
