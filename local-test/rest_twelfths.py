#!/usr/bin/env python3
"""Search systems with 1/4, 1/3 plus a binary or digit remainder in twelfths."""
import argparse
import itertools
import json
import math
import os
import time
from collections import defaultdict
from pathlib import Path
import numpy as np

SCHEMA=1

def prime_flags(M):
    x=np.ones(M+1,dtype=bool);x[:2]=False
    for p in range(2,math.isqrt(M)+1):
        if x[p]:x[p*p::p]=False
    return x

def base(n,cap):
    a=np.array([1],dtype=np.int64)
    for j in range(n):
        for x in (3,4):
            w=x*4**j
            if w>cap:continue
            b=np.zeros(min(cap+1,len(a)+w),dtype=np.int64)
            b[:len(a)]+=a
            b[w:]+=a[:len(b)-w]
            a=b
    return a

def histograms(n,cap,mode,k,A):
    """H[i,s] counts assignments representing s/12 with i nonzero rest digits.
    binary: rest per block in {0,k}; digit: rest in {0,1,...,k}.
    """
    choices=(k,) if mode=="binary" else tuple(range(1,k+1))
    bound=(4*(len(choices)+1))**n
    if bound>np.iinfo(np.int64).max:raise OverflowError("unproved int64 safety: lower blocks or digit-max")
    H=A[None,:].copy()
    for j in range(n):
        shifts=[x*4**j for x in choices if x*4**j<=cap]
        if not shifts:continue
        width=min(cap+1,H.shape[1]+max(shifts))
        T=np.zeros((H.shape[0]+1,width),dtype=np.int64)
        T[:-1,:H.shape[1]]+=H
        for w in shifts:
            count=min(H.shape[1],width-w)
            T[1:,w:w+count]+=H[:,:count]
        H=T
    return H

def self_test():
    n=3
    for mode,k in [("binary",1),("binary",8),("binary",9),("digit",2),("digit",3)]:
        rest=(0,k) if mode=="binary" else tuple(range(k+1))
        block=[(3*a+4*b+r,int(r!=0)) for a,b in itertools.product(range(2),repeat=2) for r in rest]
        cap=sum(max(x[0] for x in block)*4**j for j in range(n))
        H=histograms(n,cap,mode,k,base(n,cap))
        expected=np.zeros((n+1,cap+1),dtype=np.int64)
        for combo in itertools.product(block,repeat=n):
            s=sum(x[0]*4**j for j,x in enumerate(combo))
            expected[sum(x[1] for x in combo),s]+=1
        assert np.array_equal(H,expected),(mode,k)
    return {"brute_force_cases":5,"passed":True}

def evaluate(n,M,mode,k,A,primes):
    P=np.arange(3,M+1,2);flag=primes[P];train=P<=3*M//5
    H=histograms(n,12*M,mode,k,A)
    # When particular systems cannot reach the common maximum, pad with zeros.
    V=np.zeros((len(P),n+1),dtype=np.int64)
    valid=P*12<H.shape[1]
    V[valid,:H.shape[0]]=H[:,12*P[valid]].T
    del H
    R=V.sum(axis=1);train_groups=defaultdict(lambda:[0,0]);all_groups=defaultdict(lambda:[0,0])
    for i,row in enumerate(V):
        key=tuple(int(x) for x in row);p=int(flag[i])
        all_groups[key][p]+=1
        if train[i]:train_groups[key][p]+=1
    ex={key for key,v in train_groups.items() if v[0]==0 and v[1]>=2 and any(key)}
    tp=fp=0
    for i in np.flatnonzero(~train):
        if tuple(V[i]) in ex:
            if flag[i]:tp+=1
            else:fp+=1
    zero=R==0
    eligible=[v for key,v in all_groups.items() if any(key) and v[0]==0]
    return {
        "mode":mode,"k":k,"blocks":n,"max_p":M,"candidates":int(len(P)),"primes":int(flag.sum()),
        "holes":int(zero.sum()),"prime_holes":int((zero&flag).sum()),
        "unique":int((R==1).sum()),"mean_R":float(R.mean()),"max_R":int(R.max()),
        "mean_R_primes":float(R[flag].mean()),"mean_R_composites":float(R[~flag].mean()),
        "signature_classes":len(all_groups),"mixed_classes":sum(bool(v[0] and v[1]) for v in all_groups.values()),
        "prime_only_in_sample":sum(v[1] for v in eligible),
        "prime_only_repeated_in_sample":sum(v[1] for v in eligible if v[1]>=2),
        "train_rule_count":len(ex),"holdout_prime_count":int((flag&~train).sum()),
        "holdout_count":int((~train).sum()),"holdout_tp":tp,"holdout_fp":fp,
        "holdout_precision":tp/(tp+fp) if tp+fp else None,
        "first_holes":P[zero][:30].tolist(),
        "first_prime_holes":P[zero&flag][:30].tolist(),
    }

