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

## 6. Ejecución local pendiente

- Profundo: k=1..12, r≤50.000.000, |e|≤64.
- Ancho: k=1..12, r≤10.000.000, |e|≤8192.
- Índice completo de órdenes hasta 50.000.000, compartido por ocho procesos; su construcción es secuencial y se contabiliza por separado. Puede utilizar cientos de MB de RAM durante la construcción y tiempo adicional; los archivos binarios temporales se eliminan al terminar.
- Longitud l potencial máxima del profundo: 3^11·50.000.000=8.857.350.000.000; no es un resultado de impacto.
- No hay cota q. Auditoría obligatoria contra Q06, además de autotests. Resultados por perfil y núcleo, JSON simbólicos y resumen Q07. No se ejecutó aquí el perfil completo: queda a cargo del PC local.

Queda por evaluar si el árbol puede evitar incluso la criba de primos hasta L mediante generación de primos por órdenes, deducir restricciones adicionales sobre r y conectar esta poda de firmas con un problema de factorización real.
