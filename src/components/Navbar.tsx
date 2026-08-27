import React, { useState } from 'react';
import { useMandal } from '../context/MandalContext';
import { UserRole } from '../types/mandal';
import { QrCode, RotateCcw, UserCheck, Search, LogOut, KeyRound, Calendar } from 'lucide-react';
import { ChangePasswordModal } from './Login/ChangePasswordModal';

interface NavbarProps {
  onOpenQRScanner: () => void;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQRScanner, onLogout }) => {
  const { 
    currentRole, setCurrentRole, resetToDemoData, 
    setVerifyingReceiptNo, verifyReceiptByNo,
    selectedYear, setSelectedYear, availableYears,
    language, setLanguage, t, isBackendConnected
  } = useMandal();
  
  const [quickSearch, setQuickSearch] = useState('');
  const [searchResultMsg, setSearchResultMsg] = useState<string | null>(null);
  const [isChangePassOpen, setIsChangePassOpen] = useState(false);

  const roles: UserRole[] = ['IT Admin', 'Treasurer'];

  const roleColors: Record<UserRole, string> = {
    'IT Admin': 'bg-purple-500/20 text-purple-300 border-purple-500/40 font-black',
    President: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    'Vice President': 'bg-orange-500/20 text-orange-300 border-orange-500/40',
    Treasurer: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-black',
    Secretary: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
    Volunteer: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    Viewer: 'bg-stone-500/20 text-stone-300 border-stone-500/40'
  };

  const roleDisplayNames: Record<UserRole, { mr: string; en: string }> = {
    'IT Admin': { mr: 'आयटी प्रशासक (प्रतिक बामणे)', en: 'IT Admin (Pratik Bamne)' },
    Treasurer: { mr: 'खजिनदार (प्रथमेश बामणे)', en: 'Treasurer (Prathamesh Bamne)' },
    President: { mr: 'अध्यक्ष', en: 'President' },
    'Vice President': { mr: 'उपाध्यक्ष', en: 'Vice President' },
    Secretary: { mr: 'सचिव', en: 'Secretary' },
    Volunteer: { mr: 'कार्यकर्ता', en: 'Volunteer' },
    Viewer: { mr: 'निरीक्षक', en: 'Viewer' }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickSearch.trim()) return;

    const matched = verifyReceiptByNo(quickSearch);
    if (matched) {
      setVerifyingReceiptNo(matched.receiptNo);
      setQuickSearch('');
      setSearchResultMsg(null);
    } else {
      setSearchResultMsg(`No receipt found for "${quickSearch}". Try PGM-2026-00125`);
      setTimeout(() => setSearchResultMsg(null), 4000);
    }
  };

  return (
    <header className="sticky top-0 z-30 nav-deep-maroon border-b border-rose-950/80 px-3 sm:px-4 lg:px-6 py-2.5 shadow-md font-sans">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Brand & Mandal Emblem Logo */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-2.5">
            
            {/* Official Logo & Bappa Idol Badge */}
            <div className="flex items-center gap-1.5 shrink-0">
              <div className="relative flex items-center justify-center p-1 rounded-xl bg-white shadow-md border border-orange-500/30">
                <img 
                  src="/logo.png" 
                  alt="पार्वती गणेश मंडळ विटा" 
                  className="w-10 h-10 sm:w-11 sm:h-11 object-contain" 
                />
                <div className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 ${isBackendConnected ? 'bg-emerald-400' : 'bg-amber-400'} rounded-full border-2 border-[#4A0817]`} title={isBackendConnected ? "Python Backend & SQLite DB Connected" : "Local Storage Mode"}></div>
              </div>
              <div className="relative hidden sm:flex items-center justify-center">
                <img 
                  src="/ganesha.jpg" 
                  alt="श्री पार्वती गणेश मूर्ती" 
                  className="w-10 h-10 sm:w-11 sm:h-11 object-cover rounded-xl border border-amber-400/80 shadow-md ring-1 ring-amber-300/40" 
                />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <h1 className="font-extrabold text-sm sm:text-base md:text-lg text-amber-50 tracking-tight leading-none font-devanagari">
                  {t('mandalTitle')}
                </h1>
                <span className="bg-orange-500/20 text-orange-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-orange-500/40 hidden sm:inline-block">
                  {t('mandalSubtitle')}
                </span>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border hidden lg:inline-flex items-center gap-1 ${
                  isBackendConnected 
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                    : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${isBackendConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`}></span>
                  {isBackendConnected ? 'Python FastAPI + SQLite DB' : 'Offline / Syncing'}
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-amber-200/80 font-medium mt-0.5 font-sans">{t('systemTagline')}</p>
            </div>
          </div>

          {/* Mobile Fast Controls */}
          <div className="flex items-center gap-1.5 md:hidden">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-[#340510] text-amber-300 border border-orange-500/40 text-xs font-black px-2 py-1 rounded-lg font-devanagari focus:outline-none"
            >
              {availableYears.map(yr => (
                <option key={yr} value={yr} className="bg-[#4A0817] text-white">{yr}</option>
              ))}
            </select>
            <button
              onClick={() => setLanguage(language === 'en' ? 'mr' : 'en')}
              className="bg-orange-500/20 text-orange-300 border border-orange-500/40 text-xs font-bold px-2 py-1 rounded-lg font-devanagari"
            >
              {language === 'en' ? 'मराठी' : 'EN'}
            </button>
            <button
              onClick={() => setIsChangePassOpen(true)}
              className="bg-[#3B0712] text-amber-200 p-1 rounded-lg border border-rose-800/80"
              title="Change Security Password"
            >
              <KeyRound className="w-4 h-4 text-orange-400" />
            </button>
            {onLogout && (
              <button
                onClick={onLogout}
                className="bg-rose-500/20 text-rose-300 p-1.5 rounded-lg border border-rose-500/40"
                title="Logout to Login Screen"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Quick Receipt Search Bar */}
        <div className="w-full md:w-72 relative">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder={language === 'mr' ? `पावती पडताळणी (${selectedYear})...` : `Verify Receipt (${selectedYear})...`}
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              className="w-full bg-[#340510]/90 border border-rose-900/60 rounded-xl px-3.5 py-1.5 pl-9 text-xs text-amber-50 placeholder-rose-300/60 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/50 transition-all font-sans"
            />
            <Search className="absolute left-3 top-2 w-3.5 h-3.5 text-rose-300/70" />
            <button 
              type="submit" 
              className="absolute right-1.5 top-1 bg-orange-600 hover:bg-orange-700 text-white text-[10px] font-bold px-2 py-1 rounded-md transition-colors font-devanagari"
            >
              {t('verifyQR')}
            </button>
          </form>
          {searchResultMsg && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-rose-950/95 border border-rose-800 text-rose-200 text-xs px-3 py-1.5 rounded-lg shadow-xl z-50 animate-fadeIn font-devanagari">
              {searchResultMsg}
            </div>
          )}
        </div>

        {/* Desktop Controls */}
        <div className="hidden md:flex items-center gap-2">
          
          {/* Prominent Ganeshotsav Festival Year Selector */}
          <div className="flex items-center gap-1.5 bg-[#340510] border border-orange-500/50 rounded-xl px-2.5 py-1 shadow-xs">
            <Calendar className="w-3.5 h-3.5 text-orange-400 shrink-0" />
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-transparent text-xs font-extrabold text-amber-300 focus:outline-none cursor-pointer font-devanagari"
            >
              {availableYears.map(yr => (
                <option key={yr} value={yr} className="bg-[#4A0817] text-amber-50">
                  {language === 'mr' ? `🚩 वर्ष ${yr}` : `Year ${yr}`}
                </option>
              ))}
            </select>
          </div>

          {/* Language Switcher Toggle Button */}
          <div className="flex items-center bg-[#340510] border border-rose-900/60 rounded-xl p-0.5">
            <button
              onClick={() => setLanguage('mr')}
              className={`px-2 py-1 rounded-lg text-xs font-extrabold transition-all font-devanagari ${
                language === 'mr'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-sm'
                  : 'text-rose-200/70 hover:text-white'
              }`}
            >
              मराठी
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 py-1 rounded-lg text-xs font-bold transition-all ${
                language === 'en'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-sm'
                  : 'text-rose-200/70 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          {/* Quick QR Scanner button */}
          <button
            onClick={onOpenQRScanner}
            className="flex items-center gap-1 bg-[#3B0712] hover:bg-[#580A1D] text-amber-200 border border-rose-800/80 text-xs font-semibold px-2.5 py-1.5 rounded-xl transition-all shadow-sm hover:border-orange-500/50"
            title="Scan or Verify Digital Receipt QR Code"
          >
            <QrCode className="w-3.5 h-3.5 text-orange-400" />
            <span className="font-devanagari">{t('verifyQR')}</span>
          </button>

          {/* Interactive Role Switcher */}
          <div className="flex items-center gap-1 bg-[#340510] border border-rose-900/60 rounded-xl px-2 py-1">
            <UserCheck className="w-3.5 h-3.5 text-orange-400 shrink-0" />
            <select
              value={currentRole}
              onChange={(e) => setCurrentRole(e.target.value as UserRole)}
              className={`bg-transparent text-xs font-bold rounded px-1 py-0.5 focus:outline-none cursor-pointer border border-transparent ${roleColors[currentRole]}`}
            >
              {roles.map((role) => (
                <option key={role} value={role} className="bg-[#4A0817] text-amber-50 font-devanagari">
                  {language === 'mr' ? roleDisplayNames[role].mr : roleDisplayNames[role].en}
                </option>
              ))}
            </select>
          </div>

          {/* Change Password Button */}
          <button
            onClick={() => setIsChangePassOpen(true)}
            className="flex items-center gap-1 text-[11px] font-bold text-amber-200 hover:text-white bg-[#3B0712] hover:bg-[#580A1D] border border-rose-800/80 px-2 py-1.5 rounded-xl transition-all"
            title="Change Account Security Password"
          >
            <KeyRound className="w-3.5 h-3.5 text-orange-400" />
            <span className="font-devanagari">{language === 'mr' ? 'पासवर्ड बदला' : 'Change Password'}</span>
          </button>

          {/* Reset Demo Data Button */}
          <button
            onClick={async () => {
              if (window.confirm('Reset all Mandal data back to demo state?')) {
                await resetToDemoData();
              }
            }}
            className="flex items-center gap-1 text-[11px] font-medium text-rose-200/80 hover:text-orange-300 bg-[#3B0712] hover:bg-[#580A1D] border border-rose-800/80 px-2 py-1.5 rounded-xl transition-all"
            title="Reset system to demo dataset"
          >
            <RotateCcw className="w-3 h-3" />
          </button>

          {/* Logout / Login Screen Toggle */}
          {onLogout && (
            <button
              onClick={onLogout}
              className="flex items-center gap-1 text-xs font-bold text-orange-300 hover:text-white bg-orange-500/20 hover:bg-orange-500/30 border border-orange-500/40 px-2.5 py-1.5 rounded-xl transition-all"
              title="Return to Login Page"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}

        </div>

      </div>

      {/* Change Password Modal */}
      <ChangePasswordModal isOpen={isChangePassOpen} onClose={() => setIsChangePassOpen(false)} />

    </header>
  );
};
