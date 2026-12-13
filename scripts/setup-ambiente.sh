#!/usr/bin/env bash
set -euo pipefail

cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.."
python_bin="${VIDEO_PYTHON:-python3}"

for cmd in node npm "$python_bin" ffmpeg ffprobe; do
  command -v "$cmd" >/dev/null || { echo "Dependência ausente: $cmd" >&2; exit 1; }
done

npm install --no-audit --no-fund
if [[ ! -x .venv/bin/python ]]; then
  "$python_bin" -m venv .venv
fi
.venv/bin/python -m pip install -q -r requirements.txt
npm run check
echo "Ambiente como-faz-isso-studio pronto."
