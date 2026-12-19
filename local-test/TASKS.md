1. Desde `local-test/`, ejecutá:

   ```bash
   python hybrid_repetitions.py --mode baseline --workers 8 --reference results/local/Q07.json --output results/local --revision $(git rev-parse HEAD)
   ```

2. Subí `results/local/Q08.json`, `results/local/Q08_deep_k*.json` y `results/local/Q08_wide_k*.json` a GitHub antes de continuar.
3. Ejecutá:

   ```bash
   python hybrid_repetitions.py --mode frontier --workers 8 --hours 3 --kmin 8 --kmax 15 --frontier-r 1000000000000000 --frontier-start 50000001 --frontier-radius 8192 --chunk-pairs 2000000 --output results/local --revision $(git rev-parse HEAD)
   ```

4. Conservá el proceso activo hasta que termine. Si se interrumpe, reejecutá el mismo comando (sin iniciar instancias simultáneas).
5. Subí `results/local/Q08_frontier*.json` y `results/local/Q08_frontier*.jsonl`. Devolvé tiempos, salida y errores.
6. No avances a otra tarea.
