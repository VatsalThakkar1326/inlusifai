import sqlite3
import os

SCHEMA_FILE = os.path.join(os.path.dirname(__file__), 'inclusifa_schema.sqlite.sql')
DB_FILE = os.path.join(os.path.dirname(__file__), 'inclusifa.db')

def run_schema():
    with open(SCHEMA_FILE, 'r', encoding='utf-8') as f:
        schema_sql = f.read()
    # Split on semicolons, but keep them for multi-statement compatibility
    statements = [s.strip() + ';' for s in schema_sql.split(';') if s.strip()]
    conn = sqlite3.connect(DB_FILE)
    try:
        cur = conn.cursor()
        for stmt in statements:
            try:
                cur.execute(stmt)
            except sqlite3.OperationalError as e:
                # Ignore errors for already existing tables/indexes
                if 'already exists' not in str(e):
                    print(f"Error executing: {stmt}\n{e}")
        conn.commit()
        print('Database schema created successfully.')
    finally:
        conn.close()

if __name__ == '__main__':
    run_schema()
