# PRIME — Generación de repeticiones por árbol de factores y órdenes (Q07)

19/12/2026. Continuación de [Q06](weighted_rational_families.md). Rama de impactos de firmas ponderadas; no prueba de primalidad o factorización general.

## 1. Dominio y objetivo

Núcleo equilibrado a/d=(3^k−1)/(2·3^k), período t=3^(k−1), complemento implícito. Sea l=tr, e un desplazamiento entero no nulo que conserva U, c=ΔS el cambio ponderado del sufijo estable. Por Q06,

$$A=rA_0+c,\qquad q=\frac{(4^{tr}-1)A}{3t^2r^2e}.$$

Se trata de generar r positivos hasta un límite L mediante sus factores en orden creciente, excluyendo ramas antes de construir sus descendientes, en vez de barrer r por cada e. La búsqueda comprende exactamente los núcleos equilibrados y desplazamientos enteros del dominio indicado, no los núcleos desequilibrados, ni centros no enteros. e=0 uniforme se omite; se comprueba que A₀≠0 para todos los demás núcleos configurados k≤12, por lo que no hay universal no uniforme de e=0 en este dominio.

La cola estable se calcula como en Q06; los pocos r con l<h se examinan directamente. Agrupar los offsets de igual c y compartir el árbol de c y −c porque las reglas siguientes solo dependen de sus valuaciones absolutas.

## 2. Condiciones necesarias y poda exacta

Si existe un q entero, también existe el entero con signo K=e q:

$$K=\frac{(4^{tr}-1)(rA_0+c)}{3t^2r^2}.$$

La integridad de K es necesaria independientemente de e. Primero se genera un superconjunto de r para K entero, luego se prueba K y finalmente los e.

### 2.1 c distinto de cero

Sea p^h la potencia exacta de un primo en r; h>0. Definir b=v_p(c).

- Si h>b, se cumple v_p(A)=b porque v_p(rA₀)≥h.
- p=2: 4^l−1 es impar. La integridad de K necesita v₂(A)≥2h. Si h>b no puede cumplirse. Por tanto h≤v₂(c). Esta cota es necesaria, no suficiente.
- p=3: por v₃(4^l−1)=1+v₃(t)+h, la integridad de K necesita v₃(A)≥v₃(t)+h. Si h>b no puede cumplirse; por tanto h≤v₃(c).
- p≥5 y h≤b: permitir la rama conservadoramente, aunque el orden no sea compatible, pues la cancelación por A podría eliminar p del denominador.
- p≥5 y h>b: queda p en el denominador reducido, por lo que o_p=ord_p(4) debe dividir tr. Como o_p|p−1, solo puede depender de factores estrictamente menores que p (t es potencia de 3):

$$\boxed{o_p\mid t r_{<p}.}$$

Si el prefijo de factores menores no satisface esa condición, ningún primo mayor la repara. Si sí la satisface, sea w_p=v_p(4^{o_p}−1). Por LTE v_p(4^l−1)=w_p+h, de donde

$$\boxed{h\le b+w_p.}$$

La cota de Q06 con v_p(e) se recupera si se añade ese término; Q07 deliberadamente omite v_p(e) en el árbol compartido y lo verifica después. Para p no divisor de c, b=0: orden obligatorio y h≤w_p. La valuación w_p se obtiene con potencias modulares módulo p², p³, etc., sin expandir 4^{o_p}.

### 2.2 c=0 y A₀ distinto de cero

A=rA₀, de modo que v_p(A)=h+v_p(A₀). La condición para p=2 es h≤v₂(A₀). Para p=3 se necesita v₃(A₀)≥v₃(t), independientemente de h; si no se cumple se excluye el grupo completo. Cuando sí se cumple no se limita h de 3 excepto por L. Para p≥5:
- Si h≤v_p(A₀), se permite conservadoramente sin exigir orden.
- Si h>v_p(A₀), el denominador conserva p y se exige o_p|t r_{<p}. Si el orden es compatible no se impone otra cota de h por K (salvo L); con e particular se verificará toda la divisibilidad.

