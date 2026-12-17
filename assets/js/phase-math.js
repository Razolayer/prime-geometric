/* Paper IV: equations and a real radix-2 FFT. Only integer checks certify factors. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.PhaseMath=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
const LIMIT=99999,MIN=11,PI=Math.PI;
const valid=p=>Number.isSafeInteger(p)&&p>=MIN&&p<=LIMIT&&p%2===1;
const validD=d=>[0,2,4].includes(d);
const sin2=x=>Math.sin(x)**2;
function gray(p,u){return sin2(PI*u/2)*sin2(PI*p/u/2);}
function derivative(p,u){const al=PI*p/u/2,be=PI*u/2;return al*Math.sin(2*al)*sin2(be)-be*Math.sin(2*be)*sin2(al);}
function orange(p,u,v,d){
 if(d===0)return {w:0,A:0,C:0,G:1,dError:0};
 const offsets=w=>{const A=2/PI*Math.atan(w/u),C=2/PI*Math.atan(w/v);return {A,C,D:v*A+u*C-A*C};};
 if(!(u>1&&v>1&&d<u+v-1))return {w:NaN,A:NaN,C:NaN,G:NaN,dError:NaN};
 let lo=0,hi=1;while(offsets(hi).D<d)hi*=2;
 for(let i=0;i<60;i++){const mid=(lo+hi)/2;if(offsets(mid).D<d)lo=mid;else hi=mid;}
 const w=(lo+hi)/2,{A,C,D}=offsets(w);
 return {w,A,C,G:1/((1+(w/u)**2)*(1+(w/v)**2)),dError:D-d};
}
function atU(p,u,d){
 const v=p/u,t=Math.log(Math.sqrt(p)/u),a=sin2(PI*u/2),fast=sin2(PI*v/2),F=a*fast,q=(u*u/p)**2,B=a*a/(a+q*(1-a)),al=PI*v/2,be=PI*u/2,
  deriv=al*Math.sin(2*al)*a-be*Math.sin(2*be)*fast;
 const o=orange(p,u,v,d);
 const correctedU=u-o.A,correctedV=v-o.C;
 return {u,v,t,slow:a,fast,F,B,G:o.G,FB:F-B,BG:B-o.G,w:o.w,A:o.A,C:o.C,deriv,correctedU,correctedV,dError:o.dError};
}
function factors(p){const a=[];for(let u=3;u*u<=p;u+=2)if(p%u===0)a.push([u,p/u]);return a;}
const toU=(p,x,axis)=>axis==="u"?x:Math.sqrt(p)*Math.exp(-x);
const toX=(p,u,axis)=>axis==="u"?u:Math.log(Math.sqrt(p)/u);
function sample(p,d,axis,umin,umax,n){
 const min=axis==="u"?umin:toX(p,umax,axis),max=axis==="u"?umax:toX(p,umin,axis),dx=(max-min)/n;
 return {min,max,dx,rows:Array.from({length:n+1},(_,i)=>{const x=min+i*dx;return {x,...atU(p,toU(p,x,axis),d)};})};
}
function transform(values,dx,window="hann",removeMean=true){
 const N=values.length;if(N<2||(N&(N-1))!==0||!(dx>0))throw new RangeError("FFT: N debe ser potencia de dos y dx positivo");
 const re=new Float64Array(N),im=new Float64Array(N),mean=values.reduce((a,b)=>a+b,0)/N;let gain=0;
 for(let i=0;i<N;i++){const w=window==="hann"?0.5-0.5*Math.cos(2*PI*i/N):1;gain+=w;re[i]=(values[i]-(removeMean?mean:0))*w;}
 for(let i=1,j=0;i<N;i++){let bit=N>>1;for(;j&bit;bit>>=1)j^=bit;j^=bit;if(i<j){const tmp=re[i];re[i]=re[j];re[j]=tmp;}}
 for(let size=2;size<=N;size*=2){const half=size/2,step=-2*PI/size;for(let off=0;off<N;off+=size){for(let j=0;j<half;j++){const angle=step*j,cr=Math.cos(angle),ci=Math.sin(angle),k=off+j,l=k+half,tr=cr*re[l]-ci*im[l],ti=cr*im[l]+ci*re[l];re[l]=re[k]-tr;im[l]=im[k]-ti;re[k]+=tr;im[k]+=ti;}}}
 const bins=Array.from({length:N/2+1},(_,k)=>({k,f:k/(N*dx),amplitude:Math.hypot(re[k],im[k])*(k===0||k===N/2?1:2)/gain}));
 const peaks=bins.filter((v,k)=>k>0&&v.amplitude>1e-13&&(k===bins.length-1||v.amplitude>=bins[k+1].amplitude)&&v.amplitude>=bins[k-1].amplitude).sort((a,b)=>b.amplitude-a.amplitude||a.k-b.k);
 const dominant=bins.slice(1).reduce((best,v)=>v.amplitude>1e-13&&(!best||v.amplitude>best.amplitude)?v:best,null);
 return {bins,peaks,dominant,mean,df:1/(N*dx),nyquist:1/(2*dx),gain:gain/N};
}
function maxima(p,d,axis,data){
 const rows=data.rows,out=[];
 for(let i=1;i<rows.length-1;i++){
  if(!(rows[i].F>=rows[i-1].F&&rows[i].F>=rows[i+1].F&&rows[i].F>1e-9))continue;
  let l=rows[i-1].x,r=rows[i+1].x;
  let fl=derivative(p,toU(p,l,axis)),fr=derivative(p,toU(p,r,axis));
  if(fl*fr<=0){for(let j=0;j<50;j++){const mid=(l+r)/2,fm=derivative(p,toU(p,mid,axis));if(fl*fm<=0){r=mid;fr=fm;}else{l=mid;fl=fm;}}}
  else for(let j=0;j<35;j++){const a=l+(r-l)/3,b=r-(r-l)/3;if(gray(p,toU(p,a,axis))<gray(p,toU(p,b,axis)))l=a;else r=b;}
  const x=(l+r)/2,s=atU(p,toU(p,x,axis),d);
  out.push({x,...s,gap:Math.max(s.F,s.B,s.G)-Math.min(s.F,s.B,s.G)});
 }
 return out.sort((a,b)=>a.gap-b.gap);
}
function freqScale(p,umin,axis){return axis==="u"?.5+p/(2*umin*umin):(umin+p/umin)/2;}
return {LIMIT,MIN,valid,validD,gray,orange,atU,factors,toU,toX,sample,transform,maxima,freqScale};
});
