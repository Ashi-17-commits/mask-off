from pydantic import BaseModel


class GenerateRequest(BaseModel):
    text: str


class GenerateResponse(BaseModel):
    validation: str
    metaphor: str
    suggestion: str
    share: str


class VoiceRequest(BaseModel):
    text: str


class VoiceResponse(BaseModel):
    audio: str
    format: str = "mp3"