Si A₀=c=0, ningún e distinto de cero da q positivo: descartar directamente. Estas reglas cubren las excepciones que Q06 dejaba abiertas. Son necesarias; no sustituyen la condición exacta final.

## 3. Índice inverso de órdenes y árbol

Una criba de factores primos mínimos hasta L permite factorizar p−1, para cada primo p≥5 reducir inicialmente o=p−1 hasta su orden multiplicativo exacto mediante potencias modulares. Construir un índice por la parte de o_p libre de factores 3:

$$u_p=o_p/3^{v_3(o_p)}.$$

Para un prefijo n, enumerar sus divisores libres de 3. Solo consultar las listas del índice con u_p divisor de n; en cada lista, buscar mediante bisección p>último primo y p≤L/n, y comprobar finalmente o_p|tn. Incluir por separado los primos excepcionales que dividen c (o A₀ para c=0) y las ramas de 2 y 3, sujetas a sus cotas. Incorporar las potencias admisibles de cada primo y continuar recursivamente. Cada r se visita a lo sumo una vez por árbol de |c|, por unicidad de la factorización canónica. Los descendientes que fallan por orden no se generan; los exponentes por encima de la cota tampoco.

Esta estrategia NO evita toda inicialización de escala L: el índice examina los primos hasta L mediante criba y cálculo de órdenes. No recorre todos los enteros r por cada familia. El índice se crea una sola vez para ambos perfiles y se comparte mediante archivos binarios temporales mapeados en memoria por los procesos (no se suben a GitHub). El límite de primos es inclusivo y cubre todos los factores posibles de r≤L. No se promete complejidad sublineal global, ni mejora temporal frente a Q06 para cualquier escala.

### Completitud dentro del dominio

Si un r válido tiene factorización creciente, para cada primo incorporado la parte de r con factores menores ya está en el prefijo. Cuando el denominador conserva p, o_p|tr obliga a o_p|t r_{<p}; el índice consulta justamente las claves compatibles. Cuando puede cancelarse, la rama excepcional lo conserva. Las cotas de exponentes anteriores se deducen de la integridad de K. Por inducción sobre los factores de r, ninguno de los r válidos puede quedar fuera del árbol. Los casos cortos se inspeccionan directamente. Los falsos positivos se permiten hasta las congruencias exactas.

## 4. Verificación compartida

Para cada r,c generado, reducir f=A/(3l²), con denominador M positivo. Después de verificar el signo de A/e, K entero equivale a

$$4^l\equiv1\pmod M.$$

Se usan los filtros 2-ádico y 3-ádico de Q06 y una sola potencia modular base, independientemente de cuántos e compartan c. Si K es entero, q=K/e existe como entero positivo si y solo si e divide K con signo compatible. El script reduce A/(3l²e) y aplica la prueba modular de Q06 para cada e restante. Se mantiene también la prueba de período primitivo de Q06. Se guarda q=n(4^l−1)/m y lq simbólicamente, sin expansión.

Métricas: pares teóricos l≥h con e no nulo y ΔU=0; pares generados por el árbol (pueden incluir descartes posteriores), diferencia exacta como pares excluidos, nodos de árboles compartidos, cortes de exponentes, pruebas modulares base/final. Los pares cortos se registran aparte. No interpretar pares teóricos/visitados como aceleración temporal medida. Los dos perfiles se solapan.

## 5. Pruebas ejecutadas en ChatGPT

Código [repetition_tree.py](../local-test/repetition_tree.py). Autotest de 24.576 casos (r directos, combinaciones t,A₀,c, incluyendo c=0, p=2,3 y excepcionales): si la congruencia de K es exacta, el r debe estar en el árbol. Comparación completa de impactos contra Q06 directo para seis núcleos, r≤1000, radio 256: 7 coincidencias en media familia. PASS.

Prueba intermedia en Linux/Python 3.12, cuatro procesos, índice hasta 1.000.000, usando los JSON reales Q06 recuperados de GitHub (solo campos hits de los detalles):

