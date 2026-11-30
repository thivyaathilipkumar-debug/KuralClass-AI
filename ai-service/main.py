from fastapi import FastAPI
from pydantic import BaseModel
import os
from dotenv import load_dotenv
from google import genai
import time
from google.genai.errors import ServerError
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