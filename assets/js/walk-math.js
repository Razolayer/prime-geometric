/* Prime Geometric Walk model, retaining the original odd-family recurrence. */
(function(root,factory){
  const api=factory();
  if(typeof module==="object"&&module.exports)module.exports=api;
  else root.WalkMath=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
  "use strict";
  const LIMIT=99999;
  const valid=p=>Number.isSafeInteger(p)&&p>=3&&p<=LIMIT&&p%2===1;
  function state(p,n,B,move="inicio",units=0){
    const y=2*(B-n),x=n*(n+y);
    return {n,B,y,x,d:x-p,move,units};
  }
  const initial=p=>{if(!valid(p))throw new RangeError("P debe ser impar (3–99999)");const B=Math.ceil(Math.sqrt(p));return state(p,B%2?B:B-1,B);};
  const terminal=a=>a.n===1||a.d===0;
  // ceil((n*n+P)/(2*n)), evaluated exactly for the bounded integer domain.
  const crossingB=(p,n)=>Math.floor((n*n+p+2*n-1)/(2*n));
  function walk(p,grouped=false){
    let a=initial(p),out=[a];
    while(!terminal(a)){
      if(a.d>0)a=state(p,a.n-2,a.B,"parabola",1);
      else{
        const j=grouped?Math.floor((-a.d+2*a.n-1)/(2*a.n)):1;
        a=state(p,a.n,a.B+j,"recta",j);
      }
      out.push(a);
    }
    return out;
  }
  function direct(p){
    const initialState=initial(p),out=[];
    let B=initialState.B;
    // Only upper crossing points; n=1 is a terminal boundary, never an attempt to factor by 1.
    for(let n=initialState.n;n>1;n-=2){
      B=crossingB(p,n);
      const a=state(p,n,B,out.length?"familia":"inicio");
      out.push(a);if(a.d===0)return out;
    }
    out.push(state(p,1,B,out.length?"limite":"inicio"));
    return out;
  }
  const result=states=>states[states.length-1].n===1?"primo":"compuesto";
  const evaluated=states=>states.filter(a=>a.n>1).length;
  function model(p){const unit=walk(p),group=walk(p,true),family=direct(p);return {p,unit,group,family,unitMoves:unit.length-1,groupMoves:group.length-1,familyPoints:evaluated(family),verdict:result(unit)};}
  function csv(p,mode,states){return ["P,modalidad,paso,n,B,x,y,error,movimiento,incrementos_originales",...states.map((a,i)=>[p,mode,i,a.n,a.B,a.x,a.y,a.d,a.move,mode==="family"?"":a.units].join(","))].join("\n");}
  return {LIMIT,valid,state,initial,terminal,crossingB,walk,direct,result,evaluated,model,csv};
});
