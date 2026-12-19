# PRIME — Núcleos racionales, familias y exclusión de ramas (Q06)

19/12/2026. Continuación de [Q05](weighted_small_offsets.md). Estudia impactos de firmas ponderadas, no primalidad ordinaria.

## 1. Parametrización exacta (centros enteros)

Sea la longitud del bloque l, D=4^l−1, U su suma de dígitos, S su suma ponderada desde el extremo menos significativo, A=S−lU. Q05 establece q=DA/(3l²e), donde e=B−DU/(3l). Para e=0 solo hay impacto si A=0, en cuyo caso todo q sirve.

Consideramos centros enteros no extremos: U/(3l)=a/d reducido, 0<a<d, d impar mayor que 1, t=ord_d(4), l=tr. Entonces B₀=aD/d es entero y consiste en r repeticiones del núcleo b=a(4^t−1)/d, de longitud primitiva t. Sean u,s sus momentos y A₀=s−tu. Por concatenación,

$$U_0=ru,\qquad S_0=lru+rA_0.$$

Si el desplazamiento entero e modifica un sufijo, con cambios de momentos locales ΔU y ΔS, tenemos

$$U=ru+\Delta U,\qquad A=rA_0+\Delta S-tr\Delta U.$$

La condición de momento U=3tra/d se convierte en

$$\boxed{r(3ta-du)=d\Delta U.}$$

Para cada denominador y radio R, tomar h tal que 4^h>d(R+1). Si l≥h, la cola del centro es

$$b_h=(-a d^{-1})\bmod4^h.$$

Como db_h=j4^h−a con 1≤j≤d−1, el sufijo tiene margen suficiente a ambos lados para todo |e|≤R. Por tanto ΔU y ΔS se calculan una sola vez por (a,d,e), independientemente de r. Las longitudes l<h se comprueban de forma directa, incluidos sus límites. Los centros 0 y 1 y el caso uniforme d=3,e=0 son triviales.

### Exclusión de ramas

- Si 3ta−du≠0, existe a lo sumo un r candidato en la región de cola estable: r=dΔU/(3ta−du). Si no es entero positivo o está fuera del rango, se poda la rama completa.
- Si 3ta−du=0 y ΔU≠0, se excluyen todas sus repeticiones.
- Si 3ta−du=0 y ΔU=0, queda una familia libre en r respecto al momento U; todavía debe satisfacer la diagonal.

La exclusión se refiere a ramas parametrizadas por núcleo y desplazamiento, no a la ausencia de factores de un entero arbitrario.

## 2. Teorema: clasificación de todos los núcleos equilibrados

Un núcleo en base 4 con d impar, d>1, es equilibrado si du=3ta. Como gcd(a,d)=1, esto implica d|3t. Sea p el mayor primo divisor de d y p^j su potencia exacta en d. El orden t divide el MCM de los órdenes módulo las potencias primas de d. En particular, cada orden divide la función de Euler de su potencia prima. Para cualquier primo menor que p, esa función de Euler no es divisible por p; para p^j, su valuación en p es j−1. Luego v_p(t)≤j−1. Si p>3, d|3t es imposible. Como d impar, necesariamente d=3^k, k≥1.

Recíprocamente, para d=3^k, t=3^{k−1}=d/3 (por v₃(4^n−1)=1+v₃(n)). La órbita de restos de la división larga contiene exactamente todos los restos entre 1 y d−1 congruentes con a módulo 3; tiene t elementos. Si x_i son los restos y c_i los dígitos, dc_i=4x_i−x_{i+1}, de modo que du=3Σx_i. Para c=a mod 3 en {1,2}, el promedio de restos es (d−3)/2+c. Por 3t=d,

$$u=(d-3)/2+c.$$

Como el equilibrio equivale a u=a, se obtiene exactamente

$$\boxed{d=3^k,\qquad a=(3^k-1)/2\ \text{o}\ (3^k+1)/2.}$$

Ambos numeradores son coprimos con d y satisfacen la condición; son complementos. Los extremos triviales d=1 quedan aparte. No se necesita enumerar numeradores para generar los núcleos equilibrados. Esta clasificación no descarta núcleos no equilibrados con una repetición excepcional ni cubre centros no enteros.

## 3. Impactos compactos y cribas exactas

En una familia equilibrada con ΔU=0,

$$q(r)=\frac{(4^{tr}-1)(rA_0+\Delta S)}{3t^2r^2e}.$$

En el caso general usar A=rA₀+ΔS−trΔU. Para e distinto de cero primero comprobar que A/e sea positivo. Reducir A/(3l²e)=n/m a términos positivos coprimos. El impacto existe si y solo si

$$4^l\equiv1\pmod m.$$

Se excluye m par (D impar), luego v₃(m)>1+v₃(l) (identidad de valuaciones anterior), y finalmente se evalúa la potencia modular. No se construye D, B ni q para las grandes repeticiones; queda una descripción exacta q=n(4^l−1)/m, columnas lq. El alcance es exhaustivo dentro de los parámetros especificados; la condición modular no constituye aún una parametrización de todos los r válidos sin cota. Las ramas libres se recorren hasta el límite de r.

