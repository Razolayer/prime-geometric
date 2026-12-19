# PRIME — Escalera ponderada de cuartos y poda de ramas

Autor del proyecto: Ariel Lugones (Razolayer). Consolidación: 19/12/2026.
Estado: **nota de investigación recuperada parcialmente**, no paper definitivo.

## 1. Procedencia y alcance

Esta nota reúne ecuaciones y resultados recuperados del historial del 17/12/2026 y verificaciones algebraicas nuevas del 19/12/2026. No se obtuvo la transcripción íntegra del chat compartido (HTTP 503). Se distingue lo comprobable de los benchmarks históricos no reproducidos. No se presume una conexión demostrada entre todas las etapas ni una mejora asintótica.

## 2. Escalera y firmas de cuatro estados

La escalera original es

$$S(x)=-\frac14+\frac{x}{2}.$$

Con columnas indexadas desde cero, los pesos son $w_j=S(j+1)=(2j+1)/4$: 0.25, 0.75, 1.25, 1.75, etc. Cada columna admite cuatro estados $d_j\in\{0,1,2,3\}$.

Se conserva la distinción entre dirección convencional en base cuatro y altura ponderada:

$$N=\sum_{j=0}^{m-1}d_j4^j,\qquad F_m(N)=\frac14\sum_{j=0}^{m-1}(2j+1)d_j.$$

Por lo tanto:

$$F_m(N)=\frac14\sum_{j=0}^{m-1}(2j+1)\left(\left\lfloor\frac{N}{4^j}\right\rfloor-4\left\lfloor\frac{N}{4^{j+1}}\right\rfloor\right).$$

Esta es la diagonal dentada original recuperada del historial: los dientes aparecen por acarreos de columnas con pesos lineales, no por interpretar dígitos cuaternarios como decimales ni por reiniciar arbitrariamente una recta. La altura es una firma redundante, no una dirección unívoca.

Una ventana madre de tres columnas contiene 64 estados (0–63) y altura máxima 6.75. Seis columnas contienen 4096 estados (0–4095) y 109 alturas distintas entre 0 y 27, inclusive, a pasos de 0.25.

La altura máxima general es $3m^2/4$. El recuento $3m^2+1$ de alturas distintas es exacto: en unidades de cuarto, los pesos son $1,3,\ldots,2m-1$. Si las columnas inferiores cubren todos los enteros de 0 a $3(m-1)^2$, las cuatro copias trasladadas por $2m-1$ se tocan o solapan, completando el intervalo hasta $3m^2$. El caso inicial de una columna es directo.

## 3. Diagonal madre, ventanas e impactos

La recta entre extremos es

$$L_m(N)=\frac{3m^2}{4(4^m-1)}N.$$

Para seis columnas, $L_6(N)=3N/455$. La enumeración exacta realizada el 19/12/2026 confirmó las cuatro coincidencias:

| Firma | N | Altura | Coordenada normalizada |
|---|---:|---:|---:|
| 000000 | 0 | 0 | 0 |
| 111111 | 1365 | 9 | 1/3 |
| 222222 | 2730 | 18 | 2/3 |
| 333333 | 4095 | 27 | 1 |

Los estados uniformes siempre son impactos de la diagonal; no se afirma que sean los únicos para toda dimensión. Para una ventana de prefijo fijo y $r$ columnas inferiores libres, se resta la contribución fija del prefijo y se normaliza con $N_{\rm local}/(4^r-1)$ y $F_r/(3r^2/4)$ (si $r\ge1$). Esto reproduce la geometría local.

## 4. Exclusión por altura y empaquetado

En unidades de cuarto $s=4F$, el histograma recuperado cumple

$$H_n(s)=\sum_{d=0}^3 H_{n-1}(s-(2n-1)d),\qquad H_0(s)=\mathbf{1}_{s=0}.$$

Una rama de prefijo fijo con contribución $s_0$ y $r$ columnas inferiores libres solo puede alcanzar $s_0\le s\le s_0+3r^2$. Si un objetivo de altura está fuera de ese intervalo, se excluyen todos los $4^r$ descendientes. Esto es exacto para la restricción de altura; **por sí solo no demuestra primalidad ni permite inferir la altura necesaria de un factor desconocido**.

En el historial también aparece una representación directa $X$ y especular $Y$, hipotenusa $X+Y=C$, y normalización diádica:

$$m=\left\lfloor(\sqrt P-1)/2\right\rfloor,\quad C(P)=3m(m+2)/4,\quad T=4C(P),\quad B=2^{\lceil\log_2T\rceil}.$$

Para $P=121$: $m=5$, $C=26.25$, $T=105$, $B=128$, margen $B-T=23$.
Se conserva como fórmula histórica; faltan la definición completa del defecto entre firmas y el enlace exacto con la exclusión de candidatos de factorización.

## 5. Acarreos polinómicos

Cada número se representa por un polinomio de dígitos de base cuatro evaluado en $x=4$. La relación de acarreos es

$$A(x)B(x)-P(x)=(4-x)C(x).$$

Ejemplo recuperado: $121=(1321)_4$, $11=(23)_4$.
Se verifica de manera algebraica:

$$A(x)=B(x)=3+2x,\quad P(x)=1+2x+3x^2+x^3,\quad C(x)=2+3x+x^2.$$

