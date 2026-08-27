import React from 'react';
import { useMandal } from '../context/MandalContext';
import { 
  LayoutDashboard, HeartHandshake, Users, Wallet, 
  CalendarDays, Award, UserCheck, Lock, FileText, 
  History, ChevronRight, Shield, KeyRound 
} from 'lucide-react';
import { translations } from '../utils/translations';

export type TabType = 
  | 'dashboard'
  | 'donations'
  | 'donors'
  | 'expenses'
  | 'events'
  | 'sponsors'
  | 'members'
  | 'closing'
  | 'reports'
  | 'audit'
  | 'it-admin';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { currentRole, t, language } = useMandal();

  const financialItems: Array<{ 
    id: TabType; 
    labelKey: keyof typeof translations['en']; 
    icon: React.ElementType; 
    allowedRoles: string[]; 
    badge?: string;
    color: string;
  }> = [
    { id: 'donations', labelKey: 'donations', icon: HeartHandshake, allowedRoles: ['IT Admin', 'President', 'Treasurer', 'Volunteer'], badge: 'Credit', color: 'text-emerald-400' },
    { id: 'expenses', labelKey: 'expenses', icon: Wallet, allowedRoles: ['IT Admin', 'President', 'Treasurer'], badge: 'Debit', color: 'text-rose-400' },
    { id: 'donors', labelKey: 'donors', icon: Users, allowedRoles: ['IT Admin', 'President', 'Treasurer', 'Secretary', 'Volunteer', 'Viewer'], badge: 'List', color: 'text-amber-400' },
  ];

  const managementItems: Array<{ 
    id: TabType; 
    labelKey: keyof typeof translations['en']; 
    icon: React.ElementType; 
    allowedRoles: string[]; 
    badge?: string 
  }> = [
    { id: 'dashboard', labelKey: 'dashboard', icon: LayoutDashboard, allowedRoles: ['IT Admin', 'President', 'Treasurer', 'Secretary', 'Volunteer', 'Viewer'] },
    { id: 'events', labelKey: 'events', icon: CalendarDays, allowedRoles: ['IT Admin', 'President', 'Secretary', 'Treasurer'] },
    { id: 'sponsors', labelKey: 'sponsors', icon: Award, allowedRoles: ['IT Admin', 'President', 'Secretary', 'Treasurer'] },
    { id: 'members', labelKey: 'members', icon: UserCheck, allowedRoles: ['IT Admin', 'President', 'Secretary', 'Treasurer'] },
    { id: 'closing', labelKey: 'closing', icon: Lock, allowedRoles: ['IT Admin', 'President', 'Treasurer'], badge: 'Daily' },
    { id: 'reports', labelKey: 'reports', icon: FileText, allowedRoles: ['IT Admin', 'Treasurer', 'President', 'Secretary', 'Viewer'], badge: 'PDF' },
    { id: 'audit', labelKey: 'audit', icon: History, allowedRoles: ['IT Admin', 'Treasurer', 'President'] },
    { id: 'it-admin', labelKey: 'itAdmin', icon: KeyRound, allowedRoles: ['IT Admin'], badge: 'Pratik' }
  ];

  const renderNavButton = (item: {
    id: TabType; 
    labelKey: keyof typeof translations['en']; 
    icon: React.ElementType; 
    allowedRoles: string[]; 
    badge?: string;
    color?: string;
  }) => {
    const isAllowed = item.allowedRoles.includes(currentRole);
    const isActive = activeTab === item.id;
    const Icon = item.icon;
    const labelText = t(item.labelKey);

    return (
      <button
        key={item.id}
        onClick={() => isAllowed && setActiveTab(item.id)}
        disabled={!isAllowed}
        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap md:whitespace-normal font-devanagari relative ${
          isActive
            ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-md shadow-orange-600/20 font-extrabold border-l-4 border-l-amber-300'
            : isAllowed
            ? 'text-rose-100/90 hover:text-white hover:bg-[#580A1D]'
            : 'text-rose-950/60 opacity-40 cursor-not-allowed'
        }`}
        title={!isAllowed ? `Not available for role: ${currentRole}` : ''}
      >
        <div className="flex items-center gap-2.5">
          <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-200' : item.color || 'text-orange-400'}`} />
          <span>{labelText}</span>
        </div>

        <div className="flex items-center gap-1.5 hidden md:flex">
          {item.badge && (
            <span className={`text-[9px] font-extrabold px-1.5 py-0.2 rounded ${
              isActive 
                ? 'bg-black/20 text-amber-100' 
                : 'bg-orange-500/20 text-orange-300 border border-orange-500/30'
            }`}>
              {item.badge}
            </span>
          )}
          {!isAllowed && (
            <Shield className="w-3 h-3 text-rose-900" />
          )}
          {isActive && (
            <ChevronRight className="w-3.5 h-3.5 text-white" />
          )}
        </div>
      </button>
    );
  };

  return (
    <aside className="w-full md:w-64 shrink-0 bg-[#3B0712] border-b md:border-b-0 md:border-r border-rose-950/80 p-3 md:py-5 flex flex-col justify-between shadow-lg font-sans">
      <div className="space-y-4">
        
        {/* SECTION 1: Financial Accounts (Distinct Credit, Debit, Donors Section) */}
        <div>
          <div className="px-3 pb-1.5 hidden md:block border-b border-rose-900/40 mb-1.5">
            <p className="text-[10px] font-black text-amber-400 uppercase tracking-wider font-devanagari flex items-center gap-1">
              <span>💰</span>
              <span>{language === 'mr' ? '१. मुख्य खाती (Financial Sections)' : '1. Financial Accounts'}</span>
            </p>
          </div>
          <nav className="flex md:flex-col overflow-x-auto md:overflow-x-visible space-x-1 md:space-x-0 md:space-y-1 scrollbar-none">
            {financialItems.map(item => renderNavButton(item))}
          </nav>
        </div>

        {/* SECTION 2: General Mandal Operations */}
        <div>
          <div className="px-3 pb-1.5 hidden md:block border-b border-rose-900/40 mb-1.5">
            <p className="text-[10px] font-black text-rose-300 uppercase tracking-wider font-devanagari flex items-center gap-1">
              <span>📊</span>
              <span>{language === 'mr' ? '२. मंडळ व्यवस्थापन (Operations)' : '2. Management'}</span>
            </p>
          </div>
          <nav className="flex md:flex-col overflow-x-auto md:overflow-x-visible space-x-1 md:space-x-0 md:space-y-1 scrollbar-none">
            {managementItems.map(item => renderNavButton(item))}
          </nav>
        </div>

      </div>

      {/* Role Notice & Cultural Footer motif */}
      <div className="hidden md:block pt-3 border-t border-rose-900/50 mt-3 px-3">
        <div className="bg-[#2A040D] border border-rose-900/60 rounded-xl p-2.5 relative overflow-hidden">
          
          <div className="flex items-center gap-2 mb-0.5 z-10 relative">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
            <span className="text-[11px] font-bold text-rose-100 font-devanagari">{t('roleAccessNotice')}</span>
          </div>

          <p className="text-[10px] text-rose-200/80 leading-relaxed font-sans z-10 relative">
            {language === 'mr' ? 'सध्याचे पद: ' : 'Viewing as '}
            <strong className="text-orange-400">{currentRole}</strong>
          </p>

          <div className="absolute -right-2 -bottom-2 opacity-[0.08] text-amber-400 pointer-events-none">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C10 6 6 10 6 15C6 18.3 8.7 21 12 21C15.3 21 18 18.3 18 15C18 10 14 6 12 2Z" />
            </svg>
          </div>
        </div>
      </div>
    </aside>
  );
};
