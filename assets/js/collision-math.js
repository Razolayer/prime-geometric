/* Arithmetic model of Paper I; integer inputs within a deliberately bounded educational domain. */
(function(root,factory){
  const api=factory();
  if(typeof module==="object"&&module.exports) module.exports=api; else root.CollisionMath=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  "use strict";
  const LIMIT=1_000_000;
  function valid(n){return Number.isSafeInteger(n)&&n>=2&&n<=LIMIT;}
  function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;}
  function frac(n,d=1){const g=gcd(n,d)||1;return {n:n/g,d:d/g,value:n/d};}
  function fmt(q){return q.d===1?String(q.n):q.n+"/"+q.d;}
  function candidates(p,odd){if(!valid(p))throw new RangeError("Entero fuera del rango");const step=odd&&p%2===1?2:1,limit=Math.floor(Math.sqrt(p)),out=[];for(let b=1;b<=limit;b+=step)out.push(b);return out;}
  function inspect(p,b,odd){if(!valid(p)||!Number.isInteger(b)||b<1||b>Math.floor(Math.sqrt(p)))throw new RangeError("Candidato fuera del rango");
    const c=frac(p,b),step=odd&&p%2===1?2:1,base=1;const nearest=Math.max(1,base+step*Math.round((c.value-base)/step));
    const rem=p%b,hit=rem===0&&(!odd||p%2===0||b%2===1&&c.n%2===1);
    return {b,c,nearest,rem,hit,nontrivial:hit&&b>1,distance:frac(Math.abs(p-nearest*b),b),B:frac(b*b+p,2*b),h:frac(p-b*b,2*b),r:-2*b};
  }
  function pairs(p){return candidates(p,false).filter(b=>p%b===0).map(b=>inspect(p,b,false));}
  function inView(b,c,view){return view==="fermat"?{x:(b+c)/2,y:(c-b)/2}:{x:b,y:c};}
  function csv(p,odd){const head="P,b,c_exacto,resto,cercano,distancia_exacta,B_exacto,h_exacto,colision,no_trivial";return [head,...candidates(p,odd).map(b=>{const a=inspect(p,b,odd);return [p,b,fmt(a.c),a.rem,a.nearest,fmt(a.distance),fmt(a.B),fmt(a.h),Number(a.hit),Number(a.nontrivial)].join(",");})].join("\n");}
  return {LIMIT,valid,gcd,frac,fmt,candidates,inspect,pairs,inView,csv};
});
