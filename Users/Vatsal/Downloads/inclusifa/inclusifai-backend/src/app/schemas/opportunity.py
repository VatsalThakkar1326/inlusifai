from typing import List, Optional
from datetime import datetime
from pydantic import BaseModel, field_validator

class OpportunityBase(BaseModel):
    name: str
    type: str
    source: Optional[str] = 'manual'
    deadline: Optional[datetime] = None
    status: Optional[str] = 'saved'
    probability: Optional[int] = 0
    owner: Optional[str] = None
    notes: Optional[str] = ''
    tags: Optional[List[str]] = []
    submission_link: Optional[str] = None

    @field_validator('probability')
    @classmethod
    def prob_range(cls, v):
        if v is not None and (v < 0 or v > 100):
            raise ValueError('probability must be between 0 and 100')
        return v

class OpportunityCreate(OpportunityBase):
    pass

class OpportunityUpdate(BaseModel):
    name: Optional[str] = None
    type: Optional[str] = None
    source: Optional[str] = None
    deadline: Optional[datetime] = None
    status: Optional[str] = None
    probability: Optional[int] = None
    owner: Optional[str] = None
    notes: Optional[str] = None
    tags: Optional[List[str]] = None
    submission_link: Optional[str] = None

class OpportunityOut(OpportunityBase):
    id: str
    created_at: datetime
    updated_at: datetime
    urgency: Optional[str] = None

    model_config = {"from_attributes": True}

class OpportunityList(BaseModel):
    total: int
    items: List[OpportunityOut]

class OpportunityStats(BaseModel):
    by_status: dict
    upcoming_deadlines: List[OpportunityOut]
