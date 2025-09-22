from sqlalchemy import Column, Integer, String, Enum, ForeignKey, Text
from sqlalchemy.orm import relationship, Mapped, mapped_column
from .db.session import Base
import enum

class ProjectStatus(str, enum.Enum):
    on_track = "on_track"
    at_risk = "at_risk"
    off_track = "off_track"

class Pod(Base):
    __tablename__ = "pods"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    slug: Mapped[str] = mapped_column(String(50), unique=True, index=True)
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    description: Mapped[str | None] = mapped_column(Text)

    projects: Mapped[list["Project"]] = relationship("Project", back_populates="pod", cascade="all, delete-orphan")
    team: Mapped[list["TeamMember"]] = relationship("TeamMember", back_populates="pod", cascade="all, delete-orphan")
    impediments: Mapped[list["Impediment"]] = relationship("Impediment", back_populates="pod", cascade="all, delete-orphan")
    links: Mapped[list["UsefulLink"]] = relationship("UsefulLink", back_populates="pod", cascade="all, delete-orphan")
    wins: Mapped[list["PodWin"]] = relationship("PodWin", back_populates="pod", cascade="all, delete-orphan")

class Project(Base):
    __tablename__ = "projects"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    pod_id: Mapped[int] = mapped_column(ForeignKey("pods.id", ondelete="CASCADE"), index=True)
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    status: Mapped[ProjectStatus] = mapped_column(Enum(ProjectStatus), default=ProjectStatus.on_track)
    owner: Mapped[str] = mapped_column(String(100), nullable=False)
    budget_used_pct: Mapped[int | None] = mapped_column(Integer)
    progress_pct: Mapped[int | None] = mapped_column(Integer)

    pod: Mapped[Pod] = relationship("Pod", back_populates="projects")

class TeamMember(Base):
    __tablename__ = "team_members"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    pod_id: Mapped[int] = mapped_column(ForeignKey("pods.id", ondelete="CASCADE"), index=True)
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    role: Mapped[str] = mapped_column(String(50), nullable=False)
    avatar_url: Mapped[str | None] = mapped_column(String(255))

    pod: Mapped[Pod] = relationship("Pod", back_populates="team")

class Impediment(Base):
    __tablename__ = "impediments"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    pod_id: Mapped[int] = mapped_column(ForeignKey("pods.id", ondelete="CASCADE"), index=True)
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    description: Mapped[str | None] = mapped_column(Text)
    severity: Mapped[str] = mapped_column(String(10), default="medium")  # low | medium | high

    pod: Mapped[Pod] = relationship("Pod", back_populates="impediments")

class UsefulLink(Base):
    __tablename__ = "useful_links"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    pod_id: Mapped[int] = mapped_column(ForeignKey("pods.id", ondelete="CASCADE"), index=True)
    label: Mapped[str] = mapped_column(String(100), nullable=False)
    url: Mapped[str] = mapped_column(String(500), nullable=False)

    pod: Mapped[Pod] = relationship("Pod", back_populates="links")

class PodWin(Base):
    __tablename__ = "pod_wins"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    pod_id: Mapped[int] = mapped_column(ForeignKey("pods.id", ondelete="CASCADE"), index=True)
    text: Mapped[str] = mapped_column(String(300), nullable=False)

    pod: Mapped[Pod] = relationship("Pod", back_populates="wins")
