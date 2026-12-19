# PRIME — Q08: generador híbrido y frontera reanudable

19/12/2026. Continuación de [Q07](weighted_repetition_tree.md). El dominio sigue siendo el de impactos de firmas de núcleos equilibrados, no la factorización de enteros arbitrarios.

## 1. Progresiones simultáneas módulo potencias de 2 y 3

Sea k≥2, d=3^k, t=3^(k−1), a=(d−1)/2; A₀ el momento del núcleo equilibrado, r el número de repeticiones, l=tr, e≠0 el desplazamiento entero que conserva U en la cola estable y c=ΔS. A=rA₀+c. La condición exacta final es q=(4^l−1)A/(3l²e) entero positivo.

Q07 demostró A₀≡2 mod 3, por lo que es invertible módulo potencias de 3. Si c=0 la condición 3-ádica falla para k≥2. En otro caso, necesariamente v₃(r)=v₃(c), y la condición 3-ádica entera de q equivale exactamente a

$$r\equiv-cA_0^{-1}\pmod{t\,3^{v_3(c)+v_3(e)}}.$$

Nueva reducción: como 4^l−1 es impar y t impar, la condición 2-ádica equivale a v₂(rA₀+c)≥2v₂(r)+v₂(e). Si h=v₂(r)>v₂(c), v₂(A)=v₂(c) y la condición falla. Por tanto solo se consideran los pocos h entre 0 y v₂(c). Para cada uno:

$$r\equiv2^h\pmod{2^{h+1}},\qquad A_0r\equiv-c\pmod{2^{2h+v_2(e)}}.$$

La segunda es una congruencia lineal. Con m=2^(2h+v₂(e)), g=gcd(A₀,m), excluir si g no divide c; de lo contrario dividir por g e invertir A₀/g módulo m/g (m/g=1 no impone restricción). Intersectar con r≡2^h mod 2^(h+1) mediante CRT generalizado: compatibles si los residuos coinciden módulo el MCD de los módulos, y la intersección es una clase módulo su MCM. Finalmente combinar con la clase 3-ádica, coprima. Los h son disjuntos; cada r aparece a lo sumo una vez para cada e. No se pierden impactos porque las condiciones son equivalentes a la integridad 2/3-ádica, no aproximaciones.

Para cada clase obtenida, encontrar el primer r≥r_min por un desplazamiento modular y avanzar en saltos del módulo. El conteo exacto en [r_min,r_max] es cero si el primer r excede r_max, o 1+floor((r_max−primer_r)/módulo). No se genera ningún índice de primos para este método. Solo se calculan momentos del núcleo, cola pequeña y potencia modular final. Agrupar offsets que comparten c, residuo y módulo para compartir la prueba base K=(4^l−1)A/(3l²). La condición CRT es necesaria pero no suficiente: conservar signo, integridad exacta de K, divisibilidad por e y primitividad de Q06. Para k=1 el método de árbol de Q07 sigue siendo válido; r cortos sin cola estable se prueban directamente en el perfil de regresión.

## 2. Híbrido de regresión

Código: [hybrid_repetitions.py](../local-test/hybrid_repetitions.py), modo baseline. Lee los rangos, perfiles y conteos reales de Q07, calcula los pares de las clases CRT sin recorrerlos y elige por núcleo el menor entre estos y los pares efectivamente generados por el árbol Q07. k=1 usa árbol. Esta regla optimiza un **proxy de candidatos**, no garantiza minimizar el tiempo ni potencias modulares: el árbol y la progresión tienen costos distintos. Se conserva el índice completo hasta 50 millones para los núcleos que eligen árbol.

Pruebas ejecutadas en ChatGPT:
- 135.168 comparaciones exhaustivas de clases CRT contra condiciones directas 2/3-ádicas.
- Seis núcleos contra Q06 directo, r≤1000, radio 256: siete registros de media familia coincidentes.
- Coherencia A₀ y cálculo por división larga contrastado con momentos del núcleo materializado para k=1..12.
- Regresión completa con los 24 archivos Q07 reales (todos los q_num/q_den preservados como enteros exactos). Igualdad exacta por núcleo de l,a,d,e,A,período y cociente simbólico; 692 y 7946 registros de media familia en los perfiles profundo y ancho; la unión es 8299 (16598 con complementos). PASS.

