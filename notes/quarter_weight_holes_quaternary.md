# PRIME — Huecos de ponderaciones por cuartos y direcciones cuaternarias

Checkpoint de conversación, 2026-12-21. Rama posterior a Q09; no confundir la escalera lineal de Q01–Q09 con las nuevas ponderaciones binarias crecientes. No se establece un test de primalidad.

## Definiciones y resultados exactos

El usuario propuso las ponderaciones 0.25, 0.75, 1.25, 2.75, 5.25, 10.75, ... y después un bit inicial -0.25 para recuperar huecos. En índices desde cero, w_j=(2^(j+2)-(-1)^j)/12; enteros escalados J_j=4w_j. J_j es supercreciente: su diferencia respecto de la suma de pesos anteriores es 1 para j par y 2 para j impar. Las sumas positivas son únicas. Agregar -0.25 llena los huecos de la grilla de cuartos; genera duplicados cuando el menor peso positivo activo tiene índice par (se reemplaza por todos los pesos inferiores). Para una codificación canónica, el bit negativo solo se activa si el menor índice positivo activo es impar (el caso aislado -0.25 no afecta los positivos).

Con n pares el máximo entero es M=(4^n-1)/3. Para el par j=1..n, en unidades de cuartos, A=(4^j-1)/3, B=2A+1; las opciones son 0,A,B,A+B. Las cuatro copias del dominio inferior [0,A-1] dejan un único hueco central 2A. Así, H_j = (H_{j-1}+{0,A,B,A+B}) unión {2A}, donde + denota todas las sumas. H_0 vacío. Un hueco entero impar corresponde a h mod 8=4 y P=h/4. El conteo observado hasta n=12 es (2^n-2)(2^n-4)/24; aún no se ha demostrado aquí para todo n.

Agrupar los bits de menor a mayor en dígitos base4 d=0,1,2,3. N=sum d_i 4^i es la dirección entera; c1 y c2 son las cantidades de dígitos 1 y 2. Identidad exacta W(N)=N/3+(c2-c1)/12. Los huecos se sitúan entre dos representaciones contiguas cuando el código del predecesor N termina en un 1 seguido de cero o más 3, ya que el salto escalado es 2 en vez de 1. En ese caso P=W(N)+1/4. Con D=N-3P:
- Representables: 4D=c1-c2.
- Huecos: 4D=c1-c2-3.
- D=0 implica c1-c2=0 en los representables y 3 en los huecos.
Para los primeros huecos impares, (P,N en base4)=(7,111),(23,1011),(27,1101),(29,1113),(31,1131),(39,1311),(71,3111). Todos están en N=3P. La dirección de un hueco es el predecesor, no una representación de P.

## Experimento reproducido en ChatGPT (24 bits positivos)

Criba de Eratóstenes como control independiente; solo impares P>=3. No se utilizó el bit negativo. Rango hasta 5.592.405, 2.796.202 impares candidatos, 386.701 primos. 698.027 huecos, de los cuales 96.811 primos (13.8692%); los demás 2.098.175 representables incluyen 289.890 primos (13.8163%). Densidad general 13.8295%. 25.0351% de los primos son huecos. No se observa una separación convincente de primos por ser hueco.

| bits | huecos impares | primos en huecos |
|---:|---:|---:|
|6|1|1|
|8|7|5|
|10|35|15|
|12|155|53|
|14|651|179|
|16|2667|624|
|18|10795|2129|
|20|43435|7596|
|22|174251|26985|
|24|698027|96811|

| D | huecos totales | huecos primos | representables totales | representables primos |
|---:|---:|---:|---:|---:|
|-3|0|0|1|0|
|-2|32130|4331|1771|229|
|-1|0|0|490314|67156|
|0|665874|92478|1352077|186912|
|1|0|0|245157|34333|
|2|23|2|8855|1260|

En D=0 hay 2.017.951 candidatos y 279.390 primos (72.25% de todos los primos del rango); fuera de D=0 hay 107.311 primos: 102.978 representables y 4.333 huecos. Primer primo fuera de la diagonal: 113 (D=+1). No confundir primos sin representación con primos fuera de la diagonal.

Distancias consecutivas entre huecos impares a 24 bits (distancia: frecuencia): 2:348502, 4:174251, 8:87381, 16:43946, 32:22101, 64:11050, 114:2667, 128:5461, 142:2667. 114 y 142 son 128±14; resto potencias de 2 (99.24% de las distancias). No se ha probado que estas sean las únicas distancias a todos los tamaños. Las densidades por residuos de primos pequeños son próximas a uniformes; módulo 23, exactamente 30349 huecos por clase en esta prueba. Módulo 3, 232652 divisibles; módulo 5, 139121; módulo 7, 99646. Los huecos no son una criba de compuestos.

## Reproducción mínima (Python + NumPy)

```python
import numpy as np
from math import isqrt
n=12
M=(4**n-1)//3
prime=np.ones(M+1,dtype=bool)
prime[:2]=False
for q in range(2,isqrt(M)+1):
    if prime[q]: prime[q*q::q]=False
P=np.arange(3,M+1,2,dtype=np.int64)
R=4*P
N=np.zeros_like(P)
for j in reversed(range(2*n)):
    w=(2**(j+2)-(-1)**j)//3
    take=R>=w
    R[take]-=w
    N[take]+=2**j
assert np.all((R==0)|(R==1))
D=N-3*P
for d in np.unique(D):
    for rem in (0,1):
        mask=(D==d)&(R==rem)
        print(d,rem,int(mask.sum()),int((mask&prime[P]).sum()))
holes=P[R==1]
print(np.unique(np.diff(holes),return_counts=True))
```

## Siguiente línea

Plot N vs P con diagonal N=3P y segundo gráfico D vs P para separar ramas, colores primo/compuesto. Estudiar orden de dígitos, no solo su cantidad; distribución de los primos no direccionados y de los que quedan fuera de la diagonal; superponer los relojes/peines de la FFT del Paper IV y la diagonal dentada anterior. La frecuencia de reloj al barrer candidatos P es 1/(2b) ciclos por unidad de P, o 1/b por muestra impar; al barrer coordenada recíproca del reloj es P/2. No confundir con aliases temporales del Paper XII. El objetivo es una exclusión estructural de ramas, no repetir la criba sin ganancia demostrada.

No se han encomendado tareas nuevas a Codex; esta nota conserva exclusivamente contexto y resultados.
