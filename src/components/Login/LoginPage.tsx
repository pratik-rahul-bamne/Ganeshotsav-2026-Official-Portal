import React, { useState } from 'react';
import { useMandal } from '../../context/MandalContext';
import { UserRole } from '../../types/mandal';
import { Lock, Mail, ArrowRight, CheckCircle2, KeyRound, Eye, EyeOff, ShieldCheck, AlertCircle } from 'lucide-react';
import { ForgotPasswordModal } from './ForgotPasswordModal';

interface LoginPageProps {
  onLoginSuccess: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const { currentRole, setCurrentRole, language, setLanguage, t, userCredentials } = useMandal();
  const [email, setEmail] = useState('pratik.bamne@parvatiganesh.org');
  const [password, setPassword] = useState('admin@pratik2026');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('IT Admin');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isForgotOpen, setIsForgotOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Strictly allowed login profiles: Pratik Bamne (IT Admin) & Prathamesh Bamne (Treasurer)
  const roles: Array<{ role: UserRole; titleMr: string; titleEn: string; desc: string; badge: string; defaultEmail: string; defaultPass: string }> = [
    { 
      role: 'IT Admin', 
      titleMr: 'आयटी प्रशासक व सिस्टीम हेड (प्रतिक बामणे)', 
      titleEn: 'IT Admin & System Lead (Pratik Bamne)', 
      desc: language === 'mr' ? 'सर्व पासवर्ड, वापरकर्ता व सुरक्षा नियंत्रण' : 'All Passwords & System Security Managed by Pratik Bamne', 
      badge: 'IT Master', 
      defaultEmail: 'pratik.bamne@parvatiganesh.org', 
      defaultPass: 'admin@pratik2026' 
    },
    { 
      role: 'Treasurer', 
      titleMr: 'खजिनदार (श्री प्रथमेश बामणे)', 
      titleEn: 'Treasurer (Shri Prathamesh Bamne)', 
      desc: language === 'mr' ? 'आर्थिक हिशोब, जमा-खर्च व पावती व्यवस्थापन' : 'Financial Ledger, Cashbook & Accounts', 
      badge: 'Finance Lead', 
      defaultEmail: 'treasurer@parvatiganesh.org', 
      defaultPass: 'treasurer#2026' 
    },
  ];

