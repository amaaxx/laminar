import os
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from dotenv import load_dotenv

load_dotenv()

# We will swap this with your actual Neon PostgreSQL URL later
SQLALCHEMY_DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./strata_local.db")

# SQLite args used here just for initial local testing. 
# We remove connect_args when moving to true PostgreSQL.
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False} if "sqlite" in SQLALCHEMY_DATABASE_URL else {}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()