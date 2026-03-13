import google.generativeai as genai
from backend.config import GEMINI_API_KEY, GEMINI_MODEL
import json


if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

_model = None


def _get_model():
    global _model
    if _model is not None:
        return _model
    if not GEMINI_API_KEY or GEMINI_API_KEY.lower().startswith("your_"):
        raise RuntimeError("Missing GEMINI_API_KEY in environment")
    _model = genai.GenerativeModel(GEMINI_MODEL)
    return _model


def _extract_response_text(response) -> str:
    text = (getattr(response, "text", None) or "").strip()
    if text:
        return text

    candidates = getattr(response, "candidates", None) or []
    if not candidates:
        return ""

    parts = getattr(candidates[0].content, "parts", None) or []
    if not parts:
        return ""

    return (getattr(parts[0], "text", None) or "").strip()


def _parse_model_output(raw_text: str) -> dict:
    cleaned = raw_text.strip()

    if cleaned.startswith("```"):
        cleaned = cleaned.replace("```json", "").replace("```", "").strip()

    try:
        payload = json.loads(cleaned)
        return {
            "validation": str(payload.get("validation", "")).strip(),
            "metaphor": str(payload.get("metaphor", "")).strip(),
            "suggestion": str(payload.get("suggestion", "")).strip(),
            "share": str(payload.get("share", "")).strip(),
        }
    except Exception:
        parts = [part.strip() for part in cleaned.split("|")]
        if len(parts) >= 4:
            return {
                "validation": parts[0],
                "metaphor": parts[1],
                "suggestion": parts[2],
                "share": parts[3],
            }
        raise ValueError("Could not parse Gemini response")

def get_emotional_response(user_feeling: str) -> dict:
    user_feeling = (user_feeling or "").strip()
    if not user_feeling:
        raise ValueError("Please provide a feeling to process")

    prompt = f"""You are a compassionate emotional wellness assistant.

The user shared: "{user_feeling}"

Respond ONLY as valid JSON with exactly these keys:
{{
  "validation": "...",
  "metaphor": "...",
  "suggestion": "...",
  "share": "..."
}}

Where:
1) validation: 1-2 warm validating sentences
2) metaphor: 1 short poetic metaphor
3) suggestion: 1 practical grounding action
4) share: 1 short message they can share with someone
"""

    try:
        model = _get_model()
        response = model.generate_content(prompt)
        text = _extract_response_text(response)
        if not text:
            raise RuntimeError("Gemini returned an empty response")

        parsed = _parse_model_output(text)
        if not all(parsed.values()):
            raise RuntimeError("Gemini response is missing one or more fields")
        return parsed

    except (ValueError, RuntimeError):
        raise
    except Exception as e:
        raise RuntimeError(f"Gemini API error: {str(e)}")
