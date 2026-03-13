from gtts import gTTS
import base64
import io


def generate_speech_base64(text: str) -> str:
    text = (text or "").strip()
    if not text:
        raise ValueError("Please provide text to convert to speech")

    try:
        tts = gTTS(text=text, lang="en")
        buffer = io.BytesIO()
        tts.write_to_fp(buffer)
        buffer.seek(0)
        return base64.b64encode(buffer.read()).decode("utf-8")
    except Exception as e:
        raise RuntimeError(f"Voice generation failed: {str(e)}")
