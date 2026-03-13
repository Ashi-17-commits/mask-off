from gtts import gTTS
import tempfile
import os


def generate_speech(text: str) -> str | None:
    """
    Generate speech using gTTS (Google Text-to-Speech) and return the file path.
    Returns None if it fails.
    """
    text = (text or "").strip()
    if not text:
        return None

    try:
        tts = gTTS(text=text, lang="en")
        with tempfile.NamedTemporaryFile(delete=False, suffix=".mp3") as tmp_file:
            tts.save(tmp_file.name)
            return tmp_file.name
    except Exception as e:
        print(f"gTTS error: {e}")
        return None

def cleanup_audio_file(file_path: str):
    """Remove temporary audio file"""
    try:
        if file_path and os.path.exists(file_path):
            os.remove(file_path)
    except Exception as e:
        print(f"Cleanup error: {str(e)}")
