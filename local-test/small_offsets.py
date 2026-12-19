"""Q05: exact radius-limited search; no factorization or q ceiling."""
import argparse
from bisect import bisect_left,bisect_right
from collections import defaultdict
from concurrent.futures import ProcessPoolExecutor
from datetime import datetime,timezone
from fractions import Fraction
from functools import lru_cache
import json
import platform
from pathlib import Path
import sys
from time import perf_counter

BYTE_U=[sum((b>>(2*j))&3 for j in range(4)) for b in range(256)]
BYTE_S=[sum((2*j+1)*((b>>(2*j))&3) for j in range(4)) for b in range(256)]


def stats(b):
    """Digit sum and linear weighted sum, using 4 digits per byte."""
    u=s=0
    for k,x in enumerate(b.to_bytes((b.bit_length()+7)//8,"little")):
        v=BYTE_U[x]
        u+=v
        s+=BYTE_S[x]+8*k*v
    return u,s


@lru_cache(maxsize=None)
def suffix_table(r):
    groups=defaultdict(lambda:([],[]))
    for b in range(4**r):
        u,s=stats(b)
        groups[u][0].append(b)
        groups[u][1].append(s)
    return dict(groups)


def suffix_digits(radius,l):
    r=0
    while 4**r<=2*radius:
        r+=1
    return min(l,r)


def ceildiv(a,b):
    return -((-a)//b)


def signature(b,l):
    return "".join(str((b>>(2*j))&3) for j in range(l-1,-1,-1))


def primitive(s):
    return next(p for p in range(1,len(s)+1)
                if len(s)%p==0 and s[:p]*(len(s)//p)==s)


def record(b,l,u,s,q,D):
    sig=signature(b,l)
    delta=Fraction(3*l*b-D*u,3*l)
    return {"B":str(b),"block":sig,"U":u,"S":s,"A":s-l*u,
            "period":primitive(sig),"q":str(q),
            "columns":None if q=="all" else str(l*q),
            "offset":str(delta),"position":str(Fraction(b,D))}


def scan(job):
    l,radius=job
    start=perf_counter()
    D=4**l-1
    C=3*l*l
    den0=3*l
    r=suffix_digits(radius,l)
    W=4**r
    mask=(4**(l-r)-1)//3
    groups=suffix_table(r)
    hits={}
    window_addresses=tiles=tiles_rejected=blocks_checked=0
    for u in range(3*l//2+1):
        lo=max(0,ceildiv(D*u-den0*radius,den0))
        hi=min(D,(D*u+den0*radius)//den0)
        if hi<lo:
            continue
        window_addresses+=hi-lo+1
        for pref in range(lo//W,hi//W+1):
            tiles+=1
            # Base-4 digit sum of fixed prefix via two bit populations.
            up=(pref&mask).bit_count()+2*((pref>>1)&mask).bit_count()
            group=groups.get(u-up)
            if group is None:
                tiles_rejected+=1
                continue
            base=pref*W
            values,weights=group
            first=bisect_left(values,lo-base)
            last=bisect_right(values,hi-base)
            if first==last:
                tiles_rejected+=1
                continue
            ucheck,sp=stats(pref)
            assert ucheck==up
            sp+=2*r*up
            for i in range(first,last):
                b=base+values[i]
                s=sp+weights[i]
                blocks_checked+=1
                a=s-l*u
                num=D*a
                den=C*b-D*l*u
                if den==0:
                    if num!=0:
                        continue
                    q="all"
                else:
                    q,rem=divmod(num,den)
                    if rem or q<=0:
                        continue
                assert stats(b)==(u,s)
                hits[b]=record(b,l,u,s,q,D)
                cb,cu,cs=D-b,3*l-u,C-s
                assert stats(cb)==(cu,cs)
                if q=="all":
                    assert cs==l*cu and C*cb==D*l*cu
                else:
                    assert D*(cs-l*cu)==q*(C*cb-D*l*cu)
                hits[cb]=record(cb,l,cu,cs,q,D)
    records=sorted(hits.values(),key=lambda z:int(z["B"]))
    universals=[z for z in records if z["q"]=="all"]
    finite=[z for z in records if z["q"]!="all"]
    prime_period=[z for z in finite if z["period"]==l]
    return {"l":l,"radius":radius,"window_addresses_half":window_addresses,
            "tiles":tiles,"tiles_rejected":tiles_rejected,
            "moment_matching_blocks_checked_half":blocks_checked,
            "universal":len(universals),"finite":len(finite),
            "primitive_finite":len(prime_period),
            "max_primitive_q":max((z["q"] for z in prime_period),key=int,default="0"),
            "hits":records,"elapsed_s":perf_counter()-start}


def independent_brute(l,radius):
    D=4**l-1
    C=3*l*l
    found=set()
    for b in range(D+1):
        u=s=0
        n=b
        for j in range(l):
            n,d=divmod(n,4)
            u+=d
            s+=(2*j+1)*d
        if abs(3*l*b-D*u)>3*l*radius:
            continue
        den=C*b-D*l*u
        num=D*(s-l*u)
        if den==0:
            if num==0: found.add((b,"all"))
        else:
            q,rem=divmod(num,den)
            if rem==0 and q>0: found.add((b,str(q)))
    return found


def validate(row,reference):
    l,radius=row["l"],row["radius"]
    actual={(int(z["B"]),z["q"]) for z in row["hits"]}
    checks=[]
    if l<=6:
        assert actual==independent_brute(l,radius),(l,radius,"brute")
        checks.append("exhaustive")
    if l in reference:
        D=4**l-1
        ref=reference[l]
        expected={(int(z["B"]),str(z["q"])) for z in ref["finite_hits"]+ref["all_q"]
                  if abs(3*l*int(z["B"])-D*z["U"])<=3*l*radius}
        assert actual==expected,(l,radius,"Q04",actual^expected)
        checks.append("Q04")
    return checks


def write_json(path,data):
    path.write_text(json.dumps(data,indent=2)+"\n",encoding="utf-8")


def profile(name,max_l,radius,workers,out,reference):
    start=perf_counter()
    jobs=[(l,radius) for l in range(1,max_l+1)]
    rows=[]
    files=[]
    batch=[]
    batch_rows=[]
    chunk_start=1
    best=None
    def consume(results):
        nonlocal batch,batch_rows,chunk_start,best
        for row in results:
            l=row["l"]
            audits=validate(row,reference)
            records=row.pop("hits")
            interesting=[z for z in records if z["period"]>1]
            if interesting: batch.append({"l":l,"hits":interesting})
            for z in interesting:
                if z["q"]!="all" and z["period"]==l:
                    if best is None or int(z["columns"])>int(best["columns"]):
                        best={"l":l,**z}
            row["audits"]=audits
            rows.append(row)
            batch_rows.append(row)
            if l%64==0 or l==max_l:
                path=out/f"Q05_{name}_{chunk_start:04}_{l:04}.json"
                write_json(path,{"rows":batch_rows,"nonuniform_hits":batch})
                files.append(path.name)
                batch=[]
                batch_rows=[]
                chunk_start=l+1
                print(f"{name}: l={l}/{max_l}, finite={sum(x['finite'] for x in rows)}, elapsed={perf_counter()-start:.2f}s",flush=True)
    if workers==1:
        consume(map(scan,jobs))
    else:
        with ProcessPoolExecutor(max_workers=workers) as pool:
            consume(pool.map(scan,jobs,chunksize=2))
    return {"profile":name,"max_l":max_l,"radius":radius,"row_count":len(rows),
            "nonzero_periods":[x["l"] for x in rows if x["primitive_finite"]],
            "totals":{k:sum(x[k] for x in rows) for k in ("window_addresses_half","tiles","tiles_rejected","moment_matching_blocks_checked_half")},
            "audit_counts":{name:sum(name in x["audits"] for x in rows) for name in ("exhaustive","Q04")},
            "details":files,"largest_primitive_columns":best,
            "finite_hits":sum(x["finite"] for x in rows),
            "primitive_finite_hits":sum(x["primitive_finite"] for x in rows),
            "elapsed_s":perf_counter()-start}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--deep-max",type=int,default=1024)
    p.add_argument("--deep-radius",type=int,default=64)
    p.add_argument("--wide-max",type=int,default=128)
    p.add_argument("--wide-radius",type=int,default=2048)
    p.add_argument("--workers",type=int,default=8)
    p.add_argument("--reference",type=Path)
    p.add_argument("--output",type=Path,default=Path(__file__).parent/"results")
    p.add_argument("--revision",default="unknown")
    args=p.parse_args()
    if not (1<=args.deep_max<=4096 and 1<=args.wide_max<=4096 and
            0<=args.deep_radius<=8192 and 0<=args.wide_radius<=8192 and
            1<=args.workers<=16):
        p.error("invalid search limits")
    reference={}
    if args.reference is not None:
        ref=json.loads(args.reference.read_text(encoding="utf-8"))
        assert ref["status"]=="pass"
        reference={r["l"]:r for r in ref["rows"]}
    args.output.mkdir(parents=True,exist_ok=True)
    start=perf_counter()
    profiles=[profile("deep",args.deep_max,args.deep_radius,args.workers,args.output,reference),
              profile("wide",args.wide_max,args.wide_radius,args.workers,args.output,reference)]
    result={"task":"Q05","status":"pass","utc":datetime.now(timezone.utc).isoformat(),
            "revision_before":args.revision,"system":platform.system(),"python":platform.python_version(),
            "workers":args.workers,"command":"python small_offsets.py "+" ".join(sys.argv[1:]),
            "reference_lengths":sorted(reference),"q_limit":None,
            "profiles":profiles,"elapsed_s_total":perf_counter()-start}
    write_json(args.output/"Q05.json",result)
    for z in profiles:
        print(f"{z['profile']}: primitive finite={z['primitive_finite_hits']}; max columns={z['largest_primitive_columns']['columns'] if z['largest_primitive_columns'] else 'none'}")
    print(f"PASS; elapsed {result['elapsed_s_total']:.3f}s")

if __name__=="__main__":
    main()
