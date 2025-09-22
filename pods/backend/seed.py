from app.db.session import SessionLocal, engine, Base
from app import models


def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Clear existing
    db.query(models.PodWin).delete()
    db.query(models.UsefulLink).delete()
    db.query(models.Impediment).delete()
    db.query(models.TeamMember).delete()
    db.query(models.Project).delete()
    db.query(models.Pod).delete()

    # Pod A
    pod_a = models.Pod(slug="pod-a", name="Pod A", description="Checkout & Payments")
    db.add(pod_a)
    db.flush()

    db.add_all([
        models.PodWin(pod_id=pod_a.id, text="Launched 1-click checkout"),
        models.PodWin(pod_id=pod_a.id, text="Reduced payment failures by 12%"),
    ])

    db.add_all([
        models.Project(pod_id=pod_a.id, name="Checkout revamp", status=models.ProjectStatus.on_track, owner="Ava", progress_pct=72, budget_used_pct=61),
        models.Project(pod_id=pod_a.id, name="Payment retries", status=models.ProjectStatus.at_risk, owner="Noah", progress_pct=48, budget_used_pct=55),
    ])

    db.add_all([
        models.TeamMember(pod_id=pod_a.id, name="Ava Patel", role="PM"),
        models.TeamMember(pod_id=pod_a.id, name="Noah Kim", role="Tech Lead"),
        models.TeamMember(pod_id=pod_a.id, name="Liam Chen", role="Engineer"),
    ])

    db.add(models.Impediment(pod_id=pod_a.id, title="Vendor API rate limits", severity="medium"))

    db.add_all([
        models.UsefulLink(pod_id=pod_a.id, label="Figma", url="https://figma.com/file/xyz"),
        models.UsefulLink(pod_id=pod_a.id, label="Jira Board", url="https://jira.example.com/browse/CHECK"),
    ])

    # Pod B
    pod_b = models.Pod(slug="pod-b", name="Pod B", description="Onboarding")
    db.add(pod_b)
    db.flush()

    db.add(models.PodWin(pod_id=pod_b.id, text="Improved activation +8%"))

    db.add(models.Project(pod_id=pod_b.id, name="Signup flow", status=models.ProjectStatus.on_track, owner="Mia", progress_pct=64, budget_used_pct=40))

    db.add_all([
        models.TeamMember(pod_id=pod_b.id, name="Mia Lopez", role="PM"),
        models.TeamMember(pod_id=pod_b.id, name="Ethan Park", role="Engineer"),
    ])

    db.add(models.UsefulLink(pod_id=pod_b.id, label="Confluence", url="https://confluence.example.com/onboarding"))

    db.commit()
    db.close()


if __name__ == "__main__":
    seed()