| Perfil | k máx. | r máx. | Radio | Pares teóricos | Pares generados | Nodos | Potencias base/final | Impactos primitivos con complementos |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Profundo | 12 | 1000000 | 64 | 232999915 | 328730 | 94704 | 892 / 259 | 248 |
| Ancho | 10 | 200000 | 2048 | 902196832 | 3917737 | 140286 | 3303 / 4523 | 936 |

Tiempo global 1,207 s, incluyendo índice, autotests y escritura. Auditorías contra Q06: profundo reproduce 60 y 29 registros de media familia en sus dos intersecciones con Q06; ancho reproduce 60 y 173. La unión de las intersecciones del ancho cubre los 204 registros equilibrados únicos de Q06 (408 con complementos), con igualdad de l,a,d,e,A,período,cociente exacto. No se suman los perfiles como impactos únicos.

Récord preliminar de l=535090374 (a/d=1093/2187, t=729, r=734006, e=−15, ΔS=−4):

$$q=\frac{1507112(4^{535090374}-1)}{1472848293968415},\qquad A=-13184215776.$$

q tiene aproximadamente 322 millones de cifras decimales (cálculo logarítmico de alta precisión: 322156497 cifras). La congruencia y los momentos del caso con mismo r y e=−60 se comprobaron por separado; el autotest/comparación ejecutada y las verificaciones exactas del script dan los cocientes finales. No se materializaron los enteros gigantescos.

## 6. Parámetros de ejecución local (confirmada en sección 7)

- Profundo: k=1..12, r≤50.000.000, |e|≤64.
- Ancho: k=1..12, r≤10.000.000, |e|≤8192.
- Índice completo de órdenes hasta 50.000.000, compartido por ocho procesos; su construcción es secuencial y se contabiliza por separado. Puede utilizar cientos de MB de RAM durante la construcción y tiempo adicional; los archivos binarios temporales se eliminan al terminar.
- Longitud l potencial máxima del profundo: 3^11·50.000.000=8.857.350.000.000; no es un resultado de impacto.
- No hay cota q. Auditoría obligatoria contra Q06, además de autotests. Resultados por perfil y núcleo, JSON simbólicos y resumen Q07. La ejecución completa en el PC local se documenta a continuación.

Queda por evaluar si el árbol puede evitar incluso la criba de primos hasta L mediante generación de primos por órdenes, deducir restricciones adicionales sobre r y conectar esta poda de firmas con un problema de factorización real.


## 7. Ejecución local confirmada (Q07)

[Resumen Q07](../local-test/results/local/Q07.json); detalles Q07_deep_k01..12 y Q07_wide_k01..12 en [results/local](../local-test/results/local/). Revisión a08c0b0de55df3168bd1b90bbfac69d20ed84c3d, Windows, Python 3.13.0, ocho procesos. PASS de autotest y cuatro auditorías contra Q06 (60/29 y 60/173 registros de media familia). Índice de 3.001.132 primos p≥5, 2.449.530 claves, 43.605.300 bytes binarios; 19,6593 s de construcción.

| Métrica (media familia salvo indicación) | Profundo | Ancho |
|---|---:|---:|
| Pares teóricos compatibles con U, cola estable | 11649999915 | 193039988316 |
| Pares generados | 2489952 | 141505199 |
| Pares excluidos por árbol | 11647509963 | 192898483117 |
| Nodos compartidos | 722467 | 2020456 |
| Cortes de exponentes | 49963 | 162012 |
| Pruebas modulares base | 5373 | 34035 |
| Pruebas modulares finales | 1645 | 110014 |
| Impactos finitos primitivos (ambas mitades) | 1384 | 15892 |
| Valores distintos de r | 643 | 3054 |
| Mayor longitud primitiva | 14845733622 | 67055335812 |
| Tiempo del perfil (s) | 1,097 | 5,155 |

Tiempo global **26,268 s**, incluyendo índice (74,84% de ese tiempo), pruebas y escritura. El árbol elimina 99,978627% y 99,926696% de los pares teóricos respectivamente (reducciones de pares de 4678,81× y 1364,19×, no aceleraciones temporales medidas versus barrido). Los pares de cola corta se registran aparte.

