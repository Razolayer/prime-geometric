# Paper XII — From frequency aliases to the parabolic sieve in natural bands

[Español](README.md) · [English](README.en.md) · [Interactive laboratory](https://razolayer.github.io/prime-geometric/papers/12_aliasing_parabolic_sieve/index.en.html)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
*Version 0.1 · December 17, 2026 · Preliminary manuscript, not peer-reviewed.*

## Abstract

We reconstruct the path from modular clock phases to a representation of sieving by parabolas. Starting with the reciprocal-coordinate PrimeWalk signal and the historical case $P=7$, we distinguish the alias of a periodically sampled clock from the ambiguity of reconstructing a frequency from nonuniform samples. We derive quadratic-sized representatives of the Wilson signature and frequency families parameterized by the number of complete oscillations. We study single-tone compatibility, the minimum number of tones in positive superpositions, and the recovery of the prime base of a prime power. Interpolation of heights, frequencies, displacements, and cycle indices yields different results; exact examples and counterexamples are documented. Direct interpolation of the indices $(7,5),(11,5),(13,6)$ yields a parabola centered at 9 that detects precisely the multiples of 3. Its extension to groups of parabolas recovers classical divisibility sieving in natural bands. We also prove that a single local parabola cannot, in general, test all active clocks in a band by integrality.

**Keywords:** PrimeWalk, modular clocks, aliasing, signed phase, squared sine, interpolation, quadratic residues, sieve of Eratosthenes, natural bands.

## Prologue — From a huge frequency to a small geometric question

*An explanatory reconstruction of the December 17, 2026 exploration, not a verbatim transcript or a claim of priority.*

In [Paper II](../02_geometric_walk/README.en.md), the vertices of the walk reveal collision errors. Dividing the error by the clock scale gives a normalized residue. [Paper III](../03_modular_clocks/README.en.md) represents it as phase; [Paper IV](../04_spectral_sieve/README.en.md) organizes frequencies and prime clocks in natural bands; [Paper V](../05_phase_synchronization/README.en.md) studies signals and coincidence. Meanwhile, [Papers IX–XI](../09_geometric_wilson/README.en.md) relate phases, hyperbolas, and factorials. Paper XI in particular distinguishes preserving modular information from recovering the entire factorial magnitude.

The original question was whether a very slow alias of two clocks could reconstruct the factorial displacement from a few hyperbolic points. For 7, the values 43, 103, 720, and 5040 kept reappearing: frequency $1/7$, observed every 720 units, behaves like a clock moving one step backward. But 300 also leaves that residue. This required distinguishing phase, accumulated turns, the alias period, and geometry restricting the candidates.

The investigation shifted from recovering a factorial to finding compact representatives of its observables. A sine-squared signal vanishing at one clock and exhibiting the signed defect $-1/P$ at another yields a first alias through an inverse sine. The additional complete cycles parameterize the remaining frequencies. Two harmonics then allowed us to study prime powers; we subsequently attempted to interpolate the cycle indices of several candidates.

The decisive step was to stop interpolating $N$ (the displacement associated with frequency) and fit $n$ (the cycle index) directly. The points $(7,5),(11,5),(13,6)$ define a parabola with axis at 9. Its integrality excludes precisely the multiples of 3. Could one parabola confirm all active clocks in a band? Not in general: the precise obstruction connects the construction to classical sieving.

## 1. Conventions: from residue to tone

We use odd candidates $P\ge3$, odd clocks $b$, and reciprocal coordinate $x=1/b$. Even clocks may appear as auxiliary geometric references but are not active clocks in the odd sieve.

For integer displacement $N$, the ordinary modular phase is

$$u_b(N)=\frac{N\bmod b}{b}.$$

Its nearest signed representative is $r_b(N)/b$, where $r_b(N)\equiv N\pmod b$ and, for odd $b$, $-(b-1)/2\le r_b(N)\le(b-1)/2$. This convention differs from the centered residue on a lattice of period $2b$ used in other experiments in Paper III. The value $-1/P$ means one modular backward step, not a negative sine amplitude.

Our tone is

$$W_f^{(s)}(x)=\sin^2\!\bigl(\pi f(s-x)\bigr),\qquad f=N/2.$$

The angular period of the squared sine is $\pi$; $f$ counts complete oscillations per unit of $x$, rather than the frequency of the unsquared sine. For integer $f$, the choices $s=0$ and $s=1$ give the same heights. For half-integer $f$, these origins differ. Setting $s=1$ puts the initial clock at zero; requiring zero at $x=0$ as well forces integer $f$, or even $N$. In an odd walk starting at 1, the reached integer is $N+1$, with even $N$.

If $N\equiv-1\pmod P$ and $s=1$, the target height is

$$H_P=\cos^2\!\left(\frac{\pi}{2P}\right).$$

Indeed, writing $N=PM-1$ gives

$$f(1-1/P)=M(P-1)/2-(P-1)/(2P).$$

The first term is integral. By symmetry, the same height may correspond to residue $+1$ in the appropriate branch. Signed phase must be retained separately from height.

## 2. Sampling aliases and displacement families

### 2.1. The alias of 7 in 720

Let a clock have period $P$ and positive sampling interval $G$. With nearest signed residue $r=r_P(G)$, write $G=Pk+r$. Sampling a complex clock of frequency $1/P$ gives a phase increment $G/P\equiv r/P\pmod1$ in turns per sample. In original time units the alias frequency is

$$f_{\rm a}=\frac1P-\frac{k}{G}=\frac{r}{PG}.$$

For nonzero $r$ its period is $PG/|r|$. When $G=720$ and $P=7$,

$$720/7=103-1/7,\qquad f_{\rm a}=-1/5040.$$

The period is $5040=7!$ because $G=6!$ and $r=-1$. Wilson's theorem explains the corresponding identity for $G=(P-1)!$ and prime $P$. It does not identify $G$ from the normalized alias alone when the time scale is lost.

The same normalized alias appears for $G=300$, whose absolute alias frequency is $-1/2100$. Mixing the alias of 720 with a $1/5040$ reference moves it to DC, but that reference already encodes the desired result if constructed from 720.

### 2.2. Repeated signatures

For clocks 3, 5, and 7, even displacements with zero in 3 and 5 and signed residue −1 in 7 satisfy

$$G=90+210j,\qquad j\ge0.$$

| G | $r_3,r_5,r_7$ | $(G+1)/7$ | Alias period |
|---:|---:|---:|---:|
| 90 | (0,0,−1) | 13 | 630 |
| 300 | (0,0,−1) | 43 | 2100 |
| 510 | (0,0,−1) | 73 | 3570 |
| 720 | (0,0,−1) | 103 | 5040 |
| 930 | (0,0,−1) | 133 | 6510 |

Adding clock 9 requires $9\mid G$, leaving $G=90+630j$; clock 15 is redundant when 3 and 5 already vanish.

For the hyperbola $y=P/x$ and the line $y=Mx$, the intersection satisfies $x^2=P/M$, $y^2=PM$. When $G=PM-1$, subtracting one from the squared height recovers the displacement. In a previously studied arc for 7, $1/15<7/M<5/73$, so $102.2<M<105$. The only admissible odd $M$ there is 103. The value 43 occupies another position in the family. Equal phases do not imply equal geometric arcs. No universal factorial-independent arc selector has been established.

### 2.3. What the zero tone means

The normalized DFT of the instantaneous residue vector $(0,0,-1/7)$ has magnitude $1/21$ in all three bins, including DC. All displacements in the table share that vector, so the DFT cannot distinguish them. By contrast, a full temporal period of ordinary clock-7 residues has mean $3/7$; its signed version has mean zero. A sample at $x=0$, a constant phase reference, and a DC coefficient are distinct objects.

An ordinary FFT on three nonuniform samples does not retrieve their physical frequency. The three-index DFT of $(0,H_P,0)$ has magnitude $H_P/3$ in every bin. Samples at $0,1/P,1/b$ must be treated with their actual coordinates and fitted to the phase model.

## 3. Quadratic-sized representatives and local frequency recovery

### 3.1. Auxiliary reference P−1

For $N=P^2-1$,

$$N/(P-1)=P+1,\qquad N/P=P-1/P.$$

Thus the reduced representative

$$f_0=\frac{P^2-1}{2}$$

reproduces two observables without building factorials: $f_0=24$ for 7 and 60 for 11. For every odd $P\ge5$, $f_0$ divides $(P-1)!/2$, since $P-1$, $(P+1)/2$, and 2 are three distinct factors in the factorial.

By the Chinese remainder theorem, all integer frequencies maintaining zero at $1/(P-1)$ and signed displacement residue −1 at $P$ are

$$f=f_0+jP(P-1),\qquad j\in\mathbb Z,$$

restricted to positive frequencies. For odd prime $P\ge5$, Wilson ensures that $(P-1)!/2$ lies in the family.

| P | $f_0$ | Frequency spacing | Factorial index j |
|---:|---:|---:|---:|
| 5 | 12 | 20 | 0 |
| 7 | 24 | 42 | 8 |
| 11 | 60 | 110 | 16494 |
| 13 | 84 | 156 | 1535261 |

For 7, $24+8\cdot42=360$, whose double is 720. If $f$ must also be a multiple of $f_0$, the congruence requires $f=f_0(1+sP)$ for an integer $s$. For 7, the first positive representatives are 24, 192, 360. Additional synchronization with 5 selects 360 in this sequence, but minimality under that condition does not generalize to all primes. The factorial index remains unknown without further information.

### 3.2. Measuring oscillations rather than counting all turns

For $P$ complete oscillations,

$$\Delta x_P=P/f,\qquad 2/\Delta x_P=N/P.$$

For $f=360$, seven oscillations occupy $7/360$ units of $x$ and the doubled reciprocal is $720/7=103-1/7$. For $f=24$ it is $48/7=7-1/7$. The small representative already has the defect; this identity does not select the factorial.

The complementary angle for 7 is $4\pi/7$, or $720^\circ/7$. Its coincidence with $6!$ is unit-dependent: it is simply $2/7$ turns. No intrinsic number-theoretic significance is assigned to the conventional 360 degrees per turn.

A different, unit-independent coincidence emerged by comparing the phase accumulated by $P!$ between $1/(P-1)$ and $1/P$ with the first representative of another candidate $Q$: $(P-2)!/2=(Q^2-1)/2$. It is equivalent to $(P-2)!+1=Q^2$, the classical Brocard–Ramanujan problem [2]. For $P=7$, $Q=11$. This is not a general rule; the equation is an open problem.

### 3.3. Returning to odd clocks P−2 and P

The clock $P-1$ was auxiliary. The adjacent odd-clock interval is

$$\Delta x=1/(P-2)-1/P=\frac{2}{P(P-2)}.$$

With origin $s=1$, define the principal angle

$$\alpha_P=\arcsin\sqrt{H_P}=\frac{P-1}{2P}\pi.$$

The phase correction must be subtracted in consistent angular units: $\theta=n\pi-\alpha_P$, not radians from cycles. Here $n\ge1$ is the integer arrival-cycle index: $n-1$ complete cycles plus the complementary segment. Equivalently one may use $j=n-1$ extra complete cycles and add $(P+1)\pi/(2P)$.

Family A gives zero phase; family B gives signed displacement defect $-1/P$:

$$f_A(P,n)=\frac{n\pi}{\pi\Delta x},\qquad f_B(P,n)=\frac{n\pi-\alpha_P}{\pi\Delta x}.$$

Doubling,

$$N_A/P=(P-2)n,$$
$$\boxed{N_B/P=(P-2)n-\frac{P-3}{2}-\frac1P.}$$

In particular,

$$N_B=(P-2)(Pn-(P-1)/2),\qquad M=(N_B+1)/P=(P-2)n-(P-3)/2.$$

For every odd $P$ and integer $n$, $P-2\mid N_B$ and $N_B\equiv-1\pmod P$. With $s=1$ the phase at $1/(P-2)$ is integral, because $(b-1)/2$ is integral and $b\mid N_B$. At $1/P$ the height is $H_P$. Requiring zero at $x=0$ as well selects $n\equiv(P-1)/2\pmod2$, which makes $N_B$ even.

| P | n | $f_B$ | $N_B/P$ |
|---:|---:|---:|---:|
| 7 | 1 | 10 | $3-1/7$ |
| 7 | 5 | 80 | $23-1/7$ |
| 9 | 5 | 143.5 | $32-1/9$ |
| 11 | 1 | 27 | $5-1/11$ |
| 11 | 5 | 225 | $41-1/11$ |
| 13 | 6 | 396 | $61-1/13$ |

Four complete cycles plus the complementary segment correspond to $n=5$, not $n=4$, in the subtraction convention. The half-integer frequency for 9 is valid with origin 1 but does not also vanish at 0. This is a parity effect, not a primality test.

Existence at the two clocks is not a primality criterion because $\gcd(P,P-2)=1$ for every odd $P$. Replacing $n$ with $n^2$ adds a new restriction absent from the derivation. The least positive $v$ satisfying $P\mid v^2$ is $\prod q^{\lceil e_q/2\rceil}$ for $P=\prod q^{e_q}$ (for example, $v=9$ at 27). This detects repeated exponents, not primality: both 15 and a prime are square-free and have $v=P$.

## 4. Simultaneous compatibility and minimum tone count

Use integer $f$, origin $s=0$, and all odd clocks $3\le b<P$. Let

$$L=\operatorname{lcm}(3,5,\ldots,P-2),$$

with $L=1$ for 3. A single tone $W_f(x)=\sin^2(\pi f x)$ vanishes at all these samples exactly when $L\mid f$. We want height $H_P$ at the target as well, with signed phase condition $2f\equiv-1\pmod P$.

**Theorem 1 (one tone).** Such a frequency exists if and only if $P$ is prime. The congruence $2Lm\equiv-1\pmod P$ is solvable exactly when $\gcd(L,P)=1$: an odd composite has a proper odd divisor included in $L$, whereas a prime does not. If only height is retained, the branch $2f\equiv+1\pmod P$ gives the same existence condition. The one-tone requirement and the set of samples are essential.

At 9, zero at clock 3 requires $f=3m$, giving only heights 0 or $3/4$ at $1/9$, below the target $\cos^2(\pi/18)\simeq0.96984631$. No single frequency, however large, satisfies the samples.

### 4.1. Prime powers: two harmonics

Consider finite sums of unshifted tones with strictly positive coefficients, constrained to stay in $[0,1]$. A zero of the sum forces every tone to vanish, so all frequencies must be multiples of $L$.

If $P=q^e$ with odd prime $q$ and $e\ge2$, then $\gcd(P,L)=P/q$. The attainable phases of $f/P$ have reduced denominator dividing $q$. Their maximum height is

$$y_0=\cos^2(\pi/(2q))<H_P.$$

Choose $f_1$ attaining $y_0$ at $1/P$ and let $f_2=2f_1$. Putting $y(x)=\sin^2(\pi f_1x)$ gives $\sin^2(2\pi f_1x)=4y(x)(1-y(x))$. Select

$$A=\frac{H_P(2y_0-1)}{y_0^2},\qquad B=\frac{H_P}{4y_0^2}.$$

Then

$$S(x)=Ay(x)+B\sin^2(2\pi f_1x)=H_P\left[1-\frac{(y(x)-y_0)^2}{y_0^2}\right].$$

Since $3/4\le y_0<1$ and $0\le y\le1$, $0\le S\le H_P\le1$. Both tones vanish at all earlier clocks and the sum reaches $H_P$ at $P$. Exactly **two** tones are necessary and sufficient in this positive model. This reconstructs a height, not an unattainable signed modular phase.

For 9, choose 105 and 210, with $A=8H_P/9$ and $B=4H_P/9$. For 15, $15\mid L$, so no allowed tone can be nonzero there. In general, when $P$ has at least two distinct prime factors, every maximal prime-power factor is smaller than $P$, hence $P\mid L$.

| Odd P type | Minimum tones under this model |
|---|---:|
| Prime | 1 |
| Prime power, exponent ≥2 | 2 |
| Composite with distinct prime factors | No solution |

The classification does not extend to arbitrary signals. At 15, tones 2 and 25027 have equal heights at all earlier odd clocks: the latter is congruent to the former modulo 5,7,11,13 and to its opposite modulo 9. Their heights differ at 15; an appropriately scaled difference matches the required samples, but can be negative between them. Positivity and phase restrictions are essential.

### 4.2. Prime-base signature in amplitudes and phases

The choice of a mixture maximized at $y_0$ gives

$$\boxed{A/B=4\cos(\pi/q).}$$

It is invariant under the exponent $e$ for this construction, not for arbitrary mixtures. The ratios are 2 for 9 and 27, $1+\sqrt5$ for 25, and $4\cos(\pi/7)$ for 49.

| P | L | Least multiplier attaining $y_0$ | $f_2/f_1$ |
|---:|---:|---:|---:|
| 9 | 105 | 1 | 2 |
| 25 | 334639305 | 2 | 2 |
| 27 | 1673196525 | 1 | 2 |
| 49 | 13835020108241056725 | 3 | 2 |

For 121, compute $L\bmod121=22$ without supplying its factor and search for the maximum attainable height. The first maximum is at $f_1=3L$. It gives $y_0=0.979746486807\ldots$ and $A/B=3.837971894458\ldots$. Inverting $q=\pi/\arccos(A/(4B))$ recovers 11.

One can avoid fitting amplitudes. Sampling the same tone at clock $P/2$, i.e. $x=2/P$, gives $\sin^2(\pi/q)$ when the maximum was selected. More directly, reduce the phase fraction: at 121, $66/121=6/11$ (or $55/121=5/11$) reveals 11. This amounts to computing a gcd with $P$ after constructing a synchronized frequency. It is not fast factorization: the common period $L$ grows enormously and the multiplier search has a cost.

More generally, let $d=\gcd(L,P)$ and $Q=P/d$. For $Q>1$ the phase grid has denominator $Q$ and maximum height $\cos^2(\pi/(2Q))$; for $Q=1$ every allowed tone vanishes. This connects to the LCM invariant in Paper VIII.

## 5. Two samples, aliases, and interpolation

For integer frequency $f$, known residues $a=f\bmod P$ and $b=f\bmod(P-1)$ determine the CRT class

$$f_0=a+P((b-a)\bmod(P-1)),\qquad f=f_0+jP(P-1).$$

At 121, $(a,b)=(66,45)$ yields $f_0=12045$ and alias spacing 14520; frequencies 12045 and 26565 share both phases. Clock 1 only fixes the integer origin; the sample at $P/2$ is the doubled angle at $P$. Heights alone lose the sign. The compact frequency represents the two samples, not all earlier clocks.

### 5.1. Interpolating quotients in P is not interpolating n

For family B, set

$$Y(P,n)=N_B/P=(P-2)n-(P-3)/2-1/P.$$

Interpolating linearly between 7 and 11 at 9 gives the effective index

$$n_9=\frac{5n_7+9n_{11}}{14}-\frac4{4851}.$$

For equal indices it is $n-4/4851$. Quadratic interpolation at 7,11,13 gives

$$n_9=\frac{5n_7+27n_{11}-11n_{13}}{21}-\frac{16}{63063}.$$

These are exact rational errors, not numerical noise. But allowing linear interpolation between different index coordinates removes the general noncoincidence: at $n_7=59$ and $n_{13}=32$, the heights $293-1/7$ and $347-1/13$ yield exactly $319-1/9$ at $n_9=46$ with weights $14/27,13/27$. Integer frequencies are preserved. Furthermore, interpolating 11 between 7 and 13 at equal indices gives error $-8/9009$, so an interpolation error alone cannot distinguish composites.

### 5.2. Fitting N(P): smooth curves and tacit parity

We fit quadratics in $N$ through 7,11,13. Integer frequencies require odd $n_7,n_{11}$ and even $n_{13}$. The Lagrange weights at 9 are $1/3,1,-1/3$, yielding

$$N_9=\frac{35n_7+297n_{11}-143n_{13}-84}{3}.$$

| $(n_7,n_{11},n_{13})$ | $N_7,N_{11},N_{13}$ | Predicted $N_9$ | $N_9/9$ |
|---|---|---:|---:|
| (1,3,4) | (20,252,506) | 90 | 10 |
| (5,7,8) | (160,648,1078) | 342 | 38 |
| (13,11,10) | (440,1044,1364) | 736 | $82-2/9$ |
| (5,5,6) | (160,450,792) | 718/3 | $27-11/27$ |
| (1,21,28) | (20,2034,3938) | 728 | $81-1/9$ |

All are increasing convex quadratics over the fitting interval. To obtain $N_9\equiv-1\pmod9$, the numerator must be 24 modulo 27, equivalent to $n_7-n_{13}\equiv0\pmod{27}$. With differing parity, the smallest possible absolute difference is 27. The zero condition is $n_7-n_{13}\equiv-3\pmod{27}$.

An exact scan over odd $1\le n_7,n_{11}\le21$ and even $2\le n_{13}\le22$, restricted to increasing convex curves, produced 175 fits: 16 gave zero residue at 9, 44 other integer residues, 115 nonintegers, none −1. The last row at a larger index range refutes the universal conclusion: $728$ is even an admissible family-B alias of 9 with $n_9=12$.

The rule $(t,t+2,t+3)$ with positive odd $t$ forces $N_9=9(7t+3)$. It is not an independent classification of the composite, because the index relation was chosen for that effect.

### 5.3. The (5,5,6) family and extrapolation

The continuity rule $(t,t,t+1)$ preserves integer frequency for odd $t$. Its first increasing convex fit at positive odd $t$ is $t=5$:

$$12N(P)=197P^2-2676P+10999.$$

Its axis is at $P=1338/197\simeq6.791878$, **not** at 9. The recovered index is rational,

$$n(P)=5+\frac{143(P-7)(P-11)}{12P(P-2)},$$

rather than parabolic. Replacing 5 with $t$ translates $n(P)$ by an integer; at 9 the original index is $802/189$. Extrapolating without refitting gives

| P | Predicted N | $N/P$ |
|---:|---:|---:|
| 9 | 718/3 | $27-11/27$ |
| 15 | 3796/3 | $84+16/45$ |
| 17 | 1870 | 110 |
| 19 | 2606 | $137+3/19$ |
| 23 | 4472 | $194+10/23$ |

Prime 17 produces zero, because $10999=17\cdot647$. Also $10999+12=11011=7\cdot11^2\cdot13$. For $P$ coprime to 12 and integer $N(P)$, the constant term determines the modular residue; no new prime coprime to 12 can give −1 unless it divides 11011, whose prime factors are precisely those already used. The condition also arises on requiring integral $n(P)$; it is not sufficient in every case.

With anchors $P-2,P+2,P+4$ and indices $(t,t,t+1)$, the extra index at the last point contributes $-(P+4)(P+2)/(3P)$ to the interpolated quotient. Combined with the previous residual term it contains $-11/(3P)$. For 9,15,39, multiples of 3, the remainder is integral. Changing the gaps changes the weights and the error. The recurring 11 is thus explained by the fit.

## 6. Changing the fitted variable: the index parabola

The decisive observation was that 7 and 11 share $n=5$. Interpolating **n directly**, rather than N or N/P, gives an entirely different parabola:

$$\boxed{Q_3(P)=5+\frac{(P-7)(P-11)}{12}=\frac{14}{3}+\frac{(P-9)^2}{12}.}$$

Its axis is exactly $P=9$, with minimum $14/3$.

| P | $Q_3(P)$ |
|---:|---:|
| 7 | 5 |
| 9 | $4+2/3$ |
| 11 | 5 |
| 13 | 6 |
| 15 | $7+2/3$ |
| 17 | 10 |
| 19 | 13 |
| 21 | $16+2/3$ |
| 23 | 21 |
| 25 | 26 |
| 27 | $31+2/3$ |
| 29 | 38 |

**Proposition 2.** For every odd P, $Q_3(P)$ is integral if and only if $3\nmid P$.

**Proof.** Set $u=(P-9)/2\in\mathbb Z$. Then $Q_3=(u^2+14)/3$. A square is 0 or 1 modulo 3, and 14 is 2 modulo 3, so integrality is equivalent to $u\not\equiv0\pmod3$, or $3\nmid P$. Multiples of 3 have fractional defect $2/3$. $\square$

Composite 25 passes, so the parabola is not a general primality criterion. Its axis is $3^2$, the beginning of the band where clock 3 activates. Within $9\le P<25$ for odd P, excluding multiples of 3 characterizes primes. This recovers geometrically the natural-band sieve of Paper IV.

## 7. Parabolic sieve in natural bands

For an odd prime clock $q$ and $r=1,\ldots,(q-1)/2$, define

$$\boxed{Q_{q,r}(P)=C+\frac{((P-q^2)/2)^2-r^2}{q},\quad C\in\mathbb Z.}$$

C is an arbitrary vertical translation and can be chosen sufficiently large for nonnegative indices. All parabolas of a group are centered at $q^2$, the beginning of its natural band. The preceding example is $Q_{3,1}$ with $C=5$.

**Theorem 2.** For odd prime $q$ and odd $P$, at least one parabola in the group is integral if and only if $q\nmid P$.

**Proof.** Let $u=(P-q^2)/2$. Integrality is equivalent to $u^2\equiv r^2\pmod q$, hence $u\equiv r$ or $-r\pmod q$. The chosen representatives, with both signs, cover all nonzero residues. Since 2 is invertible and $q^2\equiv0\pmod q$, this is equivalent to $q\nmid P$. $\square$

For 5, the two branches are $r=1,2$; for 7, they are $r=1,2,3$. A single nontrivial quadratic congruence modulo $q>3$ cannot admit all $q-1$ nonzero residues, having at most two roots in the residue field.

In band $q_k^2\le P<q_{k+1}^2$, use the groups of odd primes $q\le q_k$. An odd candidate P in this band is prime if and only if **within each active group** some branch is integral. Union within groups and intersection across groups are essential. No even clock needs activation.

| P | Clock 3: integral branch | Clock 5: integral branch | Clock 7: integral branch if active | Verdict |
|---:|---:|---:|---:|---|
| 25 | 1 | — | inactive | composite |
| 27 | — | 1 | inactive | composite |
| 29 | 1 | 2 | inactive | prime |
| 31 | 1 | 2 | inactive | prime |
| 35 | 1 | — | inactive | composite |
| 37 | 1 | 1 | inactive | prime |
| 47 | 1 | 1 | inactive | prime |
| 49 | 1 | 2 | — | composite |
| 53 | 1 | 1 | 2 | prime |
| 77 | 1 | 1 | — | composite |
| 97 | 1 | 1 | 3 | prime |

The construction is equivalent to the sieve of Eratosthenes limited by the square root. It does not eliminate the need to know or generate preceding prime clocks. Enumerating $(q-1)/2$ branches does not automatically improve complexity.

## 8. Can a single parabola confirm an entire band?

In general, no, even locally. Consider odd candidates in $25\le P<49$ and let $z=(P-29)/2$. A real quadratic integral at 29 and 31 can be expressed as

$$Q(z)=c+dz+a z(z-1),\qquad c,d\in\mathbb Z.$$

Integrality at primes 37 and 41 forces $12a,30a$ to be integers ($z=4,6$). Consequently $6a=30a-2(12a)$ is integral. But at composite 35 ($z=3$), $Q(3)=c+3d+6a$ is necessarily integral. **No single parabola** accepts all primes and rejects all composites in that band by integrality, regardless of fit precision.

A single higher-degree curve can combine the active clocks:

$$F_{\mathcal Q}(P)=\sum_{q\in\mathcal Q}\frac{P^{q-1}-1}{q},$$

where $\mathcal Q$ is the set of active odd prime clocks. Fermat's little theorem makes a summand integral exactly when $q\nmid P$. Fractional denominators cannot cancel between different prime clocks: multiply by $\prod q$ and reduce modulo one q to isolate that term. Therefore

$$F_{\mathcal Q}(P)\in\mathbb Z\quad\Longleftrightarrow\quad\gcd(P,\prod_{q\in\mathcal Q}q)=1.$$

For $25\le P<49$ the quartic is

$$F(P)=\frac{P^2-1}{3}+\frac{P^4-1}{5}.$$

As the band increases, the degree grows (for nonempty $\mathcal Q$, it equals the largest active q minus one). A single elegant curve does not necessarily compress independent divisibility conditions.

## 9. Results, limitations, and agenda

**Proved results.** (i) Signed sampling alias and period; (ii) two-clock frequency classes and quadratic-sized representatives; (iii) inverse-sine reconstruction with additional cycles in reciprocal coordinates, explicitly tracking the phase origin; (iv) one, two, or no positive-tone classification; (v) exact amplitude and phase relationships for synchronized prime powers; (vi) interpolation errors and smooth-fit counterexamples; (vii) parabolic sieving by groups and an obstruction to a single local parabola.

**Limitations.** The defect $-1/P$ can be generated for any odd P. Squared heights lose sign and aliases; DC cannot identify frequency. Factorial selection remains unresolved. The amplitude ratio requires synchronization and maximum selection. Interpolation may encode primes provided in the input rather than infer new ones. The parabolic sieve is a representation of modular arithmetic, not a new efficient primality test. The synthesis from frequencies to parabolas is documented here without claiming priority for classical theorems.

**Agenda.** Investigate genuine compression of the parabolic groups or simultaneous conditions, compare operation and bit complexity with classical sieves, and ask whether an independent geometric restriction can select factorial aliases. Do not treat regularity fitted after learning primality as a proof of independent prediction.

## 10. Reproducible verification

From the repository root:

~~~bash
python tests/verify_spectral_parabolic_sieve.py
~~~

The verifier uses exact integers and fractions for alias families, interpolation, the fit scan, and band sieving. Trigonometric examples use tolerance only where necessary. Mathematical proofs do not depend on the finite scan. The verifier passed all checks, including 175 local fits and 2,500 odd candidates from 3 to 5001, with zero mismatches against independent trial division.

## References and scope

[1] Encyclopedia of Mathematics, “Wilson theorem.” <https://encyclopediaofmath.org/wiki/Wilson_theorem>.  
[2] Eric W. Weisstein, “Brocard's Problem,” MathWorld, <https://mathworld.wolfram.com/BrocardsProblem.html>; American Mathematical Society, “The Problem of Brocard,” 2013, <https://blogs.ams.org/mathgradblog/2013/08/08/problem-brocard/>.

Internal background: [II](../02_geometric_walk/README.en.md), [III](../03_modular_clocks/README.en.md), [IV](../04_spectral_sieve/README.en.md), [V](../05_phase_synchronization/README.en.md), [VII](../07_hyperbolic_impacts/README.en.md), [VIII](../08_modular_invariants/README.en.md), [IX](../09_geometric_wilson/README.en.md), [X](../10_factorial_geometry/README.en.md), and [XI](../11_factorial_information_compression/README.en.md).

**Conclusion.** Passing from phase to frequency, frequency to cycle index, and cycle index to parabola reveals what information is retained and what is lost. The parabolic filter geometrically realizes sieving in natural bands. Its local limitation explains why a seemingly simple interpolation cannot unify all clocks.

