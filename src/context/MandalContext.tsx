import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  UserRole, Donation, Donor, Expense, EventItem, Sponsor, Member, 
  DailyClosingRecord, AuditLog, UserCredential 
} from '../types/mandal';
import { 
  INITIAL_DONATIONS, INITIAL_DONORS, INITIAL_EXPENSES, 
  INITIAL_EVENTS, INITIAL_SPONSORS, INITIAL_MEMBERS, 
  INITIAL_DAILY_CLOSINGS, INITIAL_AUDIT_LOGS, INITIAL_CREDENTIALS 
} from '../mock/initialData';
import { Language, translations } from '../utils/translations';
import { api } from '../services/api';

interface MandalContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations['en']) => string;

  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;

  selectedYear: string;
  setSelectedYear: (year: string) => void;
  availableYears: string[];

  isBackendConnected: boolean;

  donations: Donation[];
  donors: Donor[];
  expenses: Expense[];
  events: EventItem[];
  sponsors: Sponsor[];
  members: Member[];
  dailyClosings: DailyClosingRecord[];
  auditLogs: AuditLog[];
  userCredentials: UserCredential[];
  
  // Year Filtered Data Helpers
  filteredDonations: Donation[];
  filteredExpenses: Expense[];
  filteredEvents: EventItem[];
  filteredDailyClosings: DailyClosingRecord[];
  
  // Modals & View States
  viewingReceipt: Donation | null;
  setViewingReceipt: (donation: Donation | null) => void;
  
  viewingDonor: Donor | null;
  setViewingDonor: (donor: Donor | null) => void;
  
  viewingBillUrl: { url: string; title: string; type?: 'image' | 'pdf' } | null;
  setViewingBillUrl: (info: { url: string; title: string; type?: 'image' | 'pdf' } | null) => void;
  
  verifyingReceiptNo: string | null;
  setVerifyingReceiptNo: (receiptNo: string | null) => void;
  
  // Handlers
  addDonation: (data: Omit<Donation, 'id' | 'receiptNo' | 'donorId'>) => Promise<Donation>;
  addExpense: (data: Omit<Expense, 'id'>) => Promise<Expense>;
  addEvent: (data: Omit<EventItem, 'id'>) => Promise<EventItem>;
  addSponsor: (data: Omit<Sponsor, 'id'>) => Promise<Sponsor>;
  addMember: (data: Omit<Member, 'id'>) => Promise<Member>;
  addUserCredential: (data: Omit<UserCredential, 'id' | 'lastUpdated'>) => Promise<UserCredential>;
  updateUserPassword: (idOrEmail: string, newPassword: string) => Promise<boolean>;
  resetUserPassword: (emailOrPhone: string, newPassword: string) => Promise<boolean>;
  deleteUserCredential: (id: string) => Promise<void>;
  closeDailyRecord: (recordId: string, notes?: string) => Promise<void>;
  clearAllRecords: () => Promise<void>;
  resetToDemoData: () => Promise<void>;
  verifyReceiptByNo: (receiptNo: string) => Donation | undefined;
}

const MandalContext = createContext<MandalContextType | undefined>(undefined);

const STORAGE_KEYS = {
  LANG: 'mandal_user_lang',
  ROLE: 'mandal_user_role',
  YEAR: 'mandal_user_year',
  DONATIONS: 'mandal_donations_v2',
  DONORS: 'mandal_donors_v2',
  EXPENSES: 'mandal_expenses_v2',
  EVENTS: 'mandal_events_v2',
  SPONSORS: 'mandal_sponsors_v2',
  MEMBERS: 'mandal_members_v2',
  DAILY_CLOSINGS: 'mandal_daily_closings_v2',
  AUDIT_LOGS: 'mandal_audit_logs_v2',
  CREDENTIALS: 'mandal_credentials_v2'
};

