import os
from pathlib import Path
from typing import Optional
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(dotenv_path=BASE_DIR / ".env")
load_dotenv(dotenv_path=Path(__file__).resolve().parent / ".env")


def _clean_env(value: Optional[str]) -> Optional[str]:
    if value is None:
        return None
    return value.strip().strip('"').strip("'")


GEMINI_API_KEY = _clean_env(os.getenv("GEMINI_API_KEY"))
GEMINI_MODEL = _clean_env(os.getenv("GEMINI_MODEL") or "gemini-1.5-flash-latest")
CORS_ORIGINS = [
    origin.strip()
    for origin in (os.getenv("CORS_ORIGINS") or "http://localhost:5173,http://127.0.0.1:5173").split(",")
    if origin.strip()
]
