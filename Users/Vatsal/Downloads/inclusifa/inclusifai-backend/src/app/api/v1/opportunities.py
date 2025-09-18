from fastapi import APIRouter, Depends, HTTPException, Query
from typing import List, Optional
from sqlalchemy.orm import Session
from datetime import datetime
from src.app.db.database import SessionLocal
from src.app.db.models import Opportunity
from src.app.schemas.opportunity import OpportunityCreate, OpportunityUpdate, OpportunityOut, OpportunityList, OpportunityStats
from src.app.api.v1.auth import get_current_user
from src.app.crud.opportunity import list_opportunities, get_opportunity, create_opportunity, update_opportunity, delete_opportunity, get_stats

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Utility to compute urgency

def compute_urgency(deadline: Optional[datetime]):
    if not deadline:
        return '>7d'
    days = (deadline.date() - datetime.utcnow().date()).days
    if days <= 0:
        return 'today'
    if days <= 3:
        return '3d'
    if days <= 7:
        return '7d'
    return '>7d'

@router.get("/", response_model=List[OpportunityOut])
def list_view(
    search: Optional[str] = Query(None),
    status: Optional[str] = Query(None, description="Comma-separated statuses"),
    type: Optional[str] = Query(None, description="Comma-separated types"),
    offset: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    statuses = status.split(',') if status else None
    types = type.split(',') if type else None
    total, items = list_opportunities(db, current_user.id, search=search, status=statuses, types=types, offset=offset, limit=limit)
    out = []
    for it in items:
        data = OpportunityOut.model_validate(it)
        data.urgency = compute_urgency(it.deadline)
        out.append(data)
    return out

@router.post("/", response_model=OpportunityOut, status_code=201)
def create_view(payload: OpportunityCreate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    opp = create_opportunity(db, current_user.id, payload)
    out = OpportunityOut.model_validate(opp)
    out.urgency = compute_urgency(opp.deadline)
    return out

@router.get("/{opp_id}", response_model=OpportunityOut)
def get_view(opp_id: str, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    opp = get_opportunity(db, current_user.id, opp_id)
    if not opp:
        raise HTTPException(status_code=404, detail="Not found")
    out = OpportunityOut.model_validate(opp)
    out.urgency = compute_urgency(opp.deadline)
    return out

@router.put("/{opp_id}", response_model=OpportunityOut)
def update_view(opp_id: str, payload: OpportunityUpdate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    opp = get_opportunity(db, current_user.id, opp_id)
    if not opp:
        raise HTTPException(status_code=404, detail="Not found")
    opp = update_opportunity(db, current_user.id, opp, payload)
    out = OpportunityOut.model_validate(opp)
    out.urgency = compute_urgency(opp.deadline)
    return out

@router.delete("/{opp_id}", status_code=204)
def delete_view(opp_id: str, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    opp = get_opportunity(db, current_user.id, opp_id)
    if not opp:
        raise HTTPException(status_code=404, detail="Not found")
    delete_opportunity(db, current_user.id, opp)
    return None

@router.get("/stats/summary", response_model=OpportunityStats)
def stats_view(db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    by_status, upcoming = get_stats(db, current_user.id)
    out_items = []
    for it in upcoming:
        data = OpportunityOut.model_validate(it)
        data.urgency = compute_urgency(it.deadline)
        out_items.append(data)
    return OpportunityStats(by_status=by_status, upcoming_deadlines=out_items)
