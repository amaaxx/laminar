from sqlalchemy import Column, Integer, String, Text, ForeignKey, DateTime, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime, timezone
from database import Base

class Stack(Base):
    __tablename__ = "stacks"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True, nullable=False)
    color_theme = Column(String, default="#202124") 
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    # The One-to-Many relationship: A Stack holds multiple notes
    notes = relationship("Note", back_populates="stack", cascade="all, delete-orphan")

class Note(Base):
    __tablename__ = "notes"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True, nullable=True)
    content = Column(Text, index=True, nullable=True) # Indexed for fast lexical search
    
    # Visuals
    background_color = Column(String, default="#2d2e30")
    theme_reference = Column(String, nullable=True) # e.g., "theme-food"
    image_url = Column(String, nullable=True)       # Cloudinary URL
    is_pinned = Column(Boolean, default=False)
    
    # The Foreign Key linking to the Stack
    stack_id = Column(Integer, ForeignKey("stacks.id"), nullable=True)
    
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    stack = relationship("Stack", back_populates="notes")