
import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel
from supabase import create_client
from supabase_auth.errors import AuthApiError
from app.ai_routes import router as ai_router


# Load environment variables
load_dotenv()

SUPABASE_URL = os.environ["SUPABASE_URL"]
SUPABASE_KEY = os.environ["SUPABASE_KEY"]


# Initialize FastAPI
app = FastAPI(
    title="KuralClass AI",
    version="1.0.0"
)

app.include_router(ai_router)

# CORS configuration for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Bearer token authentication
security = HTTPBearer()


# Supabase client
def get_supabase():
    return create_client(
        SUPABASE_URL,
        SUPABASE_KEY
    )


# Request models
class RegisterRequest(BaseModel):
    full_name: str
    email: str
    password: str


class LoginRequest(BaseModel):
    email: str
    password: str


# Home API
@app.get("/")
def home():
    return {
        "message": "Welcome to KuralClass AI Backend"
    }


# Health check API
@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


# Registration API
@app.post("/register")
def register(data: RegisterRequest):

    client = get_supabase()

    if not data.full_name.strip():
        raise HTTPException(
            status_code=400,
            detail="Full name is required"
        )

    if len(data.password) < 8:
        raise HTTPException(
            status_code=400,
            detail="Password must contain at least 8 characters"
        )

    try:
        client.auth.sign_up({
            "email": data.email,
            "password": data.password,
            "options": {
                "data": {
                    "full_name": data.full_name.strip()
                }
            }
        })

    except AuthApiError:
        raise HTTPException(
            status_code=400,
            detail="Registration failed"
        )

    return {
        "message": (
            "Registration request successful. "
            "Check your email if confirmation is required."
        ),
        "role": "student"
    }


# Login API
@app.post("/login")
def login(data: LoginRequest):

    client = get_supabase()

    try:
        response = client.auth.sign_in_with_password({
            "email": data.email,
            "password": data.password
        })

    except AuthApiError:
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials or email not confirmed"
        )

    if not response.user or not response.session:
        raise HTTPException(
            status_code=401,
            detail="Login failed"
        )

    client.postgrest.auth(
        response.session.access_token
    )

    profile = client.table("profiles").select(
        "full_name, role"
    ).eq(
        "id", response.user.id
    ).execute()

    if not profile.data:
        raise HTTPException(
            status_code=404,
            detail="Profile not found"
        )

    return {
        "message": "Login successful",
        "user": profile.data[0],
        "access_token": response.session.access_token,
        "refresh_token": response.session.refresh_token
    }


# Protected profile API
@app.get("/me")
def get_my_profile(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):

    token = credentials.credentials

    client = get_supabase()

    try:
        response = client.auth.get_user(token)

    except AuthApiError:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired access token"
        )

    user = response.user

    if not user:
        raise HTTPException(
            status_code=401,
            detail="User not found"
        )

    client.postgrest.auth(token)

    profile = client.table("profiles").select(
        "id, full_name, role, created_at"
    ).eq(
        "id", user.id
    ).execute()

    if not profile.data:
        raise HTTPException(
            status_code=404,
            detail="Profile not found"
        )

    return {
        "message": "Profile retrieved successfully",
        "user": profile.data[0]
    }


# Student dashboard API
@app.get("/student/dashboard")
def student_dashboard(
    profile: dict = Depends(get_my_profile)
):

    if profile["user"]["role"] != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can access this dashboard"
        )

    return {
        "message": "Welcome to Student Dashboard",
        "user": profile["user"]
    }


# Teacher dashboard API
@app.get("/teacher/dashboard")
def teacher_dashboard(
    profile: dict = Depends(get_my_profile)
):

    if profile["user"]["role"] != "teacher":
        raise HTTPException(
            status_code=403,
            detail="Only teachers can access this dashboard"
        )

    return {
        "message": "Welcome to Teacher Dashboard",
        "user": profile["user"]
    }