Deduplicación exacta por (d,r,e) en media familia: 692 + 7946 − 339 = **8299 impactos distintos**, o 16598 con complementos; 3381 valores distintos de r. Todos los 8299 registros se revalidaron de forma independiente con enteros arbitrarios en JavaScript: momentos exactos mediante cola modular, numerador y denominador reducidos (leídos sin redondeo JSON de enteros grandes), congruencia exacta y condición suficiente de primitividad de Q06. Todos satisfacen asimismo la congruencia 3-ádica derivada en la sección siguiente. No se expandieron q ni lq.

| d | Impactos únicos, media familia | Mayor l |
|---:|---:|---:|
| 9 | 3522 | 147371730 |
| 27 | 3029 | 447288930 |
| 81 | 666 | 1269357102 |
| 243 | 692 | 2643808734 |
| 729 | 293 | 10358800830 |
| 2187 | 81 | 14845733622 |
| 6561 | 2 | 4967061912 |
| 19683 | 3 | 7450592868 |
| 59049 | 11 | 67055335812 |

No hubo impactos finitos en d=3,177147,531441 dentro de los perfiles; no se deduce inexistencia global.

### Récord confirmado

$$a/d=29524/59049,\quad t=19683,\quad r=3406764,\quad l=67055335812.$$

Con e=1539, ΔS=−24, A=9743787919296, el impacto es

$$\boxed{q=\frac{127324(4^{67055335812}-1)}{271274523562025937}.}$$

q tiene 40.371.334.886 cifras decimales y lq tiene 40.371.334.896 (logaritmos evaluados con 70 cifras de precisión, lejos de fronteras enteras). El período primitivo supera el récord Q06 de l=8361630 por más de 8000 veces.

### Escalamiento observado

r=8818810 funciona con cinco denominadores 9,27,81,243,2187 (17 impactos en media familia), siempre c=4 en los registros. r=11470 funciona ahora en 27,81,243,729,2187 (12 impactos, c=−8). r=1135588 funciona en 2187,6561,19683,59049; para d=59049 se observan (r,c)=(1135588,−8),(2271176,−16),(3406764,−24). La última pareja es el récord. La unión incluye 2562 razones reducidas distintas (r:c), 534 con más de un r, y 523 con más de un r en un mismo núcleo.

Si r y c se escalan simultáneamente por g, A se escala por g y, con l fijo inicialmente, K_g=K*(1+4^l+...+4^((g−1)l))/g. Para g potencia de 3, el cociente geométrico dividido por g es siempre entero por LTE; por tanto K entero implica K_g entero. Todavía se exige que exista un desplazamiento e' compatible con c'=gc y que e' divida K_g. Para otros g la integridad debe verificarse. Esta es una posible generación adicional de familias, no una prueba de que todos los escalados produzcan impactos.

## 8. Nuevo teorema: coherencia 3-ádica entre escalas

Sean d=3^k, t=d/3, a=(d−1)/2, y A₀(k) el momento centrado del núcleo equilibrado de longitud t. Se cumple

$$\boxed{A_0(k+1)\equiv A_0(k)\pmod{2t}.}$$

**Demostración.** En el desarrollo cuaternario de a/d por división larga, sean x_i los restos (i=0..t−1, x_0=a), y c_i=(4x_i−x_{i+1})/d los dígitos de mayor a menor peso, con índices cíclicos. El peso centrado es w_i=t−1−2i. Como la media de los restos es a para los núcleos equilibrados (Q06) y x_0=a, al desplazar los índices en la suma ponderada se obtiene

$$dA_0=3\sum_i w_i x_i-2\sum_i x_i+2t x_0=3\sum_i w_i x_i,$$

por lo que A₀=(Σ_i w_i x_i)/t. Al pasar a d'=3d y t'=3t, el nuevo numerador a'=a+d conserva a módulo d. Los restos x'_{i+jt}, j=0,1,2, reducen a x_i módulo d. Dado que el período módulo d' es 3t, sus tres levantamientos son distintos: x'_{i+jt}=x_i+d b_{ij}, con b_{ij} una permutación de 0,1,2 para cada i. El nuevo peso es w_i+2t(1−j). Al sustituir en la fórmula de A₀', usar Σ_j b_{ij}=3, Σ_j(1−j)=0 y Σ_i w_i=0:

