from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..db.session import get_db
from .. import models
from .. import schemas
from typing import List, Optional

router = APIRouter(prefix="/pods", tags=["pods"])


def pod_to_schema(pod: models.Pod) -> schemas.Pod:
    return schemas.Pod(
        id=pod.slug,
        name=pod.name,
        description=pod.description,
        majorWins=[w.text for w in pod.wins],
        projects=[
            schemas.Project(
                id=p.id,
                name=p.name,
                status=p.status.value if hasattr(p.status, "value") else p.status,
                owner=p.owner,
                budgetUsedPct=p.budget_used_pct,
                progressPct=p.progress_pct,
            )
            for p in pod.projects
        ],
        team=[
            schemas.TeamMember(
                id=t.id,
                name=t.name,
                role=t.role,
                avatarUrl=t.avatar_url,
            )
            for t in pod.team
        ],
        impediments=[
            schemas.Impediment(
                id=i.id,
                title=i.title,
                description=i.description,
                severity=i.severity,  # assume valid literal
            )
            for i in pod.impediments
        ],
        links=[
            schemas.UsefulLink(
                id=l.id,
                label=l.label,
                url=l.url,
            )
            for l in pod.links
        ],
    )


@router.get("/", response_model=List[schemas.Pod])
def list_pods(month: Optional[str] = None, week: Optional[str] = None, db: Session = Depends(get_db)):
    pods = db.query(models.Pod).all()
    # TODO: apply month/week filters if you store time-based data
    return [pod_to_schema(p) for p in pods]


@router.get("/{slug}", response_model=schemas.Pod)
def get_pod(slug: str, db: Session = Depends(get_db)):
    pod = db.query(models.Pod).filter(models.Pod.slug == slug).first()
    if not pod:
        raise HTTPException(status_code=404, detail="Pod not found")
    return pod_to_schema(pod)
