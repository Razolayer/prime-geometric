# PRIME Geometric — Índice de investigación

[Español](RESEARCH_INDEX.md) · [English](RESEARCH_INDEX.en.md)

**Autor:** Ariel Lugones (Razolayer). Corte documental: 17/12/2026. Versión 0.5 (ampliación editorial).

La colección reúne las líneas recuperadas, no todos los chats literales. Los nombres de los doce papers son una organización editorial actual, no los números históricos de documentos.

| Paper | Rama | Estado |
|---|---|---|
| 1 | [Colisiones enteras y factorización geométrica](papers/01_integer_collisions/README.md) | Identidades y equivalencia; relación con Fermat |
| 2 | [Caminata discreta y bandas racionales](papers/02_geometric_walk/README.md) | Completitud de la caminata sin tope; bandas pendientes |
| 3 | [Relojes modulares, residuos y periodicidades](papers/03_modular_clocks/README.md) | Periodicidades exactas; FFT no certifica por sí sola |
| 4 | [Representación espectral de primos en bandas naturales](papers/04_spectral_sieve/README.md) | Cobertura exacta de criba; FFT de la máscara, no test independiente |
| 5 | [Sincronización de fases y envolventes](papers/05_phase_synchronization/README.md) | Colisión simultánea exacta; triple coincidencia abierta |
| 6 | [Primoides y grillas transformables](papers/06_primoids/README.md) | Conteo de celdas exacto; primoide y óptica experimentales |
| 7 | [Impactos históricos en la homográfica](papers/07_hyperbolic_impacts/README.md) | Inserción, herencia y conteo exactos; arco máximo abierto |
| 8 | [Invariante modular de subdivisiones](papers/08_modular_invariants/README.md) | Teorema de clasificación y reducción a MCM |
| 9 | [Geometría de Wilson](papers/09_geometric_wilson/README.md) | Equivalencia con Wilson; selector independiente abierto |
| 10 | [Geometría factorial y reconstrucción logarítmica](papers/10_factorial_geometry/README.md) | Wallis, normalizaciones, interpolación exacta; escala y precisión abiertas |
| 11 | [Compactación geométrica de información factorial](papers/11_factorial_information_compression/README.md) | Equivalencias modulares, impactos cuadráticos, Euler; selector abierto |
| 12 | [Aliases de frecuencia y criba parabólica](papers/12_aliasing_parabolic_sieve/README.md) | Familias exactas, clasificación de tonos, criba equivalente y obstrucción local; selector factorial abierto |

## Ruta de lectura: de la geometría al residuo y de la escala a la información

Los prólogos de los doce papers reconstruyen el camino matemático a partir de las fuentes conservadas. No son una cronología literal de los chats ni atribuyen al autor descubrimientos clásicos.

- **I → II → III → (IV, V):** el rectángulo de factores produce recta y parábola; sus vértices forman el PrimeWalk; el error horizontal dividido por el coeficiente b de la recta x=b²+by produce el residuo normalizado. La función periódica lo transforma en reloj. El Paper IV combina los peines de rechazo en bandas naturales; el Paper V extiende los puntos de los relojes mediante la curva gris y permite comparar las dos fases; azul y naranja surgen de la estacionariedad y del desplazamiento de área.
- **VI → VII → VIII:** cambiar la resolución conduce a la homográfica unitaria; acumular puntos revela las direcciones coprimas; medir los intervalos en una unidad mínima motiva la firma modular ampliada.
- **IX → X → XI:** el residuo factorial de Wilson se convierte en un defecto geométrico de una unidad. Los productos pares e impares y su normalización explican el rectángulo quietito y su límite de Wallis. Los límites de reconstrucción de escala motivan conservar fases seleccionadas en vez de todo el factorial.
- **III → IV → V → XI → XII:** los relojes y las fases motivan aliases compactos; la corrección angular produce familias indexadas por ciclos. Interpolar esos índices, en vez de la magnitud factorial, conduce a grupos de parábolas centrados en cuadrados de primos y a una obstrucción exacta para la parábola única.

El recorrido no es una cadena de pruebas de primalidad independientes. Se preservan las diferencias entre teorema, representación, observación experimental y pregunta abierta.

## Inventario de subramas

