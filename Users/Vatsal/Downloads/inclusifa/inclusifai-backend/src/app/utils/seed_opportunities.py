from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from uuid import uuid4
from src.app.db.database import SessionLocal
from src.app.db.models import Opportunity, User

SAMPLE = [
    {
        "name": "Climate Innovation Grant",
        "type": "grant",
        "source": "grants.gov",
        "status": "saved",
        "probability": 10,
        "days_ahead": 15,
        "tags": ["climate", "innovation"],
    },
    {
        "name": "Series A - Venture Fund",
        "type": "vc",
        "source": "intro",
        "status": "in-progress",
        "probability": 40,
        "days_ahead": 30,
        "tags": ["saas"],
    },
    {
        "name": "Accelerator 2025 Cohort",
        "type": "accelerator",
        "source": "manual",
        "status": "submitted",
        "probability": 60,
        "days_ahead": 5,
        "tags": ["program"],
    },
]

def run(user_email: str = 'test@example.com'):
    db: Session = SessionLocal()
    try:
        user = db.query(User).filter(User.email == user_email).first()
        if not user:
            print(f"User {user_email} not found")
            return
        existing = db.query(Opportunity).filter(Opportunity.user_id == user.id).count()
        if existing > 0:
            print("Opportunities already seeded")
            return
        for rec in SAMPLE:
            opp = Opportunity(
                id=str(uuid4()),
                user_id=user.id,
                name=rec['name'],
                type=rec['type'],
                source=rec['source'],
                deadline=datetime.utcnow() + timedelta(days=rec['days_ahead']),
                status=rec['status'],
                probability=rec['probability'],
                owner='Founder',
                notes='',
                tags=rec['tags'],
            )
            db.add(opp)
        db.commit()
        print("Seeded sample opportunities")
    finally:
        db.close()

if __name__ == '__main__':
    run()
