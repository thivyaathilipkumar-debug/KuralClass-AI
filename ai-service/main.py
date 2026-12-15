
from fastapi import FastAPI, UploadFile, File
from pydantic import BaseModel
import os
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
groq_client = Groq(api_key=GROQ_API_KEY)

class TranslationRequest(BaseModel):
    text: str
    target_language: str

app = FastAPI(
    title="KuralClass AI",
    description="AI service for multilingual classroom learning",
    version="1.0.0"
)

@app.get("/")
def home():
    return {
        "project": "KuralClass AI",
        "message": "AI service is running successfully!"
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy"
}

@app.post("/translate")
def translate_text(request: TranslationRequest):
    prompt = f"""
    You are a professional classroom translator.
    Translate the following educational content into {request.target_language}.
    Preserve the meaning of the lecture accurately.
    Use clear, natural language.
    Do not add unnecessary explanations.

    Text:
    {request.text}
    """

    try:
        response = groq_client.chat.completions.create(
            model="openai/gpt-oss-120b",
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.2
        )

        translated_text = response.choices[0].message.content

        return {
            "original_text": request.text,
            "target_language": request.target_language,
            "translated_text": translated_text
        }

    except Exception as e:
        return {
            "error": f"Translation failed: {str(e)}"
        }

@app.post("/transcribe")
async def transcribe_audio(file: UploadFile = File(...)):
    try:
        audio_data = await file.read()

        transcription = groq_client.audio.transcriptions.create(
            file=(file.filename, audio_data),
            model="whisper-large-v3-turbo",
            language="ta",
            response_format="text"
        )

        return {
            "filename": file.filename,
            "transcribed_text": transcription
        }

    except Exception as e:
        return {
            "error": f"Transcription failed: {str(e)}"
        }

from fastapi import Form

@app.post("/process-lecture")
async def process_lecture(
    file: UploadFile = File(...),
    target_language: str = Form("English")
):
    try:
        # Step 1: Read uploaded audio
        audio_data = await file.read()

        # Step 2: Convert audio to Tamil text
        transcription = groq_client.audio.transcriptions.create(
            file=(file.filename, audio_data),
            model="whisper-large-v3-turbo",
            language="ta",
            response_format="text"
        )

        tamil_text = transcription

        # Step 3: Translate the transcript
        prompt = f"""
        You are a professional classroom translator.
        Translate the following educational lecture into {target_language}.
        Preserve the meaning accurately.
        Use clear, natural language.
        Do not add unnecessary explanations.

        Lecture:
        {tamil_text}
        """

        response = groq_client.chat.completions.create(
            model="openai/gpt-oss-120b",
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.2
        )

        translated_text = response.choices[0].message.content

        # Step 4: Return both transcript and translation
        return {
            "filename": file.filename,
            "original_language": "Tamil",
            "original_text": tamil_text,
            "target_language": target_language,
            "translated_text": translated_text
        }

    except Exception as e:
        return {
            "error": f"Lecture processing failed: {str(e)}"
        }
