/* Paper III: spectral wheel reconstruction on an exact local band.
   Clock combs form the mask; IFFT synthesizes it, FFT recovers its tones.
   This is a spectral representation of a sieve, not independent primality inference. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.SpectralMath=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
const PRIMES=[3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101];
const BANDS=PRIMES.slice(0,-1);
const mod=(x,m)=>((x%m)+m)%m;
const nextPow2=n=>{let N=1;while(N<n)N*=2;return N;};
function fft(re0,im0,inverse=false){
 const n=re0.length;if(n!==im0.length||n<1||(n&(n-1))!==0)throw new RangeError("FFT: longitud potencia de dos");
 const re=Float64Array.from(re0),im=Float64Array.from(im0);
 for(let i=1,j=0;i<n;i++){let bit=n>>1;for(;j&bit;bit>>=1)j^=bit;j^=bit;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]];}}
 for(let m=2;m<=n;m*=2){const half=m/2,step=(inverse?2:-2)*Math.PI/m;
  for(let off=0;off<n;off+=m)for(let j=0;j<half;j++){
   const a=step*j,c=Math.cos(a),s=Math.sin(a),k=off+j,l=k+half,tr=c*re[l]-s*im[l],ti=c*im[l]+s*re[l];
   re[l]=re[k]-tr;im[l]=im[k]-ti;re[k]+=tr;im[k]+=ti;
  }
 }
 if(inverse)for(let i=0;i<n;i++){re[i]/=n;im[i]/=n;}
 return {re,im};
}
function smallestDivisor(p){
 if(p<2)return 1;if(p%2===0)return p===2?null:2;
 for(let b=3;b*b<=p;b+=2)if(p%b===0)return b;
 return null;
}
function naturalBand(last){
 const i=BANDS.indexOf(last);if(i<0)throw new RangeError("Reloj de banda fuera del dominio");
 const next=PRIMES[i+1],lower=last*last,upper=next*next,k0=(lower-1)/2,count=(upper-lower)/2;
 return {last,next,lower,upper,k0,count,f0:lower/2,f1:upper/2,eligible:PRIMES.slice(0,i+1)};
}
function bandFor(p){return BANDS.find(b=>{const a=naturalBand(b);return p>=a.lower&&p<a.upper;})??null;}
function model(last,selected){
 const band=naturalBand(last),selectedClocks=band.eligible.filter(b=>selected.includes(b)),size=nextPow2(band.count),mask=new Float64Array(size),zeros=new Float64Array(size);
 mask.fill(1,0,band.count);
 const blockers=Array.from({length:band.count},()=>[]);
 const combs=selectedClocks.map(b=>{
  // P=2(k0+j)+1. The rejected bin satisfies k0+j ≡ (b−1)/2 mod b.
  const first=mod((b-1)/2-band.k0,b),blocked=[];
  for(let j=first;j<band.count;j+=b){mask[j]=0;blockers[j].push(b);blocked.push(j);}
  return {b,first,blocked};
 });
 const signal=fft(mask,zeros,true),recover=fft(signal.re,signal.im,false);
 const bins=Array.from({length:band.count},(_,j)=>{
  const p=band.lower+2*j,divisor=smallestDivisor(p),amplitude=Math.hypot(recover.re[j],recover.im[j]);
  return {j,p,f:p/2,allowed:mask[j]===1,prime:divisor===null,divisor,blockers:blockers[j],amplitude};
 });
 let maxError=0;for(let i=0;i<size;i++)maxError=Math.max(maxError,Math.abs(recover.re[i]-mask[i]),Math.abs(recover.im[i]));
 const missing=band.eligible.filter(b=>!selectedClocks.includes(b)),firstMissing=missing[0]??band.next,coverage=missing.length===0,
  survivors=bins.filter(b=>b.allowed),primes=survivors.filter(b=>b.prime),falsePositives=survivors.filter(b=>!b.prime);
 return {...band,size,selected:selectedClocks,mask,signal,recover,bins,combs,maxError,missing,firstMissing,horizon:firstMissing**2,coverage,survivors,primes,falsePositives};
}
function csv(m){
 const header="banda_inferior,banda_superior_exclusiva,relojes,P,frecuencia,bin,amplitud_fft,sobrevive,primo_verificado,primer_divisor,relojes_que_bloquean";
 return [header,...m.bins.map(b=>[m.lower,m.upper,m.selected.join(";"),b.p,b.f,b.j,b.amplitude,b.allowed?1:0,b.prime?1:0,b.divisor??"",b.blockers.join(";")].join(","))].join("\n");
}
return {PRIMES,BANDS,mod,fft,smallestDivisor,naturalBand,bandFor,model,csv};
});
