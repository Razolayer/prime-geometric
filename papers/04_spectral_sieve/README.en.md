# Paper IV — Spectral representation of prime numbers in natural bands

[Español](README.md) · [English](README.en.md)

**Ariel Lugones (Razolayer) · PRIME Geometric**  
Working manuscript · December 17, 2026 · Not peer reviewed.

## Abstract

A prime sieve is represented as a selective frequency-rejection system. In the odd clock's reciprocal coordinate, each candidate P corresponds to frequency f=P/2. Natural bands are defined between consecutive prime squares. Coverage of all clocks through the lower prime exactly characterizes prime tones in each band. A mask of periodic combs is synthesized by inverse discrete transform and recovered by FFT. No sieve-independent primality certificate or complexity improvement is proposed.

## Prologue — From geometric collision to frequency separation

In [Paper II](../02_geometric_walk/README.en.md), PrimeWalk traverses families of odd lines and parabolas. Dividing the horizontal error P−x₀ by the coefficient b of the line x=b²+by gives signed vertical distance ρ. [Paper III](../03_modular_clocks/README.en.md) converts that distance into W=cos²(πρ/2)=sin²(πP/(2b)); maximum W=1 expresses exact collision.

The substitution z=1/b converts W into ½−½cos(πPz), a wave with frequency f=P/2. Experiment 007 asked what happens when, instead of observing one P, all candidates in a frequency band are represented simultaneously and every clock rejects its known collisions. An individual clock's maxima translate into a rejection comb of its multiples; combining combs retains only tones without collisions.

A band is not an arbitrary window: its boundary is determined by the next prime clock needed to certify composites.

## 1. Provenance of experiment 007

The historical branch "007 — Reconstruction of primes by FFT" was discussed with combined clocks on November 27–28, 2026. The case of clocks $3,5,7,11,13,17,19$ and interval $361\le P<529$, corresponding to $180.5\le f<264.5$ under $f=P/2$, was recovered, including the example $P=367$, $f=183.5$. The original common-grid reconstruction script is unavailable; this implementation is an explicit, reproducible reconstruction of the natural-band and comb model.

## 2. From clocks to natural bands

Let $p$ and $q$ be consecutive odd primes. The natural band of the last clock $p$ is

$$\boxed{p^2\le P<q^2,\qquad p^2/2\le f=P/2<q^2/2}.$$

If odd $P$ within this band is composite, it has a prime factor at most $\sqrt P<q$, which is one of the prime clocks through $p$. Conversely, a prime in the band exceeds every covered clock and collides with none. Absence of simultaneous collisions with **all prime clocks through $p$** consequently characterizes exactly the primes in the band. This is the classical sieve's coverage condition; FFT is its spectral representation.

| Last clock $p$ | Next $q$ | P band | f band |
|---:|---:|---:|---:|
| 3 | 5 | [9,25) | [4.5,12.5) |
| 7 | 11 | [49,121) | [24.5,60.5) |
| 19 | 23 | [361,529) | [180.5,264.5) |
| 29 | 31 | [841,961) | [420.5,480.5) |

## 3. Comb formation and spectral reconstruction

For $P=2k+1$, clock $b$ collides when $P\equiv b\pmod{2b}$, i.e. $k\equiv(b-1)/2\pmod b$. Each clock generates a rejection comb of period $b$ in the tone index (or frequency $f=k+1/2$). For an active set of clocks $S$, define

$$M(k)=\prod_{b\in S}\left(1-\mathbf 1_{\,k\equiv(b-1)/2\pmod b}\right).$$

The mask is 1 for surviving tones and 0 for colliding tones. For local reconstruction within $p^2\le P<q^2$, set $k_0=(p^2-1)/2$, $J=(q^2-p^2)/2$, and let $L$ be the smallest power of two at least $J$. The sequence $M_j=M(k_0+j)$, $0\le j<J$, is zero-padded to $L$. Its complex signal is

$$s_n=\frac1L\sum_{j=0}^{L-1}M_j e^{2\pi i jn/L},\qquad 0\le n<L.$$

This IFFT synthesizes the joint baseband comb. The FFT of $s_n$ recovers $M_j$ to numerical precision; each bin is assigned physical frequency $f_j=p^2/2+j$ and integer $P_j=p^2+2j$. The frequency offset and reconstruction direction are essential: clock constraints construct the mask. FFT neither discovers primes independently of them nor replaces the sieve. This implementation is not claimed to be identical to the historical common-grid experiment.

Disabling a clock before $q$ may allow composites colliding only with that clock to survive. With all seven clocks through 19, the 27 primes of [361,529) appear. Disabling 19 also retains 361 and 437: false positives of the incomplete signature. The general guarantee ends before the square of the first omitted prime. Example 907 lies in [841,961) at $f=453.5$.

The [interactive laboratory](https://razolayer.github.io/prime-geometric/papers/04_spectral_sieve/index.en.html) offers 24 bands through clock 97, toggles for each clock, comb views, synthesized signal, FFT and verified tones. The verifier checks 5096 odd positions, individual omissions, and the transform against direct DFT. Exact tone classification is checked by divisibility; the visual reconstruction is evaluated separately.

## 4. Reproducibility and scope

- [Numerical model](../../assets/js/spectral-math.js) and [verifier](../../tests/verify_spectral_lab.cjs): run `node tests/verify_spectral_lab.cjs`.
- Exact coverage is a property of the sieve of Eratosthenes. FFT reconstructs an already constructed mask; divisibility is retained as an independent control.
- Account for mask construction and transformation cost when comparing algorithms. No advantage over a classical sieve has been demonstrated.
- The three-curve FFT in [Paper V](../05_phase_synchronization/README.en.md) uses a different signal: samples of hyperbolic curves, not a mask of odd integers.
