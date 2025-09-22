from pydantic import BaseModel
from typing import List, Optional, Literal

class TeamMember(BaseModel):
    id: int
    name: str
    role: str
    avatarUrl: Optional[str] = None

    class Config:
        from_attributes = True
        populate_by_name = True
        fields = {"avatarUrl": "avatar_url"}

class Impediment(BaseModel):
    id: int
    title: str
    description: Optional[str] = None
    severity: Literal["low", "medium", "high"] = "medium"

    class Config:
        from_attributes = True

class UsefulLink(BaseModel):
    id: int
    label: str
    url: str

    class Config:
        from_attributes = True

class Project(BaseModel):
    id: int
    name: str
    status: Literal["on_track", "at_risk", "off_track"]
    owner: str
    budgetUsedPct: Optional[int] = None
    progressPct: Optional[int] = None

    class Config:
        from_attributes = True
        populate_by_name = True
        fields = {
            "budgetUsedPct": "budget_used_pct",
            "progressPct": "progress_pct",
        }

class Pod(BaseModel):
    id: str  # expose slug as id
    name: str
    description: Optional[str] = None
    majorWins: List[str] = []
    projects: List[Project] = []
    team: List[TeamMember] = []
    impediments: List[Impediment] = []
    links: List[UsefulLink] = []

    class Config:
        from_attributes = True
        populate_by_name = True
