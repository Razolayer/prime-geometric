# PRIME Geometric — Research index

**Author:** Ariel Lugones (Razolayer). Editorial update: December 17, 2026. Preliminary manuscripts, not peer reviewed.

[Español](RESEARCH_INDEX.md) · [English portal](https://razolayer.github.io/prime-geometric/index.en.html)

The collection organizes recovered research branches rather than every historical conversation. Manuscript numbers reflect the current editorial sequence, not historical document IDs.

| Paper | Branch | Status |
|---|---|---|
| I | [Integer collisions and geometric factorization](papers/01_integer_collisions/README.en.md) | Exact identities and Fermat equivalence |
| II | [Discrete walk and rational-slope bands](papers/02_geometric_walk/README.en.md) | Completeness of uncapped walk; bands open |
| III | [Modular clocks, residues and periodicities](papers/03_modular_clocks/README.en.md) | Exact periodicities; FFT alone does not certify |
| IV | [Spectral representation of primes in natural bands](papers/04_spectral_sieve/README.en.md) | Exact sieve coverage; IFFT/FFT reconstructs the mask |
| V | [Hyperbolic phase synchronization and envelopes](papers/05_phase_synchronization/README.en.md) | Exact simultaneous collision; triple coincidence open |
| VI | [Primoids and transformable grids](papers/06_primoids/README.en.md) | Exact cell count; primoids and optics experimental |
| VII | [Historical impacts on the unit hyperbola](papers/07_hyperbolic_impacts/README.en.md) | Exact insertion, inheritance and counting; longest arc open |
| VIII | [Modular subdivision invariant](papers/08_modular_invariants/README.en.md) | Classification theorem and LCM reduction |
| IX | [Wilson geometry](papers/09_geometric_wilson/README.en.md) | Wilson equivalence; independent selector open |
| X | [Factorial geometry and logarithmic reconstruction](papers/10_factorial_geometry/README.en.md) | Wallis, normalizations and exact interpolation; scale and precision open |
| XI | [Geometric compression of factorial information](papers/11_factorial_information_compression/README.en.md) | Modular equivalences, quadratic impacts, Euler; selector open |
| XII | [Frequency aliases and the parabolic sieve](papers/12_aliasing_parabolic_sieve/README.en.md) | Exact families, tone classification, equivalent sieve and local obstruction; factorial selector open |

## Reading path: geometry to residue, scale to information

The prologues reconstruct the mathematical thread rather than literal chronology or claims of discovery of classical work.

- **I → II → III → (IV, V):** the factor rectangle produces lines and parabolas. Their vertices form PrimeWalk; horizontal error divided by the coefficient b of x=b²+by yields normalized residue. Periodicity makes it a clock. IV combines clock rejection combs in natural frequency bands; V extends clock samples to gray, compares the two phases and derives blue from stationarity and orange from area displacement.
- **VI → VII → VIII:** changing resolution gives the unit hyperbola; accumulated points reveal coprime directions; measuring intervals using a minimum unit motivates the extended modular signature.
- **IX → X → XI:** Wilson's factorial residue becomes a geometric one-unit defect. Even/odd products and normalization explain the quiet rectangle and its Wallis limit. Scale recovery limitations motivate retaining selected phases rather than the whole factorial.
- **III → IV → V → XI → XII:** clocks and phases motivate compact aliases; angular correction yields cycle-indexed families. Interpolating those indices rather than factorial magnitude leads to parabola groups centered at prime squares and an exact single-parabola obstruction.

The sequence is not a chain of independent primality tests. Theorems, representations, finite observations and open questions remain distinct.

## Research branches

- I: quadratic families, factor lattice, compression r, translation C, Fermat.
- II: incremental and inverse walk, row jumps, bit filters, rational slopes and convergents (document 004 incomplete).
- III: signed residues, odd clocks, C0/C1 bands, CRT, sieve wheels, reciprocal frequency, mod b² phases, 7/907/1807/2707.
- IV: natural bands, exclusion combs, IFFT/FFT and sieve coverage (experiment 007).
- V: fixed/moving phase, windows, logarithmic phase, Lissajous, D offsets, gray/blue/orange, energy and integration.
- VI: primoids, variable grids, deltas, histograms, discrete/continuous areas, planar and cylindrical optics.
- VII: product-ordered states, coprime impacts, mediants, arc genealogy, pair inheritance, clock 2, parabolic extensions, metric comparisons.
- VIII: minimum rational unit, modulus, extended GCD, valuations, prime powers and LCM.
- IX: Wilson, factorial cube/square/circle, unit annulus, angular phase, tangent/secant, logarithms, binary endings, CRT reconstruction.
- X: quiet rectangle, Wallis, angular fraction, logarithmic symmetry, unimodular neighbors, inversion and rounding, RSA-100.
- XI: phase compression, transfers, square extraction, Wilson classes, historical impacts, CRT and generalized pentagonal numbers.
- XII: temporal alias, Wilson signature, squared sine, inverse sine, harmonics, prime base, rational interpolation, parabolic sieve and local limitations.

## Sources and traceability

The original historical records and notes are retained in Spanish: [2023 origin](archive/2023/origen.md), [consolidation v0.2](archive/2026/PRIME_Investigacion_v0.2.md), [original manuscripts](archive/2026/manuscritos_v0.1/), [visualization branches](notes/visualization_branches.md), [open questions](notes/open_questions.md). See [reproducible tests](tests/) and [benchmarks](benchmarks/).

The complete document 004, all old scripts, plots and conversations were not recovered. Historical references include Fermat, Dirichlet, Stern–Brocot, unitary divisors, Wilson, Legendre and CRT. Further literature review and comparative complexity evaluation remain necessary. No manuscript implies peer review or scientific priority.

## Later experimental branch — weighted quaternary signatures

The research notes below are in Spanish: [weighted staircase and branch pruning](notes/weighted_quaternary_branch_pruning.md), [exact diagonal exclusion](notes/weighted_diagonal_exclusion.md), [21-digit cycles](notes/weighted_cycle21.md), [moment inversion (Q04)](notes/weighted_moment_cycles.md), [small offsets without factoring D (Q05)](notes/weighted_small_offsets.md), [rational cores, family classification and branch exclusion (Q06)](notes/weighted_rational_families.md), [factor-order repetition tree (Q07)](notes/weighted_repetition_tree.md), [2/3-adic hybrid generator and resumable frontier (Q08)](notes/weighted_hybrid_repetitions.md), and [diagonal-to-factorization bridge test (Q09)](notes/weighted_diagonal_factor_bridge.md). Scripts and results: [local-test](local-test/). These concern signature impacts, not an established primality or factorization algorithm.

- [Quarter-weight holes and quaternary diagonal](notes/quarter_weight_holes_quaternary.md) (Spanish): exact address identity and observations up to 24 bits; no established primality separation.

- [Twelfth-weight redundancies, seven unique-address families and remainder (Q10–Q11)](notes/quarter_redundancy_seven_families.md) (Spanish): exact 23-state automaton, closed formulas, exponent sieve and search over twelfth remainders.

## Later experimental branch — parabolas in modular matrices

- [Parabolic families, amplitudes and exact exclusions (Q12)](notes/parabolic_modular_families.md) (Spanish): exact local obstruction classification via gcd(A,B(M)), 195,693 families examined and 56,908 admissible; resumable finite prime-tuple search and independent-range validation pending local execution.
