# Paper III — Modular clocks, residues and periodicities

[Español](README.md) · [English](README.en.md)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
Working manuscript, consolidation 0.3 · December 13, 2026 · Not peer reviewed.

The historical sections follow the [master document v0.2](../../archive/2026/PRIME_Investigacion_v0.2.md); editorial additions are marked. Exact equivalences imply neither priority nor complexity improvements.

## Prologue — What information remains when we stop walking?

*Explanatory prologue, December 17, 2026, reconstructing the mathematical thread from the retained material.*

[PrimeWalk](../02_geometric_walk/README.en.md) provides a position on each line and a horizontal error relative to the target. To compare lines of different slopes, horizontal displacements cannot be treated as having the same scale. Can the error be expressed in cell units and converted into a periodic signal?

On $x=b^2+by$, the slope of $y$ with respect to $x$ is $1/b$. Dividing horizontal error by $b$ consequently returns vertical distance. For 907, line 23 crosses the vertical at $y=16+10/23$, whereas its nearest vertex is at $y=16$. The fraction $10/23$ is not an externally introduced modulus: it is the cell fraction separating the two points. The integer lattice gives the ordinary remainder; the even-vertex lattice gives the signed residue.

The clock transforms this signed distance $\rho$ into a height that reaches 1 upon coincidence and is periodic over repeated even cells:

$$W=\cos^2(\pi\rho/2).$$

Substitution of geometric distance yields $\sin^2(\pi P/(2b))$. With $b$ fixed, increasing $P$ by two traverses clock positions. With $P$ fixed and $b$ varying, phase is nonuniform along $b$; changing to $z=1/b$ explains the constant frequency. FFT represents and measures periodicity, but cannot certify an integer maximum by itself.

The extension to a complementary real factor produces the gray curve of [Paper V](../05_phase_synchronization/README.en.md).

### Geometric origin: PrimeWalk → residue → clock (December 17, 2026)

[Paper II, §3.3.2](../02_geometric_walk/README.en.md) gives the full derivation. On $x=b^2+by$, the intersection with $x=P$ is at $y_*=P/b-b$. If $P=bq+r$, its fractional part is $r/b$, the original normalized residue. Restricting to PrimeWalk vertices with even ordinate, the nearest has $x_0=b(2\lfloor P/(2b)\rfloor+1)$ and $y_0=x_0/b-b$. Hence

$$y_*-y_0=\frac{P-x_0}{b}=\frac{(P\bmod 2b)-b}{b}.$$

Call this signed vertical displacement $\rho_b=R_b/b$. Since $y_0$ is even, a function with period 2 along the line represents lattice coincidence:

$$\boxed{W_P(b)=\cos^2\left(\frac{\pi\rho_b}{2}\right)=\cos^2\left(\frac{\pi y_*}{2}\right)=\sin^2\left(\frac{\pi P}{2b}\right)}.$$

The last step uses oddness of $b$. The clock height is 1 at an exact vertex; otherwise it represents displacement magnitude but loses its sign. Clocks are a periodic transform of PrimeWalk geometry rather than a new independent test. For 907, $b=23$ has nearest vertex 897 and $\rho_b=10/23$; $b=15$ has nearest vertex 915 and $\rho_b=-8/15$.

## 4. Clocks, residues and rational bands

### 4.1. Odd clock and signed residue

For each odd $b\ge3$,

$$R_b(P)=(P\bmod2b)-b,$$

$$W_P(b)=\cos^2\left(\frac{\pi R_b(P)}{2b}\right)=\sin^2\left(\frac{\pi P}{2b}\right).$$

For odd $P$, $R_b$ is even and

$$W_P(b)=1\iff R_b(P)=0\iff b\mid P.$$

As $P$ advances by two, the clock traverses $b$ positions. Fixed-residue curves $C_R(b)=\cos^2(\pi R/(2b))$ were studied as bands. Amplitude loses sign: 3 and 11 have opposite residues at $b=7$ and the same height.

