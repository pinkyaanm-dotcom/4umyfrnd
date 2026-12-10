import os
import sys
import time
import subprocess
from collections import defaultdict
from functools import wraps
from flask import (
    Flask,
    render_template,
    request,
    redirect,
    url_for,
    session,
    flash,
    jsonify,
)
from werkzeug.security import generate_password_hash, check_password_hash
from dotenv import load_dotenv

from db import get_db, get_mongo_db, init_db
from ai_helper import get_ai_response

load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY", "dev-secret-key-change-me")

init_db()

QUIZZES = {
    "Python Basics": [
        {
            "q": "Which keyword is used to define a function in Python?",
            "options": ["func", "def", "function", "define"],
            "answer": 1,
        },
        {
            "q": "What is the output of print(type([1, 2, 3]))?",
            "options": ["<class 'tuple'>", "<class 'dict'>", "<class 'list'>", "<class 'set'>"],
            "answer": 2,
        },
        {
            "q": "Which symbol is used for comments in Python?",
            "options": ["//", "/*", "#", "--"],
            "answer": 2,
        },
    ],
    "AI & Machine Learning": [
        {
            "q": "What does AI stand for?",
            "options": [
                "Automated Internet",
                "Artificial Intelligence",
                "Applied Informatics",
                "Active Interface",
            ],
            "answer": 1,
        },
        {
            "q": "Which type of learning uses labeled data?",
            "options": [
                "Unsupervised Learning",
                "Reinforcement Learning",
                "Supervised Learning",
                "Random Learning",
            ],
            "answer": 2,
        },
        {
            "q": "Which Python library is most commonly used for numerical arrays in ML?",
            "options": ["NumPy", "Flask", "Tkinter", "BeautifulSoup"],
            "answer": 0,
        },
    ],
}

AI_BOOKS = [
    {
        "title": "Python Crash Course",
        "author": "Eric Matthes",
        "level": "Beginner",
        "desc": "Hands-on, project-based introduction to Python programming.",
    },
    {
        "title": "Artificial Intelligence: A Modern Approach",
        "author": "Stuart Russell & Peter Norvig",
        "level": "Intermediate",
        "desc": "The classic comprehensive textbook on AI concepts and algorithms.",
    },
    {
        "title": "Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow",
        "author": "Aurélien Géron",
        "level": "Intermediate",
        "desc": "Practical guide to building intelligent systems with Python.",
    },
    {
        "title": "Make Your Own Neural Network",
        "author": "Tariq Rashid",
        "level": "Beginner",
        "desc": "Very simple, step-by-step explanation of neural networks in Python.",
    },
]

AI_TOOLS = [
    {"name": "Google Gemini", "category": "AI Assistant", "desc": "Chat, code, and learn concepts with Google's AI."},
    {"name": "Google Colab", "category": "Coding", "desc": "Run Python & ML notebooks in the cloud for free."},
    {"name": "Scikit-Learn", "category": "ML Library", "desc": "Simple and efficient tools for predictive data analysis."},
    {"name": "Hugging Face", "category": "Models & Datasets", "desc": "Open-source hub for pre-trained AI models."},
]


def login_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        if "user_id" not in session:
            flash("Please log in to access this page.", "warning")
            return redirect(url_for("login"))
        return f(*args, **kwargs)
    return decorated


@app.context_processor
def inject_user():
    return {
        "current_user": {
            "id": session.get("user_id"),
            "name": session.get("user_name"),
            "email": session.get("user_email"),
        }
        if "user_id" in session
        else None
    }


@app.route("/")
def index():
    if "user_id" in session:
        return redirect(url_for("dashboard"))
    return redirect(url_for("login"))


@app.route("/api/health")
def health():
    sql_ok = False
    mongo_status = "not configured"
    try:
        with get_db() as conn:
            conn.execute("SELECT 1")
            sql_ok = True
    except Exception:
        sql_ok = False

    mongo_db = get_mongo_db()
    if mongo_db is not None:
        try:
            mongo_db.command("ping")
            mongo_status = "connected"
        except Exception as exc:
            mongo_status = f"error: {exc}"

    return jsonify({"status": "ok", "sql": sql_ok, "mongodb": mongo_status})


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        email = request.form.get("email", "").strip().lower()
        password = request.form.get("password", "")

        with get_db() as conn:
            user = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()

        if user and check_password_hash(user["password_hash"], password):
            session["user_id"] = user["id"]
            session["user_name"] = user["name"]
            session["user_email"] = user["email"]
            flash(f"Welcome back, {user['name']}!", "success")
            return redirect(url_for("dashboard"))

        flash("Invalid email or password.", "error")
    return render_template("login.html")


@app.route("/register", methods=["GET", "POST"])
def register():
    if request.method == "POST":
        name = request.form.get("name", "").strip()
        age = request.form.get("age", "").strip()
        email = request.form.get("email", "").strip().lower()
        password = request.form.get("password", "")
        college = request.form.get("college", "").strip()
        semester = request.form.get("semester", "").strip()

        if not name or not email or not password:
            flash("Name, email, and password are required.", "error")
            return render_template("register.html")

        age_val = int(age) if age.isdigit() else None
        try:
            with get_db() as conn:
                conn.execute(
                    "INSERT INTO users (name, age, email, password_hash, college, semester) VALUES (?, ?, ?, ?, ?, ?)",
                    (name, age_val, email, generate_password_hash(password), college, semester),
                )
                conn.commit()
            flash("Account created! Please log in.", "success")
            return redirect(url_for("login"))
        except Exception:
            flash("An account with this email already exists.", "error")
    return render_template("register.html")


