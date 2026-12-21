#!/usr/bin/env python3
"""Exact unique-address automaton + resumable modular sieve and PRP search."""
import argparse
import json
import math
import multiprocessing as mp
import os
import time
from collections import defaultdict
from pathlib import Path

# P_i(n)=(a*4**(n-2)+b)/den. n >= 4.
FORMS = [(7,-7,3),(8,1,3),(8,7,3),(16,-7,3),(17,1,3),(17,7,3),(8,-3,1)]
DIGITS = {0:1,1:1,8:1,9:2,10:1,17:1,18:1}
START = (1,0,0,0,0,0,0)
SCHEMA = 1

def value(f,n):
    a,b,d=FORMS[f]
    return (a*(1 << (2*n-4))+b)//d

def transition(v,d):
    w=[0]*7
    for c,count in enumerate(v):
        if count:
            for x,mult in DIGITS.items():
                if (c+x)%4==d:
                    i=(c+x)//4
                    w[i]=min(2,w[i]+count*mult)
    return tuple(w)

def unique(p,n):
    v=START; x=12*p
    for _ in range(n):
        v=transition(v,x%4);x//=4
    return x<7 and v[x]==1

def verify_automaton(limit=100):
    """Counts all odd positive uniques; includes 1, excludes it in report.
    A closed 23-state transition matrix from n=4 proves the count by
    Cayley-Hamilton: 23 consecutive zero first-differences imply all zero.
    Each candidate word is checked separately; repeated-digit transition
    stabilization can be examined in the accompanying note.
    """
    states={(START,0):1}; closure=None
    for n in range(1,max(27,limit)+1):
        nxt=defaultdict(int)
        digits=[0] if n==1 else [1,3] if n==2 else range(4)
        for (v,r),count in states.items():
            for d in digits:
                w=transition(v,d)
                if any(w):nxt[w,(r+d)%3]+=count
        states=nxt
        if n==4:
            closure=set(states);assert len(closure)==23
        if n>=4:
            assert set(states)==closure
            total=sum(count for (v,r),count in states.items()
                      for c,m in enumerate(v) if m==1 and (r+c)%3==0)
            assert total==8 and unique(1,n)
            assert len({value(f,n) for f in range(7)})==7
            assert all(unique(value(f,n),n) for f in range(7))
    # All candidate words 12P are prefix + one repeated digit + suffix + carry.
    # The prefix state reaches a fixed point after <=1 insertion.
    patterns=[([0,1,2],3,[2],1),([0,1,0,0],0,[],2),
              ([0,3,1,0],0,[],2),([0,1,2,3],3,[],3),
              ([0,1,0],0,[1],4),([0,3,1],0,[1],4),
              ([0,3,1,3],3,[],5)]
    for f,(pre,d,suf,c) in enumerate(patterns):
        v=START
        for x in pre:v=transition(v,x)
        v1=transition(v,d)
        assert transition(v1,d)==v1
        for k in (0,1):
            digits=pre+[d]*k+suf
            assert sum(x*4**i for i,x in enumerate(digits))+c*4**len(digits)==12*value(f,4+k)
            w=v if k==0 else v1
            for x in suf:w=transition(w,x)
            assert w[c]==1
    return {"checked_through_n":max(27,limit),"closed_states":23,
            "odd_uniques_including_one":8,"odd_uniques_excluding_one":7,
            "candidate_word_loops_verified":True}