- I: familias cuadráticas, retícula de factores, compresión r, traslación C, Fermat.
- II: cuadratura, caminata incremental, caminata inversa, saltos por filas, filtros de bits, bandas de pendiente racional y convergentes (documento 004 incompleto).
- III: residuos firmados, relojes impares, bandas C0/C1, CRT, ruedas de criba, frecuencia recíproca, fases módulo b², casos 7/907/1807/2707.
- IV: bandas naturales, peines de exclusión, IFFT/FFT, cobertura de criba.
- V: fase fija y móvil, ventanas, fase logarítmica, Lissajous, desplazamientos D, funciones gris/azul/naranja, energía e integrales.
- VI: primoide, grilla variable, deltas y histogramas, áreas discretas/continuas, bandas ópticas planas y cilíndricas, cámara homográfica.
- VII: estados por producto, impactos coprimos, mediantes, genealogía de arcos, herencia de pares, reloj 2, extensión parabólica, comparación de métricas.
- VIII: unidad mínima racional, MOD, MCD ampliado, valuaciones, potencias de primos, reducción a MCM.
- IX: Wilson, factoriales, cubo, cuadrado y círculo, corona unitaria, triángulos y fase angular, pendientes tangente/secante, logaritmos, terminación binaria, reconstrucción CRT.

- X: rectángulo quietito, Wallis, fracción angular, simetría logarítmica, vecinos unimodulares, inversión y redondeo, RSA-100.
- XI: compactación de fases, volcados, extracción de cuadrados, clases de Wilson, impactos históricos, CRT y pentagonales generalizados.
- XII: alias temporal, firma de Wilson, seno al cuadrado, arco seno, armónicos, primo base, interpolación racional, criba parabólica y límites locales.

## Archivos y trazabilidad

- [Origen 2023](archive/2023/origen.md).
- [Consolidación histórica v0.2](archive/2026/PRIME_Investigacion_v0.2.md) y [cuatro manuscritos originales](archive/2026/manuscritos_v0.1/).
- [Ramas visuales recuperadas](notes/visualization_branches.md).
- [Preguntas abiertas y resultados negativos](notes/open_questions.md).
- [Verificador de invariantes](tests/verify_geometric_invariants.py).
- [Verificador de aliases y criba parabólica](tests/verify_spectral_parabolic_sieve.py).
- [Resultados reproducidos](benchmarks/2026-12-13.md) y [geometría factorial](benchmarks/2026-12-13-factorial.md).
- [Borrador original de la caminata](paper/draft.md) y [repositorio de colisión entera](https://github.com/Razolayer/razolayer-integer-collision-method).

No se ha recuperado el texto completo del documento 004, todos los scripts, gráficos o chats antiguos. Los antecedentes conocidos incluyen Fermat, Dirichlet, Stern–Brocot, divisores unitarios, Wilson, Legendre y CRT. Quedan pendientes revisión bibliográfica específica y evaluación comparativa de complejidad. Ningún texto implica revisión por pares ni prioridad científica.


## Rama experimental posterior — firmas cuaternarias ponderadas

- [Escalera, ventanas y poda de ramas](notes/weighted_quaternary_branch_pruning.md).
- [Exclusión exacta de impactos](notes/weighted_diagonal_exclusion.md).
- [Ciclos de 21 columnas](notes/weighted_cycle21.md).
- [Inversión por momentos y divisores (Q04)](notes/weighted_moment_cycles.md).
- [Desplazamientos pequeños sin factorizar D (Q05)](notes/weighted_small_offsets.md).
- [Núcleos racionales, clasificación de familias y exclusión de ramas (Q06)](notes/weighted_rational_families.md).
- [Generación de repeticiones por árbol de factores y órdenes (Q07)](notes/weighted_repetition_tree.md).
- [Generador híbrido 2/3-ádico y frontera reanudable (Q08)](notes/weighted_hybrid_repetitions.md).
- [Prueba de conexión entre diagonal y factorización (Q09)](notes/weighted_diagonal_factor_bridge.md).

Resultados y scripts: [local-test](local-test/). La rama estudia impactos de firmas; no establece un algoritmo de primalidad o factorización.

- [Huecos de ponderaciones por cuartos y diagonal cuaternaria](notes/quarter_weight_holes_quaternary.md): identidad de direcciones y análisis hasta 24 bits; sin separación demostrada de primos.

- [Redundancias en doceavos, siete familias únicas y resto (Q10–Q11)](notes/quarter_redundancy_seven_families.md): autómata exacto de 23 estados, fórmulas directas, criba de índices y búsqueda del resto en múltiplos de 1/12.

## Rama experimental posterior — parábolas en matrices modulares

- [Familias parabólicas, amplitudes y exclusiones exactas (Q12)](notes/parabolic_modular_families.md): clasificación algebraica de obstrucciones locales mediante gcd(A,B(M)), 195.693 familias estudiadas; 56.908 admisibles. Búsqueda reanudable de tuplas primas y validación fuera de muestra pendientes de ejecución local.
