# PRIME — Q09: prueba de conexión entre diagonal y factorización

19/12/2026. Continúa [Q08](weighted_hybrid_repetitions.md). Se cambia el criterio de éxito: encontrar un divisor propio de un entero P dado sin utilizar su factorización en el método, no aumentar el récord de longitud de las firmas.

## 1. Obstrucción estructural y criterio falsable

Para m columnas, D=4^m−1, M=3m², la condición exacta de impacto de N es s_m(N)D=MN. La posición reducida N/D=a/d obliga a d|g, donde

$$g=\gcd(D,3m^2).$$

Sea el parámetro m=kP, con k entero positivo prefijado y sin utilizar factores de P. Definir

$$G(P,k)=\gcd(P,4^{kP}-1).$$

Ambos MCD se computan sin expandir 4^m, mediante potencia modular módulo 3m² o P, respectivamente. Si un impacto tiene denominador reducido d, su candidato a divisor de P es f=gcd(P,d). Como d|D, necesariamente f|G.

Por tanto:

- G=1: ningún impacto puede revelar un divisor de P mediante esta extracción; se excluye toda la grilla de este experimento.
- 1<G<P: G ya factoriza P. Encontrar f=G por la diagonal reproduce información previa, no una factorización nueva. Si 1<f<G se obtiene una refinación de un divisor ya conocido.
- G=P: el MCD directo no separa P. Solo si algún impacto no uniforme entrega 1<f<P podremos acreditar una separación nueva respecto de **ese MCD para ese k**. Esto tampoco demostraría una ventaja frente a otros k o algoritmos clásicos.

Al fijar m=P se obtiene G(301,1)=43; para 77,91,143 da 1. Este es un selector modular relacionado con el método clásico p−1; no es una prueba general de primalidad ni un algoritmo de factorización original. La búsqueda de impactos se prueba aparte.

Hay además una limitación de costo: si P es libre de cuadrados, coprimo con 6 y G=P, cada primo p|P divide 4^m−1 y m. Su orden módulo p es coprimo con p, por lo que divide m/p. Al elevar 4^(m/p) a p, p² divide 4^m−1 (binomio). Por tanto P²|D y P²|3m². Como 3|D, se tiene g≥3P². Enumerar toda la grilla no es un algoritmo competitivo de factorización general para P grande. Se usa aquí como prueba finita, no como ventaja de complejidad.

## 2. Control algebraico: ¿qué aporta multiplicar el exponente por P?

Comparar G(P,k) con

$$H(P,k)=\gcd(P,4^k-1).$$

**Teorema.** Si P=pq con primos distintos 5≤p<q<2p, entonces G(P,k)=H(P,k) para todo entero positivo k.

Prueba: Para un primo impar s, ord_s(4) divide (s−1)/2, pues 4 es un cuadrado. Para s=p o q, este orden es estrictamente menor que p cuando q<2p; ambos son coprimos con P=pq. Así ord_s(4)|kP equivale a ord_s(4)|k. Los dos MCD tienen los mismos factores primos y P es libre de cuadrados. ∎

En semiprimos desequilibrados, el orden módulo q puede compartir el primo pequeño p y multiplicar k por P puede aportar ese factor al exponente. El orden módulo p siempre es coprimo con P. Por ello no se promete mejora, y se compara directamente H con los mismos multiplicadores. La muestra equilibrada usa primos de igual longitud binaria, por lo que satisface la hipótesis del teorema.

## 3. Verificación de la diagonal sin expandir números gigantes

No se factoriza P ni g en la búsqueda geométrica. Enumerar las posiciones a/g, a=1..g−1; 4 es invertible módulo g, de modo que la transformación a→4a mod g descompone la grilla en órbitas. Para un miembro a de período t, los dígitos del bloque se producen por división larga:

$$c_i=\lfloor 4a_i/g\rfloor,\qquad a_{i+1}=4a_i\bmod g.$$

Sea U la suma de dígitos y A₀=Σ_i(t−1−2i)c_i el momento centrado. Como t|m, con r=m/t la altura de la firma completa es r(A₀+mU). El impacto se decide exactamente mediante

$$\boxed{gA_0=m(3ta-gU).}$$

Para avanzar a la siguiente posición de la misma órbita se rota el bloque: U se conserva y A₀ se actualiza mediante A₀←A₀+2U−2t c_0, donde c_0 es el dígito expulsado por la izquierda. Una primera vuelta obtiene U,A₀,t; la segunda prueba todos los miembros en tiempo constante por miembro (en número de operaciones enteras). Un byte por posición marca órbitas visitadas. Costo O(g) operaciones y O(g) bytes de marcas, no O(g·m) ni 4^m firmas. Esto **sigue siendo un barrido explícito de la grilla reducida**.

Para cada impacto real, recién entonces calcular d=g/gcd(a,g), f=gcd(d,P). Los extremos y los uniformes 1/3,2/3 se omiten de las métricas no uniformes. Se registran separadamente impactos no uniformes, impactos que entregan divisor propio, refinaciones y casos G=P separados.