export const MandalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    return (localStorage.getItem(STORAGE_KEYS.LANG) as Language) || 'mr';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(STORAGE_KEYS.LANG, lang);
  };

  const t = (key: keyof typeof translations['en']): string => {
    return translations[language][key] || translations['en'][key] || String(key);
  };

  const [currentRole, setCurrentRoleState] = useState<UserRole>(() => {
    return (localStorage.getItem(STORAGE_KEYS.ROLE) as UserRole) || 'President';
  });

  const setCurrentRole = (role: UserRole) => {
    setCurrentRoleState(role);
    localStorage.setItem(STORAGE_KEYS.ROLE, role);
  };

  // Year State Management
  const availableYears = ['2026', '2025', '2024', '2023'];
  const [selectedYear, setSelectedYearState] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.YEAR) || '2026';
  });

  const setSelectedYear = (yr: string) => {
    setSelectedYearState(yr);
    localStorage.setItem(STORAGE_KEYS.YEAR, yr);
  };

  const [isBackendConnected, setIsBackendConnected] = useState<boolean>(false);

  const [donations, setDonations] = useState<Donation[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.DONATIONS);
    return saved ? JSON.parse(saved) : INITIAL_DONATIONS;
  });

  const [donors, setDonors] = useState<Donor[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.DONORS);
    return saved ? JSON.parse(saved) : INITIAL_DONORS;
  });

  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.EXPENSES);
    return saved ? JSON.parse(saved) : INITIAL_EXPENSES;
  });

  const [events, setEvents] = useState<EventItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.EVENTS);
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [sponsors, setSponsors] = useState<Sponsor[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SPONSORS);
    return saved ? JSON.parse(saved) : INITIAL_SPONSORS;
  });

  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.MEMBERS);
    return saved ? JSON.parse(saved) : INITIAL_MEMBERS;
  });

  const [userCredentials, setUserCredentials] = useState<UserCredential[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CREDENTIALS);
    if (saved) {
      try {
        const parsed: UserCredential[] = JSON.parse(saved);
        const allowedRoles = ['IT Admin', 'Treasurer'];
        const filtered = parsed.filter(u => allowedRoles.includes(u.role));
        if (filtered.length > 0) return filtered;
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_CREDENTIALS;
  });

  const [dailyClosings, setDailyClosings] = useState<DailyClosingRecord[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.DAILY_CLOSINGS);
    return saved ? JSON.parse(saved) : INITIAL_DAILY_CLOSINGS;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.AUDIT_LOGS);
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
  });

  // Fetch initial data from Python FastAPI backend on mount
  useEffect(() => {
    const loadBackendData = async () => {
      const state = await api.getAppState();
      if (state) {
        setIsBackendConnected(true);
        setDonations(state.donations);
        setDonors(state.donors);
        setExpenses(state.expenses);
        setEvents(state.events);
        setSponsors(state.sponsors);
        setMembers(state.members);
        setDailyClosings(state.dailyClosings);
        setAuditLogs(state.auditLogs);
      } else {
        setIsBackendConnected(false);
      }
    };
    loadBackendData();
  }, []);

  // Year filtered data arrays
  const filteredDonations = donations.filter(d => d.date.startsWith(selectedYear));
  const filteredExpenses = expenses.filter(e => e.date.startsWith(selectedYear));
  const filteredEvents = events.filter(e => e.date.startsWith(selectedYear));
  const filteredDailyClosings = dailyClosings.filter(c => c.date.startsWith(selectedYear));

  // Modals state
  const [viewingReceipt, setViewingReceipt] = useState<Donation | null>(null);
  const [viewingDonor, setViewingDonor] = useState<Donor | null>(null);
  const [viewingBillUrl, setViewingBillUrl] = useState<{ url: string; title: string; type?: 'image' | 'pdf' } | null>(null);
  const [verifyingReceiptNo, setVerifyingReceiptNo] = useState<string | null>(null);

  // Sync state to local storage cache
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DONATIONS, JSON.stringify(donations));
  }, [donations]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DONORS, JSON.stringify(donors));
  }, [donors]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SPONSORS, JSON.stringify(sponsors));
  }, [sponsors]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DAILY_CLOSINGS, JSON.stringify(dailyClosings));
  }, [dailyClosings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(auditLogs));
  }, [auditLogs]);

  // Helper log generator for local fallback
  const logAudit = (action: string, details: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      action,
      performedBy: `${currentRole}`,
      timestamp: new Date().toISOString(),
      details: `[Year ${selectedYear}] ${details}`
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Add Donation Logic (with Python Backend sync)
  const addDonation = async (data: Omit<Donation, 'id' | 'receiptNo' | 'donorId'>): Promise<Donation> => {
    const backendResult = await api.addDonation(data);
    if (backendResult) {
      // Refresh full state from Python backend to get updated donor totals & daily closings
      const fullState = await api.getAppState();
      if (fullState) {
        setDonations(fullState.donations);
        setDonors(fullState.donors);
        setMembers(fullState.members);
        setDailyClosings(fullState.dailyClosings);
        setAuditLogs(fullState.auditLogs);
      }
      return backendResult;
    }

    // Local fallback if offline
    const nextNum = 1 + donations.length;
    const receiptNo = `PGM-${selectedYear}-${String(nextNum).padStart(5, '0')}`;
    
    let donor = donors.find(d => d.phone === data.phone || d.name.toLowerCase() === data.donorName.toLowerCase());
    let updatedDonors = [...donors];

    if (donor) {
      donor = {
        ...donor,
        totalDonations: donor.totalDonations + data.amount,
        donationCount: donor.donationCount + 1,
        lastDonationAmount: data.amount,
        lastDonationDate: data.date
      };
      updatedDonors = updatedDonors.map(d => d.id === donor!.id ? donor! : d);
    } else {
      donor = {
        id: `d-${Date.now()}`,
        name: data.donorName,
        phone: data.phone,
        address: data.address || 'Vita',
        totalDonations: data.amount,
        donationCount: 1,
        lastDonationAmount: data.amount,
        lastDonationDate: data.date
      };
      updatedDonors.push(donor);
    }

    setDonors(updatedDonors);

    const newDonation: Donation = {
      ...data,
      id: `don-${Date.now()}`,
      receiptNo,
      donorId: donor.id
    };

    setDonations(prev => [newDonation, ...prev]);

    setMembers(prev => prev.map(m => {
      if (m.name.toLowerCase().includes(data.collectedBy.toLowerCase())) {
        return { ...m, totalCollected: (m.totalCollected || 0) + data.amount };
      }
      return m;
    }));

    logAudit('ADD_DONATION', `Created receipt ${receiptNo} for ₹${data.amount.toLocaleString('en-IN')} (Donor: ${data.donorName})`);
    return newDonation;
  };

  // Add Expense Logic (with Python Backend sync)
  const addExpense = async (data: Omit<Expense, 'id'>): Promise<Expense> => {
    const backendResult = await api.addExpense(data);
    if (backendResult) {
      const fullState = await api.getAppState();
      if (fullState) {
        setExpenses(fullState.expenses);
        setAuditLogs(fullState.auditLogs);
      }
      return backendResult;
    }

    const newExpense: Expense = {
      ...data,
      id: `exp-${Date.now()}`
    };
    setExpenses(prev => [newExpense, ...prev]);
    logAudit('ADD_EXPENSE', `Added expense ₹${data.amount.toLocaleString('en-IN')} for ${data.category} (Vendor: ${data.vendor})`);
    return newExpense;
  };

  // Add Event Logic (with Python Backend sync)
  const addEvent = async (data: Omit<EventItem, 'id'>): Promise<EventItem> => {
    const backendResult = await api.addEvent(data);
    if (backendResult) {
      const fullState = await api.getAppState();
      if (fullState) {
        setEvents(fullState.events);
        setAuditLogs(fullState.auditLogs);
      }
      return backendResult;
    }

    const newEvent: EventItem = {
      ...data,
      id: `ev-${Date.now()}`
    };
    setEvents(prev => [newEvent, ...prev]);
    logAudit('ADD_EVENT', `Created event: ${data.name}`);
    return newEvent;
  };

  // Add Sponsor Logic (with Python Backend sync)
  const addSponsor = async (data: Omit<Sponsor, 'id'>): Promise<Sponsor> => {
    const backendResult = await api.addSponsor(data);
    if (backendResult) {
      const fullState = await api.getAppState();
      if (fullState) {
        setSponsors(fullState.sponsors);
        setAuditLogs(fullState.auditLogs);
      }
      return backendResult;
    }

    const newSponsor: Sponsor = {
      ...data,
      id: `sp-${Date.now()}`
    };
    setSponsors(prev => [newSponsor, ...prev]);
    logAudit('ADD_SPONSOR', `Added sponsor ${data.businessName} (Category: ${data.category}, ₹${data.amount})`);
    return newSponsor;
  };

  // Sync user credentials to local storage cache
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CREDENTIALS, JSON.stringify(userCredentials));
  }, [userCredentials]);

  // Add User Credential Handler (Managed by Pratik Bamne / IT Lead)
  const addUserCredential = async (data: Omit<UserCredential, 'id' | 'lastUpdated'>): Promise<UserCredential> => {
    const newCred: UserCredential = {
      ...data,
      id: `usr-${Date.now()}`,
      lastUpdated: new Date().toISOString().split('T')[0],
      managedBy: 'Pratik Bamne (IT Lead)'
    };
    setUserCredentials(prev => [newCred, ...prev]);
    logAudit('CREATE_USER_CREDENTIALS', `Pratik Bamne created user credentials for ${data.name} (${data.role}, Email: ${data.email})`);
    return newCred;
  };

  // Update Password Handler (Managed by Pratik Bamne / IT Lead or Officer)
  const updateUserPassword = async (idOrEmail: string, newPassword: string): Promise<boolean> => {
    let updated = false;
    setUserCredentials(prev => prev.map(u => {
      if (u.id === idOrEmail || u.email.toLowerCase() === idOrEmail.toLowerCase()) {
        updated = true;
        return {
          ...u,
          password: newPassword,
          lastUpdated: new Date().toISOString().split('T')[0],
          managedBy: 'Pratik Bamne (IT Lead)'
        };
      }
      return u;
    }));
    logAudit('UPDATE_PASSWORD', `Password updated for account: ${idOrEmail} by ${currentRole} (Verified by Pratik Bamne IT Admin)`);
    return updated;
  };

  // Reset / Forgot Password Handler (Managed by Pratik Bamne / IT Lead)
  const resetUserPassword = async (emailOrPhone: string, newPassword: string): Promise<boolean> => {
    const cleanSearch = emailOrPhone.trim().toLowerCase();
    let found = false;
    setUserCredentials(prev => prev.map(u => {
      if (u.email.toLowerCase() === cleanSearch || u.phone.includes(cleanSearch)) {
        found = true;
        return {
          ...u,
          password: newPassword,
          lastUpdated: new Date().toISOString().split('T')[0],
          managedBy: 'Pratik Bamne (IT Lead)'
        };
      }
      return u;
    }));
    logAudit('RESET_PASSWORD', `Password reset executed for ${emailOrPhone} via OTP/IT Admin override by Pratik Bamne`);
    return found;
  };

  // Delete User Credential
  const deleteUserCredential = async (id: string): Promise<void> => {
    setUserCredentials(prev => prev.filter(u => u.id !== id));
    logAudit('DELETE_USER', `User credential ID ${id} removed by IT Administrator Pratik Bamne`);
  };

  // Add Member Logic (with Python Backend sync)
  const addMember = async (data: Omit<Member, 'id'>): Promise<Member> => {
    const backendResult = await api.addMember(data);
    if (backendResult) {
      const fullState = await api.getAppState();
      if (fullState) {
        setMembers(fullState.members);
        setAuditLogs(fullState.auditLogs);
      }
      return backendResult;
    }

    const newMember: Member = {
      ...data,
      id: `m-${Date.now()}`
    };
    setMembers(prev => [newMember, ...prev]);
    logAudit('ADD_MEMBER', `Registered new member ${data.name} as ${data.role}`);
    return newMember;
  };

  // Close Daily Record (with Python Backend sync)
  const closeDailyRecord = async (recordId: string, notes?: string) => {
    const backendResult = await api.closeDailyRecord(recordId, `${currentRole}`, notes);
    if (backendResult) {
      const fullState = await api.getAppState();
      if (fullState) {
        setDailyClosings(fullState.dailyClosings);
        setAuditLogs(fullState.auditLogs);
      }
      return;
    }

    setDailyClosings(prev => prev.map(rec => {
      if (rec.id === recordId) {
        return {
          ...rec,
          isClosed: true,
          closedBy: `${currentRole}`,
          closedAt: new Date().toISOString(),
          notes: notes || rec.notes
        };
      }
      return rec;
    }));
    logAudit('CLOSE_DAILY_RECORD', `Daily collection record ${recordId} locked & closed by ${currentRole}`);
  };

  // Clear All Records / Reset Data
  const clearAllRecords = async () => {
    await api.resetAllData();
    localStorage.clear();
    const fullState = await api.getAppState();
    if (fullState) {
      setDonations(fullState.donations);
      setDonors(fullState.donors);
      setExpenses(fullState.expenses);
      setEvents(fullState.events);
      setSponsors(fullState.sponsors);
      setDailyClosings(fullState.dailyClosings);
      setMembers(fullState.members);
      setAuditLogs(fullState.auditLogs);
    } else {
      setDonations([]);
      setDonors([]);
      setExpenses([]);
      setEvents([]);
      setSponsors([]);
      setDailyClosings([]);
      setAuditLogs([{
        id: `log-${Date.now()}`,
        action: 'SYSTEM_CLEARED',
        performedBy: `${currentRole}`,
        timestamp: new Date().toISOString(),
        details: 'All records cleared.'
      }]);
      setMembers(INITIAL_MEMBERS.map(m => ({ ...m, totalCollected: 0 })));
    }
  };

  // Verify Receipt function
  const verifyReceiptByNo = (receiptNo: string): Donation | undefined => {
    return donations.find(d => d.receiptNo.trim().toUpperCase() === receiptNo.trim().toUpperCase());
  };

  // Reset to Demo Data
  const resetToDemoData = async () => {
    await clearAllRecords();
  };

  return (
    <MandalContext.Provider value={{
      language,
      setLanguage,
      t,
      currentRole,
      setCurrentRole,
      selectedYear,
      setSelectedYear,
      availableYears,
      isBackendConnected,
      donations,
      donors,
      expenses,
      events,
      sponsors,
      members,
      dailyClosings,
      auditLogs,
      userCredentials,
      filteredDonations,
      filteredExpenses,
      filteredEvents,
      filteredDailyClosings,
      viewingReceipt,
      setViewingReceipt,
      viewingDonor,
      setViewingDonor,
      viewingBillUrl,
      setViewingBillUrl,
      verifyingReceiptNo,
      setVerifyingReceiptNo,
      addDonation,
      addExpense,
      addEvent,
      addSponsor,
      addMember,
      addUserCredential,
      updateUserPassword,
      resetUserPassword,
      deleteUserCredential,
      closeDailyRecord,
      clearAllRecords,
      resetToDemoData,
      verifyReceiptByNo
    }}>
      {children}
    </MandalContext.Provider>
  );
};

export const useMandal = () => {
  const context = useContext(MandalContext);
  if (!context) {
    throw new Error('useMandal must be used within a MandalProvider');
  }
  return context;
};
