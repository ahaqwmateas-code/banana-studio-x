#!/usr/bin/env python3
"""Optional local text bridge: lets Banana Studio X chat via `opencode run` (free models).
Usage: python3 bridge.py   then choose provider "OpenCode Bridge" in Settings.
Only chat/prompt assistance goes through OpenCode; images use Demo or another provider.
"""
import json, subprocess, shutil
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PORT = 8787

class H(BaseHTTPRequestHandler):
    def _cors(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
    def do_OPTIONS(self):
        self.send_response(204); self._cors(); self.end_headers()
    def do_POST(self):
        if self.path != '/chat':
            self.send_response(404); self.end_headers(); return
        try:
            n = int(self.headers.get('Content-Length', 0))
            body = json.loads(self.rfile.read(n) or b'{}')
            msg = body.get('message', '')
            model = body.get('model') or 'opencode/big-pickle'
            cmd = [shutil.which('opencode') or 'opencode', 'run', '--model', model, msg]
            p = subprocess.run(cmd, capture_output=True, text=True, timeout=180)
            out = (p.stdout or p.stderr or '').strip()
            data = json.dumps({'reply': out}).encode()
            self.send_response(200); self._cors()
            self.send_header('Content-Type', 'application/json')
            self.send_header('Content-Length', str(len(data))); self.end_headers()
            self.wfile.write(data)
        except Exception as e:
            data = json.dumps({'error': str(e)}).encode()
            self.send_response(500); self._cors()
            self.send_header('Content-Type', 'application/json')
            self.send_header('Content-Length', str(len(data))); self.end_headers()
            self.wfile.write(data)
    def log_message(self, *a): pass

if __name__ == '__main__':
    print(f'OpenCode text bridge on http://127.0.0.1:{PORT}')
    ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
