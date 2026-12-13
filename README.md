# PRIME Geometric

**Geometric exploration of prime numbers and integer structures**

Autor del proyecto: **Ariel Lugones (Razolayer)** · Argentina  
Colección de investigación v0.3 · Manuscritos preliminares, no revisados por pares.

PRIME Geometric investiga representaciones geométricas y aritméticas de la primalidad mediante colisiones enteras, homográficas, caminatas discretas, relojes modulares, sincronización de fases, grillas, áreas y subdivisiones. El proyecto anteriormente se llamaba Prime Geometric Walk. La caminata se conserva como una de sus ramas, no como definición de todo el programa.

## Investigación

| Paper | Tema |
|---|---|
| 1 | [Colisiones enteras y factorización geométrica](papers/01_integer_collisions/README.md) |
| 2 | [Caminata discreta y bandas racionales](papers/02_geometric_walk/README.md) |
| 3 | [Relojes modulares, bandas y espectros](papers/03_modular_clocks/README.md) |
| 4 | [Sincronización de fases y envolventes](papers/04_phase_synchronization/README.md) |
| 5 | [Primoides y grillas transformables](papers/05_primoids/README.md) |
| 6 | [Impactos históricos en la homográfica](papers/06_hyperbolic_impacts/README.md) |
| 7 | [Invariante modular de subdivisiones](papers/07_modular_invariants/README.md) |
| 8 | [Geometría de Wilson](papers/08_geometric_wilson/README.md) |

**[Índice completo de investigación](RESEARCH_INDEX.md)** · [Hipótesis y resultados negativos](notes/open_questions.md) · [Historial y fuentes](archive/) · [Cambios](CHANGELOG.md)

## Modelo unificador

Para factores positivos a,b con ab=N, la normalización x=a/√N, y=b/√N lleva todos los impactos a xy=1. La coordenada racional q=x²=a/b permite tratar comparaciones y subdivisiones exactamente, sin punto flotante. La primera aparición de una dirección irreducible ocurre en el producto ab; contar solamente direcciones nuevas no distingue primos de potencias primas.

El invariante modular del Paper VII, calculado a partir de todos los numeradores reducidos de las subdivisiones escaladas salvo la mínima, satisface D(N)=N si N es primo, D(N)=p si N=p^e con e>1, y D(N)=1 si N tiene varios factores primos distintos. Es una caracterización exacta; su relación con el MCM se documenta y no se afirma una aceleración de la primalidad.

## Reproducibilidad

```bash
python tests/verify_geometric_invariants.py --max-n 500
# Para las pruebas numéricas de arcos (SciPy requerido):
python tests/verify_geometric_invariants.py --max-n 500 --arcos 998
```

[Resultados reproducidos](benchmarks/2026-12-13.md). Se conserva el código histórico en [src/prime_walk.py](src/prime_walk.py), su [borrador](paper/draft.md) y el repositorio [Integer Collision Method](https://github.com/Razolayer/razolayer-integer-collision-method).

## Alcance científico

El proyecto distingue identidades algebraicas, teoremas con prueba, experimentos finitos e hipótesis abiertas. No se reivindica prioridad sobre resultados clásicos ni una mejora de complejidad sobre métodos conocidos. Los manuscritos son borradores abiertos a revisión. El archivo histórico conserva formulaciones anteriores, incluidas las que luego se corrigieron.

Licencia: [MIT](LICENSE), conservada del repositorio original.
