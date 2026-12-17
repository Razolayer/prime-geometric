# PRIME Geometric

[Español](README.md) · [English](README.en.md) · [Portal / Web](https://razolayer.github.io/prime-geometric/)

**Geometric exploration of prime numbers and integer structures**

Autor del proyecto: **Ariel Lugones (Razolayer)** · Argentina  
Colección de investigación v0.5 · Manuscritos preliminares, no revisados por pares.

PRIME Geometric investiga representaciones geométricas y aritméticas de la primalidad mediante colisiones enteras, homográficas, caminatas discretas, relojes modulares, sincronización de fases, grillas, áreas, subdivisiones y geometría factorial. El proyecto anteriormente se llamaba Prime Geometric Walk. La caminata se conserva como una de sus ramas, no como definición de todo el programa.

## Investigación

| Paper | Tema |
|---|---|
| 1 | [Colisiones enteras y factorización geométrica](papers/01_integer_collisions/README.md) |
| 2 | [Caminata discreta y bandas racionales](papers/02_geometric_walk/README.md) |
| 3 | [Relojes modulares, residuos y periodicidades](papers/03_modular_clocks/README.md) |
| 4 | [Representación espectral de primos en bandas naturales](papers/04_spectral_sieve/README.md) |
| 5 | [Sincronización de fases y envolventes](papers/05_phase_synchronization/README.md) |
| 6 | [Primoides y grillas transformables](papers/06_primoids/README.md) |
| 7 | [Impactos históricos en la homográfica](papers/07_hyperbolic_impacts/README.md) |
| 8 | [Invariante modular de subdivisiones](papers/08_modular_invariants/README.md) |
| 9 | [Geometría de Wilson](papers/09_geometric_wilson/README.md) |
| 10 | [Geometría factorial, convergencia de Wallis y reconstrucción logarítmica](papers/10_factorial_geometry/README.md) |
| 11 | [Compactación geométrica de información factorial e impactos históricos](papers/11_factorial_information_compression/README.md) |
| 12 | [De los aliases de frecuencia a la criba parabólica en bandas naturales](papers/12_aliasing_parabolic_sieve/README.md) |

**[Índice completo de investigación](RESEARCH_INDEX.md)** · [Hipótesis y resultados negativos](notes/open_questions.md) · [Historial y fuentes](archive/) · [Cambios](CHANGELOG.md)

## Origen y ruta de lectura

Cada manuscrito comienza con un prólogo que reconstruye la pregunta geométrica de la que surge su ecuación central y su relación con las demás ramas. Se distinguen el origen documentado de 2023, las observaciones históricas recuperadas y las deducciones editoriales. La ruta de lectura une colisiones, caminata, residuos, relojes, criba espectral y fases; luego grillas, impactos, subdivisiones, Wilson y compactación factorial; finalmente, aliases, índices de ciclos y criba parabólica. No presupone que todos los descubrimientos hayan ocurrido en el orden de publicación actual.

## Laboratorios interactivos

El [portal publicado](https://razolayer.github.io/prime-geometric/) y su [laboratorio del Paper I](https://razolayer.github.io/prime-geometric/papers/01_integer_collisions/) están disponibles sin instalación. El [código HTML del portal](index.html) reúne los doce manuscritos y permite experimentar con el [laboratorio del Paper I](papers/01_integer_collisions/index.html): colisiones enteras, plano de factores, transformación de Fermat, escalas, recorrido y exportación CSV.

Para abrir el portal localmente, ejecutar `python -m http.server 8000` en la raíz del repositorio y visitar `http://localhost:8000/`. No requiere dependencias JavaScript externas. Consultar [guía de laboratorios](LABORATORIES.md) para reproducir las pruebas y añadir nuevos experimentos.

El [laboratorio del Paper II — PrimeWalk](https://razolayer.github.io/prime-geometric/papers/02_geometric_walk/) compara la caminata unitaria con los saltos agrupados y la evaluación directa por familia. Incluye las dos ramas de las envolventes parabólicas, sus vértices, el error durante el recorrido y la exportación CSV.

El [laboratorio del Paper III — Relojes modulares](https://razolayer.github.io/prime-geometric/papers/03_modular_clocks/) muestra los relojes circulares, las bandas de residuo fijo, la señal en b y en 1/b, el residuo firmado y la repetición de firmas. Distingue los máximos de la curva continua de las colisiones enteras y permite explorar 907 y 1807.

El [laboratorio del Paper V — Sincronización de fases](https://razolayer.github.io/prime-geometric/papers/05_phase_synchronization/) explora las curvas gris, azul y naranja, las ventanas en u y |t|, la FFT unilateral y la comparación de espectros. El vínculo entre vértices del PrimeWalk, residuos normalizados, relojes y la curva gris se deriva explícitamente en los Papers II, III y V.

El [laboratorio del Paper IV — Criba espectral](https://razolayer.github.io/prime-geometric/papers/04_spectral_sieve/#fft-bandas) recupera la idea histórica del experimento 007: seleccionar relojes primos, combinar sus peines de exclusión y visualizar los tonos supervivientes en bandas entre cuadrados consecutivos. La IFFT/FFT reconstruye la máscara de una criba, no un criterio independiente de primalidad.

Los siete laboratorios restantes tienen una primera versión interactiva (ES/EN):

- [Paper VI — Primoides y grillas](papers/06_primoids/index.html): escala, colisiones y áreas discretas.
- [Paper VII — Impactos históricos](papers/07_hyperbolic_impacts/index.html): direcciones racionales y primera aparición.
- [Paper VIII — Invariantes modulares](papers/08_modular_invariants/index.html): intervalos exactos y MCD.
- [Paper IX — Geometría de Wilson](papers/09_geometric_wilson/index.html): áreas, fases, tangentes y secantes.
- [Paper X — Geometría factorial](papers/10_factorial_geometry/index.html): rectángulos de área 1 y límite de Wallis.
- [Paper XI — Compactación factorial](papers/11_factorial_information_compression/index.html): firmas modulares y extracción de cuadrados.
- [Paper XII — Aliases y criba parabólica](papers/12_aliasing_parabolic_sieve/index.html): ramas enteras y relojes por banda.

## Modelo unificador

Para factores positivos a,b con ab=N, la normalización x=a/√N, y=b/√N lleva todos los impactos a xy=1. La coordenada racional q=x²=a/b permite tratar comparaciones y subdivisiones exactamente, sin punto flotante. La primera aparición de una dirección irreducible ocurre en el producto ab; contar solamente direcciones nuevas no distingue primos de potencias primas.

El invariante modular del Paper VIII, calculado a partir de todos los numeradores reducidos de las subdivisiones escaladas salvo la mínima, satisface D(N)=N si N es primo, D(N)=p si N=p^e con e>1, y D(N)=1 si N tiene varios factores primos distintos. Es una caracterización exacta; su relación con el MCM se documenta y no se afirma una aceleración de la primalidad.

## Geometría factorial (v0.4)

El Paper X desarrolla el «rectángulo quietito»: la media geométrica de las pendientes de vértices factoriales consecutivos normalizados converge a $\sqrt{\pi/2}$, mediante el producto de Wallis. También estudia la normalización horizontal, las interpolaciones racionales y la invariancia $P/(P-1)!=P^2/P!$.

La reconstrucción logarítmica y el redondeo a múltiplos conocidos del factorial requieren una cota de error absoluta. Se documentan experimentos de alcance limitado y el problema de precisión para RSA-100. No se ha demostrado un nuevo test eficiente de primalidad.

## Compactación factorial (v0.5)

El Paper XI formaliza equivalencias de fase mediante MCM, áreas cuadráticas, volcados, extracción de cuadrados corregidos e impactos históricos. La equivalencia con Wilson es exacta; el selector factorial independiente sigue abierto.

## Criba parabólica

El Paper XII deriva familias de aliases por fase, estudia superposiciones positivas y transforma los índices de ciclos en parábolas de criba por bandas naturales. Demuestra por qué una sola parábola no puede confirmar todos los relojes activos de una banda. El [verificador](tests/verify_spectral_parabolic_sieve.py) comprueba los ejemplos y la criba exacta; no se afirma una mejora de complejidad.

## Reproducibilidad

```bash
python tests/verify_geometric_invariants.py --max-n 500
# Para las pruebas numéricas de arcos (SciPy requerido):
python tests/verify_geometric_invariants.py --max-n 500 --arcos 998
```

Para la geometría factorial (mpmath requerido):

```bash
python -m pip install mpmath
python tests/verify_factorial_geometry.py
```

Para aliases y criba parabólica (sin dependencias externas):

```bash
python tests/verify_spectral_parabolic_sieve.py
```

[Resultados de geometría factorial](benchmarks/2026-12-13-factorial.md) · [Resultados de invariantes geométricos](benchmarks/2026-12-13.md). Se conserva el código histórico en [src/prime_walk.py](src/prime_walk.py), su [borrador](paper/draft.md) y el repositorio [Integer Collision Method](https://github.com/Razolayer/razolayer-integer-collision-method).

## Alcance científico

El proyecto distingue identidades algebraicas, teoremas con prueba, experimentos finitos e hipótesis abiertas. No se reivindica prioridad sobre resultados clásicos ni una mejora de complejidad sobre métodos conocidos. Los manuscritos son borradores abiertos a revisión. El archivo histórico conserva formulaciones anteriores, incluidas las que luego se corrigieron.

Licencia: [MIT](LICENSE), conservada del repositorio original.