$$A_0(k+1)-A_0(k)=2t\sum_{i,j}(1-j)b_{ij},$$

que demuestra la congruencia. ∎

En particular desde k=2, A₀(2)=2, luego A₀(k)≡2 mod 3 para todo k≥2. Por tanto siempre es invertible módulo una potencia de 3. Los residuos forman una secuencia coherente, calculada también para los doce núcleos:

| k | A₀(k) | A₀(k) mod t |
|---:|---:|---:|
| 2 | 2 | 2 |
| 3 | 20 | 2 |
| 4 | 182 | 20 |
| 5 | 992 | 20 |
| 6 | −1924 | 20 |
| 7 | −17962 | 263 |
| 8 | 78266 | 1721 |
| 9 | −682810 | 6095 |
| 10 | 2860130 | 6095 |
| 11 | −7886788 | 25778 |
| 12 | −30207310 | 84827 |

### Consecuencia: deducción de r mediante una progresión aritmética

Para k≥2, e≠0, A=rA₀+c y t=3^(k−1), la condición 3-ádica exacta de q entero exige

$$v_3(rA_0+c)\ge k-1+v_3(r)+v_3(e).$$

Si c=0 no puede cumplirse: v₃(A)=v₃(r). Si c≠0 pero v₃(r)≠v₃(c), la valuación de la suma es el menor de ambos, estrictamente insuficiente. Así, necesariamente h=v₃(r)=v₃(c). Puesto que A₀ es una unidad módulo 3, queda la clase explícita

$$\boxed{r\equiv -c A_0(k)^{-1}\pmod{t\,3^{v_3(c)+v_3(e)}}.}$$

Recíprocamente, esa congruencia implica v₃(r)=v₃(c) (el módulo contiene al menos una potencia adicional de 3) y satisface exactamente la condición 3-ádica de q. No garantiza el resto de la divisibilidad ni el signo. En la cola estable, se pueden enumerar solamente los r de esta progresión para dicho e. La coherencia de A₀ entre escalas implica que estas clases sean anidadas en k para c fijo y e no divisible por 3: la inversa se conserva hasta precisión t, y multiplicar por c aporta las v₃(c) cifras adicionales requeridas. Para e divisible por 3, la anidación de la condición más fuerte puede requerir precisión adicional y no se presupone.

### Dirección Q08: híbrido de progresiones y árbol

Conteo analítico de los pares de cola estable que pasarían por la condición 3-ádica en las ventanas reales de Q07, sin recorrerlos. Se calculó una sola clase por cada offset válido, y se contó su intersección con el intervalo de r. Comparación con pares generados por el árbol:

| Perfil | k | Pares del árbol Q07 | Pares de la progresión 3-ádica |
|---|---:|---:|---:|
| Profundo | 12 | 188063 | 1047 |
| Profundo | 11 | 331879 | 5200 |
| Profundo | 10 | 267620 | 10567 |
| Ancho | 12 | 22431589 | 29727 |
| Ancho | 11 | 11194917 | 47376 |
| Ancho | 10 | 17875160 | 252643 |
| Ancho | 2 | 4473637 | 1334912945 |

Para k alto, la progresión evita el índice de primos y genera menos candidatos; para k bajo, el árbol es mucho más selectivo. La propuesta Q08 consiste en seleccionar la estrategia por perfil y núcleo, conservando el test exacto de diagonal y auditoría Q07. Por ejemplo, el área ancha k=12 se reduce a solo 29.727 pares por la progresión, unos 754× menos que por el árbol existente. Son conteos teóricos de dos subconjuntos necesarios distintos, no tiempos ni impactos confirmados. Falta implementar y medir el híbrido, y considerar los casos k=1 y centros no enteros. No hay todavía vínculo demostrado con factorización de enteros arbitrarios.
