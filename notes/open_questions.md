# Hipótesis, caminos descartados y agenda de PRIME

## Hipótesis abiertas

1. Bandas racionales (documento histórico 004): recuperar código y demostrar cobertura antes de afirmar complejidad subraíz.
2. Triple coincidencia gris/azul/naranja: controlar ramas de signos, extremos, centro, ventanas y existencia de soluciones.
3. Primoide: definir la noción relativa a la grilla, factores triviales, escala y equivalencia.
4. Arco máximo: demostrar o refutar que el factor 2 rompe el arco real de mayor longitud para N=4k+2. La cuadratura hasta 998 no encontró excepciones.
5. Selector geométrico de una resolución factorial sin conocerla: evitar introducir el factorial por medio de una condición equivalente.
6. Comparar costo en bits y memoria con división de prueba, cribas, Miller–Rabin y AKS; no atribuir costo constante a raíces, logaritmos o búsqueda continua.
7. Investigar si una pequeña selección de testigos conserva D(N) y si eso tiene costo competitivo.

## Resultados negativos y controles

- Una fase modular fija no caracteriza por sí sola la primalidad. 7 y 907 son primos, pero 1807=13·139 tiene la misma fase módulo 900. Para los relojes 2, 3 y 5, la divisibilidad simple solo requiere módulo 30.
- Picos locales, FFT, integrales, RMS y amplitudes no han dado un criterio universal independiente del recorrido de candidatos.
- Una grilla de 60 para P=7 contiene todos los inversos anteriores. 300 y 720 tienen fase -1/7; esa fase no selecciona 720.
- Los refinamientos, el triángulo degenerado 5+7=12, 144=12² y 720=5·144 son relaciones exactas de P=7, pero no se han generalizado al factorial de todo primo.
- Para la familia a/(15a-2) el 103 se deduce al elegir a=7; escoger 15 requiere información adicional. N(P)=2P³+P²-2P coincide con 6!+1 para P=7, no para P=11.
- El centro entre 5 y 9 en la grilla de 720 es 7; los vecinos factoriales 7 y 25 para P=11 tienen centro 16, no 11.
- Las potencias de primos no introducen rupturas interiores nuevas, de modo que la ausencia de ruptura no distingue todos los primos.
- El MCD restringido a intervalos con MOD=0 falla: N=249 tiene 498 como único tamaño entero no mínimo. La firma ampliada sí tiene prueba.
- La geometría angular de Wilson comprime las resoluciones contra una asíntota; no hay selector monotónico conocido de la resolución factorial. Trabajar con racionales evita el error flotante, no la dificultad combinatoria.
- Los ensayos con áreas continuas, volúmenes, hipervolúmenes o logaritmos no produjeron un selector independiente del factorial. Una constante ajustada para un ejemplo no constituye una ley general.

## Correcciones y alcance

No se mezclan modelos impares y completos. Las cantidades en la tabla de arco máximo son longitudes de arco, y los invariantes de los intervalos se calculan en q=x². Los números que aparecieron en chats como aproximaciones se deben recalcular antes de citarlos. El código de verificación incluido permite regenerar resultados seleccionados. Se preservan los borradores originales como registro histórico, no como garantía de validez de toda afirmación antigua.
