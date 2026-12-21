# PRIME — Redundancias en doceavos, siete familias únicas y resto (Q10–Q11)

Checkpoint de investigación, 2026-12-21. Continúa [quarter_weight_holes_quaternary.md](quarter_weight_holes_quaternary.md). Todas las ponderaciones se toman como racionales exactos, no decimales truncados. Diferenciar hipótesis de resultados demostrados y no confundir una codificación inyectiva con un criterio de primalidad.

## 1. De cuartos a tercios y doceavos

La escalera binaria original admite w_j=2^j/3-(-1)^j/12. La variante w_j(delta)=2^j/3+delta*(-1)^j tiene diagonal exacta N=3P para delta=0 y cuartos para delta=-1/12. Los huecos reaparecen al perturbar; la representabilidad exacta no es una función continua de delta.

Las nuevas variantes usan **bloques de pesos fijos** multiplicados por 4^j, no la escalera original. En unidades de 1/12: 1/4=3, 1/3=4, 2/3=8, 3/4=9. Las identidades 3+9=4+8=12, 3+1=4, 8+1=9 motivan el doceavo como desplazamiento.

Sistema mixto [3,4,8,9]: cobertura entera completa (las dos ponderaciones de tercios generan todos los enteros de 0 a (4^n-1)/3; activarlas con o sin todos los cuartos cubre hasta M=2(4^n-1)/3). R(P) es el número de representaciones binarias, R=0 hueco, R=1 única, R>1 redundante. Complementar todos los bits da R(P)=R(M-P) y H_P(k)=H_{M-P}(4n-k) para el histograma de Hamming. El plegado distingue parejas primo-primo (Goldbach), mixtas y compuesto-compuesto; los factores de M eliminan relojes redundantes, no determinan las parejas. M en base4 es n dígitos 2. Para q primo distinto de 2,3, q|M si y solo si ord_q(4)|n.

Hasta 28 bits de [3,4,8,9], P impar entre 3 y 10921: 5460 candidatos, 1326 primos. R tiene 1352 clases, 619 mixtas; histograma entero de Hamming, marginales de bits y patrón de bloque identifican cada P del rango, pero no certifican primalidad. Plegar histogramas produce 1104 clases primo-compuesto. El vector de marginales codifica P mediante su suma ponderada; no constituye evidencia de primalidad.

Sistema [3,8,9]: con n=8 hasta 36408 hay 3860 primos, 14343 compuestos, cinco huecos (tres primos), R máximo 191. Todos los primos comparten su R con compuestos. Separar por número de bits de 2/3 activos da vector (R0,R3,R6); 1355 primos tienen firma exclusiva en la muestra, 2505 comparten firma con compuestos. No es un test. Condición de integridad: la cantidad de bits del 2/3 activos es múltiplo de 3.

Exploración preliminar de 77 pesos racionales x con [1/4,x,3/4], 7 bloques, impares 3..5001, 668 primos: 2/3 dio 2 huecos y R medio 42.88; 2/13 dio 0 huecos y R medio 21.94; 3/10 dio 0 huecos y R medio 24.18; 5/13 dio 1 hueco y R medio 19.46. La validación fuera del rango inicial produjo falsos positivos; optimizar una codificación no equivale a certificar primalidad.

Sistema [8,9]: P=(2/3)A+(3/4)B, A,B con dígitos base4 0/1. Integridad exige A=0 mod3 y B=0 mod4; P impar exige segundo dígito de B activo. Unicidad exacta: igualdad entre dos representaciones implica 8ΔA=-9ΔB. Entonces ΔB es divisible por 8, y por 16 porque sus dígitos de diferencia son -1,0,1; ΔA es divisible por 2 y por tanto por 4. Ambos tienen dígito inferior cero; dividir por 4 y repetir demuestra igualdad de todos los dígitos. A n=8, hasta 30947, 5440 impares representables (1164 de 3335 primos), 10033 huecos (2171 primos, 7862 compuestos). Al probar P±4^j/12 para j=0..7, recuperamos 1780 huecos primos y 6421 compuestos (81.99% vs 81.67%): no separación. P-1/12 imposible porque los únicos residuos módulo 4 del entero escalado son 0 y 1. El tercer bit 1/12 habilita combinaciones de desplazamientos.

Sistema [4,8,9]: los tercios cubren todos los enteros hasta (4^n-1)/3; los desplazamientos enteros producidos por 3/4 (sin activar su bit inferior) generan intervalos superpuestos y cobertura hasta el máximo entero del sistema. A n=8 no quedan huecos y R máximo es 128 en el rango común de comparación con [3,8,9].

## 2. Las siete sucesiones de representación única: sistema [1,8,9]

Cada bloque tiene opciones de suma escalada 0,1,8,9,10,17,18; la opción 9 tiene dos representaciones (1+8=9). El máximo del sistema es M=(4^n-1)/2=2^(2n-1)-1. Resultados exactos en impares >1:

| n bloques | bits | máximo | huecos impares | huecos primos | R máximo | únicos |
|---:|---:|---:|---:|---:|---:|---:|
|4|12|127|7|4|8|7|
|5|15|511|23|9|16|7|
|6|18|2047|87|26|32|7|
|7|21|8191|343|85|64|7|
|8|24|32767|1367|285|128|7|
|9|27|131071|5463|1005|256|7|

El conteo de huecos observado sigue H(n+1)=4H(n)-5; falta una demostración aquí. Desde n=4 los siete únicos son:
   
| familia | fórmula directa (u=4^(n-2)) | recurrencia | semilla n=4 |
|---|---|---|---:|
|S1|7(u-1)/3|4P+7|35|
|S2|(8u+1)/3|4P-1|43|
|S3|(8u+7)/3|4P-7|45|
|S4|(16u-7)/3|4P+7|83|
|S5|(17u+1)/3|4P-1|91|
|S6|(17u+7)/3|4P-7|93|
|S7|8u-3|4P+9|125|

