#!/usr/bin/env python3
"""Local dev server with correct JavaScript MIME types (ES modules work too)."""
import argparse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

Handler = SimpleHTTPRequestHandler
Handler.extensions_map = {
    **Handler.extensions_map,
    ".js": "application/javascript",
    ".mjs": "application/javascript",
    ".json": "application/json",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
}


def main() -> None:
    parser = argparse.ArgumentParser(description="Serve the portfolio locally.")
    parser.add_argument("port", nargs="?", type=int, default=8080, help="TCP port (default: 8080)")
    parser.add_argument("--host", default="", help="Bind address (default: all interfaces)")
    args = parser.parse_args()

    with ThreadingHTTPServer((args.host, args.port), Handler) as httpd:
        host_label = args.host or "localhost"
        print(f"Serving at http://{host_label}:{args.port}/")
        httpd.serve_forever()


if __name__ == "__main__":
    main()
