from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import models, schemas
from database import get_db

app = FastAPI(title="Laminar API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def health_check():
    return {"status": "Laminar Backend is Live"}

# --- NOTE ROUTES ---

@app.post("/notes/", response_model=schemas.NoteResponse)
def create_note(note: schemas.NoteCreate, db: Session = Depends(get_db)):
    db_note = models.Note(**note.model_dump())
    db.add(db_note)
    db.commit()
    db.refresh(db_note)
    return db_note

@app.get("/notes/", response_model=list[schemas.NoteResponse])
def get_notes(db: Session = Depends(get_db)):
    return db.query(models.Note).all()

# --- STACK ROUTES ---

@app.post("/stacks/", response_model=schemas.StackResponse)
def create_stack(stack: schemas.StackCreate, db: Session = Depends(get_db)):
    db_stack = models.Stack(**stack.model_dump())
    db.add(db_stack)
    db.commit()
    db.refresh(db_stack)
    return db_stack