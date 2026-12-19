# PRIME — Exclusión modular exacta de impactos de la diagonal ponderada

Fecha: 19/12/2026. Nueva deducción posterior a Q01, no una recuperación del chat antiguo.

Con $m$ columnas, sea $D=4^m-1$, $T=3m^2$, $s_m(N)=4F_m(N)$ entero. El impacto exacto exige $Ds_m(N)=TN$. Por tanto $D\mid TN$. Si $g=\gcd(D,T)$, entonces $D/g\mid N$. Los únicos candidatos son $N=kD/g$, $0\le k\le g$. Se verifican por la ecuación exacta; la congruencia es necesaria, no suficiente.

La cantidad a verificar es $g+1\le3m^2+1$, sin enumerar las $4^m$ firmas. El costo de cada verificación incluye leer $m$ dígitos y aritmética de precisión arbitraria: no se afirma complejidad cuadrática en bits. Esta reducción certifica impactos de la diagonal ponderada, **no primalidad**.

Q02 verificó exhaustivamente las dimensiones 1..10 por comparación con la enumeración y exploró 1..256 con el selector exacto: 80.662 candidatos en total. También comparó la poda por altura y los histogramas para todos los objetivos (incluidos extremos imposibles) de 1..6 columnas.

**Contraejemplo:** $m=68$, $g=867$, 868 candidatos y ocho impactos; cuatro no uniformes corresponden a $k=412,421,446,455$. El primero tiene $N=41395919035623092985477562393360388464460$ y $s_m=6592$. Otros tamaños con impactos no uniformes entre 1 y 256 fueron 78, 84 y 252. Por lo tanto, la hipótesis de únicamente cuatro impactos uniformes para todo $m$ es falsa.

Código: [weighted_packing.py](../local-test/weighted_packing.py).
Resultados: [Q02.json](../local-test/results/Q02.json).
El vínculo a un objetivo de factorización permanece abierto.
