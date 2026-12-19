# Cola de experimentos PRIME — 19/12/2026

Responsables: Ariel Lugones / ChatGPT (hipótesis y revisión) y Codex local (implementación y mediciones).
Fuente: [nota de escalera ponderada y poda](../notes/weighted_quaternary_branch_pruning.md).
Estado inicial: todos pendientes; Q01 validada el 19/12/2026 en el entorno de ChatGPT; los benchmarks históricos no son resultados reproducidos.

## Orden de ejecución

| ID | Tarea | Estado |
|---|---|---|
| Q01 | Restaurar diagonal dentada y ventanas | Validada (ChatGPT; [resultados](results/Q01.json)) |
| Q02 | Empaquetar alturas y excluir ramas por firma | Pendiente |
| Q03 | Acarreos y DFS residual exacta | Pendiente |
| Q04 | Poda homográfica con intervalos enteros | Pendiente |
| Q05 | Exclusión de rectas por discriminante | Pendiente |
| Q06 | Benchmark comparativo controlado | Bloqueado hasta Q03–Q05 |
| Q07 | Determinar el nexo entre firma y factor | Investigación abierta |

No saltar a Q06 para presentar números de rendimiento antes de validar la cobertura de Q03–Q05. Q07 no exige una respuesta positiva.

## Q01 — Escalera dentada real (primera tarea)

Conservar escalera.py, que grafica la dirección cuaternaria interpretada como decimal y la escalera afín. Crear weighted_staircase.py con las dos magnitudes separadas:

