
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

import secrets
import string
from uuid import UUID


class CreateClassroomRequest(BaseModel):
    classroom_name: str
    subject_id: UUID


@app.post("/classrooms", status_code=201)
def create_classroom(
    data: CreateClassroomRequest,
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    token = credentials.credentials
    client = get_supabase()

    try:
        auth_response = client.auth.get_user(token)
        user = auth_response.user
    except AuthApiError:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired access token"
        )

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Authentication required"
        )

    client.postgrest.auth(token)

    profile = client.table("profiles").select(
        "role"
    ).eq("id", user.id).single().execute()

    if not profile.data or profile.data["role"] != "teacher":
        raise HTTPException(
            status_code=403,
            detail="Only teachers can create classrooms"
        )

    if not data.classroom_name.strip():
        raise HTTPException(
            status_code=400,
            detail="Classroom name is required"
        )

    alphabet = string.ascii_uppercase + string.digits
    class_code = "".join(
        secrets.choice(alphabet) for _ in range(10)
    )

    result = client.table("classrooms").insert({
        "classroom_name": data.classroom_name.strip(),
        "subject_id": str(data.subject_id),
        "teacher_id": user.id,
        "class_code": class_code
    }).execute()

    if not result.data:
        raise HTTPException(
            status_code=500,
            detail="Classroom creation failed"
        )

    return {
        "message": "Classroom created successfully",
        "classroom": result.data[0]
    }

class JoinClassroomRequest(BaseModel):
    class_code: str


@app.post("/classrooms/join")
def join_classroom_api(
    data: JoinClassroomRequest,
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    token = credentials.credentials
    client = get_supabase()

    try:
        auth_response = client.auth.get_user(token)
    except AuthApiError:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired access token"
        )

    if not auth_response.user:
        raise HTTPException(
            status_code=401,
            detail="Authentication required"
        )

    class_code = data.class_code.strip().upper()

    if not class_code:
        raise HTTPException(
            status_code=400,
            detail="Classroom code is required"
        )

    client.postgrest.auth(token)

    try:
        result = client.rpc(
            "join_classroom",
            {"p_class_code": class_code}
        ).execute()
    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Unable to join classroom. Check the code and account permissions."
        )

    return {
        "message": "Classroom joined successfully",
        "classroom_id": result.data
    }

# Phase 3 - List classrooms accessible to the logged-in user

@app.get("/classrooms")
def list_classrooms(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    token = credentials.credentials

    try:
        client = create_client(
            os.environ["SUPABASE_URL"],
            os.environ["SUPABASE_KEY"]
        )

        # Verify the user's Supabase token
        auth_response = client.auth.get_user(token)

        if not auth_response.user:
            raise HTTPException(
                status_code=401,
                detail="Invalid access token"
            )

        # Apply user's JWT to database requests for RLS
        client.postgrest.auth(token)

        result = (
            client.table("classrooms")
            .select("id,classroom_name,subject_id,teacher_id,created_at")
            .order("created_at", desc=True)
            .execute()
        )

        return {
            "message": "Classrooms retrieved successfully",
            "classrooms": result.data
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to retrieve classrooms"
        )

# Phase 3 - Teacher Lecture Creation API

from pydantic import BaseModel, Field

class LectureCreateRequest(BaseModel):
    classroom_id: str
    title: str = Field(min_length=1, max_length=200)
    description: str | None = None


@app.post("/lectures", status_code=201)
def create_lecture(
    data: LectureCreateRequest,
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    token = credentials.credentials

    try:
        client = create_client(
            os.environ["SUPABASE_URL"],
            os.environ["SUPABASE_KEY"]
        )

        auth_response = client.auth.get_user(token)

        if not auth_response.user:
            raise HTTPException(
                status_code=401,
                detail="Invalid access token"
            )

        client.postgrest.auth(token)

        result = (
            client.table("lectures")
            .insert({
                "classroom_id": data.classroom_id,
                "title": data.title,
                "description": data.description
            })
            .execute()
        )

        if not result.data:
            raise HTTPException(
                status_code=403,
                detail="Unable to create lecture"
            )

        return {
            "message": "Lecture created successfully",
            "lecture": result.data[0]
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=403,
            detail="Lecture creation not permitted"
        )

# Phase 3 - Create Lecture Notes API

class LectureNoteCreateRequest(BaseModel):
    lecture_id: str
    content: str = Field(min_length=1)
    language: str = "Tamil"


@app.post("/lecture-notes", status_code=201)
def create_lecture_note(
    data: LectureNoteCreateRequest,
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    token = credentials.credentials

    try:
        client = create_client(
            os.environ["SUPABASE_URL"],
            os.environ["SUPABASE_KEY"]
        )

        auth_response = client.auth.get_user(token)

        if not auth_response.user:
            raise HTTPException(
                status_code=401,
                detail="Invalid access token"
            )

        client.postgrest.auth(token)

        result = (
            client.table("lecture_notes")
            .insert({
                "lecture_id": data.lecture_id,
                "content": data.content,
                "language": data.language
            })
            .execute()
        )

        if not result.data:
            raise HTTPException(
                status_code=403,
                detail="Unable to create lecture note"
            )

        return {
            "message": "Lecture note created successfully",
            "note": result.data[0]
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=403,
            detail="Lecture note creation not permitted"
        )

# Phase 3 - Retrieve notes for a lecture
# Uses the authenticated user's JWT for Supabase RLS.

from uuid import UUID

@app.get("/lectures/{lecture_id}/notes")
def get_lecture_notes(
    lecture_id: UUID,
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    token = credentials.credentials

    try:
        client = create_client(
            os.environ["SUPABASE_URL"],
            os.environ["SUPABASE_KEY"]
        )

        auth_response = client.auth.get_user(token)

        if not auth_response.user:
            raise HTTPException(
                status_code=401,
                detail="Invalid access token"
            )

        client.postgrest.auth(token)

        # RLS must restrict results to authorized classroom users.
        result = (
            client.table("lecture_notes")
            .select("id,lecture_id,content,language,created_at")
            .eq("lecture_id", str(lecture_id))
            .order("created_at")
            .execute()
        )

        return {
            "message": "Lecture notes retrieved successfully",
            "notes": result.data
        }

    except HTTPException:
        raise

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to retrieve lecture notes"
        )