Primitividad: si e≠0 y l−h≥floor(l/2)+t, un período propio p de B dividiría l y cumpliría p≤l/2. El prefijo inalterado contiene p+t dígitos del núcleo, luego las primeras t posiciones coinciden con las desplazadas p; esto fuerza t|p por la primitividad del núcleo. La periodicidad de B obligaría entonces a que todo B fuera el centro, contradicción con e≠0. En bloques menores se verifica el período directamente. Para e=0 el período es t. El complemento conserva q y período y revierte e y A, por eso se procesa media familia. Los impactos uniformes d=3, e=0 se cuentan analíticamente y se omiten de los detalles; los extremos d=1 tampoco se enumeran.

## 4. Ejecución y pruebas

Código: [rational_families.py](../local-test/rational_families.py).

Prueba reducida en ChatGPT (Linux/Python 3.12, cuatro procesos): comparación exacta con Q05 por ventanas en l=1..40 (1 impacto no uniforme en media familia dentro del dominio de la prueba) y reproducción del caso l=3690, a/d=13/27, r=410, e=39, A=8208, q=76(4^3690−1)/14750775. Ambos PASS.

| Perfil reducido | d general máx. | k equilibrado máx. | r máx. | R | Pares núcleo/e/r teóricos (mitad) | Compatibles U | Potencias modulares | Impactos finitos primitivos (ambas mitades) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Profundo | 511 | 10 | 1000 | 64 | 3431142000 | 201952 | 586 | 18 |
| Ancho | 127 | 8 | 100 | 2048 | 682969900 | 359994 | 1607 | 30 |

Tiempo global 2,018 s en prueba reducida, incluye autotest; no es benchmark contra una implementación ingenua. Los perfiles se solapan. El mayor l primitivo de ambos fue 5913: a/d=121/243, t=81, r=73, e=6, A=72414, q=149(4^5913−1)/1294947. Esta observación proviene del código exacto; los datos de ejecución local se incluyen a continuación.

### Parámetros del experimento local (confirmado en la sección 5)

- Profundo: denominadores impares hasta 511, además de núcleos equilibrados hasta 3^10, r≤200000, |e|≤64; longitud potencial 3^9·200000=3936600000.
- Ancho: denominadores impares hasta 127, además de núcleos equilibrados hasta 3^8, r≤20000, |e|≤2048.
- Ocho procesos; auditoría exacta de la intersección con ambos perfiles Q05 usando sus JSON de detalle, incluyendo q, A y primitividad. Las cuentas de poda son pares teóricos (no direcciones realmente visitadas ni aceleración temporal); se separan ramas completas descartadas, ramas singleton, filtros de signo y congruencias.
- Guardar solo resultados simbólicos, sin expandir q enorme. No hay cota en q. Sí hay cotas en d, r y e; quedan fuera centros no enteros, denominadores no cubiertos y desplazamientos más grandes.

Próximo objetivo: caracterizar las soluciones modulares en r de las familias equilibradas sin recorrer r, investigar centros no enteros y contrastar si alguna exclusión de firmas implica una poda real de factores. No hay tal implicación demostrada.


## 5. Ejecución local confirmada (Q06)

[Resumen Q06](../local-test/results/local/Q06.json) · [Detalles profundo](../local-test/results/local/Q06_deep.json) · [Detalles ancho](../local-test/results/local/Q06_wide.json). Windows, Python 3.13.0, ocho procesos, revisión 20e9a131fb8598730ff1215a6f46342f020f25aa. Tiempo global 26,149 s, incluidos autotests. PASS en las cuatro auditorías de intersección con Q05: 6 y 4 impactos de media familia en las dos intersecciones del perfil profundo; 5 y 12 en las del ancho. El caso l=3690 se recuperó.

| Métrica (media familia salvo indicación) | Profundo | Ancho |
|---|---:|---:|
| Núcleos | 26598 | 1667 |
| Núcleos equilibrados | 10 | 8 |
| Pares teóricos (núcleo, e, r) | 686228400000 | 136593980000 |
| Rechazo de U o límites | 686188199048 | 136525063505 |
| Ramas completas excluidas en cola estable | 3429935 | 6807757 |
| Ramas singleton | 1006 | 18497 |
| Ramas libres respecto a U | 201 | 3445 |
| Pares compatibles con U | 40200952 | 68916495 |
| Rechazo por signo/cero | 18000469 | 33847220 |
| Rechazo 2-ádico | 11400165 | 17819264 |
| Rechazo 3-ádico | 10485752 | 16928674 |
| Potencias modulares evaluadas | 114566 | 301337 |
| Rechazo modular | 114503 | 301155 |
| Impactos uniformes contados analíticamente | 200000 | 20000 |
| Impactos finitos primitivos, ambas mitades | 126 | 364 |
| Mayor longitud primitiva l | 2787210 | 8361630 |
| Tiempo del perfil (s) | 9,123 | 16,951 |

