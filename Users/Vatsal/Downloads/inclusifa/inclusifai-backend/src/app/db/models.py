from sqlalchemy import Column, String, Boolean, DateTime, Integer, Text, ForeignKey
from sqlalchemy.dialects.sqlite import JSON as SQLiteJSON
from sqlalchemy.ext.declarative import declarative_base
import datetime

Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    id = Column(String, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow)

class RevokedToken(Base):
    __tablename__ = "revoked_tokens"
    jti = Column(String, primary_key=True, index=True)
    revoked_at = Column(DateTime, default=datetime.datetime.utcnow)

class Opportunity(Base):
    __tablename__ = "opportunities"
    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey('users.id'), nullable=False, index=True)
    name = Column(String, nullable=False)
    type = Column(String, nullable=False)  # grant | vc | accelerator | angel | debt
    source = Column(String, default='manual')
    deadline = Column(DateTime, nullable=True)
    status = Column(String, default='saved')  # saved | in-progress | submitted | won | rejected
    probability = Column(Integer, default=0)
    owner = Column(String, nullable=True)
    notes = Column(Text, default='')
    tags = Column(SQLiteJSON, default=list)  # store as JSON array
    submission_link = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)
