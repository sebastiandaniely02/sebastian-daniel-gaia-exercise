import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base

#Load environment variables from .env file
load_dotenv()

# PostgreSQL connection details: 
DB_USER = os.getenv("postgres")
DB_PASSWORD = os.getenv("sdcard5")
DB_HOST = os.getenv("localhost")
DB_PORT = os.getenv("5432")
DB_NAME = os.getenv("books_db")

# Database URL: 
DATABASE_URL = f"postgresql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

engine = create_engine(
    DATABASE_URL
    pool_size=5,
    max_overflow=10,
    pool_timeout=30,
    pool_recycle=1800,
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()
