
from flask import Flask, render_template, request, jsonify
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
from pathlib import Path
from google import genai
from google.genai import types

app = Flask(__name__)

# Limit requests from each IP address
limiter = Limiter(
    get_remote_address,
    app=app,
    default_limits=[],
    storage_uri="memory://"
)

# Read the private Gemini API key
key_file = Path.home() / ".config/ai-study-assistant/.env"
api_key = key_file.read_text().strip().split("=", 1)[1]

client = genai.Client(api_key=api_key)
MODEL_NAME = "gemini-3.5-flash-lite"


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/study", methods=["POST"])
@limiter.limit("5 per minute;30 per hour")
def study():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid request."}), 400

    text = data.get("text")
    action = data.get("action")

    if not isinstance(text, str) or not text.strip():
        return jsonify({
            "error": "Please enter your study text."
        }), 400

    if len(text) > 3000:
        return jsonify({
            "error": "Text is too long. Maximum 3000 characters."
        }), 400

    languages = {
        "en": "English",
        "sv": "Swedish",
        "fa": "Persian (Farsi)",
        "ar": "Arabic"
    }

    levels = {
        "easy": "Use simple words suitable for beginners.",
        "medium": "Use an intermediate level with clear details.",
        "advanced": "Use advanced concepts and detailed explanations."
    }

    language = data.get("language", "en")
    difficulty = data.get("difficulty", "easy")

    if not isinstance(language, str) or language not in languages:
        return jsonify({"error": "Invalid language."}), 400

    if not isinstance(difficulty, str) or difficulty not in levels:
        return jsonify({"error": "Invalid difficulty."}), 400

    # Instructions for Explain and Summarize
    instructions = {
        "explain": "Explain this text.",
        "summarize": "Summarize this text."
    }

    # Let the user choose the number of questions
    if action == "questions":
        question_count = data.get("question_count", 5)

        allowed_counts = (3, 5, 10, 15, 20)

        if type(question_count) is not int or question_count not in allowed_counts:
            return jsonify({
                "error": "Choose 3, 5, 10, 15 or 20 questions."
            }), 400

        instructions["questions"] = (
            f"Create exactly {question_count} numbered study questions "
            "and answers based on this text. "
            "Include clear answers."
        )

    if action not in instructions:
        return jsonify({
            "error": "Invalid AI function."
        }), 400

    # Create the prompt for Google Gemini
    prompt = (
        instructions[action]
        + f" Respond in {languages[language]}. "
        + levels[difficulty]
        + "\n\nStudy text:\n"
        + text.strip()
    )

    try:
        # Send the request to Google Gemini
        response = client.models.generate_content(
            model=MODEL_NAME,
            contents=prompt,
            config=types.GenerateContentConfig(
                max_output_tokens=1500 if action == "questions" else 500,
                temperature=0.3
            )
        )

        answer = response.text

        if not answer:
            return jsonify({
                "error": "AI returned an empty response."
            }), 502

        return jsonify({
            "result": answer
        })

    except Exception:
        app.logger.exception("Gemini request failed")
        return jsonify({
            "error": "AI service is unavailable. Please try again."
        }), 502


@app.errorhandler(429)
def rate_limit_exceeded(error):
    return jsonify({
        "error": "Too many requests. Please try again later."
    }), 429


if __name__ == "__main__":
    app.run(
        debug=True,
        host="127.0.0.1",
        port=5000
    )