def atomic(path,obj):
    tmp=path.with_suffix(path.suffix+".tmp")
    tmp.write_text(json.dumps(obj,indent=2,ensure_ascii=False)+"\n",encoding="utf8")
    os.replace(tmp,path)

def common_max(n):
    return 7*(4**n-1)//36

def shortlist(rows,k):
    """Choose without using primality labels: minimize holes then mean R;
    also retain low-redundancy alternatives and baseline arithmetic cases."""
    ordered=sorted(rows,key=lambda x:(x["holes"],x["mean_R"],x["max_R"]))
    efficient=sorted(rows,key=lambda x:(x["mean_R"],x["holes"]))
    selected=[]
    baselines=[x for x in rows if (x["mode"],x["k"]) in
               {("binary",1),("binary",8),("binary",9),("digit",2)}]
    best_digit=[x for x in ordered if x["mode"]=="digit"][:2]
    for x in baselines+best_digit+ordered[:max(1,k//2)]+efficient[:max(1,k//3)]+ordered:
        pair=(x["mode"],x["k"])
        if pair not in selected:selected.append(pair)
        if len(selected)>=k:break
    return [list(x) for x in selected]

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--scan-blocks",type=int,default=9)
    p.add_argument("--binary-max",type=int,default=96)
    p.add_argument("--digit-max",type=int,default=12)
    p.add_argument("--validate-blocks",type=int,default=11)
    p.add_argument("--validate-max-p",type=int,default=200000)
    p.add_argument("--validate-top",type=int,default=12)
    p.add_argument("--output",type=Path,default=Path("results/local"))
    p.add_argument("--revision",default="unknown")
    p.add_argument("--self-test",action="store_true")
    a=p.parse_args()
    if a.self_test:print(json.dumps(self_test(),indent=2));return
    if min(a.scan_blocks,a.validate_blocks)<3 or min(a.binary_max,a.digit_max,a.validate_max_p,a.validate_top)<1:
        p.error("invalid experiment bounds")
    scan_M=common_max(a.scan_blocks);valid_M=min(common_max(a.validate_blocks),a.validate_max_p)
    if scan_M<5 or valid_M<5:p.error("range too small")
    config={"schema":SCHEMA,"scan_blocks":a.scan_blocks,"binary_max":a.binary_max,"digit_max":a.digit_max,
            "validate_blocks":a.validate_blocks,"validate_max_p":valid_M,"validate_top":a.validate_top}
    a.output.mkdir(parents=True,exist_ok=True);path=a.output/"Q11_rest_twelfths.json"
    if path.exists():
        state=json.loads(path.read_text(encoding="utf8"))
        if state["config"]!=config:raise RuntimeError("checkpoint config mismatch")
    else:
        state={"config":config,"self_test":self_test(),"scan":[],"validation":[],"revisions":[]}
    if a.revision not in state["revisions"]:state["revisions"].append(a.revision)
    candidates=[("binary",i) for i in range(1,a.binary_max+1)]+[("digit",i) for i in range(1,a.digit_max+1)]
    for phase,n,M in [("scan",a.scan_blocks,scan_M),("validation",a.validate_blocks,valid_M)]:
        if phase=="validation":
            state.setdefault("shortlist",shortlist(state["scan"],a.validate_top))
            candidates=[tuple(x) for x in state["shortlist"]]
        done={(x["mode"],x["k"]) for x in state[phase]}
        A=base(n,12*M);primes=prime_flags(M)
        for mode,k in candidates:
            if (mode,k) in done:continue
            start=time.monotonic()
            row=evaluate(n,M,mode,k,A,primes);row["seconds"]=time.monotonic()-start
            state[phase].append(row);atomic(path,state)
            print(json.dumps({"phase":phase,**row},ensure_ascii=False),flush=True)
    state["complete"]=True;atomic(path,state)
    print("Done:",path,flush=True)

if __name__=="__main__":main()
