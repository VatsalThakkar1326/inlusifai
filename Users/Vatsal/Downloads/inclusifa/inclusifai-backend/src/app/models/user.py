from sqlalchemy import Column, String, Text, Boolean, DateTime, Enum, JSON, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import UUID
import uuid
from .database import Base

class User(Base):
    __tablename__ = 'profiles'

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email = Column(String, unique=True, nullable=False)
    name = Column(String, nullable=False)
    role = Column(Enum('admin', 'user', 'viewer', 'collaborator', name='user_role'), default='user')
    avatar_url = Column(String)
    bio = Column(Text)
    organization = Column(String)
    job_title = Column(String)
    location = Column(String)
    timezone = Column(String, default='UTC')
    preferences = Column(JSON, default={})
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, nullable=False)
    updated_at = Column(DateTime, nullable=False)