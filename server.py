#!/usr/bin/env python3
import http.server
import socketserver
import os
from pathlib import Path

PORT = 8080
SCRIPT_DIR = Path(__file__).parent.absolute()

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(SCRIPT_DIR), **kwargs)

def run_server():
    os.chdir(SCRIPT_DIR)
    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        print(f"サーバーを起動しました: http://0.0.0.0:{PORT}")
        print(f"ブラウザからは http://[Linux_Mint_IP]:{PORT} でアクセスしてください")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nサーバーを停止します")

if __name__ == "__main__":
    run_server()
