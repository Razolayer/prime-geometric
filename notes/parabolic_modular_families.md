# Q12 — Curvas parabólicas dentro de matrices modulares

Fecha: 21/12/2026. Investigación de Ariel Lugones (PRIME). Se distingue identidad, admisibilidad local y primalidad certificada en un rango finito.

## Definición

Para M par, C(M)={c: 0<c<M, gcd(c,M)=1}. Todos sus c son impares. Con centro horizontal entero h, amplitud entera A y vértice vertical k0, se define e=(1-h) mod 2 e y(c)=((c-h)^2-e)/4, entero. La curva ocupa la fila k=k0+A*y(c) y columna c. Sus impactos son

    P_c=M*k0+D_c,    D_c=M*A*y(c)+c.

Para M=30, h=15, A=1, las ocho columnas son 1,7,11,13,17,19,23,29 y los offsets son [1471,487,131,43,47,139,503,1499]. Los ocho impactos candidatos son primos para k0=4864,6715,8008,33180; se recorrieron exactamente 29.950 vértices con todos los impactos en el rango de 100.000 a 999.999, usando filas completas de 30 (se omite una fila inicial parcial). El script usa límites exactos por impacto y reproduce los mismos cuatro vértices en ese rango. Para k0=4864: 147391,146407,146051,145963,145967,146059,146423,147419.

## Teorema de obstrucción de amplitudes

Para un reloj primo q divisor de M, ningún impacto candidato es divisible por q. Para q que no divide M (necesariamente impar):

    F_q={-D_c * M^(-1) mod q : c en C(M)}.

Un vértice k0 mod q en F_q causa al menos una colisión; si F_q es todo Z/qZ, la familia es imposible para impactos mayores que q.

Como D_c es una cuadrática en c módulo q, si A no es múltiplo de q tiene coeficiente cuadrático no nulo MA/4. Completar el cuadrado muestra que su imagen sobre el campo completo tiene (q+1)/2 valores, y sobre C(M) no puede tener más. Por tanto no hay obstrucción total. Si A es múltiplo de q, D_c=c mod q y la obstrucción total ocurre exactamente cuando las columnas cubren todos los residuos de q.

Defínase

    B(M)=producto de primos q<=phi(M), q no divisor de M,
         tales que {c mod q: c en C(M)}=Z/qZ.

La tupla es localmente admisible si y solo si gcd(A,B(M))=1. Basta analizar q<=phi(M), pues con más residuos que impactos no se puede cubrir todo el campo. Esta clasificación exacta es independiente del centro h. A=0 (horizontal) es admisible solo si B(M)=1. No afirma que existan infinitas traslaciones perfectas ni que una traslación admisible produzca primos.

Ejemplos de factores de B(M):
- 6,10,12: ninguno.
- 24: 5,7.
- 30: 7.
- 60: 7,11.
- 90: 7,11,13,17.
- 120: 7,11,13,17,19.
- 210: 11,13,17,19,23,29,31.
- 720: todos los primos desde 7 hasta 113.

M=30, A=0: las siete fases del reloj 7 están ocupadas y nunca se pueden obtener ocho primos mayores que 7 en una fila. A=1: fases prohibidas k0 mod 7 = {1,3,4,5}; quedan {0,2,6}. En general, A no múltiplo de 7 reduce la imagen completa de siete a cuatro. Esta es una compresión local demostrable, no una aceleración medida.

## Resultados preliminares

- M pares 4..180, centro M/2, amplitud -16..16: 2.937 familias, 1.453 admisibles.
- M pares 4..600 más 720,1008,1200,2310,2430, hasta cinco centros por módulo, amplitud -64..64: 195.693 familias, 56.908 admisibles, 138.785 rechazadas por obstrucción exacta. 133 formas distintas seleccionadas para Q12 (controles incluidos). El filtrado algebraico no depende de los primos observados ni de la traslación.
- M=30, h=15, 0<=A<=12, vértices en la década de seis cifras: números de parábolas perfectas por amplitud [0,4,0,4,1,1,2,0,1,4,4,1,4] con las ventanas completas utilizadas en la exploración. A=0,7 excluidas por q=7. A=2 admisible pero sin aciertos perfectos observados. Se deben distinguir imposibilidad local y ausencia finita.

## Experimento Q12

`local-test/parabolic_families.py`: deduce B(M), clasifica amplitudes, calcula densidad modular relativa por impacto hasta q=97 (omite q divisores de M; solo indicador de selección), preselecciona formas por puntuación y bandas de cantidad de impactos, e incluye controles M=30. En la exploración de vértices, calcula F_q hasta q=997, elimina progresiones por slicing de una máscara de NumPy, verifica sobrevivientes con Miller–Rabin determinista para enteros de 64 bits; mide por separado una muestra uniforme de impactos parciales. No se infiere primalidad a partir de la admisibilidad. La clasificación local es exhaustiva sobre los parámetros definidos; el escaneo de vértices se limita a formas preseleccionadas y un máximo declarado por ventana. Se guardan intervalos realmente cubiertos, histograma, conteos, ejemplos y checkpoint; el límite de horas deja terminar las tareas ya en ejecución. Auto trabajadores: hasta 32.

Validación local: self-test de los cuatro vértices, comprobación de la regla de amplitudes frente a cálculo explícito para M pares 4..80 / dos centros / A=-7..7, primalidad contrastada con división por todos los divisores hasta la raíz para n<10000; smoke completo 62 trabajos. El recorrido de largo alcance queda pendiente de Codex local.

Siguiente pregunta: diseñar curvaturas y traslaciones por reglas de fase, maximizar reutilización de exclusiones y contrastar frecuencias observadas en un rango independiente. No confundir esto con un polinomio que genera solamente primos ni con una prueba de que una tupla admisible siempre tenga un impacto perfecto.
