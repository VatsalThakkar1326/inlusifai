from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from src.app.api.v1 import auth
from src.app.api.v1 import opportunities
from src.app.core.config import DATABASE_URL

app = FastAPI()

# CORS configuration - allow frontend dev server
origins = [
	"http://localhost:5173",
	"http://127.0.0.1:5173",
	"*"  # Temporarily allow all origins for debugging
]

app.add_middleware(
	CORSMiddleware,
	allow_origins=origins,
	allow_credentials=False,  # Set to False when using "*" in origins
	allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
	allow_headers=["Accept", "Accept-Language", "Content-Language", "Content-Type", "Authorization"],
)
app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
app.include_router(opportunities.router, prefix="/api/v1/opportunities", tags=["opportunities"])

@app.on_event("startup")
def _startup_log():
	print(f"[Startup] FastAPI running with DATABASE_URL={DATABASE_URL}")