## 4. Experimento de tres etapas

Código [diagonal_factor_bridge.py](../local-test/diagonal_factor_bridge.py).

Multiplicadores fijos, comunes a H y G: 1,2,3,4,5,6,12,24,60,120,420,840,2520,27720. No se seleccionan según la factorización del objetivo.

1. Exhaustivo: compuestos impares P≤2.000.000, categorías anidadas todos, coprimos con 6, semiprimos distintos sin 3. Clasificar G y H por k, éxito acumulado, diferencias entre métodos. Criba para generar universo y etiqueta de referencia, fuera de los métodos.
2. Comparativo: 1024 semiprimos distintos por estrato, 13 estratos (24,32,40,48,64,96 bits equilibrados/desequilibrados y 128 bits equilibrados). Total 13.312 muestras, semilla 20261219; primos de hasta 64 bits mediante Miller–Rabin determinista para ese rango y producto de longitud binaria exigida. Desequilibrados de 96 bits usan factores de 32 y 64 bits; los de menor tamaño usan factores menores (hasta 16 bits), por la construcción especificada. Los factores del oráculo se usan para generar/validar, no se pasan a los cuatro métodos. Comparar G, H, división de prueba hasta 10^6 y Pollard p−1 etapa 1 (bases 2,3,5; exponentes MCM hasta 100,1000,10000). Registrar éxito, operaciones de cada tipo, tiempos acumulados de cada método, ejemplos de éxitos exclusivos de G. Los tiempos de trabajadores incluyen contención; operaciones de distinta naturaleza no se igualan, y no se trata de un benchmark contra los mejores algoritmos de factorización.
3. Grillas: compuestos P≤10.000 coprimos con 6, mismos k; excluir G=1 por teorema. Cap g≤10.000.000 por grilla y presupuesto de 10^9 posiciones por estrato G=P y G propio. Selección determinista de grillas completas más pequeñas primero en cada estrato. Los omitidos por cap o presupuesto se cuentan aparte, nunca como fracasos. El plan con los parámetros completos contiene 399 grillas G=P (990.919.419 posiciones) y 10.634 con G propio (998.864.358 posiciones), aproximadamente 1,99 mil millones de posiciones en total. Ocho procesos; detalles por lotes de 128 grillas. No se presupone que el conjunto elegido represente estadísticamente todos los compuestos.

## 5. Pruebas preliminares confirmadas

- Grilla por órbitas coincide con cálculo materializado para m=1..100; contra fuerza bruta de todas las firmas para m=1..6. Reproduce Q02 m=68. Controles positivos de coincidencia con G (P=413) y negativos de separación (P=55).
- Prueba reducida en ChatGPT, Linux/Python 3.12, cuatro procesos: P≤100.000, comparación de 16 muestras/estrato, grillas P≤1000 y 20 millones de posiciones por estrato, tiempo 5,477 s (antes de añadir los dos controles finales, verificados luego).

| Semiprimos distintos mayores que 3 hasta 100000 | Éxitos |
|---|---:|
| Total | 14614 |
| G(P,1) | 31 |
| G(P,k), conjunto fijo | 12245 |
| H(P,k), mismo conjunto | 12234 |
| Solo G | 29 |
| Solo H | 18 |

G tiene 11 éxitos netos adicionales de 14614; aumentar el exponente también puede provocar G=P y perder una separación que H sí encontró. La diferencia bruta frente a k=1 se debe mayormente a los multiplicadores, no a la nueva geometría. En la muestra reducida de 208 semiprimos de tamaños 24..128, no hubo un éxito de G exclusivo respecto de H; esto es una observación acotada.

| Grillas de prueba reducida | G=P | G propio |
|---|---:|---:|
| Grillas inspeccionadas | 127 | 833 |
| Posiciones | 19618809 | 19993917 |
| Impactos no uniformes | 8 | 2 |
| Impactos con factor propio | 0 | 2 |
| Separaciones nuevas / refinaciones | 0 | 0 |

Ejemplo real P=413, k=60, m=24780, g=11025, G=7. El impacto a/d=5498/11025 (t=210,r=118,U=314,A₀=4248) y su complemento entregan gcd(11025,413)=7: **el MCD directo ya lo daba**. Ejemplo P=55,k=12,m=660,g=27225,G=55: dos impactos no uniformes con d=9075, pero gcd(9075,55)=55; no separan P. Estos resultados negativos se conservan. Falta la corrida local completa.

## 6. Interpretación

Una separación nueva en G=P sería un resultado experimental relevante, no prueba de ventaja algorítmica; el costo de enumerar la grilla es explícito. Si no aparece ninguna, solo se habrán excluido los casos efectivamente inspeccionados. No se descartan otras transformaciones de la escalera. Conviene diseñar una construcción donde el objetivo P modifique la geometría sin imponer m múltiplo de P ni precalcular un MCD que ya incluya sus factores. No se afirma un método general de factorización.

