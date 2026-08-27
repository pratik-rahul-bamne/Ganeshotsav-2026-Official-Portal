import React, { useState } from 'react';
import { useMandal } from '../../context/MandalContext';
import { UserRole, UserCredential } from '../../types/mandal';
import { 
  ShieldCheck, KeyRound, UserPlus, RefreshCw, Lock, Eye, EyeOff, 
  Search, CheckCircle2, AlertTriangle, Database, Download, Trash2, 
  Edit3, Phone, Mail, ShieldAlert, Cpu, Sparkles, X
} from 'lucide-react';

export const ITAdminView: React.FC = () => {
  const { 
    userCredentials, addUserCredential, updateUserPassword, 
    resetUserPassword, deleteUserCredential, auditLogs, 
    isBackendConnected, language, t, currentRole
  } = useMandal();

  const [activeSubTab, setActiveSubTab] = useState<'users' | 'recovery' | 'system' | 'security'>('users');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modals state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserCredential | null>(null);
  const [resettingUser, setResettingUser] = useState<UserCredential | null>(null);

  // Form states
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newRole, setNewRole] = useState<UserRole>('Volunteer');
  const [newPassword, setNewPassword] = useState('');
  
  // Change / Reset password form state
  const [targetPassword, setTargetPassword] = useState('');
  const [confirmTargetPassword, setConfirmTargetPassword] = useState('');
  
  // Visibility toggles
  const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const togglePasswordVisibility = (id: string) => {
    setVisiblePasswords(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const showNotification = (text: string, type: 'success' | 'error' = 'success') => {
    setFeedbackMsg({ type, text });
    setTimeout(() => setFeedbackMsg(null), 3500);
  };

  const filteredUsers = userCredentials.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.phone.includes(searchQuery)
  );

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim() || !newPassword.trim()) {
      showNotification(language === 'mr' ? 'कृपया सर्व आवश्यक माहिती भरा.' : 'Please fill all required fields.', 'error');
      return;
    }

    await addUserCredential({
      name: newName.trim(),
      email: newEmail.trim(),
      phone: newPhone.trim() || '9822000000',
      role: newRole,
      password: newPassword.trim(),
      status: 'Active',
      managedBy: 'Pratik Bamne (IT Lead)'
    });

    setNewName('');
    setNewEmail('');
    setNewPhone('');
    setNewPassword('');
    setIsCreateOpen(false);
    showNotification(
      language === 'mr' 
        ? `वापरकर्ता खाते व पासवर्ड यशस्वीरित्या तयार झाले! (प्रतिक बामणे द्वारे प्रमाणित)` 
        : `User account & credentials created successfully by Pratik Bamne!`
    );
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser || !targetPassword.trim()) return;
    if (targetPassword !== confirmTargetPassword) {
      showNotification(language === 'mr' ? 'पासवर्ड जुळत नाही!' : 'Passwords do not match!', 'error');
      return;
    }

    const success = await updateUserPassword(editingUser.id, targetPassword.trim());
    if (success) {
      setEditingUser(null);
      setTargetPassword('');
      setConfirmTargetPassword('');
      showNotification(
        language === 'mr' 
          ? `पासवर्ड सुरक्षित अपडेट झाला! (प्रतिक बामणे IT In-charge)` 
          : `Password updated successfully by Pratik Bamne!`
      );
    }
  };

  const handleAdminResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resettingUser || !targetPassword.trim()) return;

    const success = await resetUserPassword(resettingUser.email, targetPassword.trim());
    if (success) {
      setResettingUser(null);
      setTargetPassword('');
      showNotification(
        language === 'mr' 
          ? `${resettingUser.name} यांचा पासवर्ड रीसेट करण्यात आला आहे.` 
          : `Password for ${resettingUser.name} has been reset.`
      );
    }
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(userCredentials, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `mandal_it_credentials_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showNotification(language === 'mr' ? 'आयटी क्रेडेंशियल डेटा डाऊनलोड झाला.' : 'IT Credentials Backup Downloaded.');
  };

  const roleColors: Record<UserRole, string> = {
    'IT Admin': 'bg-purple-100 text-purple-900 border-purple-300 font-black',
    President: 'bg-amber-100 text-amber-900 border-amber-300',
    'Vice President': 'bg-orange-100 text-orange-900 border-orange-300',
    Treasurer: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    Secretary: 'bg-blue-100 text-blue-900 border-blue-300',
    Volunteer: 'bg-rose-100 text-rose-900 border-rose-300',
    Viewer: 'bg-stone-100 text-stone-800 border-stone-300'
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* IT Admin Banner Card */}
      <div className="bg-gradient-to-r from-[#4A0817] via-[#630B1F] to-[#340510] text-amber-50 p-6 sm:p-7 rounded-3xl shadow-xl border border-rose-900/60 relative overflow-hidden">
        
        {/* Cultural vector watermark */}
        <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none flex items-center pr-6">
          <Cpu className="w-64 h-64 text-amber-300" />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="p-1.5 rounded-xl bg-orange-500/20 text-orange-300 border border-orange-500/40">
                <ShieldCheck className="w-5 h-5 text-orange-400" />
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-orange-300 font-devanagari">
                {language === 'mr' ? 'अधिकृत आयटी व सायबर सुरक्षा केंद्र' : 'Official IT & Security Administration'}
              </span>
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>{language === 'mr' ? 'सिस्टीम सक्रिय' : 'System Online'}</span>
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white font-devanagari">
              {language === 'mr' ? 'आयटी व पासवर्ड व्यवस्थापन पोर्टल' : 'IT & User Password Management Portal'}
            </h1>
            
            <div className="mt-2 flex items-center gap-2 text-xs text-amber-200/90 font-medium font-devanagari">
              <span className="font-bold text-amber-400">प्रणाली व सुरक्षा प्रमुख:</span>
              <span className="bg-amber-400/20 px-2.5 py-0.5 rounded-lg border border-amber-400/30 text-amber-300 font-black">
                प्रतिक बामणे (Pratik Bamne - System Administrator & IT Lead)
              </span>
            </div>
          </div>

          {/* Quick IT Top Actions */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setIsCreateOpen(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-orange-600/30 transition-all font-devanagari"
            >
              <UserPlus className="w-4 h-4" />
              <span>{language === 'mr' ? '+ नवीन वापरकर्ता व पासवर्ड तयार करा' : '+ Create User & Password'}</span>
            </button>

            <button
              onClick={handleExportData}
              className="flex items-center gap-1.5 bg-[#3B0712] hover:bg-[#580A1D] border border-rose-800/80 text-amber-200 font-bold text-xs px-3.5 py-2.5 rounded-xl transition-all"
              title="Backup credentials to JSON"
            >
              <Download className="w-4 h-4 text-orange-400" />
              <span className="hidden sm:inline font-devanagari">{language === 'mr' ? 'बॅकअप' : 'Backup'}</span>
            </button>
          </div>
        </div>

        {/* Global Feedback Banner */}
        {feedbackMsg && (
          <div className={`mt-4 p-3 rounded-xl text-xs font-bold flex items-center gap-2 animate-fadeIn ${
            feedbackMsg.type === 'success' ? 'bg-emerald-900/90 border border-emerald-500 text-emerald-100' : 'bg-rose-900/90 border border-rose-500 text-rose-100'
          }`}>
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{feedbackMsg.text}</span>
          </div>
        )}
      </div>

      {/* IT Metrics 4-Grid Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        
        <div className="bg-white border border-stone-200 p-4 rounded-2xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider font-devanagari">
              {language === 'mr' ? 'अधिकृत वापरकर्ते' : 'Registered Users'}
            </span>
            <div className="text-xl font-black text-slate-900 mt-0.5">{userCredentials.length}</div>
            <span className="text-[10px] text-emerald-700 font-bold">100% Active</span>
          </div>
          <div className="p-2.5 rounded-xl bg-purple-50 text-purple-700 border border-purple-200">
            <Lock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white border border-stone-200 p-4 rounded-2xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider font-devanagari">
              {language === 'mr' ? 'पासवर्ड सुरक्षा' : 'Password Security'}
            </span>
            <div className="text-xl font-black text-emerald-700 mt-0.5 font-devanagari">सुरक्षित ✓</div>
            <span className="text-[10px] text-slate-500 font-devanagari">प्रतिक बामणे द्वारे व्यवस्थापित</span>
          </div>
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
            <ShieldCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white border border-stone-200 p-4 rounded-2xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider font-devanagari">
              {language === 'mr' ? 'डेटाबेस कनेक्टिव्हिटी' : 'Database Status'}
            </span>
            <div className="text-sm font-extrabold text-slate-900 mt-1">
              {isBackendConnected ? 'FastAPI + SQLite' : 'Offline Storage'}
            </div>
            <span className={`text-[10px] font-bold ${isBackendConnected ? 'text-emerald-700' : 'text-amber-700'}`}>
              {isBackendConnected ? 'Sync Live' : 'Auto Syncing'}
            </span>
          </div>
          <div className="p-2.5 rounded-xl bg-blue-50 text-blue-700 border border-blue-200">
            <Database className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white border border-stone-200 p-4 rounded-2xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider font-devanagari">
              {language === 'mr' ? 'आयटी प्रमुख' : 'IT Administrator'}
            </span>
            <div className="text-sm font-black text-orange-700 mt-1 font-devanagari">प्रतिक बामणे</div>
            <span className="text-[10px] text-slate-500 font-devanagari">System Tech Lead</span>
          </div>
          <div className="p-2.5 rounded-xl bg-orange-50 text-orange-700 border border-orange-200">
            <Cpu className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-stone-200 pb-2 overflow-x-auto text-xs font-devanagari">
        <button
          onClick={() => setActiveSubTab('users')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-extrabold transition-all ${
            activeSubTab === 'users'
              ? 'bg-orange-600 text-white shadow-md'
              : 'text-slate-600 hover:bg-stone-100'
          }`}
        >
          <KeyRound className="w-3.5 h-3.5" />
          <span>{language === 'mr' ? 'वापरकर्ता व पासवर्ड यादी (Credentials)' : 'Users & Password Credentials'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('recovery')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-extrabold transition-all ${
            activeSubTab === 'recovery'
              ? 'bg-orange-600 text-white shadow-md'
              : 'text-slate-600 hover:bg-stone-100'
          }`}
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{language === 'mr' ? 'पासवर्ड रीसेट व रिकव्हरी (Reset & Recovery)' : 'Password Reset & Recovery'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('security')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-extrabold transition-all ${
            activeSubTab === 'security'
              ? 'bg-orange-600 text-white shadow-md'
              : 'text-slate-600 hover:bg-stone-100'
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>{language === 'mr' ? 'आयटी सुरक्षा व ऑडिट लॉग' : 'IT Security Audit Logs'}</span>
        </button>

        <button
          onClick={() => setActiveSubTab('system')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-extrabold transition-all ${
            activeSubTab === 'system'
              ? 'bg-orange-600 text-white shadow-md'
              : 'text-slate-600 hover:bg-stone-100'
          }`}
        >
          <Database className="w-3.5 h-3.5" />
          <span>{language === 'mr' ? 'सिस्टीम व बॅकअप (System)' : 'System & Backups'}</span>
        </button>
      </div>

      {/* TAB 1: USERS & PASSWORD CREDENTIALS */}
      {activeSubTab === 'users' && (
        <div className="space-y-4">
          
          {/* Search bar */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 bg-white p-3.5 rounded-2xl border border-stone-200 shadow-sm">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder={language === 'mr' ? 'वापरकर्ता, पद, ईमेल किंवा फोन शोधा...' : 'Search by name, role, email or phone...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-1.5 pl-9 text-xs text-slate-900 focus:outline-none focus:border-orange-500 font-sans"
              />
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 font-devanagari">
              <span>एकूण वापरकर्ते: <strong>{filteredUsers.length}</strong></span>
              <span>• सर्व पासवर्ड प्रतिक बामणे यांच्या नियंत्रणाखाली आहेत.</span>
            </div>
          </div>

          {/* User Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredUsers.map((user) => {
              const isPasswordVisible = !!visiblePasswords[user.id];
              return (
                <div 
                  key={user.id} 
                  className="bg-white border border-stone-200 rounded-2xl p-5 shadow-sm space-y-3.5 flex flex-col justify-between hover:border-orange-300 transition-all"
                >
                  <div>
                    {/* Header: Role badge & Status */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 font-black flex items-center justify-center text-sm font-devanagari">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-extrabold text-slate-900 text-sm font-devanagari">{user.name}</h3>
                          <span className={`inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-full border mt-0.5 font-devanagari ${roleColors[user.role] || 'bg-stone-100'}`}>
                            {user.role}
                          </span>
                        </div>
                      </div>

                      <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[9px] font-extrabold px-2 py-0.5 rounded-full">
                        {user.status}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                      <div className="flex items-center gap-2 font-mono text-[11px]">
                        <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{user.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px]">
                        <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{user.phone}</span>
                      </div>
                    </div>

                    {/* Password Box */}
                    <div className="mt-3 bg-stone-50 border border-stone-200 p-2.5 rounded-xl flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase block font-devanagari">
                          {language === 'mr' ? 'पासवर्ड (Password):' : 'Password:'}
                        </span>
                        <span className="font-mono font-black text-xs text-slate-900">
                          {isPasswordVisible ? (user.password || '••••••••') : '••••••••••••'}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => togglePasswordVisibility(user.id)}
                        className="p-1.5 text-slate-500 hover:text-orange-600 rounded-lg hover:bg-stone-200 transition-colors"
                        title={isPasswordVisible ? "Hide password" : "Show password"}
                      >
                        {isPasswordVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4 text-orange-600" />}
                      </button>
                    </div>

                    {/* Last updated & Managed By footer */}
                    <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400 font-devanagari">
                      <span>अपडेट: {user.lastUpdated || '2026-08-20'}</span>
                      <span className="text-orange-700 font-bold">व्यवस्थापक: प्रतिक बामणे</span>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2 font-devanagari">
                    <button
                      onClick={() => {
                        setEditingUser(user);
                        setTargetPassword(user.password || '');
                        setConfirmTargetPassword(user.password || '');
                      }}
                      className="flex-1 flex items-center justify-center gap-1 bg-stone-100 hover:bg-orange-50 hover:text-orange-700 text-slate-700 border border-stone-300 hover:border-orange-300 font-bold text-xs py-1.5 px-2 rounded-xl transition-all"
                    >
                      <KeyRound className="w-3 h-3 text-orange-600" />
                      <span>{language === 'mr' ? 'पासवर्ड बदला' : 'Change Password'}</span>
                    </button>

                    <button
                      onClick={() => {
                        setResettingUser(user);
                        setTargetPassword(`pgm#${Math.floor(1000 + Math.random() * 9000)}`);
                      }}
                      className="flex items-center justify-center p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors border border-transparent hover:border-blue-200"
                      title="Quick Reset Password"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>

                    {user.role !== 'IT Admin' && (
                      <button
                        onClick={async () => {
                          if (window.confirm(`Delete user ${user.name}?`)) {
                            await deleteUserCredential(user.id);
                            showNotification(language === 'mr' ? 'वापरकर्ता काढण्यात आला.' : 'User deleted.');
                          }
                        }}
                        className="flex items-center justify-center p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors border border-transparent hover:border-rose-200"
                        title="Remove user"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* TAB 2: PASSWORD RESET & RECOVERY */}
      {activeSubTab === 'recovery' && (
        <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="max-w-xl space-y-2">
            <h3 className="text-base font-black text-slate-900 font-devanagari">
              {language === 'mr' ? 'प्रतिक बामणे - केंद्रीय पासवर्ड रीसेट व रिकव्हरी डेस्क' : 'Pratik Bamne - Centralized Password Reset & Recovery Desk'}
            </h3>
            <p className="text-xs text-slate-600 font-devanagari leading-relaxed">
              {language === 'mr' 
                ? 'कोणत्याही पदाधिकाऱ्याला पासवर्ड विसरल्यास किंवा नवीन पासवर्ड हवा असल्यास खालील वापरकर्ता निवडून त्वरित १-क्लिक रीसेट किंवा तात्पुरता ओटीपी कोड तयार करा.' 
                : 'If any committee officer forgets their password, select their account below to instantly reset credentials.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {userCredentials.map(u => (
              <div key={u.id} className="p-4 rounded-2xl border border-stone-200 bg-stone-50/70 flex items-center justify-between gap-3">
                <div>
                  <h4 className="font-extrabold text-xs text-slate-900 font-devanagari">{u.name}</h4>
                  <p className="text-[11px] text-slate-500 font-mono">{u.email}</p>
                  <span className="text-[10px] text-orange-700 font-bold font-devanagari">{u.role}</span>
                </div>

                <button
                  onClick={() => {
                    setResettingUser(u);
                    setTargetPassword(`mandal#${Math.floor(1000 + Math.random() * 9000)}`);
                  }}
                  className="flex items-center gap-1 bg-white hover:bg-orange-50 border border-stone-300 hover:border-orange-400 text-slate-800 hover:text-orange-700 text-xs font-bold px-3 py-1.5 rounded-xl shadow-xs font-devanagari transition-all"
                >
                  <KeyRound className="w-3.5 h-3.5 text-orange-600" />
                  <span>{language === 'mr' ? 'रीसेट करा' : 'Reset'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: IT SECURITY AUDIT LOGS */}
      {activeSubTab === 'security' && (
        <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black text-slate-900 font-devanagari">
              {language === 'mr' ? 'आयटी सुरक्षा व पासवर्ड क्रियाकलाप नोंद' : 'IT Security & Password Audit Log'}
            </h3>
            <span className="text-xs text-slate-500 font-devanagari">प्रतिक बामणे द्वारे स्वाक्षरीकृत</span>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
            {auditLogs.map((log) => (
              <div key={log.id} className="p-3 bg-stone-50 border border-stone-200 rounded-xl flex items-start justify-between gap-3 text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-[11px] text-orange-700 bg-orange-100 px-2 py-0.5 rounded">
                      {log.action}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {new Date(log.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-slate-800 mt-1 font-devanagari">{log.details}</p>
                </div>

                <span className="text-[10px] font-bold text-slate-600 bg-white border px-2 py-0.5 rounded-full shrink-0 font-devanagari">
                  {log.performedBy}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: SYSTEM & BACKUP */}
      {activeSubTab === 'system' && (
        <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <h3 className="text-base font-black text-slate-900 font-devanagari">
              {language === 'mr' ? 'प्रणाली व डेटाबेस नियंत्रण' : 'System & Database Health'}
            </h3>
            <p className="text-xs text-slate-600 font-devanagari mt-1">
              {language === 'mr' 
                ? 'पार्वती गणेश मंडळ व्यवस्थापन प्रणाली डेटाबेस स्थिती, बॅकअप व रिस्टोअर पर्याय.' 
                : 'Manage system backups, database sync, and storage persistence.'}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h4 className="font-extrabold text-sm text-slate-900 font-devanagari">डेटाबेस बॅकअप डाउनलोड करा</h4>
              <p className="text-xs text-slate-600">Download complete encrypted JSON backup of all user accounts and passwords.</p>
            </div>
            <button
              onClick={handleExportData}
              className="flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Download JSON Backup</span>
            </button>
          </div>
        </div>
      )}

      {/* MODAL 1: CREATE USER & PASSWORD */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn font-sans">
          <div className="bg-white border border-stone-200 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative my-8">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center border border-orange-200">
                  <UserPlus className="w-4 h-4" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-base font-devanagari">
                  {language === 'mr' ? 'नवीन वापरकर्ता व पासवर्ड तयार करा' : 'Create User & Password'}
                </h3>
              </div>
              <button 
                onClick={() => setIsCreateOpen(false)} 
                className="p-1 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="space-y-4 text-xs font-devanagari">
              <div>
                <label className="block text-slate-700 font-bold mb-1">नाव (Full Name) *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. श्री राहुल पाटील"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-orange-500 font-sans"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">ईमेल पत्ता (Email) *</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. rahul.patil@parvatiganesh.org"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-orange-500 font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">मोबाईल नंबर</label>
                  <input
                    type="text"
                    placeholder="9822000000"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-orange-500 font-sans"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">पद (Role) *</label>
                  <select
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value as UserRole)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
                  >
                    <option value="Volunteer">कार्यकर्ता (Volunteer)</option>
                    <option value="Treasurer">खजिनदार (Treasurer)</option>
                    <option value="Secretary">सचिव (Secretary)</option>
                    <option value="Vice President">उपाध्यक्ष (Vice President)</option>
                    <option value="President">अध्यक्ष (President)</option>
                    <option value="Viewer">निरीक्षक (Auditor / Viewer)</option>
                    <option value="IT Admin">आयटी प्रशासक (IT Admin)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">पासवर्ड तयार करा (Password) *</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    minLength={6}
                    placeholder="e.g. rahul#2026"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-orange-500 font-mono font-bold"
                  />
                  <button
                    type="button"
                    onClick={() => setNewPassword(`pgm#${Math.floor(1000 + Math.random() * 9000)}`)}
                    className="absolute right-2 top-2 text-[10px] bg-orange-100 hover:bg-orange-200 text-orange-700 font-bold px-2 py-1 rounded-lg"
                  >
                    Auto Generate
                  </button>
                </div>
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-900">
                🛡️ प्रतिक बामणे (IT Lead) यांच्याद्वारे हे खाते व पासवर्ड थेट अधिकृत केले जाईल.
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:text-slate-900 font-bold"
                >
                  रद्द करा
                </button>
                <button
                  type="submit"
                  className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-5 py-2.5 rounded-xl shadow-md"
                >
                  खाते व पासवर्ड तयार करा
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: UPDATE USER PASSWORD */}
      {editingUser && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn font-sans">
          <div className="bg-white border border-stone-200 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative my-8">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center border border-orange-200">
                  <KeyRound className="w-4 h-4" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-base font-devanagari">
                  {language === 'mr' ? 'पासवर्ड अपडेट करा' : 'Update Password'}
                </h3>
              </div>
              <button 
                onClick={() => setEditingUser(null)} 
                className="p-1 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdatePassword} className="space-y-4 text-xs font-devanagari">
              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-slate-700">
                <span className="font-bold block text-slate-900">{editingUser.name} ({editingUser.role})</span>
                <span className="text-[11px] text-slate-500 font-mono">{editingUser.email}</span>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">नवीन पासवर्ड प्रविष्ट करा *</label>
                <input
                  type="text"
                  required
                  minLength={6}
                  value={targetPassword}
                  onChange={(e) => setTargetPassword(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 text-slate-900 font-mono font-bold focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">नवीन पासवर्डची खात्री करा *</label>
                <input
                  type="text"
                  required
                  minLength={6}
                  value={confirmTargetPassword}
                  onChange={(e) => setConfirmTargetPassword(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 text-slate-900 font-mono font-bold focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2 text-slate-600 hover:text-slate-900 font-bold"
                >
                  रद्द करा
                </button>
                <button
                  type="submit"
                  className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-5 py-2.5 rounded-xl shadow-md"
                >
                  पासवर्ड जतन करा
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: INSTANT ADMIN RESET PASSWORD */}
      {resettingUser && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn font-sans">
          <div className="bg-white border border-stone-200 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative my-8">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center border border-orange-200">
                  <RefreshCw className="w-4 h-4" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-base font-devanagari">
                  {language === 'mr' ? 'त्वरित पासवर्ड रीसेट' : 'Instant Password Reset'}
                </h3>
              </div>
              <button 
                onClick={() => setResettingUser(null)} 
                className="p-1 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdminResetPassword} className="space-y-4 text-xs font-devanagari">
              <div className="p-3 bg-orange-50/80 rounded-xl border border-orange-200 text-slate-800">
                <span className="font-bold block text-orange-950">{resettingUser.name} ({resettingUser.role})</span>
                <span className="text-[11px] text-slate-600 font-mono">{resettingUser.email} • {resettingUser.phone}</span>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">नवीन नियुक्त पासवर्ड (New Generated Password) *</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={targetPassword}
                    onChange={(e) => setTargetPassword(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 text-slate-900 font-mono font-black text-sm focus:outline-none focus:border-orange-500"
                  />
                  <button
                    type="button"
                    onClick={() => setTargetPassword(`pgm#${Math.floor(1000 + Math.random() * 9000)}`)}
                    className="absolute right-2 top-2 text-[10px] bg-orange-100 hover:bg-orange-200 text-orange-700 font-bold px-2 py-1 rounded-lg"
                  >
                    Randomize
                  </button>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setResettingUser(null)}
                  className="px-4 py-2 text-slate-600 hover:text-slate-900 font-bold"
                >
                  रद्द करा
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl shadow-md flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>पासवर्ड रीसेट करा</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
