"""Q01: weighted quaternary signatures, exact impacts and local windows."""
import argparse
import json
import os
import platform
import sys
from datetime import datetime, timezone
from fractions import Fraction
from pathlib import Path
from time import perf_counter


def staircase(x):
    """Original affine staircase, exact in quarter units."""
    return Fraction(2*x-1, 4)


def weighted_units(n, m):
    """s_m(N) = 4 F_m(N); column zero is the least significant."""
    if m < 1 or not 0 <= n < 4**m:
        raise ValueError("require m >= 1 and 0 <= N < 4**m")
    total = 0
    for j in range(m):
        n, digit = divmod(n, 4)
        total += (2*j+1)*digit
    return total


def weighted_height(n, m):
    return Fraction(weighted_units(n, m), 4)


def diagonal(n, m):
    return Fraction(3*m*m*n, 4*(4**m-1))


def local_window(n, m, r):
    """Return exact normalized coordinates for a fixed high-digit prefix."""
    if not 1 <= r <= m or not 0 <= n < 4**m:
        raise ValueError("invalid window")
    local = n % 4**r
    prefix_units = weighted_units(n-local, m)
    return (Fraction(local, 4**r-1),
            Fraction(weighted_units(n, m)-prefix_units, 3*r*r))


def signatures(m):
    """Enumerate heights in natural N order using the highest digit."""
    values = [0]
    for j in range(m):
        values = [v+(2*j+1)*d for d in range(4) for v in values]
    return values


def audit(max_m):
    rows = []
    for m in range(1, max_m+1):
        start = perf_counter()
        values = signatures(m)
        M = 4**m
        top = 3*m*m
        heights = set(values)
        hits = [n for n,s in enumerate(values) if s*(M-1) == top*n]
        uniform = [d*(M-1)//3 for d in range(4)]
        assert len(values) == M and heights == set(range(top+1))
        assert all(n in hits for n in uniform)
        if m <= 6:
            assert all(s == weighted_units(n,m) for n,s in enumerate(values))
        row = {"m":m,"signatures":M,"distinct_heights":len(heights),
               "height_min":0,"height_max":top/4,"impacts":hits,
               "nonuniform_impacts":[n for n in hits if n not in uniform],
               "elapsed_s":perf_counter()-start}
        rows.append(row)
    windows_checked = 0
    for m in range(1, 7):
        for r in range(1, m+1):
            W = 4**r
            for n in range(4**m):
                assert local_window(n,m,r) == (
                    Fraction(n%W,W-1),
                    Fraction(weighted_units(n%W,r),3*r*r))
                windows_checked += 1
    assert staircase(0) == Fraction(-1,4)
    assert staircase(1) == Fraction(1,4)
    assert rows[2]["distinct_heights"] == 28
    assert rows[5]["impacts"] == [0,1365,2730,4095]
    return rows, windows_checked


def plot(output):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    fig, axes = plt.subplots(2,2,figsize=(12,7), layout="constrained")
    for ax,m in zip(axes.flat,(2,3,4,6)):
        s=signatures(m)
        M=len(s)
        hits=[n for n,v in enumerate(s) if v*(M-1)==3*m*m*n]
        ax.plot(range(M),[v/4 for v in s],color="#097d74",
                linewidth=0.7 if m>=4 else 1.2,
                marker="." if m<=3 else None,label="Weighted signature")
        ax.plot([0,M-1],[0,3*m*m/4],"--",color="#c47c21",label="Mother diagonal")
        ax.scatter(hits,[s[n]/4 for n in hits],color="#c47c21",s=20,zorder=4)
        ax.set(title=f"{m} columns · {M} signatures",xlabel="N",ylabel="F(N)")
        ax.grid(alpha=.2)
    axes[0,0].legend(fontsize=8)
    fig.savefig(output/"Q01.png",dpi=130)
    plt.close(fig)
    fig,ax=plt.subplots(figsize=(8,4.5),layout="constrained")
    m,r=3,2
    for p in range(4):
        xy=[local_window(p*4**r+n,m,r) for n in range(4**r)]
        ax.plot([float(x) for x,y in xy],[float(y) for x,y in xy],
                marker="o",markersize=3,linestyle=["-","--",":","-."][p],
                alpha=.8,label=f"Prefix {p}")
    ax.plot([0,1],[0,1],"--",color="#c47c21",label="Local diagonal")
    ax.set(xlabel="Local N / 15",ylabel="Local weighted units / 12",
           title="Four normalized windows (exactly superimposed)")
    ax.grid(alpha=.2)
    ax.legend()
    fig.savefig(output/"Q01_windows.png",dpi=130)
    plt.close(fig)


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--max-m",type=int,default=10,choices=range(6,11))
    parser.add_argument("--output",type=Path,default=Path(__file__).parent/"results")
    parser.add_argument("--no-plots",action="store_true")
    parser.add_argument("--revision",default="unknown",
                        help="Git revision before experiment")
    args=parser.parse_args()
    args.output.mkdir(parents=True,exist_ok=True)
    start=perf_counter()
    rows,windows=audit(args.max_m)
    if not args.no_plots:
        plot(args.output)
    result={"task":"Q01","status":"pass","utc":datetime.now(timezone.utc).isoformat(),
            "revision_before":args.revision,
            "command":"python weighted_staircase.py "+" ".join(sys.argv[1:]),
            "python":platform.python_version(),"system":platform.system(),
            "logical_cpus":os.cpu_count(),"worker_processes":1,
            "elapsed_s_total":perf_counter()-start,
            "windows_checked":windows,"rows":rows,
            "notes":"Exact integer audits and Fraction windows. Float only for plots. CPU model and RSS not measured by this script."}
    (args.output/"Q01.json").write_text(json.dumps(result,indent=2)+"\n",encoding="utf-8")
    for row in rows:
        print(f"m={row['m']}: {row['signatures']} signatures, {row['distinct_heights']} heights, {len(row['impacts'])} impacts; nonuniform={row['nonuniform_impacts']}")
    print(f"Validated {windows} local coordinates; audit PASS")


if __name__ == "__main__":
    main()