| Perfil Q07 replicado | k árbol | k progresión | Pares generados Q07 | Pares generados Q08 | Pruebas modulares Q08 base+final | Tiempo búsqueda Q08 (s) |
|---|---|---|---:|---:|---:|---:|
| Profundo | 1..6 | 7..12 | 2489952 | 1133999 | 74070 | 0,753 |
| Ancho | 1..5 | 6..12 | 141505199 | 48514071 | 430935 | 2,929 |

Linux/Python 3.12, cuatro procesos: 25,979 s totales (índice 21,672 s, incluido). No es una comparación temporal controlada con Q07 de Windows. Las potencias modulares pueden aumentar por el cambio de filtro aunque bajen los pares. Ejemplo ancho k=12: solo 15.146 pares CRT frente a 22.431.589 por el árbol; k=2 sigue usando árbol. Comparar en el PC local antes de concluir sobre velocidad.

## 3. Corrida prolongada de frontera (sin índice de primos)

Modo frontier, independiente del baseline. Se aplica exclusivamente la progresión CRT a k=8..15, radio 8192, con ocho procesos (un núcleo por proceso) y horizonte r≤10^15. Para k≤12 se comienza en r=50.000.001 (evitar volver a recorrer las longitudes de la regresión); para k≥13 se comienza en r=1 o el mínimo de cola estable, el que sea mayor. Esto es un nuevo dominio explícito; no cubre necesariamente offsets anchos entre r=10 millones y 50 millones para k≤12, ni k<8 en la frontera. No afirma cobertura global. El cálculo de A₀ por división larga usa espacio constante incluso en k=15 (t=4.782.969). La longitud máxima potencial es 4.782.969·10^15; no es un impacto observado.

Se establece presupuesto de **tres horas reales**, no una espera artificial: cada proceso recorre ventanas consecutivas de r mediante sus clases exactas, cuyo ancho se estima según densidad para apuntar a 2.000.000 de pares por ventana. El ancho es solo una decisión de planificación; los límites y conteos son enteros exactos. Al alcanzar el presupuesto no se inicia otra ventana; puede finalizar la última por encima del tiempo. Si se agota el dominio antes, termina antes. Los núcleos pueden avanzar hasta horizontes distintos; el resumen registra cobertura por núcleo, no un límite común alcanzado.

### Checkpoints y reanudación

- Cada ventana completa se guarda en JSONL con rango inclusivo, conteos, impactos simbólicos (no números expandidos) y configuración incluyendo SHA-256 de los cuatro scripts.
- Se sincroniza el archivo al disco antes de avanzar. Rotar archivos a partir de 16 MiB; un registro individual puede superar ese tamaño si no excede su límite de seguridad de 90 MiB.
- Al reejecutar exactamente el mismo comando, se verifica continuidad de todas las ventanas y configuración/código. Solo una última línea incompleta puede truncarse; una discontinuidad o cambio de código falla en lugar de perder cobertura. El próximo r comienza después de la última ventana completa. No ejecutar dos instancias simultáneas sobre el mismo destino.
- Un nuevo presupuesto temporal continúa el trabajo; se conserva cobertura acumulada, recuentos y récord. La última ventana incompleta puede repetirse sin duplicar registros confirmados. Un resumen por núcleo y otro global se guardan al terminar. Los archivos JSONL pueden crecer; se segmentan y solo deben subirse los resultados Q08. Los enteros grandes de JSON requieren lectores de precisión arbitraria.

Prueba de reanudación ejecutada en ChatGPT: dos corridas de presupuesto 1,8 s, k=8..9, radio 256, r inicial 50.000.001, límite 10^12, ventanas objetivo 1000 pares. La segunda retomó exactamente las posiciones 799523991 (k8) y 1018360221 (k9), terminó respectivamente en siguiente r=1565531691 y 1982393541, con 3126 y 2233 ventanas acumuladas. PASS, sin duplicar cobertura. Esta fue una prueba reducida del mecanismo, no el experimento de tres horas.

## 4. Instrucciones locales pendientes

