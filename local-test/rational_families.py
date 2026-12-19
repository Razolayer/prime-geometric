"""Q06: exact integer-center families, symbolic impacts, and branch exclusion."""
import argparse
from collections import Counter
from concurrent.futures import ProcessPoolExecutor
from datetime import datetime, timezone
from fractions import Fraction
from math import gcd
import json
import platform
from pathlib import Path
from time import perf_counter

from small_offsets import stats, signature, primitive, scan

def order4(d):
    t, x = 1, 4 % d
    while x != 1:
        t += 1
        x = x * 4 % d
    return t

def v3(n):
    v = 0
    while n % 3 == 0:
        n //= 3
        v += 1
    return v

def tail_size(d, radius):
    h, w = 0, 1
    while w <= d * (radius + 1):
        h += 1
        w *= 4
    return h, w

def make_hit(a,d,t,r,e,A,delta_u,delta_s,h,counts):
    l = t*r
    if e == 0:
        if A != 0:
            counts["sign_or_zero_rejected"] += 1
            return None
        num, den, qtype = 0, 1, "all"
    else:
        if A*e <= 0:
            counts["sign_or_zero_rejected"] += 1
            return None
        f = Fraction(A,3*l*l*e)
        num, den = f.numerator, f.denominator
        if den % 2 == 0:
            counts["two_adic_rejected"] += 1
            return None
        if v3(den) > 1+v3(l):
            counts["three_adic_rejected"] += 1
            return None
        counts["modular_tests"] += 1
        if pow(4,l,den) != 1 % den:
            counts["modular_rejected"] += 1
            return None
        qtype = "finite"
    if d==3 and e==0:
        counts["uniform_hits_half"] += 1
        return None
    # A long unmodified prefix proves primitivity for nonzero e.
    if e == 0:
        p = t
    elif l-h >= l//2+t:
        p = l
    else:
        b = a*(4**l-1)//d+e
        p = primitive(signature(b,l))
    counts["hits_half"] += 1
    return dict(a=a,d=d,t=t,r=r,l=l,e=e,A=A,delta_U=delta_u,
                delta_S=delta_s,period=p,q_type=qtype,q_num=num,q_den=den)

