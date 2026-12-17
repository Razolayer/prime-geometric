# PRIME Geometric — Índice de investigación

**Autor:** Ariel Lugones (Razolayer). Corte documental: 17/12/2026. Versión 0.5 (ampliación editorial).

La colección reúne las líneas recuperadas, no todos los chats literales. Los nombres de los diez papers son una organización editorial actual, no los números históricos de documentos.

| Paper | Rama | Estado |
|---|---|---|
| 1 | [Colisiones enteras y factorización geométrica](papers/01_integer_collisions/README.md) | Identidades y equivalencia; relación con Fermat |
| 2 | [Caminata discreta y bandas racionales](papers/02_geometric_walk/README.md) | Completitud de la caminata sin tope; bandas pendientes |
| 3 | [Relojes modulares, bandas y espectros](papers/03_modular_clocks/README.md) | Periodicidades exactas; FFT no certifica por sí sola |
| 4 | [Sincronización de fases y envolventes](papers/04_phase_synchronization/README.md) | Colisión simultánea exacta; triple coincidencia abierta |
| 5 | [Primoides y grillas transformables](papers/05_primoids/README.md) | Conteo de celdas exacto; primoide y óptica experimentales |
| 6 | [Impactos históricos en la homográfica](papers/06_hyperbolic_impacts/README.md) | Inserción, herencia y conteo exactos; arco máximo abierto |
| 7 | [Invariante modular de subdivisiones](papers/07_modular_invariants/README.md) | Teorema de clasificación y reducción a MCM |
| 8 | [Geometría de Wilson](papers/08_geometric_wilson/README.md) | Equivalencia con Wilson; selector independiente abierto |
| 9 | [Geometría factorial y reconstrucción logarítmica](papers/09_factorial_geometry/README.md) | Wallis, normalizaciones, interpolación exacta; escala y precisión abiertas |
| 10 | [Compactación geométrica de información factorial](papers/10_factorial_information_compression/README.md) | Equivalencias modulares, impactos cuadráticos, Euler; selector abierto |

## Ruta de lectura: de la geometría al residuo y de la escala a la información

Los prólogos de los diez papers reconstruyen el camino matemático a partir de las fuentes conservadas. No son una cronología literal de los chats ni atribuyen al autor descubrimientos clásicos.

- **I → II → III → IV:** el rectángulo de factores produce recta y parábola; sus vértices forman el PrimeWalk; el error horizontal dividido por el coeficiente b de la recta x=b²+by produce el residuo normalizado. La función periódica lo transforma en reloj. La gris continúa los puntos de los relojes y permite comparar las dos fases; azul y naranja surgen de la estacionariedad y del desplazamiento de área.
- **V → VI → VII:** cambiar la resolución conduce a la homográfica unitaria; acumular puntos revela las direcciones coprimas; medir los intervalos en una unidad mínima motiva la firma modular ampliada.
- **VIII → IX → X:** el residuo factorial de Wilson se convierte en un defecto geométrico de una unidad. Los productos pares e impares y su normalización explican el rectángulo quietito y su límite de Wallis. Los límites de reconstrucción de escala motivan conservar fases seleccionadas en vez de todo el factorial.

El recorrido no es una cadena de pruebas de primalidad independientes. Se preservan las diferencias entre teorema, representación, observación experimental y pregunta abierta.

## Inventario de subramas

- I: familias cuadráticas, retícula de factores, compresión r, traslación C, Fermat.
- II: cuadratura, caminata incremental, caminata inversa, saltos por filas, filtros de bits, bandas de pendiente racional y convergentes (documento 004 incompleto).
- III: residuos firmados, relojes impares, bandas C0/C1, CRT, ruedas de criba, frecuencia recíproca, FFT, fases módulo b², casos 7/907/1807/2707.
- IV: fase fija y móvil, ventanas, fase logarítmica, Lissajous, desplazamientos D, funciones gris/azul/naranja, energía e integrales.
- V: primoide, grilla variable, deltas y histogramas, áreas discretas/continuas, bandas ópticas planas y cilíndricas, cámara homográfica.
- VI: estados por producto, impactos coprimos, mediantes, genealogía de arcos, herencia de pares, reloj 2, extensión parabólica, comparación de métricas.
- VII: unidad mínima racional, MOD, MCD ampliado, valuaciones, potencias de primos, reducción a MCM.
- VIII: Wilson, factoriales, cubo, cuadrado y círculo, corona unitaria, triángulos y fase angular, pendientes tangente/secante, logaritmos, terminación binaria, reconstrucción CRT.

- IX: rectángulo quietito, Wallis, fracción angular, simetría logarítmica, vecinos unimodulares, inversión y redondeo, RSA-100.
- X: compactación de fases, volcados, extracción de cuadrados, clases de Wilson, impactos históricos, CRT y pentagonales generalizados.

## Archivos y trazabilidad

- [Origen 2023](archive/2023/origen.md).
- [Consolidación histórica v0.2](archive/2026/PRIME_Investigacion_v0.2.md) y [cuatro manuscritos originales](archive/2026/manuscritos_v0.1/).
- [Ramas visuales recuperadas](notes/visualization_branches.md).
- [Preguntas abiertas y resultados negativos](notes/open_questions.md).
- [Verificador de invariantes](tests/verify_geometric_invariants.py).
- [Resultados reproducidos](benchmarks/2026-12-13.md) y [geometría factorial](benchmarks/2026-12-13-factorial.md).
- [Borrador original de la caminata](paper/draft.md) y [repositorio de colisión entera](https://github.com/Razolayer/razolayer-integer-collision-method).

No se ha recuperado el texto completo del documento 004, todos los scripts, gráficos o chats antiguos. Los antecedentes conocidos incluyen Fermat, Dirichlet, Stern–Brocot, divisores unitarios, Wilson, Legendre y CRT. Quedan pendientes revisión bibliográfica específica y evaluación comparativa de complejidad. Ningún texto implica revisión por pares ni prioridad científica.
