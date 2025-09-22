#!/usr/bin/env python3
import http.server
import socketserver
import os
from urllib.parse import urlparse

class CustomHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        # Handle redirect attempts to prevent infinite refresh
        parsed = urlparse(self.path)
        if parsed.path in ['/', '/index.html', '/index.jsp']:
            self.path = '/index.html'
        return super().do_GET()

PORT = 8080
Handler = CustomHandler

# Serve files from the public/ directory (where index.html resides)
PROJECT_ROOT = os.path.dirname(os.path.abspath(__file__))
PUBLIC_DIR = os.path.join(PROJECT_ROOT, 'public')
os.chdir(PUBLIC_DIR)

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Serving 'public' directory at http://localhost:{PORT}")
    print(f"Document root: {PUBLIC_DIR}")
    httpd.serve_forever()