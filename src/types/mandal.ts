export type UserRole = 'IT Admin' | 'President' | 'Vice President' | 'Treasurer' | 'Secretary' | 'Volunteer' | 'Viewer';

export interface UserCredential {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  password?: string;
  lastUpdated?: string;
  status: 'Active' | 'Locked' | 'Pending';
  managedBy?: string;
}

export type PaymentMethod = 'UPI' | 'Cash' | 'Bank' | 'Cheque';

export type ExpenseCategory = 
  | 'Decoration'
  | 'Sound System'
  | 'Lighting'
  | 'Stage'
  | 'Mandap'
  | 'Prasad'
  | 'Pooja Material'
  | 'Advertising'
  | 'Printing'
  | 'Cultural Programs'
  | 'Security'
  | 'Cleaning'
  | 'Transportation'
  | 'Miscellaneous';

export interface Donor {
  id: string;
  name: string;
  phone: string;
  address: string;
  totalDonations: number;
  donationCount: number;
  lastDonationAmount: number;
  lastDonationDate: string;
}

export interface Donation {
  id: string;
  receiptNo: string; // PGM-2026-XXXX
  donorId: string;
  donorName: string;
  phone: string;
  address: string;
  amount: number;
  paymentMethod: PaymentMethod;
  transactionId?: string;
  purpose: string;
  collectedBy: string;
  date: string;
  remarks?: string;
}

export interface Expense {
  id: string;
  category: ExpenseCategory;
  vendor: string;
  description: string;
  amount: number;
  paymentMethod: PaymentMethod;
  paidBy: string;
  date: string;
  billNo?: string;
  billUrl?: string; // Simulated attachment URL or base64 preview
  billType?: 'image' | 'pdf';
  eventId?: string;
}

export interface EventItem {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  status: 'Upcoming' | 'Ongoing' | 'Completed';
  description: string;
  budgetCategoryAllocations: Array<{
    category: ExpenseCategory;
    budgetAmount: number;
  }>;
}

export interface Sponsor {
  id: string;
  businessName: string;
  contactPerson: string;
  phone: string;
  category: 'Main Sponsor' | 'Title Sponsor' | 'Gold Sponsor' | 'Silver Sponsor' | 'Banner Sponsor';
  amount: number;
  status: 'Paid' | 'Pending' | 'Partial';
  paidAmount: number;
  benefits: string;
  agreementStatus: 'Agreed' | 'Pending' | 'Signed';
}

export interface Member {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  joiningDate: string;
  status: 'Active' | 'Inactive';
  totalCollected?: number;
}

export interface DailyClosingRecord {
  id: string;
  date: string;
  cashCollection: number;
  upiCollection: number;
  bankCollection: number;
  totalCollection: number;
  closedBy: string;
  isClosed: boolean;
  closedAt?: string;
  notes?: string;
}

export interface AuditLog {
  id: string;
  action: string;
  performedBy: string;
  timestamp: string;
  details: string;
}
