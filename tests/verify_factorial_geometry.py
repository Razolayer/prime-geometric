"""Reproduce Paper IX; install mpmath with pip if needed."""
from fractions import Fraction
from math import factorial, prod
import mpmath as mp

mp.mp.dps = 260


def stirling_log(p):
    p = mp.mpf(p)
    return ((p-mp.mpf('0.5'))*mp.log(p)-p+mp.log(2*mp.pi)/2
            +1/(12*p)-1/(360*p**3)+1/(1260*p**5))


def slope_squared(n):
    a = prod(range(1, n, 2))
    b = prod(range(2, n, 2))
    return Fraction(b*b, a*a) * (n if n % 2 == 0 else Fraction(1, n))


for k in range(1, 40):
    wallis = prod(Fraction(4*j*j, 4*j*j-1) for j in range(1, k+1))
    assert slope_squared(2*k+1) == wallis
    assert slope_squared(2*k) / wallis == Fraction(2*k+1, 2*k)

for p in range(3, 101):
    f = factorial(p-1)
    assert Fraction(p, f) == Fraction(p*p, factorial(p))
    left, mid, right = (Fraction(p, factorial(n)) for n in (p-1,p,p+1))
    assert mid*mid == left*right*Fraction(p+1,p)

assert 7*103-720 == 6*720-7*617 == 1
assert Fraction(1,103) < Fraction(7,720) < Fraction(6,617)
assert Fraction(6,617)/Fraction(7,720) == Fraction(4320,4319)
print('Exact identities: OK')
print('Wallis limit angle:', mp.nstr(mp.degrees(mp.atan(mp.sqrt(mp.pi/2))), 25))
print('P, absolute error, recovered')
for p in (7,11,13,14,15,16,17,23,100):
    f = factorial(p-1)
    approx = mp.exp(stirling_log(p))
    recovered = (p-1)*int(mp.nint(approx/(p-1))) == f
    assert recovered == (p <= 16)
    print(p, mp.nstr(abs(approx-f), 14), recovered)

p = mp.mpf('1522605027922533360535618378132637429718068114961380688657908494580122963258952897654000350692006139')
e = mp.loggamma(p)/mp.log(10)
print('RSA-100 factorial exponent:', int(mp.floor(e)))
print('RSA-100 leading log10 absolute Stirling error:', int(mp.floor(e-mp.log10(1680)-7*mp.log10(p))))