Resultados previstos: Q09_small.json, Q09_benchmark.json, Q09_grid.json, Q09_grid_NNNN.json, Q09.json. Ejecutar el perfil local completo y comparar con la prueba reducida.


## 7. Ejecución local confirmada (Q09)

[Q09.json](../local-test/results/local/Q09.json), [exhaustivo](../local-test/results/local/Q09_small.json), [benchmark](../local-test/results/local/Q09_benchmark.json), [grillas](../local-test/results/local/Q09_grid.json). Windows, ocho procesos, 144,641 s globales (5,086 s exhaustivo, 12,271 s muestra y 127,108 s grillas). Todos los autotests PASS. Se revisaron los 87 lotes de detalle, 11.033 grillas, sin archivos faltantes, y se revalidaron los seis impactos que separan P con G=P mediante división larga independiente y ecuación exacta.

| Categoría P≤2.000.000 | Objetivos | G(P,1) | G con k fijos | H con k fijos | Solo G | Solo H |
|---|---:|---:|---:|---:|---:|---:|
| Compuestos impares | 851067 | 357215 | 762531 | 762742 | 386 | 597 |
| Coprimos con 6 | 517735 | 24158 | 429474 | 429410 | 386 | 322 |
| Semiprimos distintos sin 3 | 274497 | 92 | 188501 | 188253 | 313 | 65 |

La muestra aleatoria de 13.312 semiprimos (13 estratos de 1024) produjo exactamente 444 éxitos con G y 444 con H, ningún éxito exclusivo de uno respecto del otro. Las 7168 auditorías de igualdad para semiprimos de primos de la misma longitud binaria pasaron, coherentemente con el teorema de la sección 2. División de prueba limitada: 8179 éxitos; Pollard p−1 etapa 1: 7739; unión de métodos: 9357. Estos resultados corresponden a los límites de la sección 4, no a una comparación con factorización óptima ni tasas asintóticas.

| Grillas completas | G=P | G propio |
|---|---:|---:|
| Grillas inspeccionadas | 399 | 10634 |
| Posiciones | 990919419 | 998864358 |
| Impactos no uniformes | 30 | 4 |
| Impactos con divisor propio | 6 | 4 |
| Casos con separación/refinación | 3 | 0 |

**Resultado experimental positivo:** tres objetivos distintos se separan por la diagonal con un k para el que G=P. Valores exactos:

| P | k | m | g | a/d (uno de la pareja complementaria) | gcd(d,P) | Cofactor |
|---:|---:|---:|---:|---|---:|---:|
| 1025 | 2 | 2050 | 630375 | 12478/25215 | 205 | 5 |
| 935 | 4 | 3740 | 2622675 | 52750/104907 | 187 | 5 |
| 455 | 6 | 2730 | 1863225 | 5275/10647 | 91 | 5 |

Fuentes: [lote 0002](../local-test/results/local/Q09_grid_0002.json), [lote 0006](../local-test/results/local/Q09_grid_0006.json). Para cada caso se verificaron ambos impactos complementarios por división larga en el denominador reducido, período t, U, A₀, y dA₀=m(3ta−dU), además de gcd(d,P). Los tres P son productos de tres primos contando multiplicidad: 1025=5²·41, 935=5·11·17, 455=5·7·13. No se observó una separación nueva en un semiprimo de dos primos distintos.

**Controles que limitan la interpretación:** H(P,2)=5 para los tres objetivos. En 1025 ningún G con la lista fija dio divisor propio, pero H sí; en 935 G(P,1)=11 y en 455 G(P,2)=5. Respecto al mismo k del impacto, H(1025,2)=5, H(935,4)=85 y H(455,6)=455. Por tanto la diagonal sí separa en los tres casos respecto de un MCD fijo saturado, y para 455 incluso ambos MCD con k=6 son saturados; no aporta un caso no resuelto por los otros multiplicadores y baselines. Enumerar casi dos mil millones de posiciones no fue competitivo para obtener esos cofactores 5.

### Invariante de cofactores

Para la posición reducida a/d, la identidad exacta de impacto es

$$dA_0=m(3ta-dU).$$

Si m=kP, entonces P|dA₀. Con f=gcd(P,d), necesariamente

$$\boxed{P/f\mid A_0.}$$

El factor que no queda en el denominador debe estar en el momento centrado. Los tres cofactores 5 de arriba cumplen esto: A₀=−2700, 133560, −180 respectivamente. En 1025, gcd(P,A₀)=25; en 935 y 455 vale 5. Esta identidad es un control exacto y puede sugerir otra geometría de extracción, pero no resuelve cómo obtener A₀ sin el barrido o un MCD previo. No se afirma que todos los futuros cofactores sean 5.

**Próximo paso recomendado:** no continuar aumentando sin más el rango de esta misma grilla. Estudiar una normalización que dependa de P pero no exija m múltiplo de P ni un MCD que ya codifica el divisor; conservar Q09 como control. El resultado prueba una conexión limitada entre impactos y separación, no una nueva técnica competitiva de factorización ordinaria.
