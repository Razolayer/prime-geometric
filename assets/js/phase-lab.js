(function(){
"use strict";
const M=window.PhaseMath,$=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)];
const C={F:"#d3dbe5",B:"#76aaff",G:"#f6ab60",slow:"#56dcca",fast:"#d58cbd",FB:"#56dcca",BG:"#f6ab60",grid:"#253449",muted:"#92a5ba",white:"#edf3f8",gold:"#ffdb84",accent:"#56dcca"};
let p=93,d=2,axis="u",umin=3,umax=Math.sqrt(p),selectedU=7.1182738,N=2048,data=null,fft=null,peaks=[],spectrumView=null,bin=0,plotBox=null,fftBox=null;
const number=(x,n=5)=>Number(x).toLocaleString(((document.documentElement.lang==="en")?"en-US":"es-AR"),{maximumFractionDigits:n});
const concise=x=>!Number.isFinite(x)?"—":x!==0&&Math.abs(x)<.000001?x.toExponential(3):number(x,7);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const xName=()=>axis==="u"?"u":"|t|";
function say(id,s){$(id).textContent=s;}
function factorText(v){const f=M.factors(v);return f.length?((document.documentElement.lang==="en")?"Composite · ":"Compuesto · ")+f[0][0]+" × "+f[0][1]:((document.documentElement.lang==="en")?"Prime · by integer divisors":"Primo · por divisores enteros");}
function cv(el){const box=el.getBoundingClientRect(),w=Math.max(1,box.width),h=Math.max(1,box.height),scale=Math.min(devicePixelRatio||1,2),W=Math.round(w*scale),H=Math.round(h*scale);
 if(el.width!==W||el.height!==H){el.width=W;el.height=H;}const c=el.getContext("2d");c.setTransform(scale,0,0,scale,0,0);c.clearRect(0,0,w,h);c.fillStyle="#0b1521";c.fillRect(0,0,w,h);return {c,w,h};}
