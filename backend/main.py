import os
from dotenv import load_dotenv
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from supabase import create_client

load_dotenv()
db = create_client(os.environ["SUPABASE_URL"], os.environ["SUPABASE_SECRET_KEY"])

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173"],
                   allow_methods=["*"], allow_headers=["*"])
bearer = HTTPBearer()

def current_user(creds: HTTPAuthorizationCredentials = Depends(bearer)):
    try:
        user = db.auth.get_user(creds.credentials).user
    except Exception:
        raise HTTPException(401, "Invalid or expired token")
    return db.table("profiles").select("*").eq("id", user.id).single().execute().data

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/me")
def me(user=Depends(current_user)):
    return user