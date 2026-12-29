#!/data/data/com.termux/files/usr/bin/bash
# Fallback launcher: opens Banana Studio X in your phone's browser without installing the APK.
cd "$(dirname "$0")" || exit 1
PORT=18788
python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null' EXIT
sleep 1
echo "Banana Studio X running at http://127.0.0.1:$PORT"
termux-open-url "http://127.0.0.1:$PORT/index.html"
wait $SRV
