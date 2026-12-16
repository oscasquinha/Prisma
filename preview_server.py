from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent

class FreshPreviewHandler(SimpleHTTPRequestHandler):
    def send_head(self):
        # The preview is interactive; do not let a stale 304 reuse old login code.
        if "If-Modified-Since" in self.headers:
            del self.headers["If-Modified-Since"]
        return super().send_head()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

if __name__ == "__main__":
    handler = partial(FreshPreviewHandler, directory=str(ROOT))
    server = ThreadingHTTPServer(("0.0.0.0", 5173), handler)
    print(f"Prisma preview serving {ROOT} on http://0.0.0.0:5173 (no-cache)", flush=True)
    server.serve_forever()
