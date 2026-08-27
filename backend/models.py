from sqlalchemy import Column, String, Float, Integer, Boolean, Text, JSON
from sqlalchemy.orm import declarative_base

Base = declarative_base()

class DonorModel(Base):
    __tablename__ = "donors"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    address = Column(String, nullable=False, default="Vita")
    totalDonations = Column(Float, default=0.0)
    donationCount = Column(Integer, default=0)
    lastDonationAmount = Column(Float, default=0.0)
    lastDonationDate = Column(String, nullable=False)

class DonationModel(Base):
    __tablename__ = "donations"

    id = Column(String, primary_key=True, index=True)
    receiptNo = Column(String, nullable=False, unique=True, index=True)
    donorId = Column(String, nullable=False)
    donorName = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    address = Column(String, nullable=False)
    amount = Column(Float, nullable=False)
    paymentMethod = Column(String, nullable=False)
    transactionId = Column(String, nullable=True)
    purpose = Column(String, nullable=False)
    collectedBy = Column(String, nullable=False)
    date = Column(String, nullable=False)
    remarks = Column(String, nullable=True)

class ExpenseModel(Base):
    __tablename__ = "expenses"

    id = Column(String, primary_key=True, index=True)
    category = Column(String, nullable=False)
    vendor = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    amount = Column(Float, nullable=False)
    paymentMethod = Column(String, nullable=False)
    paidBy = Column(String, nullable=False)
    date = Column(String, nullable=False)
    billNo = Column(String, nullable=True)
    billUrl = Column(Text, nullable=True)
    billType = Column(String, nullable=True)
    eventId = Column(String, nullable=True)

class EventModel(Base):
    __tablename__ = "events"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    date = Column(String, nullable=False)
    time = Column(String, nullable=False)
    location = Column(String, nullable=False)
    status = Column(String, nullable=False, default="Upcoming")
    description = Column(Text, nullable=False)
    budgetCategoryAllocations = Column(JSON, nullable=False, default=list)

class SponsorModel(Base):
    __tablename__ = "sponsors"

    id = Column(String, primary_key=True, index=True)
    businessName = Column(String, nullable=False)
    contactPerson = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    category = Column(String, nullable=False)
    amount = Column(Float, nullable=False)
    status = Column(String, nullable=False, default="Pending")
    paidAmount = Column(Float, default=0.0)
    benefits = Column(Text, nullable=False, default="")
    agreementStatus = Column(String, nullable=False, default="Agreed")

class MemberModel(Base):
    __tablename__ = "members"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    role = Column(String, nullable=False)
    joiningDate = Column(String, nullable=False)
    status = Column(String, nullable=False, default="Active")
    totalCollected = Column(Float, default=0.0)

class DailyClosingModel(Base):
    __tablename__ = "daily_closings"

    id = Column(String, primary_key=True, index=True)
    date = Column(String, nullable=False, index=True)
    cashCollection = Column(Float, default=0.0)
    upiCollection = Column(Float, default=0.0)
    bankCollection = Column(Float, default=0.0)
    totalCollection = Column(Float, default=0.0)
    closedBy = Column(String, nullable=False)
    isClosed = Column(Boolean, default=False)
    closedAt = Column(String, nullable=True)
    notes = Column(Text, nullable=True)

class AuditLogModel(Base):
    __tablename__ = "audit_logs"

    id = Column(String, primary_key=True, index=True)
    action = Column(String, nullable=False)
    performedBy = Column(String, nullable=False)
    timestamp = Column(String, nullable=False)
    details = Column(Text, nullable=False)
