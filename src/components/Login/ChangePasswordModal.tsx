import React, { useState } from 'react';
import { useMandal } from '../../context/MandalContext';
import { X, Lock, CheckCircle2, ShieldCheck, Eye, EyeOff } from 'lucide-react';

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({ isOpen, onClose }) => {
  const { currentRole, language, t, updateUserPassword, userCredentials } = useMandal();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      setErrorMsg(language === 'mr' ? 'कृपया चालू पासवर्ड प्रविष्ट करा.' : 'Please enter current password.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg(language === 'mr' ? 'नवीन पासवर्ड जुळत नाही.' : 'New passwords do not match.');
      return;
    }
    if (newPassword.length < 6) {
      setErrorMsg(language === 'mr' ? 'पासवर्ड किमान ६ अक्षरी असणे आवश्यक आहे.' : 'Password must be at least 6 characters.');
      return;
    }

    setErrorMsg('');
    const matchedUser = userCredentials.find(u => u.role === currentRole);
    if (matchedUser) {
      await updateUserPassword(matchedUser.id, newPassword);
    } else {
      await updateUserPassword(currentRole, newPassword);
    }

    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn font-sans">
      <div className="bg-white border border-stone-200 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative my-8 text-slate-900">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600 border border-orange-200">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base font-devanagari">
                {language === 'mr' ? 'पासवर्ड बदला (Change Password)' : 'Change Password'}
              </h3>
              <p className="text-xs text-slate-500 font-devanagari">
                {language === 'mr' ? `पद: ${currentRole} (खाता सुरक्षितता)` : `Account: ${currentRole}`}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-900 hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {success ? (
          <div className="text-center py-6 space-y-3 font-devanagari">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto border border-emerald-200">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-black text-slate-900 text-base">
              {language === 'mr' ? 'पासवर्ड सुरक्षित जतन झाला!' : 'Password Updated Successfully!'}
            </h4>
            <p className="text-xs text-slate-500">
              {language === 'mr' ? 'तुमच्या खात्याचा गुप्त पासवर्ड अपडेट करण्यात आला आहे.' : 'Your security password has been changed.'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-devanagari">
            
            {errorMsg && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl font-bold">
                ⚠️ {errorMsg}
              </div>
            )}

            <div>
              <label className="block text-slate-700 font-bold mb-1">
                {language === 'mr' ? 'चालू असलेला पासवर्ड (Current Password) *' : 'Current Password *'}
              </label>
              <div className="relative">
                <input
                  type={showCurrent ? 'text' : 'password'}
                  required
                  placeholder="••••••••••••"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 pr-10 text-slate-900 focus:outline-none focus:border-orange-500 font-sans"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent(!showCurrent)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700 p-0.5"
                >
                  {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4 text-orange-600" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">
                {language === 'mr' ? 'नवीन पासवर्ड (New Password) *' : 'New Password *'}
              </label>
              <div className="relative">
                <input
                  type={showNew ? 'text' : 'password'}
                  required
                  minLength={6}
                  placeholder="••••••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 pr-10 text-slate-900 focus:outline-none focus:border-orange-500 font-sans"
                />
                <button
                  type="button"
                  onClick={() => setShowNew(!showNew)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700 p-0.5"
                >
                  {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4 text-orange-600" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">
                {language === 'mr' ? 'नवीन पासवर्डची खात्री करा (Confirm Password) *' : 'Confirm New Password *'}
              </label>
              <input
                type={showNew ? 'text' : 'password'}
                required
                minLength={6}
                placeholder="••••••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-orange-500 font-sans"
              />
            </div>

            <div className="pt-4 flex items-center justify-end gap-3 border-t border-stone-200">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-stone-100 font-bold"
              >
                {t('cancel')}
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold px-5 py-2.5 rounded-xl shadow-md transition-all"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{language === 'mr' ? 'अपडेट करा' : 'Update Password'}</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
