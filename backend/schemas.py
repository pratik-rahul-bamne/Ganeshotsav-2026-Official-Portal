from pydantic import BaseModel
from typing import List, Optional

class DonorSchema(BaseModel):
    id: str
    name: str
    phone: str
    address: str
    totalDonations: float
    donationCount: int
    lastDonationAmount: float
    lastDonationDate: str

    class Config:
        from_attributes = True

class DonationCreateSchema(BaseModel):
    donorName: str
    phone: str
    address: str
    amount: float
    paymentMethod: str
    transactionId: Optional[str] = None
    purpose: str
    collectedBy: str
    date: str
    remarks: Optional[str] = None

class DonationSchema(DonationCreateSchema):
    id: str
    receiptNo: str
    donorId: str

    class Config:
        from_attributes = True

class ExpenseCreateSchema(BaseModel):
    category: str
    vendor: str
    description: str
    amount: float
    paymentMethod: str
    paidBy: str
    date: str
    billNo: Optional[str] = None
    billUrl: Optional[str] = None
    billType: Optional[str] = None
    eventId: Optional[str] = None

class ExpenseSchema(ExpenseCreateSchema):
    id: str

    class Config:
        from_attributes = True

class BudgetAllocationSchema(BaseModel):
    category: str
    budgetAmount: float

class EventCreateSchema(BaseModel):
    name: str
    date: str
    time: str
    location: str
    status: str = 'Upcoming'
    description: str
    budgetCategoryAllocations: List[BudgetAllocationSchema] = []

class EventSchema(EventCreateSchema):
    id: str

    class Config:
        from_attributes = True

class SponsorCreateSchema(BaseModel):
    businessName: str
    contactPerson: str
    phone: str
    category: str
    amount: float
    status: str = 'Pending'
    paidAmount: float = 0.0
    benefits: str = ''
    agreementStatus: str = 'Agreed'

class SponsorSchema(SponsorCreateSchema):
    id: str

    class Config:
        from_attributes = True

class MemberCreateSchema(BaseModel):
    name: str
    phone: str
    role: str
    joiningDate: str
    status: str = 'Active'
    totalCollected: Optional[float] = 0.0

class MemberSchema(MemberCreateSchema):
    id: str

    class Config:
        from_attributes = True

class DailyClosingRecordSchema(BaseModel):
    id: str
    date: str
    cashCollection: float
    upiCollection: float
    bankCollection: float
    totalCollection: float
    closedBy: str
    isClosed: bool
    closedAt: Optional[str] = None
    notes: Optional[str] = None

    class Config:
        from_attributes = True

class DailyCloseRequestSchema(BaseModel):
    closedBy: str
    notes: Optional[str] = None

class AuditLogSchema(BaseModel):
    id: str
    action: str
    performedBy: str
    timestamp: str
    details: str

    class Config:
        from_attributes = True

class AppStateResponse(BaseModel):
    donations: List[DonationSchema]
    donors: List[DonorSchema]
    expenses: List[ExpenseSchema]
    events: List[EventSchema]
    sponsors: List[SponsorSchema]
    members: List[MemberSchema]
    dailyClosings: List[DailyClosingRecordSchema]
    auditLogs: List[AuditLogSchema]
