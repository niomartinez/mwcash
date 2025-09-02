#!/usr/bin/env python3
import http.server
import socketserver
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

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Server running at http://localhost:{PORT}")
    httpd.serve_forever()