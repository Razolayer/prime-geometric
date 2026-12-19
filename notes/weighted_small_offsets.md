# PRIME — Impactos por desplazamientos pequeños (Q05)

19/12/2026. Nueva rama experimental posterior a Q04, no prueba de primalidad.

## Resultado previo reproducido

Q04 (PC local): 40 longitudes de bloque, sin límite de repeticiones; 5.231.042 comprobaciones de bloques, 124 impactos finitos, todos de período primitivo igual a la longitud en que aparecieron; 26,447 s. Los períodos no vacíos fueron 10,20,21,24,27,30,36,40 (2,2,14,2,6,86,6,6 impactos). El mayor q hallado fue 23757147741377639 con longitud 40 y 950285909655105560 columnas. El período 27 tiene un caso con U=47, S=1107, desplazamiento -6 y q=(4^27-1)/81=222399981598543.

## Inversión alrededor del valor asintótico

Sea $l\ge1$, $D=4^l-1$, $U$ la suma de dígitos de un bloque B de longitud l, $S$ su suma ponderada y $A=S-lU$. La condición de impacto repetido es $3l^2qB=D(lqU+A)$.

Definir $B_\infty=DU/(3l)$ y $\varepsilon=B-B_\infty$. Si $\varepsilon\ne0$,

$$q=\frac{DA}{3l^2\varepsilon}=\frac{DA}{3l^2B-DlU}.$$

La búsqueda de radio entero R recorre, para cada U de 0 a 3l,

$$\max(0,\lceil DU/(3l)-R\rceil)\le B\le\min(D,\lfloor DU/(3l)+R\rfloor).$$

Verificar que la suma real de los dígitos es U y que q calculado es entero positivo. Si numerador y denominador son cero el bloque es universal (todos los q); si solo el denominador es cero se rechaza. No se factoriza D ni se fija una cota superior a q.

La búsqueda es exhaustiva en la unión de las ventanas especificadas, no fuera de ellas. Como $|A|\le3\lfloor l^2/4\rfloor$, todo impacto con $q\ge D\,3\lfloor l^2/4\rfloor/(3l^2R)$ queda dentro de la ventana si R>0. Los impactos de q menor también pueden caer dentro, pero no todos necesariamente. No se afirma una reducción polinómica en bits para la búsqueda global ni equivalencia con primalidad.

## Optimización exacta de ventanas

Separar B en prefijo fijo P y sufijo de r columnas: $B=4^rP+b$, con $4^r>2R$ cuando r<l. Una ventana cruza a lo sumo dos de esas celdas. Para cada sufijo precomputar suma ordinaria y ponderada y agrupar por suma. En cada celda de prefijo, solo los sufijos con suma $U-U_P$ pueden satisfacer el objetivo. La altura completa es $S_P+2rU_P+S_b$ (ponderación local del prefijo). Los demás sufijos se descartan antes de reconstruir. El complemento $B'=D-B$, $U'=3l-U$, $S'=3l^2-S$ conserva q y cambia el signo del desplazamiento; permite visitar solo la mitad de objetivos U. Todos los cálculos decisivos son enteros.

## Pruebas

Smoke test en ChatGPT hasta l=40 con R=64 y R=2048: ambos reprodujeron exactamente el subconjunto correspondiente de Q04 para las 40 longitudes y coincidieron contra enumeración exhaustiva independiente para l=1..6. Con radio 64 se inspeccionaron 3221 bloques de suma compatible en la mitad de ventanas (158069 direcciones antes de filtrar), y con radio 2048 se inspeccionaron 83740 (4983446 direcciones). Cuatro y ocho impactos finitos, respectivamente.

Nueva prueba local solicitada, todavía pendiente: barrido profundo l=1..4096, R=64; barrido ancho l=1..512, R=2048; ocho procesos, sin límite q; resultados segmentados por lotes de 64 longitudes. Se preserva la verificación contra Q04. Las dos búsquedas se solapan, por lo que sus conteos no deben sumarse como impactos únicos.

Código: [small_offsets.py](../local-test/small_offsets.py). Datos previos: [Q04 local](../local-test/results/local/Q04.json). El nexo con factorización permanece abierto.

## Ejecución local confirmada (Q05)

[Q05.json](../local-test/results/local/Q05.json): Windows, ocho procesos, 11,6265 s globales; ambos perfiles reproducen el subconjunto exacto esperado de Q04 (40 longitudes) y la enumeración independiente de l=1..6.

| Perfil | Longitud máxima | Radio | Direcciones en media ventana | Bloques compatibles comprobados | Impactos finitos primitivos |
|---|---:|---:|---:|---:|---:|
| Profundo | 4096 | 64 | 1611402473 | 359291 | 20 |
| Ancho | 512 | 2048 | 807318653 | 1186737 | 50 |

La reducción de direcciones a bloques compatibles es ≈4484,95× y ≈680,28× respectivamente; no es una aceleración temporal contra una implementación ingenua medida. Los perfiles se solapan y no se suman directamente como impactos únicos.

Longitudes profundas con impactos primitivos: 10,27,110,330,1197,1971,2030,2418,2436,3690.
Longitudes anchas: 10,27,30,42,63,110,189,210,234,310,330,342,378,406,410.

## Nueva observación exacta: núcleo racional del récord de l=3690

En el resultado profundo de mayor número de columnas, $l=3690$, $U=5330$, $S=19675908$, $A=8208$, $\varepsilon=39$. Su q tiene 2217 dígitos y $lq$ tiene 2220. Se verificó por separado con aritmética entera que

$$B=\frac{13}{27}(4^{3690}-1)+39,\qquad q=\frac{76(4^{3690}-1)}{14750775}.$$

Como $U/(3l)=13/27$ y el orden multiplicativo de 4 módulo 27 es 9, el núcleo asintótico es el bloque cuaternario **132310021** repetido 410 veces. Sumar 39 cambia solamente el último bloque de 9 dígitos a **132310300**, preservando la suma de dígitos 13 y aumentando su suma ponderada de 137 a 145. La firma encontrada coincide exactamente con 409 copias del núcleo y una copia corregida; su período primitivo completo es 3690, no 9.

En efecto, el núcleo de longitud 9 tiene $A_0=137-9\cdot13=20$. Repetirlo 410 veces aporta $410A_0=8200$ a $A$; la corrección terminal suma 8. La fórmula de Q05 devuelve $A=8208$ sin materializar todas las columnas de la firma expandida.

### Dirección siguiente: parametrización por núcleos racionales

Si el centro $U/(3l)=a/d$ está reducido y $\gcd(d,4)=1$, su expansión cuaternaria es periódica de período $t=\operatorname{ord}_d(4)$ para d>1. Cuando $t\mid l$, el centro $B_\infty=a(4^l-1)/d$ es entero, obtenido repitiendo un bloque de longitud t. Un desplazamiento pequeño que no desborde el sufijo puede estudiarse mediante los momentos del último bloque y la repetición del núcleo. Si preserva el total de dígitos, el valor de U continúa siendo compatible; aún hay que verificar integridad y positividad de q. Centros con denominador par necesitan tratamiento separado. La nueva parametrización es una posible reducción de trabajo para una familia de ventanas, no una afirmación de que todos los impactos tengan núcleo corto; tampoco demuestra una conexión con factorización.