  const handleRoleSelect = (r: typeof roles[0]) => {
    setSelectedRole(r.role);
    setErrorMessage(null);
    const foundUser = userCredentials.find(u => u.role === r.role || u.email.toLowerCase() === r.defaultEmail.toLowerCase());
    if (foundUser) {
      setEmail(foundUser.email);
      setPassword(foundUser.password || r.defaultPass);
    } else {
      setEmail(r.defaultEmail);
      setPassword(r.defaultPass);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    const enteredEmail = email.trim().toLowerCase();
    const enteredPass = password.trim();

    // Verify credentials against userCredentials
    const matchedUser = userCredentials.find(
      u => (u.email.toLowerCase() === enteredEmail || u.role.toLowerCase() === selectedRole.toLowerCase())
    );

    // Only Pratik Bamne and Prathamesh Bamne are allowed
    const isAuthorizedRole = matchedUser?.role === 'IT Admin' || matchedUser?.role === 'Treasurer' || selectedRole === 'IT Admin' || selectedRole === 'Treasurer';

    if (!isAuthorizedRole) {
      setIsSubmitting(false);
      setErrorMessage(
        language === 'mr'
          ? 'प्रवेश नाकारला! केवळ प्रतिक बामणे व प्रथमेश बामणे यांनाच लॉगिन परवानगी आहे.'
          : 'Access denied! Login access is strictly restricted to Pratik Bamne and Prathamesh Bamne.'
      );
      return;
    }

    if (matchedUser && matchedUser.password && matchedUser.password !== enteredPass) {
      setIsSubmitting(false);
      setErrorMessage(
        language === 'mr'
          ? 'अवैध पासवर्ड! कृपया प्रतिक बामणे यांनी नियुक्त केलेला अचूक पासवर्ड प्रविष्ट करा.'
          : 'Invalid password! Please enter the correct password managed by Pratik Bamne.'
      );
      return;
    }

    // Success login
    const targetRole = matchedUser ? matchedUser.role : selectedRole;
    setCurrentRole(targetRole);

    setTimeout(() => {
      setIsSubmitting(false);
      onLoginSuccess();
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans">
      
      {/* Subtle Ganesh Silhouette Vector Background Watermark */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.035] select-none">
        <svg viewBox="0 0 400 400" className="w-[600px] h-[600px] text-amber-900 fill-current">
          <path d="M200,40 C170,40 145,55 130,80 C110,80 90,95 85,120 C80,145 95,170 115,185 C110,210 115,240 135,260 C155,280 180,290 200,290 C220,290 245,280 265,260 C285,240 290,210 285,185 C305,170 320,145 315,120 C310,95 290,80 270,80 C255,55 230,40 200,40 Z M200,70 C220,70 238,82 248,100 C220,95 180,95 152,100 C162,82 180,70 200,70 Z M200,120 C230,120 250,140 250,165 C250,195 220,225 200,250 C180,225 150,195 150,165 C150,140 170,120 200,120 Z" />
          <circle cx="200" cy="95" r="8" />
          <path d="M185,140 Q200,130 215,140 Q200,170 185,140 Z" />
        </svg>
      </div>

      {/* Decorative Warm Saffron Radial Glow Background */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-emerald-700/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Top Header Bar */}
      <div className="w-full max-w-md flex justify-between items-center mb-5 z-10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse"></span>
          <span className="text-xs font-bold text-slate-600 font-devanagari">
            {language === 'mr' ? 'गणेशोत्सव २०२६ अधिकृत पोर्टल' : 'Ganeshotsav 2026 Official Portal'}
          </span>
        </div>

        {/* Language Selector */}
        <div className="flex items-center bg-stone-200/80 p-0.5 rounded-xl text-xs">
          <button
            type="button"
            onClick={() => setLanguage('mr')}
            className={`px-2.5 py-1 rounded-lg font-extrabold transition-all ${
              language === 'mr' ? 'bg-orange-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🚩 मराठी
          </button>
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`px-2.5 py-1 rounded-lg font-extrabold transition-all ${
              language === 'en' ? 'bg-orange-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            English
          </button>
        </div>
      </div>

      {/* Main SaaS Credentials Card */}
      <div className="w-full max-w-md bg-white border border-stone-200 shadow-xl rounded-3xl p-6 sm:p-8 z-10 relative font-sans">
        
        {/* Mandal Emblem Logo, Bappa Idol & Title */}
        <div className="text-center space-y-2 mb-5">
          <div className="flex items-center justify-center gap-3 mb-1">
            <div className="inline-flex items-center justify-center p-2 rounded-2xl bg-[#FAF8F5] border border-orange-500/20 shadow-sm">
              <img 
                src="/logo.png" 
                alt="पार्वती गणेश मंडळ विटा" 
                className="w-14 h-14 object-contain filter drop-shadow" 
              />
            </div>
            <div className="relative">
              <img 
                src="/ganesha.jpg" 
                alt="श्री पार्वती गणेश उत्सव मूर्ती २०२६" 
                className="w-14 h-14 object-cover rounded-2xl border-2 border-amber-500 shadow-md ring-2 ring-amber-300/40 filter drop-shadow" 
              />
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 bg-amber-700 text-white text-[7px] font-black px-1.5 py-0.2 rounded-full whitespace-nowrap shadow-xs font-devanagari">
                उत्सव मूर्ती
              </span>
            </div>
          </div>

          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight font-devanagari">
              {t('mandalTitle')}
            </h1>
            <p className="text-xs font-bold text-orange-600 tracking-widest uppercase mt-0.5 font-devanagari">
              {t('mandalSubtitle')}
            </p>
          </div>

          <p className="text-xs text-slate-500 font-medium font-devanagari">
            {language === 'mr' ? 'सुरक्षित मंडळ व्यवस्थापन व डिजिटल आर्थिक प्रणाली' : 'Digital Financial & Management System'}
          </p>
        </div>

        {/* Central Password Management Notice Badge */}
        <div className="mb-5 p-3 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200/80 shadow-xs flex items-start gap-2.5">
          <ShieldCheck className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
          <div className="text-[11px] text-slate-700 leading-snug">
            <span className="font-extrabold text-orange-950 font-devanagari block">
              {language === 'mr' ? '🔒 सुरक्षित अधिकृत प्रवेश (Strict Access Control):' : '🔒 Strict Authorized Access Control:'}
            </span>
            <span className="font-devanagari text-slate-600">
              {language === 'mr' 
                ? 'प्रवेश केवळ प्रतिक बामणे व प्रथमेश बामणे यांच्यासाठी राखीव आहे. सर्व पासवर्ड व्यवस्थापन व सुरक्षा प्रतिक बामणे यांच्याकडे आहे.'
                : 'Access restricted to Pratik Bamne & Prathamesh Bamne. All passwords are centrally managed by Pratik Bamne.'}
            </span>
          </div>
        </div>

        {/* Error Alert Message */}
        {errorMessage && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2 animate-fadeIn font-devanagari">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Role Selector Cards - Strictly Pratik Bamne & Prathamesh Bamne */}
        <div className="mb-5 space-y-2">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider font-devanagari">
            {language === 'mr' ? '१. अधिकृत अधिकारी निवडा (Select Officer):' : '1. Select Authorized Officer:'}
          </label>

          <div className="grid grid-cols-1 gap-2.5">
            {roles.map((r) => {
              const isSelected = selectedRole === r.role;
              return (
                <button
                  key={r.role}
                  type="button"
                  onClick={() => handleRoleSelect(r)}
                  className={`w-full flex items-center justify-between p-3 rounded-2xl border text-left transition-all ${
                    isSelected
                      ? 'bg-orange-50/90 border-orange-500 text-slate-900 ring-2 ring-orange-500/30 shadow-sm font-bold'
                      : 'bg-stone-50/60 border-stone-200 text-slate-700 hover:bg-stone-100/90'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      isSelected ? 'border-orange-600 bg-orange-600 text-white' : 'border-stone-300'
                    }`}>
                      {isSelected && <CheckCircle2 className="w-3 h-3" />}
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-slate-900 font-devanagari">
                        {language === 'mr' ? r.titleMr : r.titleEn}
                      </div>
                      <div className="text-[10px] text-slate-500 font-normal font-devanagari mt-0.5">{r.desc}</div>
                    </div>
                  </div>

                  <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border shrink-0 ${
                    isSelected
                      ? 'bg-orange-600 text-white border-orange-600'
                      : 'bg-stone-200 text-slate-600 border-stone-300'
                  }`}>
                    {r.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Credentials Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1 font-devanagari">
              {language === 'mr' ? 'ईमेल / आयडी (Email):' : 'Email Address:'}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 pl-10 text-xs font-medium text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all font-sans"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1 font-devanagari">
              <label className="block text-xs font-bold text-slate-700">
                {language === 'mr' ? 'पासवर्ड (Password):' : 'Password:'}
              </label>
              <button
                type="button"
                onClick={() => setIsForgotOpen(true)}
                className="text-[11px] font-bold text-orange-600 hover:text-orange-700 hover:underline flex items-center gap-1"
              >
                <KeyRound className="w-3 h-3" />
                <span>{language === 'mr' ? 'पासवर्ड विसरलात?' : 'Forgot Password?'}</span>
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 pl-10 pr-10 text-xs font-medium text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all font-sans"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700 p-0.5 transition-colors"
                title={showPassword ? (language === 'mr' ? 'पासवर्ड लपवा' : 'Hide password') : (language === 'mr' ? 'पासवर्ड दाखवा' : 'Show password')}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4 text-orange-600" />}
              </button>
            </div>
            <p className="text-[10px] text-slate-400 mt-1 font-devanagari">
              {language === 'mr' ? '🔐 सर्व खात्यांचे पासवर्ड प्रतिक बामणे (आयटी प्रमुख) यांच्यामार्फत नियंत्रित आहेत.' : '🔐 All account passwords are fully managed and secured by Pratik Bamne (IT Lead).'}
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-extrabold text-sm py-3 px-4 rounded-xl shadow-lg shadow-orange-600/25 transition-all flex items-center justify-center gap-2 transform active:scale-95 disabled:opacity-50 font-devanagari"
          >
            {isSubmitting ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>{language === 'mr' ? 'डॅशबोर्डवर प्रवेश करा' : 'Sign In to Dashboard'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Info Footer */}
        <div className="mt-4 pt-3 border-t border-stone-200 text-center">
          <p className="text-[11px] text-slate-500 font-devanagari">
            {language === 'mr' ? 'प्रतिक बामणे (IT Admin) किंवा प्रथमेश बामणे (Treasurer) निवडून लॉगिन करा.' : 'Select Pratik Bamne (IT Admin) or Prathamesh Bamne (Treasurer) to log in.'}
          </p>
        </div>

      </div>

      {/* Forgot Password Modal */}
      <ForgotPasswordModal isOpen={isForgotOpen} onClose={() => setIsForgotOpen(false)} />

      {/* Footer Info */}
      <footer className="mt-6 text-center text-xs text-slate-500 font-medium z-10">
        <p>© 2026 Parvati Ganesh Mandal, Vita • All Passwords Managed by Pratik Bamne</p>
      </footer>

    </div>
  );
};
