import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

CORE_DIR = Path(__file__).resolve().parent
# Expected structure: project_root / inclusifai-backend / src / app / core / config.py
# parents: 0=core,1=app,2=src,3=inclusifai-backend,4=project_root
PROJECT_ROOT = CORE_DIR.parents[4] if len(CORE_DIR.parents) >= 5 else CORE_DIR.parents[-1]

# Prefer existing 'database' dir at project root; fallback to backend-local path
database_dir_candidates = [PROJECT_ROOT / 'database', CORE_DIR.parents[3] / 'database']
db_dir = None
for cand in database_dir_candidates:
	if cand.exists():
		db_dir = cand
		break
if db_dir is None:
	db_dir = database_dir_candidates[0]
	db_dir.mkdir(parents=True, exist_ok=True)

DEFAULT_DB_PATH = db_dir / 'inclusifa.db'

env_url = os.getenv('DATABASE_URL')
if env_url:
	DATABASE_URL = env_url
else:
	DATABASE_URL = f"sqlite:///{DEFAULT_DB_PATH.as_posix()}"

SECRET_KEY = os.getenv("SECRET_KEY", "supersecretkey")
