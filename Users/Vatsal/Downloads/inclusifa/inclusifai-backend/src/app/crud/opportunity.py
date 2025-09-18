from typing import List, Optional, Tuple
from uuid import uuid4
from datetime import datetime, timedelta
from sqlalchemy.orm import Session
from sqlalchemy import or_, and_
from src.app.db.models import Opportunity
from src.app.schemas.opportunity import OpportunityCreate, OpportunityUpdate

# Helpers

def _apply_filters(query, search: Optional[str], status: Optional[List[str]], types: Optional[List[str]]):
    if search:
        like = f"%{search.lower()}%"
        query = query.filter(Opportunity.name.ilike(like))
    if status:
        query = query.filter(Opportunity.status.in_(status))
    if types:
        query = query.filter(Opportunity.type.in_(types))
    return query

def list_opportunities(db: Session, user_id: str, *, search: str = None, status: List[str] = None, types: List[str] = None, offset: int = 0, limit: int = 100) -> Tuple[int, List[Opportunity]]:
    q = db.query(Opportunity).filter(Opportunity.user_id == user_id)
    q = _apply_filters(q, search, status, types)
    total = q.count()
    items = q.order_by(Opportunity.updated_at.desc()).offset(offset).limit(limit).all()
    return total, items

def get_opportunity(db: Session, user_id: str, opp_id: str) -> Optional[Opportunity]:
    return db.query(Opportunity).filter(Opportunity.user_id == user_id, Opportunity.id == opp_id).first()

def create_opportunity(db: Session, user_id: str, data: OpportunityCreate) -> Opportunity:
    opp = Opportunity(
        id=str(uuid4()),
        user_id=user_id,
        name=data.name,
        type=data.type,
        source=data.source,
        deadline=data.deadline,
        status=data.status,
        probability=data.probability or 0,
        owner=data.owner,
        notes=data.notes or '',
        tags=data.tags or [],
        submission_link=data.submission_link,
    )
    db.add(opp)
    db.commit()
    db.refresh(opp)
    return opp

def update_opportunity(db: Session, user_id: str, opp: Opportunity, data: OpportunityUpdate) -> Opportunity:
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(opp, field, value)
    opp.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(opp)
    return opp

def delete_opportunity(db: Session, user_id: str, opp: Opportunity):
    db.delete(opp)
    db.commit()


def get_stats(db: Session, user_id: str):
    base = db.query(Opportunity).filter(Opportunity.user_id == user_id)
    by_status = {}
    for st in ['saved', 'in-progress', 'submitted', 'won', 'rejected']:
        by_status[st] = base.filter(Opportunity.status == st).count()
    upcoming = base.filter(Opportunity.deadline != None, Opportunity.deadline >= datetime.utcnow()).order_by(Opportunity.deadline.asc()).limit(5).all()
    return by_status, upcoming