S1 siempre compuesta por factor 7. S2=(2^(2n-1)+1)/3; para n>=4, si 2n-1 es compuesto, factorizando como a*b con a,b impares >=3 tenemos el factor propio (2^a+1)/3>1. Por tanto n solo puede producir primo en S2 cuando 2n-1 es primo (necesario, no suficiente). No se conoce garantía semejante para las restantes.

### Demostración finita por acarreo

Para un P objetivo, procesar los dígitos base4 de 12P de menor a mayor. Estado v=(v0,...,v6), donde vc cuenta los caminos con acarreo c, truncados a 2 (solo distinguimos 0,1,>=2). Inicial v0=1. Para dígito d, por cada suma local x con multiplicidad m, si (c+x) mod4=d, sumar m*vc al acarreo (c+x-d)/4 y truncar a 2. La suma de los dígitos módulo3 conserva la divisibilidad por3. Para P impar, los primeros dos dígitos de 12P son 0 y 1 o 3 respectivamente; al terminar n bloques, el acarreo restante es el dígito/radix superior, y se exige (suma de dígitos + acarreo) mod3=0.

El conjunto de estados (vector truncado, residuo mod3) alcanza 23 estados en n=4 y es cerrado bajo los cuatro dígitos. Contar palabras aceptadas con multiplicidad exactamente 1 es una sucesión lineal de dimensión como máximo 23. Verificar 23 diferencias consecutivas nulas desde n=4 y usar Cayley-Hamilton demuestra que el conteo es siempre 8 (incluyendo P=1). Las siete fórmulas anteriores se corresponden con palabras de prefijo fijo, dígito repetido y sufijo fijo, y sus transiciones repetidas alcanzan un punto fijo tras como máximo una inserción; el script comprueba los siete bucles y el acarreo de aceptación. Las fórmulas son distintas y válidas; por exhaustividad del conteo, son todas las siete mayores a 1. El script también verifica cada fórmula para n=4..100 independientemente.

En n=4..32, primalidad exacta (enteros <2^64): números de primos por familia S1..S7 = 0,9,2,3,5,3,2. Índices primos:
- S2: 4,6,7,9,10,12,16,22,31.
- S3: 5,11.
- S4: 4,18,28.
- S5: 6,18,21,24,27.
- S6: 6,12,20.
- S7: 5,15.
No implica una densidad asintótica ni infinitud de primos.

## 3. Q10 — barrido de índices grandes

Script [seven_families.py](../local-test/seven_families.py). Usa directamente las fórmulas, no el espacio de 2^(3n) combinaciones. Para q>3, marcar progresiones de índices resolviendo a*4^(n-2)+b=0 mod q; el período es ord_q(4). El log discreto local se resuelve con baby-step giant-step, reutilizando pasos para cada q; q=3 se maneja por recurrencia, q=2 no divide las familias impares. Se preserva la excepción P=q dejando un rango pequeño sin precribar. S1 se excluye por completo y S2 por la condición del exponente. La criba de índices hasta n=1000000 y q<=200000 dejó [0,147956,40503,153438,91255,63831,115362] candidatos por familia, total 612345; precriba no es certificación. Prueba local de n<=100 con backend SymPy: 37 resultados prime/probable-prime y 130 tests tras criba q<=1000; el backend gmpy2 no estaba instalado en el entorno de ChatGPT. Script probado con autotest de acarreo y comparación de máscaras contra división directa n<=1000; ejecución multiprocessing y checkpoint/resume probada con SymPy. Para el largo usar GMP y distinguir status 2 (prime) de 1 (probable_prime), no atribuir certificados a resultados probables. La ejecución se guarda con frontera contigua y puede reanudarse por 24h por invocación; CPU total y tiempo dependen del equipo. El máximo n=10^6 es un objetivo, no una promesa de completarlo en una sesión. El checkpoint Q10_seven_families.json contiene fórmulas por familia/n, bits, estados y revisiones, sin enteros de cientos de miles de dígitos.

## 4. Q11 — 1/4, 1/3 y un resto múltiplo de 1/12

Nueva propuesta del usuario. Dos interpretaciones explícitas: por bloque P_j=(3a_j+4b_j+r_j)*4^j/12, a_j,b_j en {0,1}; (A) resto binario r_j en {0,k}, barrer k=1..96; (B) dígito resto r_j en {0,1,...,k}, barrer k=1..12. No se asume que sean la misma numeración. Se cuenta exactamente R por programación dinámica y la firma H_i(P) contando posiciones con resto no nulo. Compara dominio común, huecos, R promedio/máximo, únicos, clases mixtas, firmas exclusivas en muestra y validación de firmas repetidas en un rango separado (regla entrenada en primeros 60%, verificada en últimos 40%). La selección de candidatos para ampliar usa cobertura y redundancia, no etiquetas de primalidad; se incluyen variantes base. Script [rest_twelfths.py](../local-test/rest_twelfths.py), probado por enumeración directa de cinco pequeñas grillas. Fase inicial n=9 hasta el máximo común; ampliar la lista corta a n=11 y P<=200000. Se conserva progreso por sistema. La aritmética de multiplicidades está protegida por una cota int64; si se amplía fuera de esa cota, deberá cambiarse el tipo, no permitir desbordes.

Objetivo: hallar una regla de exclusión geométrica reproducible con menor redundancia y cobertura alta. Si una firma separa primos solo en la muestra pero no en el rango retenido, se descarta como criterio. Q10 y Q11 son investigaciones separadas; ninguna presupone resolver primalidad general.
