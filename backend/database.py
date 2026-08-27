import os
from datetime import datetime
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from models import (
    Base, MemberModel, AuditLogModel, DonorModel, DonationModel,
    ExpenseModel, EventModel, SponsorModel, DailyClosingModel
)

DATA_DIR = os.getenv("DATA_DIR")
DATABASE_URL = os.getenv("DATABASE_URL")

if DATABASE_URL:
    if DATABASE_URL.startswith("postgres://"):
        DATABASE_URL = DATABASE_URL.replace("postgres://", "postgresql://", 1)
    connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}
    engine = create_engine(DATABASE_URL, connect_args=connect_args)
else:
    if DATA_DIR:
        os.makedirs(DATA_DIR, exist_ok=True)
        db_path = os.path.join(DATA_DIR, "mandal.db")
    else:
        db_path = os.path.join(os.path.dirname(__file__), "mandal.db")
    SQLALCHEMY_DATABASE_URL = f"sqlite:///{db_path}"
    engine = create_engine(
        SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
    )

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

INITIAL_MEMBERS_DATA = [
    { "id": 'm-1', "name": 'श्री अविनाश शिंदे', "phone": '9822012345', "role": 'President', "joiningDate": '2021-01-15', "status": 'Active', "totalCollected": 0.0 },
    { "id": 'm-2', "name": 'श्री सुशीलकुमार शितोळे', "phone": '9822023456', "role": 'Vice President', "joiningDate": '2021-01-15', "status": 'Active', "totalCollected": 0.0 },
    { "id": 'm-3', "name": 'श्री महेश शितोळे', "phone": '9822034567', "role": 'Secretary', "joiningDate": '2022-03-10', "status": 'Active', "totalCollected": 0.0 },
    { "id": 'm-4', "name": 'श्री प्रथमेश बामणे', "phone": '9822045678', "role": 'Treasurer', "joiningDate": '2021-01-15', "status": 'Active', "totalCollected": 0.0 },
    { "id": 'm-5', "name": 'प्रशांत शितोळे', "phone": '9822056789', "role": 'Volunteer', "joiningDate": '2023-06-01', "status": 'Active', "totalCollected": 0.0 },
    { "id": 'm-it', "name": 'प्रतिक बामणे', "phone": '9822067890', "role": 'IT Admin', "joiningDate": '2021-01-15', "status": 'Active', "totalCollected": 0.0 }
]

def init_db():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        if db.query(MemberModel).count() == 0:
            for member_data in INITIAL_MEMBERS_DATA:
                m = MemberModel(**member_data)
                db.add(m)
            
            initial_audit = AuditLogModel(
                id=f"log-{int(datetime.now().timestamp() * 1000)}",
                action="SYSTEM_INIT",
                performedBy="प्रणाली प्रशासक",
                timestamp=datetime.now().isoformat(),
                details="पार्वती गणेश मंडळ विटा - Python & SQLite डेटाबेस यशस्वीरित्या जोडला गेला."
            )
            db.add(initial_audit)
            db.commit()
    finally:
        db.close()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