Primero ejecutar baseline contra Q07 y subir Q08.json y detalles por núcleo. Así quedan resultados disponibles mientras luego se ejecuta frontier durante tres horas. Subir los resúmenes y JSONL de frontera al terminar. Si el proceso se interrumpe, reanudar con el mismo comando; si se quiere prolongar otra sesión, el mismo comando continúa desde los checkpoints. No se ejecutó aquí la frontera completa ni se garantiza su tiempo exacto o consumo de disco: se mide en el PC local. No hay límite superior explícito en q, solo en r, k y e y presupuesto temporal.

Dirección posterior: aprovechar el rechazo modular de una clase CRT para excluir múltiples r a la vez (sin volver a la potencia modular por candidato); investigar periodos de r de la congruencia restante, y centros no enteros. La frontera observará qué familias escalan y dará datos para esa deducción; no establece una conexión con factorización ordinaria.

## 5. Baseline local confirmado (Q08)

[Q08.json](../local-test/results/local/Q08.json), Windows/Python, ocho procesos, PASS contra los 24 archivos Q07. Tiempo total 24,409 s, de los cuales 19,701 s corresponden al índice de órdenes. Los autotests repiten 135.168 casos de valuaciones, seis núcleos contra Q06 y coherencia de doce núcleos. Se reproducen 692 y 7946 impactos de media familia; la unión de ambos perfiles es exactamente la de Q07: 8299 (16598 con complementos).

| Perfil | Pares Q07 | Pares Q08 | Potencias modulares Q08 | Tiempo Q07 (s) | Tiempo Q08 (s) |
|---|---:|---:|---:|---:|---:|
| Profundo | 2489952 | 1133999 | 74070 | 1,097 | 0,992 |
| Ancho | 141505199 | 48514071 | 430935 | 5,155 | 3,021 |

Tiempo de búsqueda conjunto 4,013 s frente a 6,252 s en Q07 (aprox. 1,56×, una ejecución de cada método en el mismo PC, no un benchmark repetido). El tiempo total baja de 26,268 a 24,409 s: domina la construcción del índice. La frontera de tres horas no usa tal índice. El selector eligió árbol para k=1..6 (profundo) y k=1..5 (ancho); progresión para los restantes. La frontera está en ejecución según el usuario, aún sin resultados finales confirmados en GitHub.

## 6. Frontera local confirmada (tres horas)

[Q08_frontier.json](../local-test/results/local/Q08_frontier.json), estado time_budget_checkpointed, tiempo 10800,696 s. No agotó el dominio. Ocho núcleos procesados, con cobertura distinta según densidad de clases. Los recuentos corresponden a ventanas completas registradas.

| k | r cubierto hasta | Pares CRT evaluados, mitad | Impactos, mitad |
|---:|---:|---:|---:|
| 8 | 717973380811 | 11101999983 | 1390 |
| 9 | 945428178000 | 36499999336 | 4756 |
| 10 | 2675662575844 | 35827999786 | 4612 |
| 11 | 10633391460830 | 26836000064 | 1449 |
| 12 | 23635292887516 | 36451999927 | 1639 |
| 13 | 88838403647136 | 26104000005 | 321 |
| 14 | 228921745579968 | 33151999808 | 331 |
| 15 | 669043769260685 | 11829999988 | 100 |

Total: 217803998897 pares CRT, 14598 impactos de media familia (29196 contando complementos), distintos por dominio (k,r,e) y sin solapamiento con el baseline. El horizonte común previsto de 10^15 no se alcanzó; se puede reanudar. No se auditaron individualmente los archivos JSONL en esta revisión; los conteos proceden del resumen.

Récord de k=15: a/d=7174453/14348907, t=4782969, r=624801801638630, e=−213, c=−4, A₀=−6784822420. Longitud primitiva l=2988407648381716492470, A=-4239169271814169562084604.

$$q=\frac{24619582939976831(4^{2988407648381716492470}-1)}{33142134068627154082034973121496060775}.$$

Se revalidó independientemente el récord por división larga del núcleo, cola modular (ΔU=0, ΔS=−4), identidad de momentos, cociente y congruencia exacta, usando enteros arbitrarios. No se materializaron q ni lq. Aproximadamente 1,8·10^21 cifras decimales de q. La frontera confirma la escalabilidad de las familias de firmas, pero no resuelve la inversión del índice ni la factorización ordinaria. Conviene estudiar esas cuestiones antes de dedicar otra corrida larga a aumentar el récord.
