import { 
  Donation, Donor, Expense, EventItem, Sponsor, Member, 
  DailyClosingRecord, AuditLog 
} from '../types/mandal';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export const api = {
  // Health check
  async health(): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE_URL}/health`);
      return res.ok;
    } catch {
      return false;
    }
  },

  // Fetch full application state from Python backend
  async getAppState(): Promise<{
    donations: Donation[];
    donors: Donor[];
    expenses: Expense[];
    events: EventItem[];
    sponsors: Sponsor[];
    members: Member[];
    dailyClosings: DailyClosingRecord[];
    auditLogs: AuditLog[];
  } | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/state`);
      if (!res.ok) throw new Error('Failed to fetch state');
      return await res.json();
    } catch (err) {
      console.warn('Backend API offline or unreachable, falling back to local state', err);
      return null;
    }
  },

  // Add Donation
  async addDonation(data: Omit<Donation, 'id' | 'receiptNo' | 'donorId'>): Promise<Donation | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/donations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to add donation');
      return await res.json();
    } catch (err) {
      console.error('Error adding donation via API:', err);
      return null;
    }
  },

  // Add Expense
  async addExpense(data: Omit<Expense, 'id'>): Promise<Expense | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to add expense');
      return await res.json();
    } catch (err) {
      console.error('Error adding expense via API:', err);
      return null;
    }
  },

  // Add Event
  async addEvent(data: Omit<EventItem, 'id'>): Promise<EventItem | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to add event');
      return await res.json();
    } catch (err) {
      console.error('Error adding event via API:', err);
      return null;
    }
  },

  // Add Sponsor
  async addSponsor(data: Omit<Sponsor, 'id'>): Promise<Sponsor | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/sponsors`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to add sponsor');
      return await res.json();
    } catch (err) {
      console.error('Error adding sponsor via API:', err);
      return null;
    }
  },

  // Add Member
  async addMember(data: Omit<Member, 'id'>): Promise<Member | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/members`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to add member');
      return await res.json();
    } catch (err) {
      console.error('Error adding member via API:', err);
      return null;
    }
  },

  // Close Daily Record
  async closeDailyRecord(recordId: string, closedBy: string, notes?: string): Promise<DailyClosingRecord | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/daily-closings/${recordId}/close`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ closedBy, notes }),
      });
      if (!res.ok) throw new Error('Failed to close daily record');
      return await res.json();
    } catch (err) {
      console.error('Error closing daily record via API:', err);
      return null;
    }
  },

  // Verify receipt from API
  async verifyReceipt(receiptNo: string): Promise<Donation | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/verify/${encodeURIComponent(receiptNo)}`);
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      console.warn('API receipt verification offline/failed:', err);
      return null;
    }
  },

  // Reset database
  async resetAllData(): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE_URL}/reset-data`, {
        method: 'POST',
      });
      return res.ok;
    } catch (err) {
      console.error('Error resetting backend data:', err);
      return false;
    }
  }
};