For clocks $b_i$, the complete signed-signature period in $P$ is $\operatorname{lcm}(2b_i)$. For distinct primes it is $2\prod_i b_i$. Along the odd sequence, measured in steps of size 2, the period is $\operatorname{lcm}(b_i)$. This mechanism relates to wheel sieves and the Chinese remainder theorem (CRT).

### 4.2. Reciprocal coordinate and frequencies

With $z=1/b$:

$$W_P(1/z)=\frac12-\frac12\cos(\pi Pz),\qquad f=\frac P2,\quad T_z=\frac2P.$$

The irregularly spaced signal in $b$ becomes a constant-frequency sinusoid. Its maxima are at $z=(2j+1)/P$. The problem is not finding frequency (we already know $P$), but finding whether a maximum coincides with the reciprocal of a nontrivial integer divisor.

FFT of uniform samples in $z$ can estimate frequency; the points $z=1/b$ are nonuniform. Without an additional condition, neither FFT nor frequency identifies primality.

### 4.3. Reconstruction and rational-slope bands

Given two signed residues,

$$P=a(2k_a+1)+R_a=b(2k_b+1)+R_b,$$

and, for $a\ne b$,

$$P=\frac{2abm+bR_a-aR_b}{b-a},\qquad m=k_a-k_b.$$

Solutions form families indexed by $m$ and constrained by congruences. Determine the index and verify the original residues. Historical document 004, "Rational-slope bands", is mentioned in project records but its full text was not recovered. This formula is the portion supported by paper v0.1.

## 4.4. Spectral continuation

Experiment 007, FFT reconstruction by natural bands, is developed independently in [Paper IV](../04_spectral_sieve/README.en.md).

## 1. Two notions of clock

The original collision signal for an odd integer $N$ and odd candidate $b$ is

$$W_N(b)=\sin^2\left(\frac{\pi N}{2b}\right).$$

As $N$ advances by two, the clock has a period of $b$ steps, or $2b$ units of $N$. It reaches 1 exactly when $N/b$ is an odd integer. This reproduces divisibility testing and can be evaluated without trigonometry using integer residues.

A finer phase used in experiments is $\phi_b(N)=N\bmod b^2$. This is distinct from the minimum period of the signal. For prime $b$, multiples of $b$ that are not multiples of $b^2$ are precisely states with $b$ of exponent 1. Fine phases of clocks 2, 3 and 5 repeat every $\operatorname{lcm}(4,9,25)=900$.

| N | Phase mod 4 | Phase mod 9 | Phase mod 25 | Factorization |
|---:|---:|---:|---:|:---|
| 7 | 3 | 7 | 7 | prime |
| 907 | 3 | 7 | 7 | prime |
| 1807 | 3 | 7 | 7 | $13\cdot139$ |
| 2707 | 3 | 7 | 7 | prime |

Phase repetition does not guarantee primality. To reject divisibility by 2, 3 and 5, period 30 suffices, not 900. Fine phase preserves additional power information.

On the odd hyperbola, the first appearance of $q=1/7$ occurs at $N=7$; the state through 907 contains 831 distinct points, four of which were already present through 7. Its neighbors at 907 are $11/79$ and $11/75$. In reciprocal coordinate $t=1/q$, both are equidistant from 7 by $2/11$. This symmetry depends on the grid variant and horizon.

## Scope of the periodic sieve

For a set of small prime clocks, avoiding zeros is equivalent to coprimality with their product (wheel sieve). If every prime below the next prime r is covered, no composite below r² can escape for lack of a tested divisor, except that the prime divisors themselves must be handled separately. Phase period and certification horizon are different quantities. In band C1 of the odd clock, the signed residue has magnitude 2, not 1. Amplitude loses sign. FFT and frequency-reconstruction experiments do not justify a new primality test.

## Interactive laboratory

[Paper III's laboratory](https://razolayer.github.io/prime-geometric/papers/03_modular_clocks/index.en.html) switches between b and z=1/b, explores bands and signed residue, inspects a circular clock, and compares minimum and fine periods. Classification uses exact divisibility up to the square root; neither continuous samples nor finite signatures certify primality alone. 1807 versus 907 illustrates this distinction. The verifier for 5000 odd integers is [verify_clock_lab.cjs](../../tests/verify_clock_lab.cjs).
