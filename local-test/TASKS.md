1. Desde `local-test/`, ejecutá:

   ```bash
   python repetition_tree.py --deep-k 12 --deep-r 50000000 --deep-radius 64 --wide-k 12 --wide-r 10000000 --wide-radius 8192 --workers 8 --reference results/local/Q06.json --output results/local --revision $(git rev-parse HEAD)
   ```

2. Devolvé la salida de consola, tiempo y errores.
3. Subí todos los archivos `results/local/Q07*.json` a GitHub.
4. No avances a otra tarea.
