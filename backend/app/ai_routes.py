
import os
import logging
from pathlib import Path

from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from pydantic import BaseModel
from dotenv import load_dotenv
from groq import (
    Groq,
    AuthenticationError,
    RateLimitError,
    APIConnectionError,
    APIStatusError,
)

# Load backend/.env explicitly
ENV_PATH = Path(__file__).resolve().parent.parent / ".env"

load_dotenv(dotenv_path=ENV_PATH, override=True)

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

print("Groq API key loaded:", bool(GROQ_API_KEY))

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/ai", tags=["AI"])

# Initialize Groq client
groq_client = (
    Groq(api_key=GROQ_API_KEY)
    if GROQ_API_KEY
    else None
)


def get_groq_client():
    if groq_client is None:
        raise HTTPException(
            status_code=503,
            detail="GROQ_API_KEY is missing from backend .env"
        )

    return groq_client


# Handle Groq API errors
def handle_groq_error(error):
    logger.error("AI request failed: %s", type(error).__name__)

    if isinstance(error, AuthenticationError):
        raise HTTPException(
            status_code=502,
            detail="Groq rejected the API key"
        )

    if isinstance(error, RateLimitError):
        raise HTTPException(
            status_code=429,
            detail="Groq API usage limit reached"
        )

    if isinstance(error, APIConnectionError):
        raise HTTPException(
            status_code=503,
            detail="Unable to connect to Groq API"
        )

    if isinstance(error, APIStatusError):
        raise HTTPException(
            status_code=502,
            detail=f"Groq API returned status {error.status_code}"
        )

    raise HTTPException(
        status_code=500,
        detail=f"AI processing failed: {type(error).__name__}"
    )


# Translation request model
class TranslationRequest(BaseModel):
    text: str
    target_language: str


# AI health check
@router.get("/health")
def ai_health():
    return {
        "status": "AI routes are working",
        "groq_key_loaded": bool(GROQ_API_KEY)
    }


# Tamil-to-English text translation
@router.post("/translate")
def translate_text(request: TranslationRequest):

    if not request.text.strip():
        raise HTTPException(
            status_code=400,
            detail="Text cannot be empty"
        )

    client = get_groq_client()

    try:
        response = client.chat.completions.create(
            model="openai/gpt-oss-120b",
            messages=[
                {
                    "role": "user",
                    "content": (
                        f"Translate this educational content into "
                        f"{request.target_language}. "
                        f"Preserve its meaning. "
                        f"Return only the translated text:\n"
                        f"{request.text}"
                    )
                }
            ],
            temperature=0.2
        )

        return {
            "original_text": request.text,
            "target_language": request.target_language,
            "translated_text": response.choices[0].message.content
        }

    except Exception as error:
        handle_groq_error(error)


# Audio transcription and translation
@router.post("/process-lecture")
def process_lecture(
    file: UploadFile = File(...),
    target_language: str = Form("English")
):
    client = get_groq_client()

    try:
        audio_data = file.file.read()

        if not audio_data:
            raise HTTPException(
                status_code=400,
                detail="Uploaded audio file is empty"
            )

        # Convert Tamil audio into Tamil text
        transcription = client.audio.transcriptions.create(
            file=(file.filename, audio_data),
            model="whisper-large-v3-turbo",
            language="ta",
            response_format="text"
        )

        original_text = (
            transcription
            if isinstance(transcription, str)
            else transcription.text
        )

        # Translate Tamil text
        response = client.chat.completions.create(
            model="openai/gpt-oss-120b",
            messages=[
                {
                    "role": "user",
                    "content": (
                        f"Translate this Tamil educational lecture "
                        f"into {target_language}. "
                        f"Preserve its meaning. "
                        f"Return only the translated text:\n"
                        f"{original_text}"
                    )
                }
            ],
            temperature=0.2
        )

        return {
            "filename": file.filename,
            "original_language": "Tamil",
            "original_text": original_text,
            "target_language": target_language,
            "translated_text": response.choices[0].message.content
        }

    except HTTPException:
        raise

    except Exception as error:
        handle_groq_error(error)