@app.route("/logout")
def logout():
    session.clear()
    flash("You have been logged out.", "success")
    return redirect(url_for("login"))


@app.route("/dashboard")
@login_required
def dashboard():
    with get_db() as conn:
        recent_quizzes = conn.execute(
            "SELECT topic, score, total, created_at FROM quiz_results WHERE user_id = ? ORDER BY created_at DESC LIMIT 5",
            (session["user_id"],),
        ).fetchall()
    return render_template("dashboard.html", recent_quizzes=recent_quizzes)


@app.route("/chatbot")
@login_required
def chatbot():
    return render_template("chatbot.html")


_CHAT_RATE_LIMIT = defaultdict(list)
RATE_LIMIT_MAX = 20
RATE_LIMIT_WINDOW = 60


@app.route("/api/chat", methods=["POST"])
def api_chat():
    if "user_id" not in session:
        return jsonify({"error": "Please log in first to use the chatbot."}), 401

    client_key = f"{session['user_id']}:{request.remote_addr}"
    now = time.time()
    _CHAT_RATE_LIMIT[client_key] = [t for t in _CHAT_RATE_LIMIT[client_key] if now - t < RATE_LIMIT_WINDOW]
    if len(_CHAT_RATE_LIMIT[client_key]) >= RATE_LIMIT_MAX:
        return jsonify({"error": "Too many requests. Please wait a minute before sending more messages."}), 429
    _CHAT_RATE_LIMIT[client_key].append(now)

    data = request.get_json(silent=True) or {}
    message = str(data.get("message", "")).strip()
    history = data.get("history", [])
    if not message:
        return jsonify({"error": "Message cannot be empty."}), 400
    if len(message) > 4000:
        return jsonify({"error": "Message is too long (max 4000 characters)."}), 400
    if not isinstance(history, list):
        history = []

    try:
        reply = get_ai_response(message, history)
        return jsonify({"reply": reply})
    except ValueError as ve:
        return jsonify({"error": str(ve)}), 400
    except Exception as exc:
        return jsonify({"error": f"AI service error: {str(exc)}"}), 500


@app.route("/coding-lab")
@login_required
def coding_lab():
    return render_template("coding_lab.html")


@app.route("/api/run-python", methods=["POST"])
@login_required
def api_run_python():
    data = request.get_json(silent=True) or {}
    code = str(data.get("code", ""))
    if not code.strip():
        return jsonify({"error": "No Python code provided."}), 400

    blocked = ["import os", "import sys", "import subprocess", "open(", "__import__"]
    for kw in blocked:
        if kw in code:
            return jsonify({"error": f"For safety, '{kw}' is disabled in the online lab."}), 400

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


@app.route("/quizzes", methods=["GET", "POST"])
@login_required
def quizzes():
    result = None
    selected_topic = request.args.get("topic", "Python Basics")
    if selected_topic not in QUIZZES:
        selected_topic = "Python Basics"

    if request.method == "POST":
        selected_topic = request.form.get("topic", "Python Basics")
        questions = QUIZZES.get(selected_topic, [])
        score = 0
        for idx, q in enumerate(questions):
            ans = request.form.get(f"q_{idx}")
            if ans is not None and int(ans) == q["answer"]:
                score += 1
        total = len(questions)
        with get_db() as conn:
            conn.execute(
                "INSERT INTO quiz_results (user_id, topic, score, total) VALUES (?, ?, ?, ?)",
                (session["user_id"], selected_topic, score, total),
            )
            conn.commit()
        result = {"topic": selected_topic, "score": score, "total": total}

    return render_template(
        "quizzes.html",
        topics=list(QUIZZES.keys()),
        selected_topic=selected_topic,
        questions=QUIZZES[selected_topic],
        result=result,
    )


@app.route("/ai-books")
@login_required
def ai_books():
    return render_template("ai_books.html", books=AI_BOOKS)


@app.route("/ai-tools")
@login_required
def ai_tools():
    return render_template("ai_tools.html", tools=AI_TOOLS)


@app.route("/create-website")
@login_required
def create_website():
    return render_template("create_website.html")


@app.route("/profile", methods=["GET", "POST"])
@login_required
def profile():
    with get_db() as conn:
        if request.method == "POST":
            name = request.form.get("name", "").strip()
            age = request.form.get("age", "").strip()
            college = request.form.get("college", "").strip()
            semester = request.form.get("semester", "").strip()
            age_val = int(age) if age.isdigit() else None
            if name:
                conn.execute(
                    "UPDATE users SET name = ?, age = ?, college = ?, semester = ? WHERE id = ?",
                    (name, age_val, college, semester, session["user_id"]),
                )
                conn.commit()
                session["user_name"] = name
                flash("Profile updated!", "success")

        user = conn.execute("SELECT * FROM users WHERE id = ?", (session["user_id"],)).fetchone()
        history = conn.execute(
            "SELECT topic, score, total, created_at FROM quiz_results WHERE user_id = ? ORDER BY created_at DESC",
            (session["user_id"],),
        ).fetchall()

    return render_template("profile.html", user=user, history=history)


if __name__ == "__main__":
    port = int(os.getenv("FLASK_PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)