function line(c,x1,y1,x2,y2,color,width=1,dash=[]){c.beginPath();c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.setLineDash([]);}
function text(c,v,x,y,color=C.muted,align="left",size=11){c.font=size+"px system-ui,sans-serif";c.fillStyle=color;c.textAlign=align;c.textBaseline="middle";c.fillText(v,x,y);}
function dot(c,x,y,r,color,outline){c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=color;c.fill();if(outline){c.strokeStyle=outline;c.lineWidth=1.5;c.stroke();}}
function trace(c,points,xx,yy,key,color,width=1,dash=[]){let first=true;c.beginPath();c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);for(const a of points){const x=xx(a.x),y=yy(a[key]);if(!Number.isFinite(y)){first=true;continue;}if(first){c.moveTo(x,y);first=false;}else c.lineTo(x,y);}c.stroke();c.setLineDash([]);}
function grid(c,w,h,x0,x1,y0,y1,formatX,formatY,caption){
 const l=w<420?46:55,r=w-17,t=19,bot=h-37,xx=x=>l+(x-x0)/(x1-x0)*(r-l),yy=y=>bot-(y-y0)/(y1-y0)*(bot-t),nx=w<420?4:8,ny=4;
 for(let i=0;i<=ny;i++){const v=y0+(y1-y0)*i/ny;line(c,l,yy(v),r,yy(v),C.grid);text(c,formatY(v),l-8,yy(v),C.muted,"right",10);}
 for(let i=0;i<=nx;i++){const v=x0+(x1-x0)*i/nx;line(c,xx(v),t,xx(v),bot,C.grid);text(c,formatX(v),xx(v),bot+13,C.muted,"center",10);}
 text(c,caption,r,bot+28,C.muted,"right",11);return {l,r,t,bot,xx,yy};
}
function updateReadout(){
 selectedU=clamp(selectedU,umin,umax);const s=M.atU(p,selectedU,d),x=M.toX(p,selectedU,axis);
 say("pointX",xName()+" = "+number(x,7));$("pointRange").value=clamp(Math.round((x-data.min)/data.dx),0,N);
 say("pointUV",number(s.u,6)+" · "+number(s.v,6));say("pointT","|t| = "+concise(s.t));
 say("pointF",concise(s.F));say("pointB",concise(s.B));say("pointG",concise(s.G));say("pointW","w = "+concise(s.w));
 say("pointGap",concise(Math.max(s.F,s.B,s.G)-Math.min(s.F,s.B,s.G)));say("pointDeriv","F′(t) = "+concise(s.deriv));
 say("pointCorrected",number(s.correctedU,7)+" · "+number(s.correctedV,7));say("pointProduct",((document.documentElement.lang==="en")?"Product = ":"Producto = ")+number(s.correctedU*s.correctedV,9)+" · N = "+(p-d));
}
function drawMain(){
 const {c,w,h}=cv($("phasePlot")),{min,max,rows}=data;
 const g=grid(c,w,h,min,max,0,1,x=>number(x,axis==="u"?3:4),y=>number(y,2),axis==="u"?((document.documentElement.lang==="en")?"u (smaller factor)":"u (factor menor)"):"|t| = ln(√P/u)");
 const {l,r,t,bot,xx,yy}=g;plotBox={...g,min,max};
 text(c,((document.documentElement.lang==="en")?"Height":"Altura"),l,9,C.muted,"left",10);
 c.save();c.beginPath();c.rect(l-1,t-4,r-l+2,bot-t+8);c.clip();
 for(const key of ["slow","fast","F","B","G"]){
  if(!$("phasePlot")||!document.querySelector('[data-series="'+key+'"]').checked)continue;
  const supportive=key==="slow"||key==="fast";
  trace(c,rows,xx,yy,key,supportive?C[key]+"9b":C[key],supportive?1.2:key==="F"?2.2:1.9,key==="G"?[7,3]:[]);
 }
 if($("showClocks").checked)for(let b=3;b*b<=p;b+=2){if(b>=umin-1e-10&&b<=umax+1e-10)dot(c,xx(M.toX(p,b,axis)),yy(M.gray(p,b)),4,C.accent,"#0b1521");}
 if($("showFactors").checked)for(const [a,v] of M.factors(p)){if(a>=umin-1e-10&&a<=umax+1e-10){const x=xx(M.toX(p,a,axis));line(c,x,t,x,bot,C.gold,1.3,[3,4]);dot(c,x,yy(1),5,C.gold,C.white);text(c,a+"×"+v,clamp(x,l+6,r-6),t+14,C.gold,x>(l+r)/2?"right":"left",10);}}
 const s=M.atU(p,selectedU,d),x=xx(M.toX(p,selectedU,axis));
 line(c,x,t,x,bot,C.white,1.1,[4,4]);
 for(const key of ["F","B","G","slow","fast"])if(document.querySelector('[data-series="'+key+'"]').checked)dot(c,x,yy(s[key]),key==="F"?5:4,C[key],"#0b1521");
 c.restore();
 say("phaseWindowLabel",xName()+" ∈ ["+number(min,5)+", "+number(max,5)+"] · "+N.toLocaleString(((document.documentElement.lang==="en")?"en-US":"es-AR"))+((document.documentElement.lang==="en")?" FFT samples":" muestras FFT"));
}
function selected(v){selectedU=clamp(v,umin,umax);updateReadout();drawMain();}
function getFFT(){
 const key=$("fftSignal").value,values=data.rows.slice(0,N).map(q=>q[key]),win=$("fftWindow").value,remove=$("fftDC").checked;
 fft=M.transform(values,data.dx,win,remove);fft.key=key;fft.values=values;fft.win=win;fft.remove=remove;fft.overlay={};if($("fftOverlay").checked)for(const k of ["F","B","G"])fft.overlay[k]=k===key?fft:M.transform(data.rows.slice(0,N).map(q=>q[k]),data.dx,win,remove);
 bin=fft.dominant?.k??0;spectrumView=[0,fft.nyquist]; // default to low-frequency region if the relevant signal is well below Nyquist
 const maxPeak=fft.dominant?.f??0,signalRange=M.freqScale(p,umin,axis);
 spectrumView[1]=Math.min(fft.nyquist,Math.max(12*fft.df,2.25*maxPeak,1.15*signalRange));
 say("fftDominant",fft.dominant?number(fft.dominant.f,6):((document.documentElement.lang==="en")?"No peak":"Sin pico"));say("fftDf",number(fft.df,7));say("fftNyquist",number(fft.nyquist,5));say("fftMean",concise(fft.mean));
 const alias=fft.nyquist<signalRange*1.25;
 say("fftSampling",N.toLocaleString(((document.documentElement.lang==="en")?"en-US":"es-AR"))+((document.documentElement.lang==="en")?" points · Δ":" puntos · Δ")+xName()+" = "+concise(data.dx)+((document.documentElement.lang==="en")?" · frequency in cycles per ":" · frecuencia en ciclos por ")+xName());
 say("fftWarning",alias?((document.documentElement.lang==="en")?"Sampling is limited for this window: Nyquist is close to or below the estimated instantaneous frequency of F. Increase N or narrow the window; oscillations may be missed.":"Muestreo limitado para esta ventana: Nyquist se acerca o cae por debajo de la frecuencia instantánea estimada de F. Aumentá N o reducí la ventana; podrían perderse oscilaciones."):"");
 $("fftPeaks").innerHTML=fft.peaks.slice(0,7).map(v=>'<tr><td><button type="button" data-bin="'+v.k+'">'+v.k+'</button></td><td>'+number(v.f,6)+'</td><td>'+concise(v.amplitude)+'</td></tr>').join("")||((document.documentElement.lang==="en")?"<tr><td colspan=\"3\">No peaks other than DC</td></tr>":'<tr><td colspan="3">Sin picos distintos de DC</td></tr>');
 drawFFT();drawWave();
}
function db(a){return Math.max(-100,20*Math.log10(Math.max(1e-5,a)));}
function clampSpectrum(lo,hi){const width=Math.min(Math.max(hi-lo,3*fft.df),fft.nyquist);lo=clamp(lo,0,fft.nyquist-width);return [lo,lo+width];}
function drawFFT(){
 const {c,w,h}=cv($("fftPlot")),[min,max]=spectrumView,showDb=$("fftScale").value==="db",
 spectra={...fft.overlay,[fft.key]:fft},visibleByKey=Object.fromEntries(Object.entries(spectra).map(([k,v])=>[k,v.bins.filter(b=>b.f>=min-fft.df&&b.f<=max+fft.df)]));
 let highest=Math.max(1e-8,...Object.values(visibleByKey).flatMap(a=>a.map(v=>v.amplitude)));if(highest<1e-8*1.01)highest=.001;const top=showDb?Math.max(-60,Math.ceil(db(highest)/10)*10+10):highest*1.1;
 const g=grid(c,w,h,min,max,showDb?-100:0,top,x=>number(x,3),y=>showDb?number(y,0):number(y,top<.001?6:4),((document.documentElement.lang==="en")?"Frequency · cycles / ":"Frecuencia · ciclos / ")+xName());
 const {l,r,t,bot,xx,yy}=g;fftBox={...g,min,max};text(c,showDb?"dB ref. 1":((document.documentElement.lang==="en")?"Amplitude":"Amplitud"),l,9,C.muted,"left",10);
 c.save();c.beginPath();c.rect(l-1,t-4,r-l+2,bot-t+8);c.clip();
 for(const [key,visible] of Object.entries(visibleByKey)){const points=visible.map(v=>({x:v.f,y:showDb?db(v.amplitude):v.amplitude})),col=C[key]||C.accent,active=key===fft.key;
 if(Object.keys(visibleByKey).length===1&&visible.length<Math.max(120,w/2)){for(const v of points){line(c,xx(v.x),bot,xx(v.x),yy(v.y),col+"90",1.3);dot(c,xx(v.x),yy(v.y),2.4,col);}}
 else trace(c,points,xx,yy,"y",col,active?2:1.5,key==="G"?[6,3]:[]);}
 const current=fft.bins[bin];if(current.f>=min&&current.f<=max){const x=xx(current.f),y=yy(showDb?db(current.amplitude):current.amplitude);line(c,x,t,x,bot,C.white,1,[3,4]);dot(c,x,y,5,C.gold,C.white);}
 c.restore();say("fftSelected","f = "+number(current.f,7)+" · A = "+concise(current.amplitude)+(showDb?" · "+number(db(current.amplitude),2)+" dB":""));
}
function drawWave(){
 const {c,w,h}=cv($("fftWave")),vals=fft.values,prepared=vals.map((v,i)=>(v-(fft.remove?fft.mean:0))*(fft.win==="hann"?.5-.5*Math.cos(2*Math.PI*i/N):1));
 let a=Math.min(...vals,...prepared,0),z=Math.max(...vals,...prepared,0);if(z-a<1e-8){a-=.1;z+=.1;}const g=grid(c,w,h,data.min,data.max,a,z,x=>number(x,2),y=>number(y,2),xName());
 trace(c,vals.map((v,i)=>({x:data.min+i*data.dx,y:v})),g.xx,g.yy,"y",C.F+"88",1.1);trace(c,prepared.map((v,i)=>({x:data.min+i*data.dx,y:v})),g.xx,g.yy,"y",C.accent,1.4);
}
function searchPeaks(choose=false){
 peaks=M.maxima(p,d,axis,data);
 $("curvePeaks").innerHTML=peaks.slice(0,9).map((s,i)=>'<tr><td><button type="button" data-peak="'+i+'">'+number(s.u,7)+'</button></td><td>'+number(s.F,7)+'</td><td>'+concise(s.gap)+'</td></tr>').join("")||((document.documentElement.lang==="en")?"<tr><td colspan=\"3\">No interior maxima detected.</td></tr>":'<tr><td colspan="3">No se detectaron máximos interiores.</td></tr>');
 say("curvePeakNote",peaks.length+((document.documentElement.lang==="en")?" interior maxima detected numerically. This table excludes endpoints and does not certify triple coincidence.":" máximos interiores detectados numéricamente. No se examinan extremos en esta tabla ni se certifica la triple coincidencia."));
 if(choose&&peaks.length)selected(peaks[0].u);
}
function refresh(computePeaks=true,chooseBest=false){
 N=Number($("fftN").value);data=M.sample(p,d,axis,umin,umax,N);
 $("pointRange").max=N;$("phaseP").value=p;$("phaseD").value=d;
 $("umin").value=Number(umin.toFixed(10));$("umax").value=Number(umax.toFixed(10));
 $("umax").max=Math.sqrt(p);$("umin").max=Math.sqrt(p);
 say("baseP",p);say("baseStatus",factorText(p));say("targetN",p-d);say("targetStatus",factorText(p-d));say("domainU","[3, "+number(Math.sqrt(p),5)+"]");
 updateReadout();drawMain();getFFT();
 if(computePeaks)searchPeaks(chooseBest);
}
function setP(v){if(!M.valid(v)){$("phaseError").hidden=false;return;}$("phaseError").hidden=true;$("windowError").hidden=true;p=v;umin=3;umax=Math.sqrt(p);selectedU=clamp(7.1182738,umin,umax);refresh(true,true);}
function setWindow(lo,hi){
 const root=Math.sqrt(p);
 if(Math.abs(hi-root)<1e-8)hi=root;
 if(!Number.isFinite(lo)||!Number.isFinite(hi)||lo<3||hi>root||hi-lo<1e-7){$("windowError").hidden=false;return;}
 $("windowError").hidden=true;umin=lo;umax=hi;selectedU=clamp(selectedU,lo,hi);refresh();
}
function zoomWindow(f){const width=Math.min(Math.sqrt(p)-3,(umax-umin)*f),lo=clamp(selectedU-width/2,3,Math.sqrt(p)-width);setWindow(lo,lo+width);}
function fftZoom(f){const old=spectrumView,current=fft.bins[bin],width=(old[1]-old[0])*f;spectrumView=clampSpectrum(current.f-width/2,current.f+width/2);drawFFT();}
function chooseBin(k){bin=clamp(Math.round(k),0,fft.bins.length-1);if(fft.bins[bin].f<spectrumView[0]||fft.bins[bin].f>spectrumView[1]){const width=spectrumView[1]-spectrumView[0],mid=fft.bins[bin].f;spectrumView=clampSpectrum(mid-width/2,mid+width/2);}drawFFT();}
function download(name,body){const a=document.createElement("a"),url=URL.createObjectURL(new Blob([body],{type:"text/csv;charset=utf-8;"}));a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
$("phaseForm").addEventListener("submit",e=>{e.preventDefault();setP(Number($("phaseP").value));});
$("phaseD").onchange=()=>{d=Number($("phaseD").value);refresh(true,true);};
all("[data-p]").forEach(el=>el.addEventListener("click",()=>setP(Number(el.dataset.p))));
all("[data-axis]").forEach(el=>el.addEventListener("click",()=>{axis=el.dataset.axis;all("[data-axis]").forEach(a=>{a.classList.toggle("active",a===el);a.setAttribute("aria-pressed",String(a===el));});refresh();}));
$("windowForm").addEventListener("submit",e=>{e.preventDefault();setWindow(Number($("umin").value),Number($("umax").value));});
$("phaseFull").onclick=()=>setWindow(3,Math.sqrt(p));$("phaseZoom").onclick=()=>zoomWindow(.5);$("phaseUnzoom").onclick=()=>zoomWindow(2);
$("window35").onclick=()=>setWindow(3,Math.min(5,Math.sqrt(p)));$("window355").onclick=()=>setWindow(3,Math.min(5.5,Math.sqrt(p)));$("windowNear").onclick=()=>setWindow(Math.max(3,Math.sqrt(p)*.8),Math.sqrt(p));
all("[data-series]").forEach(el=>el.addEventListener("change",drawMain));$("showFactors").onchange=drawMain;$("showClocks").onchange=drawMain;
$("pointRange").oninput=e=>selected(M.toU(p,data.min+Number(e.target.value)*data.dx,axis));
$("phasePlot").addEventListener("click",e=>{const b=$("phasePlot").getBoundingClientRect(),a=clamp((e.clientX-b.left-plotBox.l)/(plotBox.r-plotBox.l),0,1);selected(M.toU(p,data.min+a*(data.max-data.min),axis));});
$("fftN").onchange=()=>refresh();for(const id of ["fftSignal","fftWindow","fftDC","fftOverlay"])$(id).onchange=getFFT;
$("fftScale").onchange=drawFFT;$("fftAll").onclick=()=>{spectrumView=[0,fft.nyquist];drawFFT();};
$("fftCenter").onclick=()=>{bin=fft.dominant?.k??0;const f=fft.bins[bin].f,width=Math.max(10*fft.df,f*.5);spectrumView=clampSpectrum(f-width/2,f+width/2);drawFFT();};
$("fftIn").onclick=()=>fftZoom(.5);$("fftOut").onclick=()=>fftZoom(2);
$("fftPlot").addEventListener("click",e=>{const b=$("fftPlot").getBoundingClientRect(),a=clamp((e.clientX-b.left-fftBox.l)/(fftBox.r-fftBox.l),0,1),f=fftBox.min+a*(fftBox.max-fftBox.min);chooseBin(f/fft.df);});
$("fftPeaks").addEventListener("click",e=>{const btn=e.target.closest("[data-bin]");if(btn)chooseBin(Number(btn.dataset.bin));});
$("curvePeaks").addEventListener("click",e=>{const btn=e.target.closest("[data-peak]");if(btn)selected(peaks[Number(btn.dataset.peak)].u);});
$("peakRefresh").onclick=()=>searchPeaks(true);
$("exportCurves").onclick=()=>download("prime-phase-"+p+"-"+axis+".csv",[((document.documentElement.lang==="en")?"P,D,target_N,coordinate,x,u,v,t,F,B,G,S_lower,S_upper,F_minus_B,B_minus_G,w,A,C,corrected_u,corrected_v,F_t_derivative":"P,D,N_objetivo,coordenada,x,u,v,t,F,B,G,S_menor,S_mayor,F_menos_B,B_menos_G,w,A,C,u_corregido,v_corregido,F_derivada_t"),...data.rows.map(q=>[p,d,p-d,axis,q.x,q.u,q.v,q.t,q.F,q.B,q.G,q.slow,q.fast,q.FB,q.BG,q.w,q.A,q.C,q.correctedU,q.correctedV,q.deriv].join(","))].join("\n"));
$("exportFFT").onclick=()=>download("prime-fft-"+p+"-"+fft.key+"-"+axis+".csv",[((document.documentElement.lang==="en")?"P,D,coordinate,signal,window,remove_mean,samples,dx,bin,frequency,amplitude":"P,D,coordenada,senal,ventana,quitar_media,muestras,dx,bin,frecuencia,amplitud"),...fft.bins.map(q=>[p,d,axis,fft.key,fft.win,fft.remove?1:0,N,data.dx,q.k,q.f,q.amplitude].join(","))].join("\n"));
let pending=false;window.addEventListener("resize",()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;drawMain();drawFFT();drawWave();});});
refresh(true,true);
})();
