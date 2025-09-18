"""Utility script to seed a test user into the SQLite DB.
Run:  python -m src.app.utils.seed_users
"""
import sys
from uuid import uuid4
from sqlalchemy.orm import Session
from src.app.db.database import SessionLocal
from src.app.db.models import User
from src.app.core.security import get_password_hash

TEST_EMAIL = "test@example.com"
TEST_PASSWORD = "password123"

def seed():
    db: Session = SessionLocal()
    try:
        existing = db.query(User).filter(User.email == TEST_EMAIL).first()
        if existing:
            print(f"User {TEST_EMAIL} already exists (id={existing.id})")
            return
        user = User(
            id=str(uuid4()),
            email=TEST_EMAIL,
            password_hash=get_password_hash(TEST_PASSWORD),
            is_active=True,
        )
        db.add(user)
        db.commit()
        print(f"Created test user: {TEST_EMAIL} / {TEST_PASSWORD}")
    finally:
        db.close()

if __name__ == "__main__":
    seed()