- $S(x)=x/2-1/4$ (escalera original).
- $d_j=(N//4^j)\bmod4$, $s_m(N)=\sum_{j=0}^{m-1}(2j+1)d_j$, $F=s_m/4$.
- Diagonal madre: $L_m(N)=3m^2N/[4(4^m-1)]$.
- Ventanas por prefijo: para $r$ columnas inferiores libres, $N_{\rm local}=N\bmod4^r$; restar el peso del prefijo y normalizar con $4^r-1$ y $3r^2$ respectivamente (r>=1).
- Dibujar curva dentada, diagonal y puntos exactos para m=2, 3, 4, 6. Generar PNG sin abrir ventanas gráficas automáticamente durante los tests. Incluir superposición de ventanas normalizadas.
- Detectar impactos con enteros: $s_m(N)(4^m-1)=3m^2N$.

**Aceptación:**
- m=3: 64 firmas, rango F=0..6.75, 28 alturas distintas.
- m=6: 4096 firmas, rango F=0..27, 109 alturas distintas, impactos N=[0,1365,2730,4095].
- Validar igualdad de ventanas locales para prefijos distintos y documentar qué escala se usa.
- Explorar m<=10 solo si entra en el presupuesto; listar cualquier impacto no uniforme, sin asumir que no existe.
- Entregar results/Q01.png (o varios PNG con sufijo), results/Q01.json y datos verificables.

## Q02 — Exclusión de ramas por altura

Implementar en weighted_packing.py el histograma entero $H_n(s)=\sum_{d=0}^3H_{n-1}(s-(2n-1)d)$, con $H_0(0)=1$ y cero fuera de soporte.

Crear búsqueda por prefijo más significativo. Dado un objetivo entero s*, contribución fija s0 y r dígitos inferiores libres, excluir si s* no pertenece a [s0,s0+3r²]; opcionalmente contar soluciones con H_r(s*-s0). Obtener firmas solo si se solicita enumerarlas; contar sin expandir.

**Aceptación:** comparar conteos y conjuntos contra enumeración exhaustiva para todos los objetivos de m=1..6; probar objetivos imposibles, límites y casos de altura con múltiples firmas. Verificar suma del histograma=4^m. Medir nodos abiertos, nodos rechazados, hojas evitadas y tiempo. Evaluar compresión sin confundir firmas diferentes con números iguales ni demostrar primalidad a partir de la altura.

## Q03 — Factorización residual: referencia exacta

Crear residual_dfs.py. Estado $(k,a,b,R)$ con prefijos menos significativos, escala $M=4^k$ y $R=(P-ab)/M$. Comenzar con k=0, a=b=0, R=P. Para dígitos x,y de 0..3:

    z = R - a*y - b*x - M*x*y
    if z % 4 == 0:
        a2 = a + M*x
        b2 = b + M*y
        R2 = z // 4

Al primer nivel exigir dígitos impares para P impar. Limitar factores canónicos A<=B, A>=3, A<=isqrt(P), B<=P//3; no eliminar una rama por comparar a y b parciales, pues son prefijos bajos. El límite de profundidad puede ser el mínimo k con 4^k>P//3. A esa profundidad no quedan dígitos superiores; aceptar solo R=0 y factores completos dentro de límites. Registrar los pares válidos sin duplicados. Para P par implementar manejo trivial por separado o declarar dominio impar. Tratar P=1 y P=3 explícitamente.

Antes de avanzar, demostrar la invariante y por qué un fallo modular excluye todos los descendientes. Mantener una variante sin optimización avanzada, con restricciones de dominio suficientes y exactas, como baseline.

**Aceptación:**
- P=121 -> [(11,11)]; P=127 -> [].
- P=9,15,21,25,27,49,77,85,91,143,169,225,907; verificar TODOS los pares no triviales contra división por tentativa.
- Para cada impar 3..10001 verificar conjuntos exactos contra oráculo independiente (por lotes acotados); cero falsos positivos y falsos negativos, o reportar primer contraejemplo.
- Probar por separado modos de encontrar primer factor y enumerar todos: no comparar tiempos entre tareas diferentes.
- Registrar candidatos de transición evaluados, rechazos mod 4, nodos, hojas, pila máxima, tiempo y memoria.

## Q04 — Poda homográfica (optimización prioritaria)

Crear una variante de Q03, conservando baseline. A partir de A=a+M*u, B=b+M*v, la ecuación es:

$$R=a v+b u+Muv,\quad v=(R-bu)/(a+Mu).$$

Aplicar primero límites enteros para u,v derivados de los intervalos permitidos de A,B, usando ceildiv, // e isqrt. Si el intervalo es vacío, excluir. Con un intervalo positivo para B=[Blo,Bhi], restringir A=[ceil(P/Bhi),floor(P/Blo)] intersectándolo con límites previos y con la congruencia A≡a (mod M). Aplicar análogamente a B con el intervalo ya ajustado de A. Repetir hasta estabilidad o límite configurable de iteraciones; detener ajustes antes de estabilidad solo pierde capacidad de poda, nunca validez. Probar también restricción de orden A<=B sin cortar casos válidos. No usar floats.

Investigar adicionalmente si la homográfica admite saltos a la siguiente celda admisible sin recorrer cada candidato; no declarar esa optimización recuperada hasta tener prueba o pseudocódigo exacto.

**Aceptación:** todos los pares de Q03 coinciden también con Q04. Comparar cantidad de estados, ajustes internos, tiempo, memoria y candidatos reales. Los 38 estados históricos no son un objetivo obligatorio; documentar honestamente si una reducción de nodos no reduce tiempo.

## Q05 — Paralelas y discriminantes

Implementar parallel_lines.py como módulo experimental separado, con función de intersecciones enteras para AB=P y pA+qB=C (p,q positivos enteros). Usar Δ=C²−4pqP, isqrt, verificar raíces enteras exactas, validar A,B positivos y límites. Probar C=20,22,24,26 con P=121, p=q=1.

En cada rectángulo factible de una rama, calcular intervalo de C que cubre TODOS los pares mediante la forma lineal y límites enteros (puede ser conservador). Para cada C admisible, evaluar discriminante; conservar solo soluciones compatibles con prefijos. Comenzar con p=q=1 como referencia (Fermat); explorar p,q pequeños y cobertura por bandas. Si se usa un conjunto disperso de rectas, demostrar que cubre todos los candidatos relevantes antes de etiquetar una rama excluida. Evitar contar una recta descartada como rama entera si quedan otras.

**Aceptación:** en ventanas pequeñas comparar exhaustivamente cada punto factible con las intersecciones y verificar cero pérdidas. Comparar resultados de integración con Q03 y Q04; reportar tiempo para seleccionar p,q,C, número de rectas, discriminantes, operaciones sobre enteros grandes y nodos. Si el método no mejora el tiempo, dejarlo explícito.

## Q06 — Benchmark reproducible

Crear benchmark_local.py con CLI, límites de tiempo, casos reproducibles y JSON. No utilizar los factores conocidos como pistas; se usan únicamente para verificación. Comparar división por tentativa impar, Fermat para números impares, DFS, DFS+poda homográfica y variante de paralelas si completa. La comparación requiere el mismo dominio y modo (primer factor o todos); Fermat puede compararse en modo primer factor con límite y manejo de factores triviales.

Casos:
- 121, 127, 907.
- 1_000_036_000_099 (oráculo: 1_000_003 × 1_000_033; semiprimo balanceado).
- Semiprimos balanceados y desbalanceados, cuadrados impares, compuestos con varios factores y primos conocidos de tamaños crecientes (10^4,10^6,10^8,10^10,10^12,10^14, apropiados al presupuesto). Generar casos con semilla fija, validar oráculos independientemente.
- 10^14 es orden objetivo de magnitud, no se conoce el P histórico exacto.

Usar perf_counter_ns, mediana de 3 repeticiones si entra en presupuesto, registrar hilos, versión, CPU, longitud en bits. Medir memoria por método consistente, reportar si el medidor altera tiempos (preferir ejecuciones separadas). Reportar timeout como censurado, no como resultado negativo. Registrar visitas, transiciones, divisiones, ajustes, rectas y discriminantes por separado. Distinguir costo del preprocesado. No calcular una aceleración si cambian modo, dominio o resultado.
Generar tabla results/LATEST.md, resultados JSON y gráficos opcionales. Si hay suficientes escalas completas, ajuste log-log con rango, número de casos y advertencia de que no prueba complejidad asintótica. No perseguir el 0,38 histórico por ajuste selectivo.

## Q07 — Nexo firma ponderada ↔ factor (abierta)

Investigar si F_m(P) y/o firma especular permiten formular un objetivo de altura necesario para pares A,B, teniendo en cuenta los acarreos. No confundir el descarte de Q02 (objetivo de altura dado) con el descarte de factores. Estudiar la identidad polinómica A(z)B(z)−P(z)=(4−z)C(z): para 121, A=B=3+2z, P=1+2z+3z²+z³, C=2+3z+z². Derivar cualquier vínculo nuevo con F a partir de esta identidad, no asignarlo al texto histórico. Si se propone una condición necesaria basada en firma probarla primero en todos los pares pequeños; buscar contraejemplos activamente. Mantener un registro separado de conjeturas falsas. También está pendiente el aporte original sobre matrices, intercambio de columnas, integral de ventanas y normalización diádica; no inventar su formulación.

## Entregables

- Scripts reproducibles y tests bajo local-test/.
- results/Q01.json … Q07.json (o archivos fechados), gráficos y results/LATEST.md.
- Actualizar estado de cada tarea al terminar: Pendiente / En curso / Validada / Fallida / Inconclusa.
- Informar el primer resultado al investigador después de Q01–Q02, antes de lanzar benchmarks grandes. Preguntar si hace falta exceder presupuesto.
