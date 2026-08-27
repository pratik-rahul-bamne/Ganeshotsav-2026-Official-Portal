import React, { useState, useEffect } from 'react';
import { MandalProvider, useMandal } from './context/MandalContext';
import { Navbar } from './components/Navbar';
import { Sidebar, TabType } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { DonationList } from './components/Donations/DonationList';
import { AddDonationModal } from './components/Donations/AddDonationModal';
import { DigitalReceiptModal } from './components/Donations/DigitalReceiptModal';
import { DonorList } from './components/Donors/DonorList';
import { ExpenseList } from './components/Expenses/ExpenseList';
import { AddExpenseModal } from './components/Expenses/AddExpenseModal';
import { EventList } from './components/Events/EventList';
import { AddEventModal } from './components/Events/AddEventModal';
import { SponsorList } from './components/Sponsors/SponsorList';
import { MemberList } from './components/Members/MemberList';
import { DailyClosingView } from './components/DailyClosing/DailyClosingView';
import { FinancialReports } from './components/Reports/FinancialReports';
import { AuditLogView } from './components/Audit/AuditLogView';
import { ITAdminView } from './components/ITAdmin/ITAdminView';
import { VerifyReceiptModal } from './components/QRVerification/VerifyReceiptModal';
import { PublicReceiptVerification } from './components/QRVerification/PublicReceiptVerification';
import { BillViewerModal } from './components/Expenses/BillViewerModal';
import { LoginPage } from './components/Login/LoginPage';

const MainLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  
  // Default to FALSE so Login Page opens FIRST on initial application load!
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check URL query or hash params for direct QR Code receipt verification scanning
  const [scannedReceiptNo, setScannedReceiptNo] = useState<string | null>(() => {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      const receipt = searchParams.get('receipt') || searchParams.get('verify');
      if (receipt) return receipt;

      // Also check hash route #receipt=... or #verify?receipt=...
      if (window.location.hash) {
        const hashQuery = window.location.hash.split('?')[1] || window.location.hash.replace(/^#\/?/, '');
        const hashParams = new URLSearchParams(hashQuery);
        return hashParams.get('receipt') || hashParams.get('verify');
      }
    } catch (e) {
      console.error('Error parsing receipt URL param', e);
    }
    return null;
  });

  // Modal triggers
  const [isAddDonationOpen, setIsAddDonationOpen] = useState(false);
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [isAddEventOpen, setIsAddEventOpen] = useState(false);

  const { 
    viewingReceipt, 
    setViewingReceipt, 
    setVerifyingReceiptNo,
  } = useMandal();

  const handleOpenQRScanner = () => {
    setVerifyingReceiptNo('PGM-2026-00125');
  };

  // If a user scanned the QR Code (e.g. ?receipt=PGM-2026-00125), show Public Verification Portal immediately!
  if (scannedReceiptNo) {
    return (
      <PublicReceiptVerification 
        receiptNo={scannedReceiptNo} 
        onGoToLogin={() => setScannedReceiptNo(null)}
      />
    );
  }

  // If not logged in, ALWAYS display the Login Page first!
  if (!isLoggedIn) {
    return <LoginPage onLoginSuccess={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-slate-900 selection:bg-orange-500 selection:text-white font-sans">
      
      {/* Deep Maroon Navbar with Role Switcher & Password Change Options */}
      <Navbar 
        onOpenQRScanner={handleOpenQRScanner} 
        onLogout={() => setIsLoggedIn(false)} 
      />

      {/* Body Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col md:flex-row gap-0 py-4 px-3 sm:px-6">
        
        {/* Deep Maroon Sidebar Navigation with Saffron Highlights */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Main Content View Container */}
        <main className="flex-1 p-3 md:p-6 overflow-x-hidden">
          {activeTab === 'dashboard' && (
            <Dashboard 
              setActiveTab={setActiveTab}
              onOpenAddDonation={() => setIsAddDonationOpen(true)}
              onOpenAddExpense={() => setIsAddExpenseOpen(true)}
              onOpenAddEvent={() => setIsAddEventOpen(true)}
            />
          )}

          {activeTab === 'donations' && (
            <DonationList onOpenAddModal={() => setIsAddDonationOpen(true)} />
          )}

          {activeTab === 'donors' && (
            <DonorList />
          )}

          {activeTab === 'expenses' && (
            <ExpenseList onOpenAddModal={() => setIsAddExpenseOpen(true)} />
          )}

          {activeTab === 'events' && (
            <EventList onOpenAddModal={() => setIsAddEventOpen(true)} />
          )}

          {activeTab === 'sponsors' && (
            <SponsorList />
          )}

          {activeTab === 'members' && (
            <MemberList />
          )}

          {activeTab === 'closing' && (
            <DailyClosingView />
          )}

          {activeTab === 'reports' && (
            <FinancialReports />
          )}

          {activeTab === 'audit' && (
            <AuditLogView />
          )}

          {activeTab === 'it-admin' && (
            <ITAdminView />
          )}
        </main>
      </div>

      {/* Global Application Modals */}
      <AddDonationModal isOpen={isAddDonationOpen} onClose={() => setIsAddDonationOpen(false)} />
      <AddExpenseModal isOpen={isAddExpenseOpen} onClose={() => setIsAddExpenseOpen(false)} />
      <AddEventModal isOpen={isAddEventOpen} onClose={() => setIsAddEventOpen(false)} />
      
      <DigitalReceiptModal 
        donation={viewingReceipt} 
        onClose={() => setViewingReceipt(null)} 
        onOpenVerify={(no) => setVerifyingReceiptNo(no)}
      />

      <BillViewerModal />

      <VerifyReceiptModal />

      {/* Modern Light Footer */}
      <footer className="border-t border-stone-200 bg-white py-4 px-6 text-center text-xs text-slate-500 font-medium no-print">
        <p>© 2026 Parvati Ganesh Mandal, Vita • Powered by Antigravity Mandal Management System</p>
      </footer>

    </div>
  );
};

export default function App() {
  return (
    <MandalProvider>
      <MainLayout />
    </MandalProvider>
  );
}
