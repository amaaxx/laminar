from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

# --- NOTE SCHEMAS ---
class NoteBase(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    background_color: Optional[str] = "#2d2e30"
    theme_reference: Optional[str] = None
    image_url: Optional[str] = None
    is_pinned: Optional[bool] = False
    stack_id: Optional[int] = None

class NoteCreate(NoteBase):
    pass

class NoteUpdate(NoteBase):
    pass

class NoteResponse(NoteBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True # Tells Pydantic to read SQLAlchemy models

# --- STACK SCHEMAS ---
class StackBase(BaseModel):
    title: str
    color_theme: Optional[str] = "#202124"

class StackCreate(StackBase):
    pass

class StackResponse(StackBase):
    id: int
    created_at: datetime
    notes: List[NoteResponse] = [] # Nests the notes inside the stack response!

    class Config:
        from_attributes = True