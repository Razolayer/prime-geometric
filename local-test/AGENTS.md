# AGENTS.md — laboratorio local PRIME

Esta carpeta es el puente entre la investigación en ChatGPT y Codex ejecutándose localmente en VS Code.

## Instrucciones para Codex

1. Leer [TASKS.md](TASKS.md) y [la nota matemática recuperada](../notes/weighted_quaternary_branch_pruning.md) antes de implementar.
2. Ejecutar las tareas pendientes por orden, respetar sus criterios de aceptación y registrar resultados incluso cuando sean negativos.
3. Limitar cambios a local-test/ salvo autorización expresa. Conservar escalera.py como referencia del prototipo anterior; no modificar papers, sitio, src ni tests existentes.
4. Priorizar Python con enteros exactos y biblioteca estándar; NumPy/Matplotlib solo para visualización si están disponibles. No instalar paquetes ni ejecutar software externo sin autorización. No usar floats para decisiones de divisibilidad, límites o discriminantes.
5. No ajustar el algoritmo usando factores conocidos de los casos de benchmark. Estos solo sirven de oráculo, no como entrada del algoritmo candidato.
6. Distinguir representación, filtro necesario, certificación completa y observación experimental. Nunca afirmar que un número es primo por timeout, presupuesto agotado, un filtro incompleto o ausencia de colisiones en una muestra.
7. Después de cada tarea, registrar código, comando de ejecución, versión de Python, sistema, CPU/hilos, duración, memoria cuando sea medible, conteos y contraejemplos en results/. No publicar nombre de equipo, usuario, rutas personales, variables de entorno ni credenciales.
8. Actualizar el estado de la tarea en TASKS.md; no marcarla como validada si no pasó todas sus pruebas. No borrar resultados previos.
9. Antes de hacer pruebas largas, usar límites de tiempo y memoria. Por defecto, máximo 30 s por caso, 2 minutos por lote, un proceso de cálculo y un máximo aproximado de 512 MiB de memoria; registrar cualquier límite no aplicable. Pedir permiso antes de excederlos.
10. No hacer push automático sin indicación del usuario local. Preparar cambios revisables y comunicar el resumen; cuando el usuario autorice, commit y push de código y resultados de local-test/.

## Formato de resultados

Guardar un registro JSON por ejecución en results/ con fecha UTC, revisión de Git previa a las pruebas, comando, configuración, casos, estado (pass, fail, timeout, inconclusive), mediciones y observaciones. Guardar un resumen actualizado en results/LATEST.md que permita a ChatGPT leer la información sin procesar toda la salida.

El investigador define hipótesis y próximas pruebas; Codex implementa, verifica y mide. Si la matemática no cierra, no rellenar el hueco con una nueva suposición: registrar la discrepancia y proponer una prueba discriminante.