Evaluando en 4 resulta $11\cdot11=121$. Para 127, la búsqueda histórica no arrojó factores no triviales. No se conserva el código exacto original.

## 6. DFS empaquetada con residuo entero

Sea $P$ impar y $a_k,b_k$ los prefijos de menor significancia de sus factores en base cuatro. Estado: $(a_k,b_k,k,R_k)$, con

$$R_k=(P-a_k b_k)/4^k.$$

Para agregar dígitos $x,y\in\{0,1,2,3\}$:

$$a_{k+1}=a_k+4^kx,\qquad b_{k+1}=b_k+4^ky,$$

$$R_{k+1}=(R_k-a_ky-b_kx-4^kxy)/4.$$

**Exclusión exacta:** si el numerador no es divisible por 4, ningún descendiente puede ser factor: los dígitos posteriores solo modificarían ambos factores en múltiplos de $4^{k+1}$. Si $R_k=0$ y ambos factores son mayores que 1 se recupera una factorización. Para certificar ausencia de soluciones se requieren límites finitos y cobertura de todas las ramas admisibles, evitando los factores triviales. La compresión de memoria de DFS no prueba por sí misma una menor complejidad temporal.

## 7. Homográfica residual

Si todas las columnas superiores todavía libres se agrupan en enteros no negativos $u,v$:

$$P=(a_k+4^ku)(b_k+4^kv),$$

$$R_k=a_kv+b_ku+4^kuv,\qquad v=\frac{R_k-b_ku}{a_k+4^ku}.$$

Esta homográfica describe exactamente los descendientes potenciales en la rama cuando el denominador es positivo. Restricciones sobre $u,v$ permiten rechazar intervalos completos si no pueden contener ningún par entero admisible. Que la curva atraviese un rectángulo no garantiza un punto de la retícula.

## 8. Paralelas y discriminante

En el plano de factores $AB=P$, las familias de rectas $pA+qB=C$ producen

$$pA^2-CA+qP=0,\qquad \Delta=C^2-4pqP.$$

Para coeficientes enteros $p,q>0$, una colisión entera exige discriminante no negativo y cuadrado perfecto. Además se deben verificar la divisibilidad de $C\pm\sqrt\Delta$ por $2p$, integridad de $B$, y los límites. Una prueba negativa excluye toda esa recta.

Ejemplo con $P=121$, $p=q=1$: $C=20$ da -84; $C=22$ da 0 (11,11); $C=24$ da 92; $C=26$ da 192. Las otras rectas no tienen solución entera.

La recuperación histórica menciona bandas entre dos paralelas y saltos cuadráticos. Falta reconstruir la selección completa de las paralelas y probar la cobertura de todas las ramas. No se equipara excluir una recta a excluir automáticamente un bloque cuaternario.

## 9. Benchmarks históricos (pendientes de reproducción)

| Ensayo | Resultado comunicado el 17/12/2026 |
|---|---|
| 121 | Un par no trivial ordenado: 11 × 11 |
| 127 | Ningún par no trivial encontrado |
| 1.000.036.000.099 | 1.000.003 × 1.000.033 |
| DFS empaquetada | 873.998 estados; tiempos comunicados 766 y 741 ms; reducción de memoria 7348× |
| Poda homográfica y refinamiento | 873.998 → 57 → 38 estados; 255.815 ajustes internos; tiempos comunicados de 217,2 ms |
| Paralelas/discriminantes, orden de 10^14 | 5.000.049 → 352.865 comprobaciones; 2528 → 414 ms (≈6,1×) |
| Exponente empírico | 0,38, sin prueba asintótica |

No se recuperaron los scripts, entorno, parámetros, datos crudos ni definición uniforme de estado/ajuste. No se presentan estas cifras como benchmarks nuevos ni como prueba de superioridad frente a algoritmos establecidos.

## 10. Verificación reproducible de la diagonal dentada

```python
from collections import Counter

def s(n, m):
    return sum((2*j+1)*((n//4**j)%4) for j in range(m))

m = 6
h = Counter(s(n,m) for n in range(4**m))
hits = [n for n in range(4**m)
        if s(n,m)*(4**m-1) == 3*m*m*n]
assert len(h) == 109
assert hits == [0,1365,2730,4095]

# Gráfico del ciclo madre: 64 estados.
import matplotlib.pyplot as plt
m = 3
N = list(range(4**m))
plt.plot(N, [s(n,m)/4 for n in N], '.-', label='Firma ponderada')
plt.plot(N, [3*m*m*n/(4*(4**m-1)) for n in N],
         '--', label='Diagonal madre')
plt.xlabel('N')
plt.ylabel('F(N)')
plt.legend()
plt.grid(alpha=.2)
plt.show()
```

## 11. Próximo trabajo

- Recuperar el tramo de integral, ventanas por bit, firmas especulares, matrices y permutaciones de columnas del chat original.
- Implementar y contrastar enumeración de hojas, DFS, poda por intervalos homográficos y discriminantes, con cobertura exacta y sin falsos negativos.
- Separar estados externos, trabajo interno, tiempo, memoria, tamaño en bits y costos de aritmética multiprecisión; comparar contra división por tentativa y otros métodos pertinentes.
- Mantener esta nota como rama experimental hasta reproducir los benchmarks y demostrar la validez y completitud de la poda combinada.