def primes_to(n):
    if n<2:return []
    a=bytearray(b"\x01")*(n+1);a[:2]=b"\x00\x00"
    for p in range(2,math.isqrt(n)+1):
        if a[p]:a[p*p::p]=bytes((n-p*p)//p+1)
    return [i for i in range(2,n+1) if a[i]]

def factors(x,small):
    out=[]
    for p in small:
        if p*p>x:break
        if x%p==0:
            out.append(p)
            while x%p==0:x//=p
    if x>1:out.append(x)
    return out

def order4(q,small):
    order=q-1
    for p in factors(order,small):
        while order%p==0 and pow(4,order//p,q)==1:order//=p
    return order

def logs4(q,order,targets):
    """Shared baby steps, giant steps for all targets; exact discrete logs."""
    m=math.isqrt(order)+1
    baby={};v=1
    for j in range(m):
        baby.setdefault(v,j);v=v*4%q
    inv=pow(pow(4,m,q),-1,q)
    result={}
    for y in set(targets):
        if y==0 or pow(y,order,q)!=1:continue
        z=y
        for i in range(m+1):
            if z in baby:
                e=i*m+baby[z]
                if e<order:result[y]=e;break
            z=z*inv%q
    return result

def masks_for(max_n,bound):
    """masks[f][n]=1 if not excluded by a proved factor/necessary condition."""
    masks=[bytearray(b"\x01")*(max_n+1) for _ in FORMS]
    for m in masks:m[:4]=bytes(min(4,len(m)))
    masks[0]=bytearray(max_n+1)  # S1 always multiple of 7 for n>=4
    small_cut=4
    while min(value(f,small_cut) for f in range(1,7))<=bound:small_cut+=1
    # Family S2=(2^(2n-1)+1)/3, composite exponent => composite.
    exponent_prime=bytearray(2*max_n)
    for p in primes_to(2*max_n-1):exponent_prime[p]=1
    for n in range(4,max_n+1):
        if not exponent_prime[2*n-1]:masks[1][n]=0
    # Small indices protected from the prime-equals-factor exception.
    for q in (3,):
        for f in range(1,7):
            # 4 ≡ 1 mod 3; recurrence is translation by 3 or other constant.
            # Mod 3, f(n+1)=4*f(n)-(3*b/den).
            a,b,den=FORMS[f];step=-3*b//den
            for r in range(3):
                n0=small_cut+r
                if n0<=max_n and (value(f,4)+step*(n0-4))%q==0:
                    masks[f][n0::3]=bytes((max_n-n0)//3+1)
    small=primes_to(math.isqrt(bound)+1)
    for q in primes_to(bound):
        if q<=3:continue
        targets={}
        for f in range(1,7):
            a,b,d=FORMS[f]
            if a%q:
                y=(-b*pow(a,-1,q))%q
                if y:targets.setdefault(y,[]).append(f)
        if not targets:continue
        order=order4(q,small)
        for y,e in logs4(q,order,targets).items():
            r=(e+2)%order
            start=small_cut+(r-small_cut)%order
            if start<=max_n:
                zeros=bytes((max_n-start)//order+1)
                for f in targets[y]:masks[f][start::order]=zeros
    return masks,small_cut

def self_test():
    proof=verify_automaton(100)
    masks,cut=masks_for(1000,1000)
    primes=primes_to(1000)
    es=set(primes_to(1999))
    for n in range(4,1001):
        for f in range(1,7):
            p=value(f,n)
            expected=not(f==1 and 2*n-1 not in es)
            if n>=cut:expected=expected and not any(p%q==0 for q in primes)
            assert bool(masks[f][n])==expected,(n,f)
    return proof

MASKS=None; ROUNDS=0; BACKEND=None
def init_worker(masks,rounds,backend):
    global MASKS,ROUNDS,BACKEND
    MASKS=masks;ROUNDS=rounds;BACKEND=backend

def work(bounds):
    lo,hi=bounds
    if BACKEND=="gmpy2":
        import gmpy2
        test=lambda x:int(gmpy2.is_probab_prime(x,ROUNDS))
    else:
        import sympy
        test=lambda x: (2 if x < 2**64 else 1) if sympy.isprime(x) else 0
    hits=[]; tested=[0]*7; rejected=[0]*7
    t=time.monotonic()
    for n in range(lo,hi+1):
        for f in range(7):
            if not MASKS[f][n]:
                rejected[f]+=1;continue
            x=value(f,n);tested[f]+=1
            status=test(x)
            if status:
                hits.append({"family":f+1,"n":n,"bits":x.bit_length(),
                             "status":"prime" if status==2 else "probable_prime",
                             "backend_status":status,
                             **({"decimal":str(x)} if x.bit_length()<=256 else {})})
    return {"lo":lo,"hi":hi,"tested":tested,"rejected":rejected,
            "hits":hits,"worker_seconds":time.monotonic()-t}

def atomic(path,data):
    tmp=path.with_suffix(path.suffix+".tmp")
    tmp.write_text(json.dumps(data,indent=2,ensure_ascii=False)+"\n",encoding="utf8")
    os.replace(tmp,path)

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--max-n",type=int,default=1000000)
    p.add_argument("--sieve-bound",type=int,default=200000)
    p.add_argument("--workers",type=int,default=0)
    p.add_argument("--chunk",type=int,default=16)
    p.add_argument("--hours",type=float,default=24)
    p.add_argument("--rounds",type=int,default=25)
    p.add_argument("--backend",choices=["gmpy2","sympy"],default="gmpy2")
    p.add_argument("--output",type=Path,default=Path("results/local"))
    p.add_argument("--revision",default="unknown")
    p.add_argument("--self-test",action="store_true")
    a=p.parse_args()
    if a.self_test:
        print(json.dumps(self_test(),indent=2));return
    if a.max_n<4 or a.sieve_bound<3 or a.chunk<1 or a.hours<=0 or a.rounds<1:
        p.error("invalid search bounds")
    if a.backend=="gmpy2":
        import gmpy2
        if not hasattr(gmpy2,"is_probab_prime"):raise RuntimeError("gmpy2.is_probab_prime required")
        version=gmpy2.version()
    else:
        import sympy
        version=sympy.__version__
    a.output.mkdir(parents=True,exist_ok=True)
    path=a.output/"Q10_seven_families.json"
    config={"schema":SCHEMA,"sieve_bound":a.sieve_bound,"rounds":a.rounds,
            "backend":a.backend,"backend_version":version}
    if path.exists():
        state=json.loads(path.read_text(encoding="utf8"))
        if state["config"]!=config:raise RuntimeError("checkpoint configuration mismatch; use a separate output")
    else:
        state={"config":config,"frontier":3,"tested":[0]*7,"rejected":[0]*7,
               "hits":[],"worker_seconds":0.0,"proof":self_test(),"sessions":[]}
    if state["frontier"]>=a.max_n:
        print("Already complete:",state["frontier"]);return
    start=time.monotonic();deadline=start+a.hours*3600
    print("Building exact sieve...",flush=True)
    masks,cut=masks_for(a.max_n,a.sieve_bound)
    masks=[bytes(x) for x in masks]
    workers=a.workers or (os.cpu_count() or 1)
    print(f"frontier={state['frontier']} target={a.max_n} workers={workers} small_cut={cut}",flush=True)
    session={"revision":a.revision,"max_n":a.max_n,"workers":workers,"hours":a.hours,
             "start_frontier":state["frontier"],"sieve_seconds":time.monotonic()-start}
    state["sessions"].append(session)
    atomic(path,state)
    pool=mp.Pool(workers,initializer=init_worker,initargs=(masks,a.rounds,a.backend))
    pending={};next_submit=state["frontier"]+1
    def fill():
        nonlocal next_submit
        while len(pending)<workers*2 and next_submit<=a.max_n and time.monotonic()<deadline:
            hi=min(a.max_n,next_submit+a.chunk-1)
            pending[next_submit]=pool.apply_async(work,((next_submit,hi),))
            next_submit=hi+1
    try:
        fill()
        last_save=time.monotonic()
        while pending and time.monotonic()<deadline:
            lo=state["frontier"]+1
            job=pending[lo]
            if not job.ready():
                time.sleep(.1);continue
            result=job.get();del pending[lo]
            state["frontier"]=result["hi"]
            for key in ("tested","rejected"):
                state[key]=[x+y for x,y in zip(state[key],result[key])]
            state["hits"].extend(result["hits"])
            state["worker_seconds"]+=result["worker_seconds"]
            if result["hits"] or time.monotonic()-last_save>=15:
                session["end_frontier"]=state["frontier"]
                session["elapsed_seconds"]=time.monotonic()-start
                atomic(path,state);last_save=time.monotonic()
                print(f"n={state['frontier']} tested={sum(state['tested'])} hits={len(state['hits'])}",flush=True)
            fill()
    except KeyboardInterrupt:
        print("Interrupted; saving contiguous frontier",flush=True)
    finally:
        pool.terminate();pool.join()
        session["end_frontier"]=state["frontier"]
        session["elapsed_seconds"]=time.monotonic()-start
        session["complete"]=state["frontier"]>=a.max_n
        atomic(path,state)
        print(json.dumps({"frontier":state["frontier"],"tested":state["tested"],
                          "rejected":state["rejected"],"hits":len(state["hits"]),
                          "complete":session["complete"],"output":str(path)}),flush=True)

if __name__=="__main__":
    mp.freeze_support()
    main()
