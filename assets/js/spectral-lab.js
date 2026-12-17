(function(){
"use strict";
const S=window.SpectralMath,$=id=>document.getElementById(id),all=q=>[...document.querySelectorAll(q)];
if(!S||!$("specBand"))return;
const C={text:"#edf3f8",muted:"#92a5ba",grid:"#253449",prime:"#56dcca",comp:"#f1bc76",collision:"#fa8396",blocked:"#6b7890",blue:"#7aa7ff"};
let last=19,selected=S.naturalBand(19).eligible.slice(),axis="f",m=null,j=3,chartBoxes={};
const fmt=(x,n=3)=>Number(x).toLocaleString(((document.documentElement.lang==="en")?"en-US":"es-AR"),{maximumFractionDigits:n});
const fine=x=>Math.abs(x)<1e-12?"≈ 0":fmt(x,9);
const csvNumber=x=>x.toExponential(2);
function say(id,v){$(id).textContent=v;}
function canvas(el){
 const rect=el.getBoundingClientRect(),w=Math.max(1,rect.width),h=Math.max(1,rect.height),scale=Math.min(devicePixelRatio||1,2),nw=Math.round(w*scale),nh=Math.round(h*scale);
 if(el.width!==nw||el.height!==nh){el.width=nw;el.height=nh;}
 const c=el.getContext("2d");c.setTransform(scale,0,0,scale,0,0);c.clearRect(0,0,w,h);c.fillStyle="#0b1521";c.fillRect(0,0,w,h);return {c,w,h};
}
function line(c,x1,y1,x2,y2,color,width=1,dash=[]){c.beginPath();c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.setLineDash([]);}
function dot(c,x,y,r,color,stroke){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();if(stroke){c.lineWidth=1.2;c.strokeStyle=stroke;c.stroke();}}
function text(c,s,x,y,color=C.muted,align="left",size=11){c.font=size+"px system-ui,sans-serif";c.fillStyle=color;c.textAlign=align;c.textBaseline="middle";c.fillText(s,x,y);}
function labelAt(v){return axis==="f"?m.f0+v:m.lower+2*v;}
function chartGeometry(w,h,l=56){const r=w-18,t=19,bot=h-37,xx=index=>l+index/(m.count-1)*(r-l);return {l,r,t,bot,xx};}
function drawFFT(){
 const {c,w,h}=canvas($("specPlot")),g=chartGeometry(w,h,w<420?42:56),{l,r,t,bot,xx}=g,
 yy=y=>bot-(y/1.08)*(bot-t);
 chartBoxes.specPlot=g;
 for(const v of [0,.25,.5,.75,1]){line(c,l,yy(v),r,yy(v),v===1?"#397e78":C.grid,1,v===1?[4,4]:[]);text(c,fmt(v,2),l-6,yy(v),C.muted,"right",10);}
 const tickCount=w<480?4:Math.min(8,m.count-1);
 for(let i=0;i<=tickCount;i++){
  const k=Math.round(i*(m.count-1)/tickCount),x=xx(k);
  line(c,x,t,x,bot,C.grid);text(c,fmt(labelAt(k),1),x,bot+14,C.muted,"center",10);
 }
 text(c,"|FFT|",l,9,C.muted,"left",11);
 text(c,axis==="f"?((document.documentElement.lang==="en")?"Frequency f=P/2 (cycles/z)":"Frecuencia f=P/2 (ciclos/z)"):((document.documentElement.lang==="en")?"P (odd integer)":"P (entero impar)"),r,bot+28,C.muted,"right",11);
 const dx=(r-l)/(m.count-1);
 for(const b of m.bins){
  const x=xx(b.j),y=yy(Math.min(1.08,b.amplitude)),color=b.allowed?(b.prime?C.prime:C.comp):C.blocked;
  if(b.allowed){line(c,x,bot,x,y,color,Math.max(1,Math.min(2.5,dx*.62)));if(dx>=4)dot(c,x,y,Math.min(3,dx*.42),color);}
  else dot(c,x,bot,Math.min(1.8,dx*.36),C.blocked);
 }
 const b=m.bins[j],x=xx(j);
 line(c,x,t,x,bot,C.text,1,[3,4]);dot(c,x,yy(b.amplitude),4.8,b.allowed?(b.prime?C.prime:C.comp):C.blocked,C.text);
 const label="P="+b.p+" · f="+fmt(b.f,1),lx=Math.max(l+5,Math.min(r-5,x)),ly=b.allowed?Math.max(t+11,yy(b.amplitude)-12):Math.max(t+11,bot-18);
 text(c,label,lx,ly,C.text,x>(l+r)/2?"right":"left",11);
}
function drawCombs(){
 const el=$("combPlot");
 // Keep row height usable for large clock sets.
 el.style.height=Math.max(110,(m.combs.length+1)*19+37)+"px";
 const {c,w,h}=canvas(el),l=w<420?42:56,r=w-18,t=12,
 n=m.combs.length+1,rh=(h-24)/n,dx=(r-l)/(m.count-1),xx=k=>l+k*dx,
 cell=Math.max(1,Math.min(dx*.76,10));
 chartBoxes.combPlot={l,r,t,bot:h-12,xx,rh};
 if(!m.combs.length)text(c,((document.documentElement.lang==="en")?"No active clocks":"Sin relojes activos"),l+3,t+6,C.muted,"left",11);
 for(let i=0;i<n;i++){
  const cy=t+rh*(i+.5),lastRow=i===n-1,comb=m.combs[i],y=cy-5;
  text(c,lastRow?"TOTAL":String(comb.b),l-8,cy,lastRow?C.prime:C.muted,"right",10);
  line(c,l,cy+rh/2,r,cy+rh/2,C.grid,.6);
  if(lastRow){
   for(const b of m.bins){c.fillStyle=b.allowed?(b.prime?C.prime:C.comp):"#303b4b";c.fillRect(xx(b.j)-cell/2,y,cell,10);}
  }else{
   c.fillStyle="#1b2938";c.fillRect(l,cy-1,r-l,2);c.fillStyle=C.collision;
   for(const k of comb.blocked)c.fillRect(xx(k)-cell/2,y,cell,10);
  }
 }
 line(c,xx(j),t,xx(j),h-12,C.text,1,[3,4]);
}
function drawWave(){
 const {c,w,h}=canvas($("specWave")),l=42,r=w-15,t=13,bot=h-28;
 const max=Math.max(.01,...m.signal.re.map(Math.abs),...m.signal.im.map(Math.abs)),xx=i=>l+i/(m.size-1)*(r-l),yy=v=>t+(max-v)/(2*max)*(bot-t);
 for(const val of [-max,0,max]){line(c,l,yy(val),r,yy(val),C.grid);text(c,fmt(val,3),l-5,yy(val),C.muted,"right",10);}
 for(const [values,color] of [[m.signal.re,C.prime],[m.signal.im,C.blue]]){
  c.beginPath();c.strokeStyle=color;c.lineWidth=1.45;
  for(let i=0;i<m.size;i++){const x=xx(i),y=yy(values[i]);if(i)c.lineTo(x,y);else c.moveTo(x,y);}c.stroke();
 }
 text(c,"z=0",l,bot+14,C.muted);text(c,"z≈1",r,bot+14,C.muted,"right");text(c,((document.documentElement.lang==="en")?"complex envelope, local base":"envolvente compleja, base local"),r,t+7,C.muted,"right",10);
}
function select(index){
 j=Math.max(0,Math.min(m.count-1,Math.round(index)));const b=m.bins[j];
 $("specSelect").value=j;say("specSelected","P = "+b.p+" · f = "+fmt(b.f,1));
 say("specAmp",fine(b.amplitude));say("specBlockers",b.blockers.length?b.blockers.join(", "):((document.documentElement.lang==="en")?"None":"Ninguno"));
 say("specTruth",b.prime?((document.documentElement.lang==="en")?"Prime":"Primo"):b.divisor+" × "+b.p/b.divisor);
 $("specTruth").style.color=b.prime?C.prime:C.comp;
 all("#specRows tr").forEach(el=>el.classList.toggle("selected",Number(el.dataset.specP)===b.p));
 drawFFT();drawCombs();
}
function renderClocks(){
 $("specClocks").innerHTML=m.eligible.map(b=>'<label><input type="checkbox" data-spec-clock="'+b+'"'+(m.selected.includes(b)?" checked":"")+((document.documentElement.lang==="en")?" aria-label=\"Clock ":' aria-label="Reloj ')+b+'"> '+b+'</label>').join("");
}
function rebuild(rebuildChecks=true){
 m=S.model(last,selected);if(j>=m.count)j=m.count-1;if(rebuildChecks)renderClocks();$("specBand").value=String(last);
 say("specPRange","["+m.lower+", "+m.upper+")");say("specFRange","["+fmt(m.f0,1)+"; "+fmt(m.f1,1)+")");
 say("specSurvive",m.survivors.length+" / "+m.count);say("specCount",m.selected.length+((document.documentElement.lang==="en")?" active clocks · FFT of ":" relojes activos · FFT de ")+m.size+((document.documentElement.lang==="en")?" points":" puntos"));
 say("specPrimeCount",m.primes.length+" / "+m.falsePositives.length);$("specPrimeCount").classList.toggle("spec-warn",m.falsePositives.length>0);
 say("specCoverage",m.coverage?((document.documentElement.lang==="en")?"Complete coverage":"Cobertura completa"):((document.documentElement.lang==="en")?"First omitted prime: ":"Primer primo omitido: ")+m.firstMissing);
 $("specStatus").classList.toggle("incomplete",!m.coverage);
 say("specStatus",m.coverage?
  ((document.documentElement.lang==="en")?"Complete coverage: the smallest omitted prime is ":"Cobertura completa: el menor primo omitido es ")+m.next+((document.documentElement.lang==="en")?". Below ":". Por debajo de ")+m.upper+" = "+m.next+((document.documentElement.lang==="en")?"², every composite has a covered prime factor. In this band, the surviving tones are exactly the primes.":"², todo compuesto tiene un factor primo cubierto. En esta banda, los tonos supervivientes son exactamente los primos."):
  ((document.documentElement.lang==="en")?"Incomplete coverage: missing clock ":"Cobertura incompleta: falta el reloj ")+m.firstMissing+((document.documentElement.lang==="en")?". The general guarantee ends before ":". La garantía general termina antes de ")+m.horizon+" = "+m.firstMissing+((document.documentElement.lang==="en")?"². Gold tones are composites that passed the current filter.":"². Los tonos dorados son compuestos que el filtro actual dejó pasar."));
 $("specSelect").max=m.count-1;
 say("specTableTitle",((document.documentElement.lang==="en")?"Recovered tones (":"Tonos recuperados (")+m.survivors.length+")");
 $("specRows").innerHTML=m.survivors.map(b=>'<tr data-spec-p="'+b.p+'" class="'+(b.prime?"":"nonprime")+'"><td><button type="button" data-spec-p="'+b.p+'">'+b.p+'</button></td><td>'+fmt(b.f,1)+'</td><td>'+fmt(b.amplitude,9)+'</td><td>'+(b.prime?((document.documentElement.lang==="en")?"Prime":"Primo"):b.divisor+" × "+b.p/b.divisor)+'</td></tr>').join("")||((document.documentElement.lang==="en")?"<tr><td colspan=\"4\">No tones remain.</td></tr>":'<tr><td colspan="4">No quedan tonos.</td></tr>');
 say("specError",((document.documentElement.lang==="en")?"IFFT of ":"IFFT de ")+m.size+((document.documentElement.lang==="en")?" bins; FFT of the recovered signal. Maximum numerical reconstruction error: ":" bins; FFT de la señal recuperada. Error numérico máximo de reconstrucción: ")+csvNumber(m.maxError)+((document.documentElement.lang==="en")?". Physical frequency offset f₀ = ":". Desplazamiento físico f₀ = ")+fmt(m.f0,1)+".");
 drawWave();select(j);
}
function setBand(b,focus){
 last=b;const a=S.naturalBand(last);selected=a.eligible.slice();j=focus!==undefined?Math.round((focus-a.lower)/2):0;
 rebuild(true);if(focus===undefined&&m.primes.length)select(m.primes[0].j);
}
function inspect(){
 const b=m.bins[j];location.href="../03_modular_clocks/"+(document.documentElement.lang==="en"?"index.en.html":"index.html")+"?p="+b.p;
}
function download(){
 const a=document.createElement("a"),url=URL.createObjectURL(new Blob([S.csv(m)],{type:"text/csv;charset=utf-8;"}));a.href=url;a.download=((document.documentElement.lang==="en")?"prime-spectrum-":"prime-espectro-")+m.lower+"-"+m.upper+".csv";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
$("specBand").innerHTML=S.BANDS.map(b=>{const a=S.naturalBand(b);return '<option value="'+b+'">'+b+' → '+a.next+' · ['+a.lower+', '+a.upper+')</option>';}).join("");
$("specBand").onchange=e=>setBand(Number(e.target.value));
$("specComplete").onclick=()=>{selected=S.naturalBand(last).eligible.slice();rebuild(true);};
$("specClear").onclick=()=>{selected=[];rebuild(true);};
$("spec907").onclick=()=>setBand(S.bandFor(907),907);$("spec367").onclick=()=>setBand(S.bandFor(367),367);
$("specClocks").addEventListener("change",e=>{if(!e.target.matches("[data-spec-clock]"))return;selected=all("[data-spec-clock]").filter(el=>el.checked).map(el=>Number(el.dataset.specClock));rebuild(false);});
all("[data-spec-axis]").forEach(el=>el.addEventListener("click",()=>{axis=el.dataset.specAxis;all("[data-spec-axis]").forEach(a=>{a.classList.toggle("active",a===el);a.setAttribute("aria-pressed",String(a===el));});drawFFT();}));
$("specRows").addEventListener("click",e=>{const row=e.target.closest("[data-spec-p]");if(row)select((Number(row.dataset.specP)-m.lower)/2);});
$("specSelect").oninput=e=>select(Number(e.target.value));
for(const id of ["specPlot","combPlot"])$(id).addEventListener("click",e=>{const rect=$(id).getBoundingClientRect(),g=chartBoxes[id],index=(e.clientX-rect.left-g.l)/(g.r-g.l)*(m.count-1);select(index);});
$("specInspect").onclick=inspect;$("specExport").onclick=download;
let pending=false;window.addEventListener("resize",()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;drawFFT();drawCombs();drawWave();});});
rebuild(true);
})();
