import os
from pathlib import Path
from typing import Optional
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent
ENV_PATH = BASE_DIR / ".env"

load_dotenv(dotenv_path=ENV_PATH, override=True)


def _clean_env(value: Optional[str]) -> Optional[str]:
    if value is None:
        return None
    return value.strip().strip('"').strip("'")


GEMINI_API_KEY = _clean_env(os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY"))
GEMINI_MODEL = _clean_env(os.getenv("GEMINI_MODEL") or "gemini-1.5-flash-latest")

# Collect any missing keys and surface them as a single readable error
_missing = []

if not GEMINI_API_KEY or GEMINI_API_KEY.lower().startswith("your_"):
    _missing.append("GEMINI_API_KEY (or GOOGLE_API_KEY)")

if _missing:
    # Raise at import time so Streamlit shows a clear error banner
    # rather than a cryptic traceback deep inside a service call.
    missing_str = ", ".join(_missing)
    raise EnvironmentError(
        f"Missing or placeholder API key(s) in your .env file: {missing_str}. "
        "Please set them and restart the app."
    )