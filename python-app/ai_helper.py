import os
import requests
from openai import OpenAI, APIError, RateLimitError, AuthenticationError, BadRequestError
from google import genai

SYSTEM_PROMPT = """You are 4 U MY FRND AI Tutor, an educational AI assistant designed for Diploma Artificial Intelligence students.

Your responsibilities:
1. Explain every topic in beginner-friendly language.
2. Give practical examples.
3. Provide correct and understandable code.
4. Explain programming errors and their solutions.
5. Support both Telugu and English.
6. Encourage students to learn step by step.
7. Focus on Diploma AI subjects.
8. If a question is unrelated to education, answer politely and briefly."""


def _ask_openai(message: str, history, api_key: str) -> str:
    client = OpenAI(api_key=api_key)
    model = os.getenv("OPENAI_MODEL", "gpt-4o-mini").strip() or "gpt-4o-mini"

    messages = [{"role": "system", "content": SYSTEM_PROMPT}]
    if history:
        for item in history[-12:]:
            role = "user" if item.get("role") == "user" else "assistant"
            text = str(item.get("text", "")).strip()
            if text:
                messages.append({"role": role, "content": text})
    messages.append({"role": "user", "content": message})

    try:
        response = client.chat.completions.create(
            model=model,
            messages=messages,
            temperature=0.7,
        )
        return response.choices[0].message.content or "Sorry, I could not generate a response."
    except AuthenticationError:
        raise ValueError("Invalid OpenAI API key. Please check OPENAI_API_KEY in .env.")
    except RateLimitError:
        raise ValueError("OpenAI rate limit reached. Please wait a moment and try again.")
    except BadRequestError as exc:
        raise ValueError(f"Invalid request to OpenAI: {exc}")
    except APIError as exc:
        raise RuntimeError(f"OpenAI service error: {exc}")


def get_ai_response(message: str, history=None) -> str:
    openai_key = os.getenv("OPENAI_API_KEY", "").strip()
    if openai_key and openai_key != "your_openai_api_key_here":
        return _ask_openai(message, history, openai_key)

    grok_key = (os.getenv("GROK_API_KEY") or os.getenv("XAI_API_KEY") or "").strip()
    if grok_key and grok_key != "your_grok_api_key_here":
        messages = [{"role": "system", "content": SYSTEM_PROMPT}]
        if history:
            for item in history[-10:]:
                role = "user" if item.get("role") == "user" else "assistant"
                text = item.get("text", "")
                if text:
                    messages.append({"role": role, "content": text})
        messages.append({"role": "user", "content": message})
        resp = requests.post(
            "https://api.x.ai/v1/chat/completions",
            headers={"Authorization": f"Bearer {grok_key}", "Content-Type": "application/json"},
            json={"model": os.getenv("GROK_MODEL", "grok-2-latest"), "messages": messages, "temperature": 0.7},
            timeout=30,
        )
        resp.raise_for_status()
        return resp.json()["choices"][0]["message"]["content"]

    gemini_key = os.getenv("GEMINI_API_KEY", "").strip()
    if gemini_key and gemini_key != "your_gemini_api_key_here":
        client = genai.Client(api_key=gemini_key)
        contents = []
        if history:
            for item in history[-10:]:
                role = "user" if item.get("role") == "user" else "model"
                text = item.get("text", "")
                if text:
                    contents.append({"role": role, "parts": [{"text": text}]})
        contents.append({"role": "user", "parts": [{"text": f"{SYSTEM_PROMPT}\n\nStudent: {message}"}]})
        response = client.models.generate_content(model="gemini-2.5-flash", contents=contents)
        return response.text or "Sorry, I could not generate a response."

    return (
        "[Demo Mode - No OPENAI_API_KEY configured]\n\n"
        f"You asked: \"{message}\"\n"
        "Add your OPENAI_API_KEY in 4u-my-frnd/python-app/.env to chat with 4 U MY FRND AI Tutor!"
    )
