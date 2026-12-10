import os
from google import genai
from google.genai import types
from prompts.study_buddy_prompt import SYSTEM_INSTRUCTION


def get_ai_response(message: str, history: list | None = None) -> str:
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key or api_key == "your_google_gemini_api_key_here":
        raise ValueError(
            "GEMINI_API_KEY is not configured. Please add your Google Gemini API key to ai-service/.env."
        )

    client = genai.Client(api_key=api_key)

    contents = []
    if history:
        for item in history[-6:]:
            role = "user" if item.get("role") == "user" else "model"
            text = str(item.get("content", "")).strip()
            if text:
                contents.append(
                    types.Content(role=role, parts=[types.Part.from_text(text=text)])
                )

    contents.append(types.Content(role="user", parts=[types.Part.from_text(text=message)]))

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=contents,
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_INSTRUCTION,
            temperature=0.6,
        ),
    )
    return response.text or "Sorry, I could not generate a response."
