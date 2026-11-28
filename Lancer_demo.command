#!/bin/bash
set -e
cd "$(dirname "$0")/demo"
if curl --silent --max-time 2 http://127.0.0.1:8765/api/health | /usr/bin/grep -q '"mode": "live"'; then
  open http://127.0.0.1:8765
  exit 0
fi
if [ -x .venv/bin/python ]; then
  demo_python=.venv/bin/python
else
  if [ ! -x .venv/bin/python ]; then
    python3 -m venv .venv
    .venv/bin/pip install -r requirements.txt
  fi
  demo_python=.venv/bin/python
fi
(while ! curl --silent --max-time 1 http://127.0.0.1:8765/api/health >/dev/null; do sleep 1; done; open http://127.0.0.1:8765) &
"$demo_python" server.py
