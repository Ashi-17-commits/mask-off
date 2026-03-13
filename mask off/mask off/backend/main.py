from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from backend.services.gemini_service import get_emotional_response
from backend.services.voice_service import generate_speech_base64
from backend.schemas import GenerateRequest, GenerateResponse, VoiceRequest, VoiceResponse
from backend.config import CORS_ORIGINS


app = FastAPI(title="Mask Off API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Mask Off API is running"}


@app.post("/generate", response_model=GenerateResponse)
async def generate_response(input_data: GenerateRequest) -> GenerateResponse:
    if not input_data.text or not input_data.text.strip():
        raise HTTPException(status_code=400, detail="Please provide a feeling to process")

    try:
        response = get_emotional_response(input_data.text)
        return GenerateResponse(**response)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except RuntimeError as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/voice", response_model=VoiceResponse)
async def generate_voice(input_data: VoiceRequest) -> VoiceResponse:
    if not input_data.text or not input_data.text.strip():
        raise HTTPException(status_code=400, detail="Please provide text to convert to speech")

    try:
        audio_base64 = generate_speech_base64(input_data.text)
        return VoiceResponse(audio=audio_base64, format="mp3")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
