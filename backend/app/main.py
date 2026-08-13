from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
from uuid import uuid4

app = FastAPI(title="DevOps Task Tracker API", version="1.0.0")

# CORS is wide open here for local/dev convenience.
# In later phases we'll lock this down to the real frontend origin.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class Task(BaseModel):
    id: str
    title: str
    done: bool = False


class TaskCreate(BaseModel):
    title: str


# In-memory store for now. Phase 3+ will swap this for Postgres/RDS.
tasks: List[Task] = [
    Task(id=str(uuid4()), title="Provision EKS cluster", done=False),
    Task(id=str(uuid4()), title="Wire up GitHub Actions CI", done=False),
]


@app.get("/api/health")
def health():
    return {"status": "ok", "version": "v2"}


@app.get("/api/tasks", response_model=List[Task])
def list_tasks():
    return tasks


@app.post("/api/tasks", response_model=Task, status_code=201)
def create_task(payload: TaskCreate):
    task = Task(id=str(uuid4()), title=payload.title, done=False)
    tasks.append(task)
    return task


@app.put("/api/tasks/{task_id}/toggle", response_model=Task)
def toggle_task(task_id: str):
    for t in tasks:
        if t.id == task_id:
            t.done = not t.done
            return t
    raise HTTPException(status_code=404, detail="Task not found")


@app.delete("/api/tasks/{task_id}", status_code=204)
def delete_task(task_id: str):
    global tasks
    if not any(t.id == task_id for t in tasks):
        raise HTTPException(status_code=404, detail="Task not found")
    tasks = [t for t in tasks if t.id != task_id]
