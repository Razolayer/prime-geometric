# Paper X — Factorial geometry, Wallis convergence and logarithmic reconstruction

[Español](README.md) · [English](README.en.md) · [Interactive laboratory](https://razolayer.github.io/prime-geometric/papers/10_factorial_geometry/index.en.html)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
*Version 0.4 · December 13, 2026 · Preliminary manuscript, not peer reviewed.*

## Abstract

The "quiet rectangle" is constructed by interleaving even and odd products, normalizing successive vertices and renormalizing their midpoint. Its convergence follows from Wallis's product. Horizontal normalization, rational subdivisions of the hyperbola, logarithmic inversion and factorial reconstruction by divisibility are also studied. Results are geometric and arithmetic identities, not a new efficient primality test or factorization of RSA-100.

## Prologue — From factorial area to the quiet rectangle

*Explanatory prologue, December 17, 2026; reconstruction of the mathematical thread.*

In [Paper IX](../09_geometric_wilson/README.en.md), Wilson phases depended on rapidly increasing factorial resolution. Seeking a stable geometric description led to placing odd and even multipliers on different axes instead of multiplying successively along a single line.

Start at $(1,1)$, multiply the second axis by 2, the first by 3, the second by 4, yielding $(1,2),(3,2),(3,8)$, and so on. Each vertex is a rectangle of product n!, but angular direction alternates. To compare different areas, normalize each to product 1 as in [Paper VII](../07_hyperbolic_impacts/README.en.md).

A normalized vertex of slope r has coordinates $(1/\sqrt r,\sqrt r)$. The midpoint of two successive vertices can be renormalized to unit area; isotropic scaling preserves slope:

$$\frac{\sqrt{r_{n-1}}+\sqrt{r_n}}{1/\sqrt{r_{n-1}}+1/\sqrt{r_n}}=\sqrt{r_{n-1}r_n}.$$

This is the quiet rectangle: the geometric mean of slopes arises from averaging hyperbola coordinates, rather than assuming an angular constant. Substituting even and odd products gives Wallis's product and explains the limit.

Stable geometry need not retain absolute factorial scale. A second question is how much can be recovered from rational neighbors, logarithmic areas and divisibility constraints. Stirling offers a direct log approximation, but even excellent relative accuracy need not yield sufficiently small absolute error for integer recovery. This motivates compact information in [Paper XI](../11_factorial_information_compression/README.en.md).

## 1. Factorial staircase and geometric mean of slopes

Let $V_n=(O_n,E_n)$, with $O_n$ and $E_n$ the products of positive odd and even integers through n (empty product 1). Then $O_nE_n=n!$. Initial vertices are $(1,1),(1,2),(3,2),(3,8),(15,8),(15,48),(105,48)$.

Normalize $U_n=V_n/\sqrt{n!}$. For $r_n=E_n/O_n$, $U_n=(r_n^{-1/2},r_n^{1/2})$. Define $R_n$ as midpoint of $U_{n-1},U_n$ rescaled isotropically to unit area. Its slope is exactly

$$m_n=\frac{\sqrt{r_{n-1}}+\sqrt{r_n}}{1/\sqrt{r_{n-1}}+1/\sqrt{r_n}}=\sqrt{r_{n-1}r_n}.$$

Thus $R_n=(m_n^{-1/2},m_n^{1/2})$. To return to area n!, multiply both coordinates by $\sqrt{n!}$. In terms of $V_{n-1}=(a,b)$ the rectangle is $(a n^{3/4},b n^{1/4})$ for odd n and $(a n^{1/4},b n^{3/4})$ for even n.

## 2. Wallis, limit and symmetry

For $n=2k+1$,

$$m_{2k+1}^2=\frac{((2k)!!)^2}{(2k-1)!!(2k+1)!!}=\prod_{j=1}^k\frac{4j^2}{4j^2-1}.$$

For $n=2k$, $m_{2k}/m_{2k+1}=\sqrt{(2k+1)/(2k)}$. Wallis's product converges to $\pi/2$, so

$$R_\infty=((2/\pi)^{1/4},(\pi/2)^{1/4}),\qquad m_\infty=\sqrt{\pi/2}.$$

Unit sides are approximately 0.893243841738002 and 1.119515134920248; angle 51.414173986395277°. Original even vertices tend angularly to 90°, odd vertices to 0°; the geometric mean preserves a finite product. Reflection across $y=x$ exchanges sides and has complementary angle 38.585826013604723°.

On $y=P/x$, limiting abscissas are $a=\sqrt P(2/\pi)^{1/4}$, $b=\sqrt P(\pi/2)^{1/4}$. Area between them is $P\ln(b/a)=P\ln(\pi/2)/2$, bisected by $\sqrt P$. An interval of area P is obtained by multiplying the initial abscissa by e (or dividing backward). These are universal relations, not primality selectors.

## 3. Angular fraction and loss of scale

For odd $P=2k+3$, $m_{P-1}/\sqrt{P-1}=(2k)!!/(2k+1)!!$. Using a binomial coefficient,

$$\frac{m_{P-1}}{\sqrt{P-1}}=\frac{2^{2k}}{(2k+1)\binom{2k}{k}}.$$

Legendre gives $v_2(\binom{2k}{k})=s_2(k)$, where $s_2$ counts binary ones. Reduced numerator is $2^{2k-s_2(k)}$. The common factor lost in reducing the double products is the odd part of k!. With reduced fraction a/b and common factor g, $(P-1)!=(P-1)abg^2$. For P=7, a/b=8/15,g=1 gives 720; for P=11, 128/315,g=3. Reduced slope alone does not retain g.

## 4. Two different normalizations and interpolation

Distinguish isotropic normalization $(a,N/a)\to(a/\sqrt N,\sqrt N/a)$ from horizontal-only normalization $(a/N,N/a)$. Both yield $y=1/x$, but not identical coordinates.

Let $F=(P-1)!$. Under the second convention,

$$\frac P F=\frac{P^2}{P!},\qquad \frac{P}{P!}=\frac1F.$$

At P=7, $7/720=49/5040$; the latter expression is 1/720.

For fixed numerator $a>0$, let $x_n=a/n!$. Then $x_{n+1}=x_n/(n+1)$ and

$$x_n^2=x_{n-1}x_{n+1}\frac{n+1}{n}.$$

Interpolation is exact with known neighbors but does not compute absolute scale independently. With index-dependent numerator $z_P=P/(P-1)!$, $z_{P+1}/z_P=(P+1)/P^2$.

Under isotropic normalization, impacts of P and $P^2$ at P! lie on either side of P at F in logarithmic scale, integrated distance $\ln(P)/2$. Area between any two unit-hyperbola impacts is $\ln(x_b/x_a)$.

## 5. Rational neighbors and subdivision

Connect to Paper VII. In the reduced-positive-fraction grid ordered by numerator-denominator product budget,

$$\frac1{103}<\frac7{720}<\frac6{617}.$$

Consecutive determinants have magnitude 1: $7\cdot103-720=1$, $6\cdot720-7\cdot617=1$. The endpoints are also unimodular neighbors and their mediant is 7/720. Any strictly interior reduced fraction is a positive integer combination of endpoint vectors, hence has product at least $7\cdot720=5040$. They are neighbors at budget 5039, with mediant appearing at 5040.

Reciprocal heights are 103,720/7,617/6, differences 1/7 and 1/42 with ratio 6. The right-subinterval area is

$$S=\int_{7/720}^{6/617}\frac{dx}{x}=\ln\frac{4320}{4319}=-\ln\left(1-\frac1{6\cdot720}\right).$$

Numerically $S=0.00023150827745487677\ldots$, inverted as $720=1/[6(1-e^{-S})]$. On $y=7/x$ with the same bounds, multiply area by 7. Generalization requires determinant one and a neighbor with numerator P−1, not assumed known for arbitrary input. The appearance of 103 does not predict it without 720 or equivalent information.

## 6. Wilson in logarithmic scale

Define $X_0=P/\sqrt F$, $X_1=P/\sqrt{F+1}$. Wilson is equivalent to $P/X_1^2\in\mathbb N$ for P>1. Invert $F+1=(P/X_1)^2$. In base 10,

$$\log_{10}(F+1)=2\log_{10}P-2\log_{10}X_1.$$

Compute the positive difference without cancellation:

$$\Delta=X_0-X_1=\frac{P}{\sqrt F\sqrt{F+1}(\sqrt{F+1}+\sqrt F)}.$$

Thus $\ln\Delta=\ln P-\ln2-\tfrac32\ln F+O(F^{-1})$. Stirling expansion of $\ln\Gamma(P)$ offers a direct approximation without iterating through prior points:

$$L_5(P)=(P-\tfrac12)\ln P-P+\tfrac12\ln(2\pi)+\frac1{12P}-\frac1{360P^3}+\frac1{1260P^5}.$$

Then $\log_{10}\Delta\approx(\ln P-\ln2-\tfrac32L_5(P))/\ln10$. Smoothness follows from factorial growth, not a selective prime signal. Logarithms avoid storing zeros but cannot restore lost precision.

## 7. Rounding with divisibility constraints

Since $d=P-1$ divides F, independent approximation $\widehat F$ with absolute error less than d/2 permits exact recovery:

$$F=d\,\mathrm{round}(\widehat F/d).$$

For $\widehat F=e^{L_5(P)}$, the following were reproduced at 260-digit precision (see verifier):

| P | Absolute error | Margin d/2 | Exact |
|---:|---:|---:|:---:|
| 7 | 5.0603541893e-7 | 3 | Yes |
| 11 | 0.0001095704672 | 5 | Yes |
| 13 | 0.004506333448 | 6 | Yes |
| 14 | 0.03491130304 | 6.5 | Yes |
| 15 | 0.301821015 | 7 | Yes |
| 16 | 2.883805411 | 7.5 | Yes |
| 17 | 30.20328549 | 8 | No |
| 23 | 195976913.8 | 11 | No |
| 100 | 5.554346476e138 | 49.5 | No |

Products of distinct factorial factors or LCM of proven divisors may be included. A divisor D gives spacing D, not a guarantee of sufficiently small error. Including too many factors can reproduce the work one intended to avoid. Legendre gives the largest power of 2 dividing factorial (Paper IX).

## 8. RSA-100: size and precision

Use the 100-digit RSA-100 integer, not the integer 100:

```
1522605027922533360535618378132637429718068114961380688657908494580122963258952897654000350692006139
```

Evaluating $\log\Gamma(P)$ at 260 decimal digits of working precision gives F's decimal exponent:

```
150354647082057176917008543992917689050019043560350702533666843816087419807489539717158510770848465079
```

The integer digit count of F is that exponent plus one. The first omitted term of $L_5$ has magnitude $1/(1680P^7)$; relative error is of order $10^{-698}$ for RSA-100, but absolute reconstruction error remains astronomical. Rounding margin $(P-1)/2$ has order $10^{99}$. The factorial was not reconstructed, no new primality result verified, and no complexity improvement obtained.

If the input has b bits, materializing F requires $\Theta(P\log P)$ bits, exponential in b. Storing its log with few significant digits does not eliminate that cost if full integer recovery is needed. The open question is how to retain just the arithmetic datum selecting the Wilson class without recovering the factorial or comparable-cost information.

## 9. Scope, references and reproducibility

- Wallis product, geometric mean, Legendre, Stern–Brocot mediants, Wilson and Stirling are classical results. No priority or historical originality of the geometric interpolation is claimed without review.
- Exact identities are distinguished from finite experiments and open proposals.
- Verifier: [tests/verify_factorial_geometry.py](../../tests/verify_factorial_geometry.py), Python 3 and mpmath.
- Internal references: [Paper VII](../07_hyperbolic_impacts/README.en.md), [Paper IX](../09_geometric_wilson/README.en.md).
- Classical identities: NIST DLMF [§5.11, asymptotic expansions](https://dlmf.nist.gov/5.11); Encyclopedia of Mathematics, [Wilson theorem](https://encyclopediaofmath.org/wiki/Wilson_theorem).
