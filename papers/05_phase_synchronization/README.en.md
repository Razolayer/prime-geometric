# Paper V — Hyperbolic phase synchronization and envelopes

[Español](README.md) · [English](README.en.md)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
Working manuscript, consolidation 0.3 · December 13, 2026 · Not peer reviewed.

The historical sections follow the [master document v0.2](../../archive/2026/PRIME_Investigacion_v0.2.md); editorial additions are marked. Exact equivalences imply neither priority nor complexity improvements.

## Prologue — Connection to PrimeWalk and clocks (December 17, 2026)

In [Paper II](../02_geometric_walk/README.en.md), the normalized error of the odd line is $\rho_b=(P-x_0)/b=y_*-y_0$, where $y_0$ is the nearest even ordinate. [Paper III](../03_modular_clocks/README.en.md) converts this vertical distance into $W_P(b)=\cos^2(\pi\rho_b/2)$.

The gray curve extends the representation from discrete candidates to a positive real factor:

$$F_P(u)=\sin^2(\pi u/2)\sin^2(\pi P/(2u)).$$

For each odd integer candidate $u=b$ in the nontrivial domain, the first phase is exactly 1 and

$$\boxed{F_P(b)=W_P(b)}.$$

Clock points are gray-curve samples on PrimeWalk's odd lines. The second phase measures the complementary factor's proximity to an odd integer; the first extends that criterion to the continuum. In logarithmic reciprocal coordinates, the phases have symmetric roles. Simultaneous maximum 1 is equivalent to nontrivial factorization; local maxima below 1 or numerical gray-blue-orange coincidences alone do not certify it.

## 5. Hyperbolic phases and maximum criterion

### 5.1. Two reciprocal signals

The symmetric logarithmic parameterization is

$$u=\sqrt P e^t,\qquad v=\sqrt P e^{-t},\qquad uv=P.$$

The signals are

$$S_+(t)=\sin^2\left(\frac{\pi\sqrt P}{2}e^t\right),\qquad S_-(t)=\sin^2\left(\frac{\pi\sqrt P}{2}e^{-t}\right),$$

$$\boxed{F_P(t)=S_+(t)S_-(t).}$$

To exclude trivial factors require $u,v\ge3$, i.e. for $P\ge9$:

$$I_P=[-T_P,T_P],\qquad T_P=\ln\left(\frac{\sqrt P}{3}\right).$$

Retain the endpoints (factor 3) and center (perfect squares).

**Simultaneous collision theorem.** For odd integer $P\ge9$,

$$P\text{ composite}\iff\exists t\in I_P:\ F_P(t)=1.$$

**Proof.** Both signals lie in $[0,1]$; the product is one precisely when both equal one. Since $\sin^2(\pi z/2)=1$ iff $z$ is an odd integer, both factors are odd and at least 3, with product $P$. Conversely, every nontrivial odd factorization determines $t=\ln(u/\sqrt P)$ in the window. For primes, continuity and compactness imply a maximum strictly below one. Handle $P=3,5,7$ directly.

Example: 91 has exact maxima at $t=\pm\ln(13/\sqrt{91})$; 97 has none in its nontrivial domain.

### 5.2. Frequencies, interference and symmetry

Associated cosine phases are $\phi_+=\pi u$, $\phi_-=\pi v$. Instantaneous frequencies (cycles per unit $t$) are

$$f_+=u/2,\quad f_-=-v/2,\quad f_+|f_-|=P/4.$$

The product is even: $F_P(t)=F_P(-t)$. At the center, frequency magnitudes coincide, not necessarily peak phases. The signals peak at

$$t_k^+=\ln\left(\frac{2k+1}{\sqrt P}\right),\quad t_j^-=-\ln\left(\frac{2j+1}{\sqrt P}\right).$$

Their difference is $\ln((2k+1)(2j+1)/P)$, zero exactly at a factorization. Using cosine sums:

$$S_++S_-=1-\cos(\pi\sqrt P\cosh t)\cos(\pi\sqrt P\sinh t).$$

$$F_P=\frac14\left[1-\cos(\pi u)-\cos(\pi v)+\tfrac12\cos(\pi(u+v))+\tfrac12\cos(\pi(u-v))\right].$$

In a Lissajous plot, the collision is $(1,1)$. Symmetry allows studying half the window.

### 5.3. Windows and precision

Fixed windows in the smaller-factor coordinate (e.g. [3,5] and [2.5,5.5]) and variable windows around a center were explored. A partial window detects only factors in that window; it is not a global search. "Gray peak" must distinguish height exactly 1 from mere local maxima.

