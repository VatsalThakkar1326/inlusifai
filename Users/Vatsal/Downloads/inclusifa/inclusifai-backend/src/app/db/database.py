from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from src.app.core.config import DATABASE_URL
from src.app.db.models import Base
from sqlalchemy import text

engine = create_engine(
	DATABASE_URL,
	connect_args={"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def _ensure_schema():
	# Patch enum columns to plain strings if any are still Python objects (from old DB)
	try:
		with engine.begin() as conn:
			res = conn.execute(text("SELECT id, type, status FROM opportunities"))
			for row in res.fetchall():
				id_, type_, status_ = row
				# If value is not a string, convert to string
				if not isinstance(type_, str) or not isinstance(status_, str):
					# Defensive: convert using str() and update
					conn.execute(text("UPDATE opportunities SET type = :type, status = :status WHERE id = :id"), {
						"type": str(type_.value) if hasattr(type_, 'value') else str(type_),
						"status": str(status_.value) if hasattr(status_, 'value') else str(status_),
						"id": id_
					})
					print(f"[DB MIGRATION] Patched enum row id={id_}")
	except Exception as e:
		print(f"[DB MIGRATION WARNING] Could not patch enum columns: {e}")

	"""Create tables and perform simple additive migrations for development.

	This is NOT a replacement for Alembic, but lets us evolve early schema safely.
	"""
	Base.metadata.create_all(bind=engine)
	with engine.begin() as conn:
		# Check opportunities columns
		res = conn.execute(text("PRAGMA table_info(opportunities)"))
		cols = {row[1] for row in res.fetchall()}
		add_cols = []
		if 'owner' not in cols:
			add_cols.append("ALTER TABLE opportunities ADD COLUMN owner VARCHAR")
		if 'urgency' not in cols:
			add_cols.append("ALTER TABLE opportunities ADD COLUMN urgency VARCHAR DEFAULT '>7d'")
		if 'tags' not in cols:
			add_cols.append("ALTER TABLE opportunities ADD COLUMN tags JSON")
		if 'submission_link' not in cols:
			add_cols.append("ALTER TABLE opportunities ADD COLUMN submission_link VARCHAR")
		for stmt in add_cols:
			try:
				conn.execute(text(stmt))
				print(f"[DB MIGRATION] Executed: {stmt}")
			except Exception as e:
				print(f"[DB MIGRATION WARNING] {stmt} failed: {e}")

try:
	_ensure_schema()
except Exception as e:
	print(f"[DB INIT WARNING] Could not ensure schema: {e}")

