1. Desde `local-test/`, ejecutá:

   ```bash
   python small_offsets.py --deep-max 4096 --deep-radius 64 --wide-max 512 --wide-radius 2048 --workers 8 --reference results/local/Q04.json --output results/local --revision $(git rev-parse HEAD)
   ```

2. Devolvé la salida de consola, tiempo y errores.
3. Subí todos los archivos `results/local/Q05*.json` a GitHub.
4. No avances a otra tarea.