def family_job(job):
    d, radius, rmax, balanced_only = job
    t = order4(d)
    h,w = tail_size(d,radius)
    first = max(1,(h+t-1)//t)
    D0 = 4**t-1
    inv = pow(d,-1,w)
    counts=Counter()
    hits=[]
    families=[]
    numerators = [(d-1)//2] if balanced_only else range(1,d//2+1)
    for a in numerators:
        if gcd(a,d)!=1:
            continue
        b0=a*D0//d
        u,s=stats(b0)
        A0=s-t*u
        imbalance=3*t*a-d*u
        predicted = d % 3 == 0 and d == 3*t and a == (d-1)//2
        assert (imbalance==0)==predicted,(a,d,t,u)
        if balanced_only:
            assert imbalance==0
        counts["cores_half"]+=1
        counts["balanced_cores_half"]+=imbalance==0
        counts["candidate_pairs_half"]+=(2*radius+1)*rmax
        # Small lengths: the suffix may not contain every possible carry.
        for r in range(1,min(first,rmax+1)):
            l=t*r; D=4**l-1; B=a*D//d
            ub,sb=stats(B)
            assert ub==r*u and sb-l*ub==r*A0
            for e in range(-radius,radius+1):
                if not 0<=B+e<=D:
                    counts["digit_or_boundary_rejected"]+=1; continue
                U,S=stats(B+e)
                if d*U!=3*l*a:
                    counts["digit_or_boundary_rejected"]+=1; continue
                counts["moment_compatible"]+=1
                hit=make_hit(a,d,t,r,e,S-l*U,U-ub,S-sb,h,counts)
                if hit is not None: hits.append(hit)
        nlong=max(0,rmax-first+1)
        if not nlong: continue
        # For l>=h, d*B=a*(4**l-1) = -a (mod 4**h).
        tail=(-a*inv)%w
        assert radius<=tail<=w-1-radius,(a,d,h,tail)
        ut,st=stats(tail)
        for e in range(-radius,radius+1):
            ue,se=stats(tail+e)
            du,ds=ue-ut,se-st
            if imbalance:
                r,rem=divmod(d*du,imbalance)
                if rem or not first<=r<=rmax:
                    counts["digit_or_boundary_rejected"]+=nlong
                    counts["whole_offset_families_excluded"]+=1
                    continue
                reps=range(r,r+1)
                counts["digit_or_boundary_rejected"]+=nlong-1
                counts["singleton_offset_families"]+=1
            elif du:
                counts["digit_or_boundary_rejected"]+=nlong
                counts["whole_offset_families_excluded"]+=1
                continue
            else:
                reps=range(first,rmax+1)
                counts["free_offset_families"]+=1
                families.append(dict(a=a,d=d,t=t,e=e,A0=A0,delta_S=ds,
                                     first_r=first,last_r=rmax))
            counts["moment_compatible"]+=len(reps)
            if d==3 and e==0:
                assert A0==ds==du==0
                counts["uniform_hits_half"]+=len(reps)
                continue
            for r in reps:
                A=r*A0+ds-t*r*du
                hit=make_hit(a,d,t,r,e,A,du,ds,h,counts)
                if hit is not None: hits.append(hit)
    assert counts["candidate_pairs_half"]==counts["digit_or_boundary_rejected"]+counts["moment_compatible"]
    assert counts["moment_compatible"]==sum(counts[x] for x in
        ["sign_or_zero_rejected","two_adic_rejected","three_adic_rejected","modular_rejected","hits_half","uniform_hits_half"])
    return dict(d=d,t=t,counts=dict(counts),families=families,hits=hits)

def qvalue(z):
    if z["q_type"]=="all": return "all"
    return str((4**z["l"]-1)*z["q_num"]//z["q_den"])

def eligible(d,t,l,e,dmax,kmax,rmax,R):
    return d>1 and d%2==1 and l%t==0 and l//t<=rmax and abs(e)<=R and (
        d<=dmax or d==3*t and d<=3**kmax and d==3**v3(d))

def key(z):
    return z["l"],z["a"],z["d"],z["e"]

def ref_key(l,z):
    f=Fraction(z["U"],3*l)
    a,d=f.numerator,f.denominator
    e=Fraction(z["offset"])
    if not 0<2*a<d or d%2==0 or e.denominator!=1: return None
    return l,a,d,int(e)

def audit_q05(hits,ref,dmax,kmax,rmax,R):
    found={key(z):z for z in hits}
    data=json.loads(ref.read_text(encoding="utf-8"))
    assert data["status"]=="pass"
    report=[]
    for profile in data["profiles"]:
        limit=profile["max_l"]; radius=min(R,profile["radius"])
        expected={}
        for filename in profile["details"]:
            detail=json.loads((ref.parent/filename).read_text(encoding="utf-8"))
            for row in detail["nonuniform_hits"]:
                l=row["l"]
                for z in row["hits"]:
                    k=ref_key(l,z)
                    if k is None: continue
                    _,a,d,e=k;t=order4(d)
                    if not eligible(d,t,l,e,dmax,kmax,rmax,radius): continue
                    if d>dmax and a!=(d-1)//2: continue
                    expected[k]=(str(z["q"]),z["period"],z["A"])
        got={k:(qvalue(z),z["period"],z["A"]) for k,z in found.items()
             if k[0]<=limit and abs(k[3])<=radius and z["period"]>1}
        assert got==expected,(profile["profile"],set(got)^set(expected),
                              [k for k in got.keys()&expected.keys() if got[k]!=expected[k]])
        report.append(dict(profile=profile["profile"],matched_half=len(got),max_l=limit,radius=radius))
    return report

def selftest():
    # Compare with Q05's independent address/window parametrization.
    R=64; dmax=63; rmax=40
    hits=[z for d in range(3,dmax+1,2) for z in family_job((d,R,rmax,False))["hits"]]
    got={key(z):(qvalue(z),z["period"],z["A"]) for z in hits if z["l"]<=40}
    expected={}
    for l in range(1,41):
        for z in scan((l,R))["hits"]:
            k=ref_key(l,z)
            if k is not None and k[2]<=dmax and z["period"]>1:
                expected[k]=(z["q"],z["period"],z["A"])
    assert got==expected,(set(got)^set(expected))
    # Record from Q05: verify symbolic moments and quotient independently.
    z=next(z for z in family_job((27,64,410,True))["hits"] if z["r"]==410 and z["e"]==39)
    assert (z["A"],z["period"],z["q_num"],z["q_den"])==(8208,3690,76,14750775)
    D=4**3690-1; b=13*D//27+39
    assert stats(b)==(5330,19675908)
    assert (D*z["q_num"])%z["q_den"]==0
    return {"Q05_window_lengths":40,"matched_half":len(got),"record_l3690":"pass"}

def run_profile(name,dmax,kmax,rmax,R,workers,ref,out):
    start=perf_counter()
    jobs=[(d,R,rmax,False) for d in range(3,dmax+1,2)]
    jobs += [(3**k,R,rmax,True) for k in range(1,kmax+1) if 3**k>dmax]
    # Big families start first for process load balance.
    jobs.sort(key=lambda j:(j[0]==3**v3(j[0]),j[0]),reverse=True)
    counts=Counter();hits=[];families=[];rows=[]
    def consume(results):
        for i,row in enumerate(results,1):
            counts.update(row["counts"])
            hits.extend(row.pop("hits"));families.extend(row.pop("families"))
            rows.append(row)
            if i%32==0 or i==len(jobs):
                print(f"{name}: {i}/{len(jobs)} denominators; {len(hits)} hits (half); {perf_counter()-start:.2f}s",flush=True)
    if workers==1: consume(map(family_job,jobs))
    else:
        with ProcessPoolExecutor(max_workers=workers) as pool:
            consume(pool.map(family_job,jobs,chunksize=1))
    hits.sort(key=key)
    families.sort(key=lambda z:(z["d"],z["a"],z["e"]))
    assert len({key(z) for z in hits})==len(hits)
    audits=audit_q05(hits,ref,dmax,kmax,rmax,R) if ref else []
    detail=f"Q06_{name}.json"
    (out/detail).write_text(json.dumps(dict(rows=rows,free_families=families,hits_half=hits),indent=2)+"\n",encoding="utf-8")
    finite=[z for z in hits if z["q_type"]=="finite" and z["period"]==z["l"]]
    return dict(profile=name,denominator_max=dmax,balanced_power_max=kmax,r_max=rmax,radius=R,
                counts=dict(counts),primitive_finite_full=2*len(finite),
                largest_l=max(finite,key=lambda z:z["l"],default=None),audit_q05=audits,
                detail=detail,elapsed_s=perf_counter()-start)

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--deep-d",type=int,default=511)
    p.add_argument("--deep-k",type=int,default=10)
    p.add_argument("--deep-r",type=int,default=200000)
    p.add_argument("--deep-radius",type=int,default=64)
    p.add_argument("--wide-d",type=int,default=127)
    p.add_argument("--wide-k",type=int,default=8)
    p.add_argument("--wide-r",type=int,default=20000)
    p.add_argument("--wide-radius",type=int,default=2048)
    p.add_argument("--workers",type=int,default=8)
    p.add_argument("--reference",type=Path)
    p.add_argument("--output",type=Path,default=Path(__file__).parent/"results")
    p.add_argument("--revision",default="unknown")
    args=p.parse_args()
    for d,k,r,R in [(args.deep_d,args.deep_k,args.deep_r,args.deep_radius),(args.wide_d,args.wide_k,args.wide_r,args.wide_radius)]:
        if not (3<=d<=2047 and 1<=k<=12 and 1<=r<=1000000 and 0<=R<=8192): p.error("invalid search limits")
    if not 1<=args.workers<=16: p.error("workers")
    start=perf_counter()
    args.output.mkdir(parents=True,exist_ok=True)
    tests=selftest()
    print("Self-test PASS",tests,flush=True)
    results=[run_profile("deep",args.deep_d,args.deep_k,args.deep_r,args.deep_radius,args.workers,args.reference,args.output),
             run_profile("wide",args.wide_d,args.wide_k,args.wide_r,args.wide_radius,args.workers,args.reference,args.output)]
    result=dict(task="Q06",status="pass",utc=datetime.now(timezone.utc).isoformat(),
                revision_before=args.revision,system=platform.system(),python=platform.python_version(),
                workers=args.workers,selftest=tests,profiles=results,elapsed_s_total=perf_counter()-start)
    (args.output/"Q06.json").write_text(json.dumps(result,indent=2)+"\n",encoding="utf-8")
    print("PASS",result,flush=True)

if __name__=="__main__":
    main()
