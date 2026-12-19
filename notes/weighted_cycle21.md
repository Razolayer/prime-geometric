# PRIME — Ciclos repetidos de 21 columnas

Fecha: 19/12/2026. Deducción nueva a partir de Q02.

Sea un bloque de longitud $l$, valor $B$, suma de dígitos $U$ y suma ponderada $S=\sum_j(2j+1)d_j$. Definir $D=4^l-1$, $T=3l^2$. Para $q$ repeticiones, $m=lq$, $N=B(4^{lq}-1)/D$ y $s_m(N)=q[S+l(q-1)U]$; la última identidad se deduce sumando los desplazamientos lineales de los pesos.

El impacto exige $D[S+l(q-1)U]=TqB$. Por lo tanto,

$$q=\frac{D(S-lU)}{TB-lUD}.$$

Si numerador y denominador son cero, el bloque impacta para todo q; si solo el denominador es cero, no impacta. En otro caso, solo puede impactar en el q calculado si es entero positivo.

La condición necesaria $D\mid TqB$ da una grilla $B=kD/g_q$ con $g_q=\gcd(D,Tq)$. Si $g_1\mid g_2$, la grilla de $g_1$ está incluida en la de $g_2$. Se construye la unión de grillas maximales para q en el rango elegido, se eliminan bloques duplicados y se resuelve q directamente. No hace falta construir la firma completa ni enumerar $4^{lq}$ estados.

Para $l=21$, $D=4398046511103=3^2\cdot7^2\cdot43\cdot127\cdot337\cdot5419$ y $T=1323$. Se comprobaron exactamente 222706 bloques para q=1..4096. Cuatro bloques uniformes impactan para todo q; los ocho impactos finitos tienen período primitivo 21 y aparecen exclusivamente en q=4,12,127 en el rango estudiado.

| q | m | posición normalizada |
|---:|---:|---|
| 4 | 84 | 206/441, 235/441 |
| 12 | 252 | 193/441, 248/441 |
| 127 | 2667 | 7106/18669, 25793/56007, 30214/56007, 11563/18669 |

El código contrasta q=1..12 con la búsqueda diagonal completa de Q02, filtrando firmas repetidas, y verifica los ocho resultados finitos mediante su firma expandida. La búsqueda no certifica que todos los impactos de una dimensión tengan período 21; solo cubre los bloques repetidos de longitud 21 (incluidos subperíodos). Tampoco se ha probado relación con la primalidad de q.

Código: [cycle21.py](../local-test/cycle21.py).
Resultados: [Q03.json](../local-test/results/Q03.json).
