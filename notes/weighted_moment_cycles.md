# PRIME — Inversión exacta por momentos y divisores

Fecha: 19/12/2026. Deducción nueva posterior a Q03.

Sea $l$ la longitud del bloque, $D=4^l-1$, $C=3l^2$, $U=\sum_jd_j$, $S=\sum_j(2j+1)d_j$, $A=S-lU$. El impacto del bloque repetido $q$ veces exige

$$C B=DlU+\frac{DA}{q}.$$

Si $A\ne0$, necesariamente $q\mid D|A|$. Por tanto todos los q posibles son divisores positivos de un entero explícito, sin fijar cota de repeticiones. Para cada A y divisor q, resolver la congruencia lineal $DlU\equiv-DA/q\pmod C$ con $h=\gcd(Dl,C)$. Si $h$ no divide $DA/q$, se excluye. En el resto, queda una clase de U módulo $C/h$; calcular B de forma exacta y comprobar que los dígitos tienen esos momentos.

Con $U=3f+r$, $0\le r<3$, la suma ponderada mínima es $S_{\min}=3f^2+(2f+1)r$, la máxima $2lU-S_{\min}$. Por ello $|A|\le lU-S_{\min}$ y $A+(l-1)U$ es par. Son restricciones necesarias que se verifican antes de reconstruir. El complemento de los dígitos produce $(D-B,3l-U,C-S,-A)$ con el mismo q. Para A=0, se verifica B=DU/(3l); los bloques válidos impactan para todo q.

Para l=21, D es divisible por 63 y gcd(D,1323)=441. Como A es par y debe ser múltiplo de 3, A es múltiplo de 6. La condición más fuerte es $q\mid (D/441)(A/3)$. La búsqueda implementada utiliza la congruencia general y la simetría.

Resultado de l=21, sin límite de q: 229920 comprobaciones de bloques, cuatro bloques universales y catorce impactos finitos (siete pares), todos de período primitivo 21. Los q son 4,12,127 (dos pares),10838,688213 y 25764998. El último da 541064958 columnas. No se construyen estas firmas expandidas: se verifica la identidad comprimida exacta y los momentos del bloque. Se contrastó Q03 q<=4096 de manera independiente y cada longitud 1..8 con enumeración de todos los bloques.

La completitud cubre todos los q positivos para cada longitud estudiada, suponiendo una repetición exacta de un bloque de esa longitud; no cubre otras longitud de período ni implica primalidad o factorización. Se factoriza D mediante las dos mitades $2^l\pm1$; no se afirma una complejidad polinómica general.

Código: [moment_cycles.py](../local-test/moment_cycles.py).
Resultado preliminar l=21: [Q04_21.json](../local-test/results/Q04_21.json).
Barrido local solicitado: longitudes 1..40, sin cota de q.

## Barrido independiente en la PC local

[Q04.json](../local-test/results/local/Q04.json) confirmó longitudes 1–40 sin cota de q en 26,447 s; 5.231.042 comprobaciones, 124 impactos finitos primitivos. Los períodos no vacíos fueron 10, 20, 21, 24, 27, 30, 36 y 40, con 2, 2, 14, 2, 6, 86, 6 y 6 impactos respectivamente. Máximo: período 40, q=23757147741377639, m=950285909655105560. Nueva derivación: [desplazamientos pequeños](weighted_small_offsets.md).
