from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

class UserCreate(BaseModel):
    email: EmailStr
    name: str
    password: str

class UserInDB(UserCreate):
    id: int
    role: str
    created_at: datetime
    updated_at: datetime

class User(BaseModel):
    id: int
    email: EmailStr
    name: str
    role: str
    created_at: datetime
    updated_at: datetime

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    id: int
    email: EmailStr
    role: str

class Login(BaseModel):
    email: EmailStr
    password: str

class ChangePassword(BaseModel):
    old_password: str
    new_password: str

class ResetPassword(BaseModel):
    email: EmailStr
    new_password: str
    confirm_password: str