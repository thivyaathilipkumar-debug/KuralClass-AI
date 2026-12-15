import os
from fastapi import APIRouter, UploadFile, File, Form
from pydantic import BaseModel
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")

router = APIRouter(prefix="/ai", tags=["AI"])

groq_client = Groq(api_key=GROQ_API_KEY) if GROQ_API_KEY else None


def get_groq_client():
    if groq_client is None:
        raise RuntimeError("GROQ_API_KEY is missing from backend .env")
    return groq_client


class TranslationRequest(BaseModel):
    text: str
    target_language: str


@router.get("/health")
def ai_health():
    return {"status": "AI routes are working"}


@router.post("/translate")
def translate_text(request: TranslationRequest):
    client = get_groq_client()

    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[
            {
                "role": "user",
                "content": (
                    f"Translate this educational content into "
                    f"{request.target_language}. Preserve its meaning:\n"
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


@router.post("/process-lecture")
async def process_lecture(
    file: UploadFile = File(...),
    target_language: str = Form("English")
):
    client = get_groq_client()
    audio_data = await file.read()

    transcription = client.audio.transcriptions.create(
        file=(file.filename, audio_data),
        model="whisper-large-v3-turbo",
        language="ta",
        response_format="text"
    )

    response = client.chat.completions.create(
        model="openai/gpt-oss-120b",
        messages=[
            {
                "role": "user",
                "content": (
                    f"Translate this Tamil educational lecture into "
                    f"{target_language}. Preserve the meaning:\n{transcription}"
                )
            }
        ],
        temperature=0.2
    )

    return {
        "filename": file.filename,
        "original_language": "Tamil",
        "original_text": transcription,
        "target_language": target_language,
        "translated_text": response.choices[0].message.content
    }