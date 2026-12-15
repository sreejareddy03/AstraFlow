import os
from datetime import datetime, timezone
from typing import Literal
from uuid import UUID

from dotenv import load_dotenv
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from postgrest.exceptions import APIError
from pydantic import BaseModel, Field
from supabase import create_client

load_dotenv()
db = create_client(os.environ["SUPABASE_URL"], os.environ["SUPABASE_SECRET_KEY"])

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173"],
                   allow_methods=["*"], allow_headers=["*"])
bearer = HTTPBearer()

Status = Literal["pending", "in_progress", "done"]


class WorkflowIn(BaseModel):
    title: str = Field(min_length=1)


class TaskIn(BaseModel):
    workflow_id: int
    title: str = Field(min_length=1)
    assignee_id: UUID | None = None
    priority: Literal["low", "medium", "high"] = "medium"
    due_date: datetime | None = None


class StatusIn(BaseModel):
    status: Status


@app.exception_handler(APIError)
def database_error(request, exc):
    print("Database error:", exc)
    return JSONResponse(status_code=400, content={"detail": "Database rejected the request"})


def current_user(creds: HTTPAuthorizationCredentials = Depends(bearer)):
    try:
        user = db.auth.get_user(creds.credentials).user
    except Exception:
        raise HTTPException(401, "Invalid or expired token")
    return db.table("profiles").select("*").eq("id", user.id).single().execute().data


def manager_only(user=Depends(current_user)):
    if user["role"] not in ("admin", "manager"):
        raise HTTPException(403, "Only managers and admins can do this")
    return user


def visible_tasks(user):
    query = db.table("tasks").select("*").order("id")
    if user["role"] == "member":
        query = query.eq("assignee_id", user["id"])
    return query.execute().data


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/me")
def me(user=Depends(current_user)):
    return user


@app.post("/workflows", status_code=201)
def create_workflow(body: WorkflowIn, user=Depends(manager_only)):
    row = {"title": body.title, "created_by": user["id"]}
    return db.table("workflows").insert(row).execute().data[0]


@app.get("/workflows")
def list_workflows(user=Depends(current_user)):
    query = db.table("workflows").select("*").order("id")
    if user["role"] == "member":
        ids = list({t["workflow_id"] for t in visible_tasks(user)})
        if not ids:
            return []
        query = query.in_("id", ids)
    return query.execute().data


@app.post("/tasks", status_code=201)
def create_task(body: TaskIn, user=Depends(manager_only)):
    return db.table("tasks").insert(body.model_dump(mode="json")).execute().data[0]


@app.get("/tasks")
def list_tasks(user=Depends(current_user)):
    return visible_tasks(user)


@app.patch("/tasks/{task_id}/status")
def update_status(task_id: int, body: StatusIn, user=Depends(current_user)):
    found = db.table("tasks").select("*").eq("id", task_id).execute().data
    if not found or (user["role"] == "member" and found[0]["assignee_id"] != user["id"]):
        raise HTTPException(404, "Task not found")
    done_at = datetime.now(timezone.utc).isoformat() if body.status == "done" else None
    task = db.table("tasks").update(
        {"status": body.status, "completed_at": done_at}).eq("id", task_id).execute().data[0]
    db.table("activity_logs").insert(
        {"task_id": task_id, "user_id": user["id"], "action": f"status: {body.status}"}).execute()
    return task


@app.get("/dashboard")
def dashboard(user=Depends(current_user)):
    tasks = visible_tasks(user)
    now = datetime.now(timezone.utc)
    overdue = [t for t in tasks if t["status"] != "done" and t["due_date"]
               and datetime.fromisoformat(t["due_date"]) < now]
    counts = {s: sum(t["status"] == s for t in tasks)
              for s in ("pending", "in_progress", "done")}
    return {"total": len(tasks), **counts, "overdue": len(overdue)}