Al deduplicar por (a,d,r,e) los dos perfiles hay 214 impactos finitos primitivos distintos en la media familia, 31 compartidos, es decir **428 impactos con complementos**. De estos 408 (204 en la media familia) pertenecen a núcleos equilibrados, y 20 a núcleos no equilibrados. Todos los 214 registros se revalidaron independientemente en ChatGPT: orden del núcleo, reconstrucción de momentos mediante cola modular, cociente reducido positivo y congruencia modular de q (sin expandir D ni q). La primitividad se apoya en el algoritmo y la prueba de la sección 3. No se incluye la familia uniforme en los impactos finitos. Los cocientes de pares teóricos a potencias modulares son aproximadamente 5.989.808 y 453.293 respectivamente; no equivalen a aceleraciones temporales medidas.

### Nuevo récord

El bloque primitivo de longitud 8.361.630 surge del núcleo a/d=1093/2187, t=729, r=11470, con tres desplazamientos e=−453,−489,−669, todos con ΔU=0 y ΔS=−8. El mayor número de columnas de ambos perfiles corresponde a e=−453:

$$l=8361630,\quad A=-206024148,\quad
q=\frac{23551(4^{8361630}-1)}{10861569233325}.$$

El bloque B=1093(4^l−1)/2187−453 tiene período primitivo l; q tiene 5.034.195 cifras decimales y lq tiene 5.034.202 (longitudes de cifras calculadas por logaritmos a 60 cifras de precisión, lejos de los límites enteros; no se expandieron los enteros). Los tres impactos comparten r, A y los momentos de perturbación, pero q distinto. Frente a l=3690 de Q05, la longitud primitiva máxima aumenta por un factor aproximado de 2266,02.

### Nueva observación: repeticiones compartidas entre escalas

La unión de Q06 contiene 122 valores distintos de r. En particular:

| r | Factorización | Denominadores de núcleos con impactos en ambos perfiles, unión |
|---:|---|---|
| 11470 | 2·5·31·37 | 27,243,729,2187 |
| 5330 | 2·5·13·41 | 9,27,81 |
| 7630 | 2·5·7·109 | 27,81,243 |

Para r=11470 los órdenes multiplicativos de 4 módulo sus factores primos impares 5,31,37 son 2,5,18. El último depende solo de 2 y 3²; t=3^j puede aportar este factor de 3. Para r=5330 los órdenes correspondientes a 5,13,41 son 2,6,10. Para r=7630 los de 5,7,109 son 2,3,18. Esto motiva una nueva poda por factores de r, sin afirmar que esas condiciones expliquen por sí solas los impactos.

## 6. Dirección Q07: generar r por órdenes, en lugar de barrer

Sea un núcleo equilibrado de período t=3^j, desplazamiento no nulo e y c=ΔS, con ΔU=0. A=rA₀+c. Si un primo impar p distinto de 3 divide r pero no divide c, entonces p no divide A. Por la condición de impacto, p divide 4^(tr)−1 y por tanto, si o_p=ord_p(4),

$$o_p\mid tr.$$

Como o_p divide p−1, todos sus factores primos son menores que p. Denotando por r_{<p} el producto de las potencias primas de r con primos menores que p, la condición necesaria equivale a

$$\boxed{o_p\mid t r_{<p}.}$$

Así se puede generar r por factores primos en orden creciente: antes de incorporar p, verificar la compatibilidad de su orden usando solo el prefijo de factorización ya generado. Si falla, ningún factor mayor puede repararla; se excluye toda la descendencia de esa rama. Para p no divisor de c, p distinto de 2 y 3, y h=v_p(r)>0, la identidad de valuaciones (LTE) da

$$v_p(4^{tr}-1)=v_p(4^{o_p}-1)+h,$$

pues t es potencia de 3 y p no divide o_p. Al exigir divisibilidad por p^(2h+v_p(e)) se obtiene la cota necesaria exacta

$$\boxed{h\le v_p(4^{o_p}-1)-v_p(e).}$$

En particular, un p de valuación ordinaria 1 que no divide c solo puede incorporarse con exponente 1, y ni siquiera puede incorporarse si también divide e. La valuación se comprueba modularmente, no por expansión de 4^o_p. Para p divisor de c, p=2, p=3 y c=0 hacen falta reglas específicas o ramas conservadoras; no se deben excluir por la fórmula anterior.

La poda del orden y la de exponente son condiciones necesarias, no suficientes: se conserva el test exacto de Q06 para todos los candidatos finales. Un generador con límite r debe enumerar primos dentro de dicho límite o desarrollar otra forma completa de obtenerlos. La comparación contra las 214 firmas de Q06 será una prueba de regresión. Esta dirección no requiere enumerar cada r necesariamente, pero su aceleración real, nueva cobertura y relación con factorización ordinaria aún no se han probado.
