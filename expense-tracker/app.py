from flask import Flask, render_template, redirect, url_for, session, request, flash
from werkzeug.security import generate_password_hash, check_password_hash

from database import init_db, create_user, get_user_by_email, get_user_by_id

app = Flask(__name__)
app.secret_key = "spendly-dev-secret-key-change-in-production"


# ------------------------------------------------------------------ #
# Auth helpers                                                       #
# ------------------------------------------------------------------ #

def login_required(view_func):
    """Decorator to protect routes that require a logged-in user."""
    from functools import wraps

    @wraps(view_func)
    def wrapper(*args, **kwargs):
        if "user_id" not in session:
            flash("Please sign in to access this page.", "error")
            return redirect(url_for("login"))
        return view_func(*args, **kwargs)

    return wrapper


@app.context_processor
def inject_user():
    """Make current_user available in every template."""
    user_id = session.get("user_id")
    user = get_user_by_id(user_id) if user_id else None
    return dict(current_user=user)


# ------------------------------------------------------------------ #
# Routes                                                              #
# ------------------------------------------------------------------ #

@app.route("/")
def landing():
    return render_template("landing.html")


@app.route("/register", methods=["GET", "POST"])
def register():
    if "user_id" in session:
        return redirect(url_for("landing"))

    error = None
    if request.method == "POST":
        name = (request.form.get("name") or "").strip()
        email = (request.form.get("email") or "").strip().lower()
        password = request.form.get("password") or ""
        confirm_password = request.form.get("confirm_password") or ""
        terms = request.form.get("terms")

        if not name:
            error = "Full name is required."
        elif not email or "@" not in email or "." not in email.split("@")[-1]:
            error = "Please enter a valid email address."
        elif not password:
            error = "Password is required."
        elif password != confirm_password:
            error = "Passwords do not match."
        elif not terms:
            error = "You must accept the Terms & Conditions."
        else:
            user = create_user(name, email, generate_password_hash(password))
            if user is None:
                error = "An account with this email already exists."
            else:
                session["user_id"] = user["id"]
                session["user_name"] = user["name"]
                session.permanent = False
                flash("Account created successfully! Welcome to Spendly.", "success")
                return redirect(url_for("landing"))

    return render_template("register.html", error=error)


@app.route("/login", methods=["GET", "POST"])
def login():
    if "user_id" in session:
        return redirect(url_for("landing"))

    error = None
    if request.method == "POST":
        email = (request.form.get("email") or "").strip().lower()
        password = request.form.get("password") or ""
        remember = request.form.get("remember")

        user = get_user_by_email(email)
        if user is None or not check_password_hash(user["password"], password):
            error = "Invalid email or password."
        else:
            session["user_id"] = user["id"]
            session["user_name"] = user["name"]
            session.permanent = bool(remember)
            flash("Welcome back, " + user["name"] + "!", "success")
            return redirect(url_for("landing"))

    return render_template("login.html", error=error)


@app.route("/logout")
def logout():
    session.clear()
    flash("You have been signed out.", "success")
    return redirect(url_for("landing"))


@app.route("/profile")
@login_required
def profile():
    return render_template("profile.html")


# ------------------------------------------------------------------ #
# Placeholder routes — students will implement these                  #
# ------------------------------------------------------------------ #

@app.route("/expenses/add")
def add_expense():
    return "Add expense — coming in Step 7"


@app.route("/expenses/<int:id>/edit")
def edit_expense(id):
    return "Edit expense — coming in Step 8"


@app.route("/expenses/<int:id>/delete")
def delete_expense(id):
    return "Delete expense — coming in Step 9"


@app.route("/privacy")
def privacy():
    return render_template("privacy.html")


@app.route("/terms")
def terms():
    return render_template("terms.html")


if __name__ == "__main__":
    init_db()
    app.run(debug=True, port=5001)
