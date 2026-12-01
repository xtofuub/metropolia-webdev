from flask import Flask, send_from_directory
from pathlib import Path

app = Flask(__name__)
STATIC_DIR = Path(__file__).parent / "static"


@app.route("/")
def home():
    return send_from_directory(STATIC_DIR, "index.html")


@app.route("/hello")
def hello_world():
    return "Hello, World!"


@app.route("/<path:filename>")
def serve_static(filename):
    return send_from_directory(STATIC_DIR, filename)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
