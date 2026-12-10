import os
import sys
import subprocess
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from services.gemini_service import get_ai_response

load_dotenv()

app = Flask(__name__)

allowed_origins = os.getenv(
    "ALLOWED_ORIGINS", "http://localhost:5173,http://localhost:3000"
).split(",")
CORS(app, resources={r"/api/*": {"origins": allowed_origins}})


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "service": "4U MY FRND Python AI Service"})


@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json(silent=True) or {}
    message = str(data.get("message", "")).strip()
    history = data.get("history", [])

    if not message:
        return jsonify({"error": "Message cannot be empty."}), 400

    try:
        reply = get_ai_response(message, history)
        return jsonify({"reply": reply})
    except ValueError as ve:
        return jsonify({"error": str(ve)}), 400
    except Exception as exc:
        return jsonify({"error": f"AI service error: {str(exc)}"}), 500


@app.route("/api/run-python", methods=["POST"])
def run_python():
    data = request.get_json(silent=True) or {}
    code = str(data.get("code", ""))

    if not code.strip():
        return jsonify({"error": "No Python code provided."}), 400

    blocked_keywords = ["import os", "import sys", "import subprocess", "open(", "__import__"]
    for kw in blocked_keywords:
        if kw in code:
            return (
                jsonify({"error": f"For safety, '{kw}' is disabled in the online lab."}),
                400,
            )

    try:
        result = subprocess.run(
            [sys.executable, "-I", "-c", code],
            capture_output=True,
            text=True,
            timeout=5,
        )
        output = result.stdout or result.stderr or "Program finished with no output."
        return jsonify({"output": output})
    except subprocess.TimeoutExpired:
        return jsonify({"error": "Code took too long (5s limit)."}), 408
    except Exception as exc:
        return jsonify({"error": str(exc)}), 500


if __name__ == "__main__":
    port = int(os.getenv("FLASK_PORT", 5001))
    app.run(host="0.0.0.0", port=port, debug=True)