If integer clock $b$ does not divide $P$, $|R_b|\ge2$ and $W_P(b)\le\cos^2(\pi/b)$. Separation from the ideal maximum can be of order $b^{-2}$. A fixed floating-point tolerance may confuse near-collision with exact collision. Numerically found candidates must be certified using integers.

## 6. Neighboring families and the gray, blue and orange model

### 6.1. Phase offsets

For even offset $d$ with $C=P-d>0$:

$$F_{P,d}(t)=\sin^2\left(\frac{\pi\sqrt C}{2}e^t\right)\sin^2\left(\frac{\pi\sqrt C}{2}e^{-t}\right).$$

Equivalently, shifting the second phase by $\delta$ induces $C=Pe^{-\delta}$, with $t'=t+\delta/2$ and $\delta=\ln(P/C)$. Neighboring integer curves have their own windows and do not automatically predict the original integer's collisions.

### 6.2. The three functions (November 30 version)

Here use $u=\sqrt P e^{-|t|}$ and $v=P/u$ to avoid mixing branches. The **gray** curve is

$$F_P(u)=\sin^2(\pi u/2)\sin^2(\pi P/(2u)).$$

For $\alpha=\pi\sqrt P e^t/2$, $\beta=\pi\sqrt P e^{-t}/2$,

$$F'_P(t)=\alpha\sin(2\alpha)\sin^2\beta-\beta\sin(2\beta)\sin^2\alpha.$$

At positive points, stationarity is equivalent to $\alpha\cot\alpha=\beta\cot\beta$. Letting $a=\sin^2(\pi u/2)$ and $q=u^4/P^2=e^{-4|t|}$, the **corrected blue** curve is

$$\boxed{B_P(t)=\frac{a^2}{a+q(1-a)}.}$$

Squaring the stationarity condition gives this expression; it passes through positive stationary points of gray, but gray-blue equality alone does not ensure stationarity because sign information is lost. No 1 is added to blue.

The **orange** curve is

$$\boxed{G_{P,D}(t)=\frac1{1+(2w^2/P)\cosh(2t)+w^4/P^2}}$$

with $w$ determined implicitly by

$$A=\frac2\pi\arctan(w/u),\qquad C=\frac2\pi\arctan(w/v),\qquad D=vA+uC-AC.$$

For $D=0$, $w=0$ gives $G=1$. For $D=2$, study the positive solution. Version v0.1 had a similar rational family but had not yet tied the parameter to $D$.

### 6.3. Proposed criterion (working name: Lugones' Law)

For odd candidate $N$, propose $P=N+2$, $D=2$, seeking

$$F_P(t)=B_P(t)=G_{P,2}(t)$$

or alternatively $B_P(t)=G_{P,2}(t)$ and $F'_P(t)=0$.

The target-branch identity is

$$(u-A)(v-C)=P-(vA+uC-AC)=P-D=N.$$

If both reconstructed factors are odd integers greater than 1, compositeness is certified. **Equivalence between triple coincidence and nontrivial factorization has not been proved.** Signs, other branches, existence of $w$, endpoints, and the misleading center must be considered: $F'_P(0)=0$ always by symmetry.

### 6.4. Integration, energy, FFT and folding

With $\operatorname{Ci}$ the cosine integral,

$$\int S_+(t)dt=\tfrac t2-\tfrac12\operatorname{Ci}(\pi\sqrt P e^t)+K,$$

$$\int S_-(t)dt=\tfrac t2+\tfrac12\operatorname{Ci}(\pi\sqrt P e^{-t})+K.$$

The product also includes integrals of cosines of hyperbolic functions. RMS, envelope subtraction, FFT, polar representation, folding and temporal superposition were explored. No universal area or energy threshold separating the two kinds of integers was obtained. Pointwise equality does not determine the integral over a window.

## Status

The working name "Lugones' Law" is retained for the triple-coincidence hypothesis. Exact verification of a recovered factorization differs from proving every coincidence reconstructs factors or detecting every composite at lower cost than trial division. Signs removed by squaring, endpoints, symmetric center and incomplete windows remain to be investigated.

## Interactive laboratory

The [Paper V laboratory](https://razolayer.github.io/prime-geometric/papers/05_phase_synchronization/index.en.html) visualizes all three curves, both phases, the corrected-factor branch and their FFT spectra. For P=93 and D=2, an interior numerical maximum near u=7.1183 has all three heights close to 0.955856 and corrected factors near 7 and 13; integer product 91 is checked independently. FFT uses uniform samples in the selected coordinate, Hann or rectangular windows and single-sided amplitude; spectra can be overlaid. This does not establish a frequency-based primality criterion or triple-coincidence equivalence.
