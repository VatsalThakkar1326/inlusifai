# FastAPI backend structure for inclusifa

inclusifai-backend/
└── src/
    └── app/
        ├── main.py            # FastAPI app entrypoint
        ├── core/
        │   ├── config.py      # Settings, environment variables
        │   └── security.py   # Password hashing, JWT utils
        ├── db/
        │   ├── database.py    # DB connection/session
        │   └── models.py      # SQLAlchemy models
        ├── schemas/
        │   └── user.py        # Pydantic schemas for user/auth
        ├── api/
        │   ├── __init__.py
        │   └── v1/
        │       ├── __init__.py
        │       └── auth.py    # Auth routes (login)
        └── utils/
            └── __init__.py

# requirements.txt should include fastapi, uvicorn, sqlalchemy, passlib[bcrypt], pydantic, python-dotenv, and sqlite3 (builtin)
