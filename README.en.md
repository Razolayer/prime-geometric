# PRIME Geometric

**Geometric exploration of prime numbers and integer structures**

Author: **Ariel Lugones (Razolayer)** · Argentina  
Research collection · December 17, 2026 · Preliminary manuscripts, not peer reviewed.

[Español](README.md) · [English interactive portal](https://razolayer.github.io/prime-geometric/index.en.html) · [Research index](RESEARCH_INDEX.en.md)

PRIME Geometric investigates primality through integer collisions, hyperbolas, discrete walks, modular clocks, phase synchronization, grids, areas, subdivisions and factorial geometry. Prime Geometric Walk is the earlier project name and remains one research branch, rather than defining the entire program.

## Research

| Paper | Topic |
|---|---|
| I | [Integer collisions and geometric factorization](papers/01_integer_collisions/README.en.md) |
| II | [Discrete walk and rational-slope bands](papers/02_geometric_walk/README.en.md) |
| III | [Modular clocks, residues and periodicities](papers/03_modular_clocks/README.en.md) |
| IV | [Spectral representation of primes in natural bands](papers/04_spectral_sieve/README.en.md) |
| V | [Hyperbolic phase synchronization and envelopes](papers/05_phase_synchronization/README.en.md) |
| VI | [Primoids and transformable grids](papers/06_primoids/README.en.md) |
| VII | [Historical impacts on the unit hyperbola](papers/07_hyperbolic_impacts/README.en.md) |
| VIII | [Modular subdivision invariant](papers/08_modular_invariants/README.en.md) |
| IX | [Wilson geometry](papers/09_geometric_wilson/README.en.md) |
| X | [Factorial geometry, Wallis convergence and logarithmic reconstruction](papers/10_factorial_geometry/README.en.md) |
| XI | [Geometric compression of factorial information](papers/11_factorial_information_compression/README.en.md) |
| XII | [From frequency aliases to the parabolic sieve in natural bands](papers/12_aliasing_parabolic_sieve/README.en.md) |

Each manuscript opens with a prologue explaining how its central equation emerges from the geometric question and its connection with other branches. The documented 2023 origin, historical observations and editorial deductions are distinguished. The English editions follow the corresponding Spanish manuscripts; archival documents remain unchanged.

## Interactive laboratories

| Laboratory | Experiment |
|---|---|
| [I — Integer collisions](papers/01_integer_collisions/index.en.html) | Factor and Fermat planes, lattice, impacts, candidate scan |
| [II — PrimeWalk](papers/02_geometric_walk/index.en.html) | Lines, parabolas, unit walk, grouped and direct jumps |
| [III — Modular clocks](papers/03_modular_clocks/index.en.html) | Signed residue, circular clocks, periods and signatures |
| [IV — Spectral sieve](papers/04_spectral_sieve/index.en.html) | Selectable prime clocks, natural bands, joint comb, IFFT and FFT |
| [V — Phase synchronization](papers/05_phase_synchronization/index.en.html) | Gray, blue and orange curves, windows, corrected factors and spectral analysis |
| [VI — Primoids and grids](papers/06_primoids/index.en.html) | scale, collisions and discrete areas |
| [VII — Historical impacts](papers/07_hyperbolic_impacts/index.en.html) | rational directions and first appearance |
| [VIII — Modular invariants](papers/08_modular_invariants/index.en.html) | exact gaps and GCD |
| [IX — Wilson geometry](papers/09_geometric_wilson/index.en.html) | areas, phases, tangent and secant |
| [X — Factorial geometry](papers/10_factorial_geometry/index.en.html) | unit-area rectangles and Wallis limit |
| [XI — Factorial compression](papers/11_factorial_information_compression/index.en.html) | modular signatures and square extraction |
| [XII — Aliasing and parabolic sieve](papers/12_aliasing_parabolic_sieve/index.en.html) | integer branches and band clocks |

Open the [published portal](https://razolayer.github.io/prime-geometric/index.en.html) with no installation. To run locally, execute `python -m http.server 8000` from the repository root and open `http://localhost:8000/index.en.html`. No external JavaScript dependencies are required. [Laboratory guide (Spanish)](LABORATORIES.md). 

The two FFT laboratories have different aims. Paper IV reconstructs a mask built by an exact prime-clock sieve within consecutive prime-square bands; Paper V computes spectra of sampled phase curves. Neither FFT alone certifies primality.

## Unifying model

For positive factors a,b with ab=N, normalization x=a/√N, y=b/√N places all impacts on xy=1. Rational coordinate q=x²=a/b permits exact comparisons and subdivision. First appearance of a reduced direction occurs at ab; counting new directions alone cannot distinguish primes from prime powers.

The invariant of Paper VIII satisfies D(N)=N for primes, D(N)=p for pure prime powers p^e with e>1, and D(N)=1 when N has multiple distinct prime factors. This exact characterization reduces to classical LCM information, not a faster test.

Paper X's quiet rectangle takes geometric means of successive normalized factorial slopes, converging to $\sqrt{\pi/2}$ via Wallis. Horizontal normalization, interpolation and logarithmic inversion are distinct from absolute integer reconstruction, which requires a certified absolute error. RSA-100 precision remains unresolved.

Paper XI formalizes phase equivalences via LCM, quadratic areas, corrected square extraction, transfers and historical impacts. Wilson equivalence is exact; a low-cost independent selector of the factorial class remains open.

Paper XII derives phase-alias families, studies positive superpositions, and transforms cycle indices into parabolic sieve groups in natural bands. It proves an obstruction to confirming an entire band with one parabola; no complexity improvement is asserted.

## Reproducibility

```bash
node tests/verify_collision_lab.cjs
node tests/verify_walk_lab.cjs
node tests/verify_clock_lab.cjs
node tests/verify_spectral_lab.cjs
node tests/verify_phase_lab.cjs
node tests/verify_research_labs.cjs
python tests/verify_geometric_invariants.py --max-n 500
# SciPy is required for the arc checks:
python tests/verify_geometric_invariants.py --max-n 500 --arcos 998
# mpmath is required for factorial geometry:
python tests/verify_factorial_geometry.py
# Alias families and parabolic sieve (standard library only):
python tests/verify_spectral_parabolic_sieve.py
```

[Benchmarks](benchmarks/) · [Original walk code](src/prime_walk.py) · [Historical draft](paper/draft.md) · [Integer Collision Method repository](https://github.com/Razolayer/razolayer-integer-collision-method).

## Scientific scope

The project distinguishes algebraic identities, proven theorems, finite experiments and open hypotheses. It claims neither priority over classical results nor improved complexity over established algorithms. Manuscripts are drafts open to review. Historical archives preserve earlier formulations and corrections.

License: [MIT](LICENSE), retained from the original repository.

