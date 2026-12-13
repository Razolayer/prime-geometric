"""PRIME Geometric: exact rational states and optional arc quadrature.
Run: python tests/verify_geometric_invariants.py --max-n 500 --arcs 998
SciPy is only required when --arcs is nonzero.
"""
from fractions import Fraction as F
from math import gcd, isqrt, sqrt
from bisect import bisect_left
import argparse

def insertar(s, n, impares=False):
    if impares and n % 2 == 0:
        return
    for a in range(1, isqrt(n) + 1):
        if n % a == 0 and gcd(a, n // a) == 1:
            q = F(a, n // a)
            j = bisect_left(s, q)
            if j == len(s) or s[j] != q:
                s.insert(j, q)

def estado(n, impares=False):
    step = 2 if impares else 1
    return sorted({F(a,b) for a in range(1,isqrt(n)+1,step)
                   for b in range(a,n//a+1,step) if gcd(a,b)==1})

def firma(s, n):
    ds = [(b-a)*n*(n-1) for a,b in zip(s,s[1:])]
    assert ds[0] == 1 and min(ds) == 1
    g = n
    for r in ds[1:]:
        g = gcd(g, r.numerator)
    return g, ds

def referencia(n):
    m=n
    factores=[]
    d=2
    while d*d<=m:
        if m%d==0:
            factores.append(d)
            while m%d==0:
                m//=d
        d+=1
    if m>1:
        factores.append(m)
    return factores[0] if len(factores)==1 else 1

def verificar(max_n, arcos):
    if arcos:
        from scipy.integrate import quad
        def L(a,b):
            return quad(lambda y:sqrt(1+y**-4),sqrt(1/float(b)),
                        sqrt(1/float(a)),epsabs=1e-12)[0]
    s=[F(1)]
    count=acount=0
    failures=[]
    for n in range(2,max(max_n,arcos)+1):
        if arcos and n<=arcos and n>=6 and n%4==2:
            q=F(2,n//2)
            j=bisect_left(s,q)
            k=(n-2)//4
            assert (s[j-1],s[j])==(F(1,k+1),F(1,k))
            length=L(s[j-1],s[j])
            maximum=max(L(a,b) for a,b in zip(s,s[1:]))
            if length<maximum-1e-10:
                failures.append((n,length,maximum))
            acount+=1
        insertar(s,n)
        if 3<=n<=max_n:
            g,ds=firma(s,n)
            assert g==referencia(n),(n,g,referencia(n))
            count+=1
            if n in (7,9,11,19,25,27,47,49,51,81,121,249):
                print(f'N={n}: intervalos={len(ds)}, D={g}, enteros no minimos={[int(r) for r in ds[1:] if r.denominator==1]}')
    print(f'Firma exacta: {count} casos, ninguna discrepancia.')
    if arcos:
        print(f'Arco maximo: {acount} casos, {len(failures)} excepciones: {failures[:10]}')
    for odd in (False,True):
        S=estado(720,odd); q=F(7,103); j=bisect_left(S,q)
        print(f'Vecinos antes de 721, impares={odd}: {S[j-1]}, {S[j]}')
    S=estado(907,True); q=F(1,7); j=bisect_left(S,q)
    print('907 impar:',len(S),'puntos; vecinos de 1/7:',S[j-1],S[j+1])
    assert len(S)==831 and len(estado(7,True))==4

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--max-n',type=int,default=500)
    p.add_argument('--arcos',type=int,default=0)
    a=p.parse_args()
    verificar(a.max_n,a.arcos)
