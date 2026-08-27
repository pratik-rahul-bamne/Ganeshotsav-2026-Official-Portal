import sys
import os
import time
from datetime import datetime
from typing import List, Optional

from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

# Add current dir to path to ensure modules load cleanly
sys.path.append(os.path.dirname(__file__))

from database import init_db, get_db, INITIAL_MEMBERS_DATA, SessionLocal
from models import (
    DonorModel, DonationModel, ExpenseModel, EventModel,
    SponsorModel, MemberModel, DailyClosingModel, AuditLogModel
)
from schemas import (
    AppStateResponse, DonationSchema, DonationCreateSchema,
    DonorSchema, ExpenseSchema, ExpenseCreateSchema,
    EventSchema, EventCreateSchema, SponsorSchema, SponsorCreateSchema,
    MemberSchema, MemberCreateSchema, DailyClosingRecordSchema,
    DailyCloseRequestSchema, AuditLogSchema
)

from contextlib import asynccontextmanager
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield

app = FastAPI(
    title="Online Mandal Management API",
    description="Python FastAPI backend with SQLite DB for Online Mandal Management System",
    version="1.0.0",
    lifespan=lifespan
)

# Enable CORS for React JS frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def log_audit_event(db: Session, action: str, performed_by: str, details: str):
    log_entry = AuditLogModel(
        id=f"log-{int(time.time() * 1000)}",
        action=action,
        performedBy=performed_by,
        timestamp=datetime.now().isoformat(),
        details=details
    )
    db.add(log_entry)

@app.get("/api/health")
def health_check():
    return {"status": "ok", "backend": "Python FastAPI", "database": "SQLite", "timestamp": datetime.now().isoformat()}

@app.get("/api/state", response_model=AppStateResponse)
def get_app_state(db: Session = Depends(get_db)):
    donations = db.query(DonationModel).all()
    donors = db.query(DonorModel).all()
    expenses = db.query(ExpenseModel).all()
    events = db.query(EventModel).all()
    sponsors = db.query(SponsorModel).all()
    members = db.query(MemberModel).all()
    daily_closings = db.query(DailyClosingModel).all()
    audit_logs = db.query(AuditLogModel).order_by(AuditLogModel.timestamp.desc()).all()

    # Recalculate daily closings if missing for active donation dates
    return AppStateResponse(
        donations=donations,
        donors=donors,
        expenses=expenses,
        events=events,
        sponsors=sponsors,
        members=members,
        dailyClosings=daily_closings,
        auditLogs=audit_logs
    )

@app.get("/api/donations", response_model=List[DonationSchema])
def get_donations(db: Session = Depends(get_db)):
    return db.query(DonationModel).all()

@app.get("/api/verify/{receipt_no}", response_model=DonationSchema)
def verify_receipt(receipt_no: str, db: Session = Depends(get_db)):
    donation = db.query(DonationModel).filter(DonationModel.receiptNo.ilike(receipt_no.strip())).first()
    if not donation:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Receipt not found in Mandal ledger")
    return donation

