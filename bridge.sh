#!/data/data/com.termux/files/usr/bin/bash
# Start the local OpenCode text bridge (free models, text/chat only) for the Android app.
cd "$(dirname "$0")" || exit 1
echo "Starting OpenCode bridge on http://127.0.0.1:8787"
echo "In the Android app: Settings -> Active Provider -> OpenCode Bridge"
echo "Keep this Termux session open while using the app. Press Ctrl+C to stop."
python3 bridge.py
