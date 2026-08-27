import { Donor, Donation, Expense, EventItem, Sponsor, Member, DailyClosingRecord, AuditLog, UserCredential } from '../types/mandal';

// Official Executive Committee Members & IT Lead
export const INITIAL_MEMBERS: Member[] = [
  { id: 'm-it', name: 'प्रतिक बामणे (Pratik Bamne)', phone: '9822067890', role: 'IT Admin', joiningDate: '2021-01-15', status: 'Active', totalCollected: 0 },
  { id: 'm-1', name: 'श्री अविनाश शिंदे', phone: '9822012345', role: 'President', joiningDate: '2021-01-15', status: 'Active', totalCollected: 0 },
  { id: 'm-2', name: 'श्री सुशीलकुमार शितोळे', phone: '9822023456', role: 'Vice President', joiningDate: '2021-01-15', status: 'Active', totalCollected: 0 },
  { id: 'm-3', name: 'श्री महेश शितोळे', phone: '9822034567', role: 'Secretary', joiningDate: '2022-03-10', status: 'Active', totalCollected: 0 },
  { id: 'm-4', name: 'श्री प्रथमेश बामणे', phone: '9822045678', role: 'Treasurer', joiningDate: '2021-01-15', status: 'Active', totalCollected: 0 },
  { id: 'm-5', name: 'प्रशांत शितोळे', phone: '9822056789', role: 'Volunteer', joiningDate: '2023-06-01', status: 'Active', totalCollected: 0 },
  { id: 'm-6', name: 'निरीक्षक / ऑडिटर सदस्य', phone: '9822099999', role: 'Viewer', joiningDate: '2024-02-12', status: 'Active', totalCollected: 0 }
];

// Initial Managed User Credentials (Strictly Authorized: Pratik Bamne & Prathamesh Bamne, Managed by Pratik Bamne)
export const INITIAL_CREDENTIALS: UserCredential[] = [
  {
    id: 'usr-1',
    name: 'प्रतिक बामणे (Pratik Bamne)',
    email: 'pratik.bamne@parvatiganesh.org',
    phone: '9822067890',
    role: 'IT Admin',
    password: 'admin@pratik2026',
    lastUpdated: '2026-08-20',
    status: 'Active',
    managedBy: 'Pratik Bamne (IT Lead)'
  },
  {
    id: 'usr-2',
    name: 'श्री प्रथमेश बामणे (Prathamesh Bamne)',
    email: 'treasurer@parvatiganesh.org',
    phone: '9822045678',
    role: 'Treasurer',
    password: 'treasurer#2026',
    lastUpdated: '2026-08-19',
    status: 'Active',
    managedBy: 'Pratik Bamne (IT Lead)'
  }
];

// Cleaned / Cleared Datasets for Current and Previous Years
export const INITIAL_DONORS: Donor[] = [];

export const INITIAL_DONATIONS: Donation[] = [];

export const INITIAL_EXPENSES: Expense[] = [];

export const INITIAL_EVENTS: EventItem[] = [];

export const INITIAL_SPONSORS: Sponsor[] = [];

export const INITIAL_DAILY_CLOSINGS: DailyClosingRecord[] = [];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    action: 'IT_SYSTEM_INIT',
    performedBy: 'प्रतिक बामणे (IT प्रशासक)',
    timestamp: new Date().toISOString(),
    details: 'पार्वती गणेश मंडळ विटा - आयटी सुरक्षा, वापरकर्ता व पासवर्ड व्यवस्थापन प्रणाली सक्रिय.'
  }
];