@app.post("/api/donations", response_model=DonationSchema)
def create_donation(data: DonationCreateSchema, db: Session = Depends(get_db)):
    # 1. Receipt No Generation
    year_prefix = data.date.split("-")[0] if "-" in data.date else "2026"
    existing_count = db.query(DonationModel).count()
    next_num = existing_count + 1
    receipt_no = f"PGM-{year_prefix}-{str(next_num).zfill(5)}"

    # 2. Donor lookup or creation
    donor = db.query(DonorModel).filter(
        (DonorModel.phone == data.phone) | (DonorModel.name.ilike(data.donorName))
    ).first()

    if donor:
        donor.totalDonations += data.amount
        donor.donationCount += 1
        donor.lastDonationAmount = data.amount
        donor.lastDonationDate = data.date
    else:
        donor = DonorModel(
            id=f"d-{int(time.time() * 1000)}",
            name=data.donorName,
            phone=data.phone,
            address=data.address if data.address else "Vita",
            totalDonations=data.amount,
            donationCount=1,
            lastDonationAmount=data.amount,
            lastDonationDate=data.date
        )
        db.add(donor)
    
    db.flush()

    # 3. Create Donation
    new_donation = DonationModel(
        id=f"don-{int(time.time() * 1000)}",
        receiptNo=receipt_no,
        donorId=donor.id,
        donorName=data.donorName,
        phone=data.phone,
        address=data.address,
        amount=data.amount,
        paymentMethod=data.paymentMethod,
        transactionId=data.transactionId,
        purpose=data.purpose,
        collectedBy=data.collectedBy,
        date=data.date,
        remarks=data.remarks
    )
    db.add(new_donation)

    # 4. Update member collection if matches
    members = db.query(MemberModel).all()
    for m in members:
        if data.collectedBy.lower() in m.name.lower():
            m.totalCollected = (m.totalCollected or 0.0) + data.amount

    # 5. Update or create DailyClosing record
    daily_record = db.query(DailyClosingModel).filter(DailyClosingModel.date == data.date).first()
    cash_add = data.amount if data.paymentMethod == "Cash" else 0.0
    upi_add = data.amount if data.paymentMethod == "UPI" else 0.0
    bank_add = data.amount if data.paymentMethod in ["Bank", "Cheque"] else 0.0

    if daily_record:
        if not daily_record.isClosed:
            daily_record.cashCollection += cash_add
            daily_record.upiCollection += upi_add
            daily_record.bankCollection += bank_add
            daily_record.totalCollection += data.amount
    else:
        daily_record = DailyClosingModel(
            id=f"close-{int(time.time() * 1000)}",
            date=data.date,
            cashCollection=cash_add,
            upiCollection=upi_add,
            bankCollection=bank_add,
            totalCollection=data.amount,
            closedBy="Pending Closing",
            isClosed=False
        )
        db.add(daily_record)

    log_audit_event(
        db,
        "ADD_DONATION",
        data.collectedBy,
        f"Created receipt {receipt_no} for ₹{data.amount:,.2f} (Donor: {data.donorName})"
    )

    db.commit()
    db.refresh(new_donation)
    return new_donation

@app.get("/api/donors", response_model=List[DonorSchema])
def get_donors(db: Session = Depends(get_db)):
    return db.query(DonorModel).all()

@app.get("/api/expenses", response_model=List[ExpenseSchema])
def get_expenses(db: Session = Depends(get_db)):
    return db.query(ExpenseModel).all()

@app.post("/api/expenses", response_model=ExpenseSchema)
def create_expense(data: ExpenseCreateSchema, db: Session = Depends(get_db)):
    new_expense = ExpenseModel(
        id=f"exp-{int(time.time() * 1000)}",
        category=data.category,
        vendor=data.vendor,
        description=data.description,
        amount=data.amount,
        paymentMethod=data.paymentMethod,
        paidBy=data.paidBy,
        date=data.date,
        billNo=data.billNo,
        billUrl=data.billUrl,
        billType=data.billType,
        eventId=data.eventId
    )
    db.add(new_expense)

    log_audit_event(
        db,
        "ADD_EXPENSE",
        data.paidBy,
        f"Added expense ₹{data.amount:,.2f} for {data.category} (Vendor: {data.vendor})"
    )

    db.commit()
    db.refresh(new_expense)
    return new_expense

@app.get("/api/events", response_model=List[EventSchema])
def get_events(db: Session = Depends(get_db)):
    return db.query(EventModel).all()

@app.post("/api/events", response_model=EventSchema)
def create_event(data: EventCreateSchema, db: Session = Depends(get_db)):
    new_event = EventModel(
        id=f"ev-{int(time.time() * 1000)}",
        name=data.name,
        date=data.date,
        time=data.time,
        location=data.location,
        status=data.status,
        description=data.description,
        budgetCategoryAllocations=[b.dict() for b in data.budgetCategoryAllocations]
    )
    db.add(new_event)

    log_audit_event(
        db,
        "ADD_EVENT",
        "Admin",
        f"Created event: {data.name}"
    )

    db.commit()
    db.refresh(new_event)
    return new_event

@app.get("/api/sponsors", response_model=List[SponsorSchema])
def get_sponsors(db: Session = Depends(get_db)):
    return db.query(SponsorModel).all()

@app.post("/api/sponsors", response_model=SponsorSchema)
def create_sponsor(data: SponsorCreateSchema, db: Session = Depends(get_db)):
    new_sponsor = SponsorModel(
        id=f"sp-{int(time.time() * 1000)}",
        businessName=data.businessName,
        contactPerson=data.contactPerson,
        phone=data.phone,
        category=data.category,
        amount=data.amount,
        status=data.status,
        paidAmount=data.paidAmount,
        benefits=data.benefits,
        agreementStatus=data.agreementStatus
    )
    db.add(new_sponsor)

    log_audit_event(
        db,
        "ADD_SPONSOR",
        "Admin",
        f"Added sponsor {data.businessName} (Category: {data.category}, ₹{data.amount})"
    )

    db.commit()
    db.refresh(new_sponsor)
    return new_sponsor

