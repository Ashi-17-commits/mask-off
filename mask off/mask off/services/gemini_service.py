import google.generativeai as genai
from config import GEMINI_API_KEY, GEMINI_MODEL

genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel(GEMINI_MODEL)

def get_emotional_response(user_feeling: str) -> dict:
    """
    Gets emotional validation, metaphor, grounding suggestion, and message from Gemini.
    Returns a dict with these components.
    """
    prompt = f"""You are a compassionate emotional expression assistant for Indian youth.

The user shared: "{user_feeling}"

Respond with EXACTLY this format (use | as separator):
VALIDATION|METAPHOR|GROUNDING|MESSAGE

Where:
1. VALIDATION: 1-2 sentences validating their feeling (warm, genuine, brief)
2. METAPHOR: 1 poetic metaphor related to their feeling
3. GROUNDING: 1 small grounding suggestion (5 senses, breathing, movement)
4. MESSAGE: 1 brief message they can share with someone (2-3 sentences max)

Example format:
It's okay to feel this way, many others do too | Emotions are clouds passing through sky | Notice 5 things you can see around you | Hey, I'm going through some emotions - thanks for listening

Now respond for their feeling:"""

    try:
        response = model.generate_content(prompt)
        text = (getattr(response, "text", None) or "").strip()

        if not text:
            candidates = getattr(response, "candidates", None) or []
            if candidates:
                parts = getattr(candidates[0].content, "parts", None) or []
                if parts:
                    text = (getattr(parts[0], "text", None) or "").strip()

        if not text:
            return {
                "error": "Gemini returned an empty response",
                "success": False
            }

        # Parse the response
        parts = text.split("|")
        if len(parts) >= 4:
            return {
                "validation": parts[0].strip(),
                "metaphor": parts[1].strip(),
                "grounding": parts[2].strip(),
                "message": parts[3].strip(),
                "success": True
            }
        else:
            return {
                "error": "Could not parse Gemini response",
                "success": False,
                "raw": text
            }
    except Exception as e:
        error_text = str(e)
        if "API_KEY_INVALID" in error_text or "API key not valid" in error_text:
            error_text = "Gemini API key is invalid. Verify GEMINI_API_KEY in .env and ensure .env values override system environment variables."
        elif "not found" in error_text.lower() and "model" in error_text.lower():
            error_text = f"Gemini model '{GEMINI_MODEL}' is unavailable for this API key."
        elif "429" in error_text or "quota" in error_text.lower() or "ResourceExhausted" in error_text:
            error_text = "Gemini quota exceeded for this API key/project. Check Gemini API rate limits and billing for the selected model."

        return {
            "error": f"Gemini API error: {error_text}",
            "success": False
        }
