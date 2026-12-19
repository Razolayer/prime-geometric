"""Q04: exhaustive finite repetition counts from digit moments, no q cap."""
import argparse
from collections import defaultdict
from datetime import datetime, timezone
from fractions import Fraction
import json
from math import gcd
from pathlib import Path
import platform
import sys
from time import perf_counter


def factor(n):
    out={}
    p=2
    while p*p<=n:
        while n%p==0:
            out[p]=out.get(p,0)+1
            n//=p
        p=3 if p==2 else p+2
    if n>1:
        out[n]=out.get(n,0)+1
    return out


def merge(a,b):
    out=a.copy()
    for p,e in b.items():
        out[p]=out.get(p,0)+e
    return out


def divisors(f):
    ds=[1]
    for p,e in f.items():
        ds=[d*p**i for i in range(e+1) for d in ds]
    return ds


def stats(b,l):
    u=s=0
    for j in range(l):
        d=b&3
        b>>=2
        u+=d
        s+=(2*j+1)*d
    assert b==0
    return u,s


def signature(b,l):
    return "".join(str((b>>(2*j))&3) for j in range(l-1,-1,-1))


def period(sig):
    l=len(sig)
    return next(p for p in range(1,l+1)
                if l%p==0 and sig[:p]*(l//p)==sig)


def moment_bound(l,u):
    f,r=divmod(u,3)
    smin=3*f*f+(2*f+1)*r
    return l*u-smin


def feasible(l,u,a):
    return abs(a)<=moment_bound(l,u) and (a+(l-1)*u)%2==0


def record(b,l,u,s,q,D):
    sig=signature(b,l)
    return {"block":sig,"B":str(b),"U":u,"S":s,"A":s-l*u,
            "period":period(sig),"q":str(q),"columns":None if q=="all" else str(l*q),
            "position":str(Fraction(b,D))}


def scan(l):
    start=perf_counter()
    D=4**l-1
    C=3*l*l
    factors=merge(factor(2**l-1),factor(2**l+1))
    assert D==product_factors(factors)
    h=gcd(D*l,C)
    modulus=C//h
    inv=pow(D*l//h,-1,modulus) if modulus>1 else 0
    universals=[]
    hits=[]
    q_evaluations=moment_candidates=blocks_checked=0
    # A=0, independent of q.
    for u in range(3*l+1):
        n=D*l*u
        if n%C or not feasible(l,u,0):
            continue
        b=n//C
        blocks_checked+=1
        if stats(b,l)==(u,l*u):
            universals.append(record(b,l,u,l*u,"all",D))
    # A>0; A<0 follows by exact digit complement.
    for a in range(1,3*(l*l//4)+1):
        targets=defaultdict(list)
        for u in range(3*l+1):
            if feasible(l,u,a):
                targets[u%modulus].append(u)
        if not targets:
            continue
        for q in divisors(merge(factors,factor(a))):
            q_evaluations+=1
            t=D*a//q
            if t%h:
                continue
            ures=(-t//h*inv)%modulus if modulus>1 else 0
            for u in targets.get(ures,()):
                moment_candidates+=1
                numerator=D*l*u+t
                assert numerator%C==0
                b=numerator//C
                if not 0<=b<=D:
                    continue
                blocks_checked+=1
                if stats(b,l)!=(u,l*u+a):
                    continue
                # Verify equation, then deduce and verify complementary root.
                assert D*(l*u+a+l*(q-1)*u)==C*q*b
                hits.append(record(b,l,u,l*u+a,q,D))
                cb,cu,cs=D-b,3*l-u,C-(l*u+a)
                assert stats(cb,l)==(cu,cs)
                assert D*(cs+l*(q-1)*cu)==C*q*cb
                hits.append(record(cb,l,cu,cs,q,D))
    hits.sort(key=lambda z:(int(z["q"]),int(z["B"])))
    assert len({z["B"] for z in hits})==len(hits) # each non-universal block has unique q
    return {"l":l,"D":str(D),"D_factors":factors,"q_divisors_visited":q_evaluations,
            "moment_candidates":moment_candidates,"blocks_checked":blocks_checked,
            "all_q":universals,"finite_hits":hits,
            "primitive_finite_hits":sum(z["period"]==l for z in hits),
            "elapsed_s":perf_counter()-start}


def product_factors(f):
    n=1
    for p,e in f.items():
        n*=p**e
    return n


def brute(l):
    D=4**l-1
    C=3*l*l
    hits=set()
    allq=set()
    for b in range(D+1):
        u,s=stats(b,l)
        num=D*(s-l*u)
        den=C*b-D*l*u
        if den==0:
            if num==0: allq.add(b)
        else:
            q,rem=divmod(num,den)
            if rem==0 and q>0: hits.add((b,q))
    return hits,allq


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--max-l",type=int,default=40)
    p.add_argument("--min-l",type=int,default=1)
    p.add_argument("--output",type=Path,default=Path(__file__).parent/"results")
    p.add_argument("--revision",default="unknown")
    args=p.parse_args()
    if not 1<=args.min_l<=args.max_l<=40:
        p.error("require 1 <= min-l <= max-l <=40")
    start=perf_counter()
    rows=[]
    audits=[]
    for l in range(args.min_l,args.max_l+1):
        row=scan(l)
        rows.append(row)
        if l<=8:
            h,u=brute(l)
            assert h=={(int(z["B"]),int(z["q"])) for z in row["finite_hits"]}
            assert u=={int(z["B"]) for z in row["all_q"]}
            audits.append({"l":l,"mode":"all blocks","status":"pass"})
        if l==21:
            from cycle21 import search
            old,univ,_=search(4096)
            assert {(int(z["B"]),int(z["q"])) for z in row["finite_hits"] if int(z["q"])<=4096}=={(z["B"],z["q"]) for z in old}
            assert {int(z["B"]) for z in row["all_q"]}=={z["B"] for z in univ}
            audits.append({"l":l,"mode":"Q03 independent grid search q<=4096","status":"pass"})
        prim=[z for z in row["finite_hits"] if z["period"]==l]
        print(f"l={l:2} checked={row['blocks_checked']:9} universal={len(row['all_q']):3} finite={len(row['finite_hits']):4} primitive={len(prim):4} q_max={max((int(z['q']) for z in prim),default=0)}",flush=True)
        if l==21:
            for z in prim:
                print(f"  q={z['q']} U={z['U']} S={z['S']} block={z['block']}")
    elapsed=perf_counter()-start
    result={"task":"Q04","status":"pass","utc":datetime.now(timezone.utc).isoformat(),
            "revision_before":args.revision,"system":platform.system(),"python":platform.python_version(),
            "worker_processes":1,"command":"python moment_cycles.py "+" ".join(sys.argv[1:]),
            "min_l":args.min_l,"max_l":args.max_l,"q_limit":None,
            "audits":audits,"rows":rows,"elapsed_s_total":elapsed}
    args.output.mkdir(parents=True,exist_ok=True)
    (args.output/"Q04.json").write_text(json.dumps(result,indent=2)+"\n",encoding="utf-8")
    print(f"PASS; elapsed {elapsed:.4f}s")
if __name__=="__main__":
    main()