@app.get("/api/members", response_model=List[MemberSchema])
def get_members(db: Session = Depends(get_db)):
    return db.query(MemberModel).all()

@app.post("/api/members", response_model=MemberSchema)
def create_member(data: MemberCreateSchema, db: Session = Depends(get_db)):
    new_member = MemberModel(
        id=f"m-{int(time.time() * 1000)}",
        name=data.name,
        phone=data.phone,
        role=data.role,
        joiningDate=data.joiningDate,
        status=data.status,
        totalCollected=data.totalCollected or 0.0
    )
    db.add(new_member)

    log_audit_event(
        db,
        "ADD_MEMBER",
        "Admin",
        f"Registered new member {data.name} as {data.role}"
    )

    db.commit()
    db.refresh(new_member)
    return new_member

@app.get("/api/daily-closings", response_model=List[DailyClosingRecordSchema])
def get_daily_closings(db: Session = Depends(get_db)):
    return db.query(DailyClosingModel).all()

@app.post("/api/daily-closings/{record_id}/close", response_model=DailyClosingRecordSchema)
def close_daily_record(record_id: str, data: DailyCloseRequestSchema, db: Session = Depends(get_db)):
    record = db.query(DailyClosingModel).filter(DailyClosingModel.id == record_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="Daily closing record not found")
    
    record.isClosed = True
    record.closedBy = data.closedBy
    record.closedAt = datetime.now().isoformat()
    if data.notes:
        record.notes = data.notes

    log_audit_event(
        db,
        "CLOSE_DAILY_RECORD",
        data.closedBy,
        f"Daily collection record for date {record.date} closed & locked by {data.closedBy}"
    )

    db.commit()
    db.refresh(record)
    return record

@app.get("/api/audit-logs", response_model=List[AuditLogSchema])
def get_audit_logs(db: Session = Depends(get_db)):
    return db.query(AuditLogModel).order_by(AuditLogModel.timestamp.desc()).all()

@app.post("/api/reset-data")
def reset_all_data(db: Session = Depends(get_db)):
    db.query(DonationModel).delete()
    db.query(DonorModel).delete()
    db.query(ExpenseModel).delete()
    db.query(EventModel).delete()
    db.query(SponsorModel).delete()
    db.query(DailyClosingModel).delete()
    db.query(AuditLogModel).delete()
    db.query(MemberModel).delete()

    for m_data in INITIAL_MEMBERS_DATA:
        m = MemberModel(**m_data)
        db.add(m)
    
    log_audit_event(
        db,
        "SYSTEM_CLEARED",
        "प्रणाली प्रशासक",
        "पार्वती गणेश मंडळ विटा - Python SQLite डेटाबेसमधील सर्व नोंदी रीसेट केल्या."
    )

    db.commit()
    return {"message": "All data reset successfully."}

# Mount React build artifacts if dist folder exists for production single-server deployment
DIST_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "dist"))
if os.path.exists(DIST_DIR):
    assets_dir = os.path.join(DIST_DIR, "assets")
    if os.path.exists(assets_dir):
        app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

    @app.get("/")
    async def serve_root():
        index_file = os.path.join(DIST_DIR, "index.html")
        if os.path.exists(index_file):
            return FileResponse(index_file)
        return {"status": "Frontend not built yet. Run 'npm run build'."}

    @app.get("/{full_path:path}")
    async def serve_react_app(full_path: str):
        # Ignore API endpoints
        if full_path.startswith("api/") or full_path == "api":
            raise HTTPException(status_code=404, detail="API endpoint not found")
        file_path = os.path.join(DIST_DIR, full_path)
        if os.path.exists(file_path) and os.path.isfile(file_path):
            return FileResponse(file_path)
        index_file = os.path.join(DIST_DIR, "index.html")
        if os.path.exists(index_file):
            return FileResponse(index_file)
        raise HTTPException(status_code=404, detail="Resource not found")

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    host = os.getenv("HOST", "0.0.0.0")
    is_dev = os.getenv("DEBUG", "false").lower() == "true"
    uvicorn.run("main:app", host=host, port=port, reload=is_dev)
