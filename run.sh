#!/usr/bin/env bash
# Sirve TeMeNu-TV en http://127.0.0.1:8099
# Uso: ./run.sh [puerto] [bind]   (bind 0.0.0.0 para probar desde celular/TV en la LAN)
PORT="${1:-8099}"; BIND="${2:-127.0.0.1}"
cd "$(dirname "$0")" && exec python3 -m http.server "$PORT" --bind "$BIND"
