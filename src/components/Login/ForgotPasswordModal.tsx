import React, { useState } from 'react';
import { useMandal } from '../../context/MandalContext';
import { X, KeyRound, CheckCircle2, Send, Lock } from 'lucide-react';

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({ isOpen, onClose }) => {
  const { language, t, resetUserPassword } = useMandal();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [contactInput, setContactInput] = useState('pratik.bamne@parvatiganesh.org');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  if (!isOpen) return null;

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactInput.trim()) return;
    setStep(2);
    setOtp('123456'); // Simulated default OTP
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== '123456' && otp.length < 4) return;
    setStep(3);
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword !== confirmPassword) return;

    await resetUserPassword(contactInput, newPassword);
    setSuccessMsg(true);
    setTimeout(() => {
      setSuccessMsg(false);
      setStep(1);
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
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base font-devanagari">
                {language === 'mr' ? 'पासवर्ड विसरलात? (Forgot Password)' : 'Forgot Password'}
              </h3>
              <p className="text-xs text-slate-500 font-devanagari">
                {language === 'mr' ? 'सुरक्षित OTP द्वारे पासवर्ड रिसेट करा (आयटी प्रमुख: प्रतिक बामणे)' : 'Reset password using OTP (Managed by Pratik Bamne)'}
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

        {/* Step Indicators */}
        <div className="flex items-center justify-between mb-6 px-2 text-xs font-devanagari">
          <div className={`flex items-center gap-1 font-bold ${step >= 1 ? 'text-orange-600' : 'text-slate-400'}`}>
            <span className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center text-[10px]">1</span>
            <span>{language === 'mr' ? 'ओळख' : 'Verify'}</span>
          </div>
          <div className="w-8 h-0.5 bg-stone-200"></div>
          <div className={`flex items-center gap-1 font-bold ${step >= 2 ? 'text-orange-600' : 'text-slate-400'}`}>
            <span className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center text-[10px]">2</span>
            <span>OTP</span>
          </div>
          <div className="w-8 h-0.5 bg-stone-200"></div>
          <div className={`flex items-center gap-1 font-bold ${step >= 3 ? 'text-orange-600' : 'text-slate-400'}`}>
            <span className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center text-[10px]">3</span>
            <span>{language === 'mr' ? 'नवीन पासवर्ड' : 'Reset'}</span>
          </div>
        </div>

        {successMsg ? (
          <div className="text-center py-6 space-y-3 font-devanagari">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto border border-emerald-200">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-black text-slate-900 text-base">
              {language === 'mr' ? 'पासवर्ड यशस्वीरित्या बदलला!' : 'Password Reset Successfully!'}
            </h4>
            <p className="text-xs text-slate-500">
              {language === 'mr' ? 'तुम्ही आता नवीन पासवर्डने रि-लॉगिन करू शकता. (प्रतिक बामणे IT द्वारे प्रमाणित)' : 'You can now login with your updated password managed by Pratik Bamne.'}
            </p>
          </div>
        ) : (
          <>
            {/* Step 1: Send OTP */}
            {step === 1 && (
              <form onSubmit={handleSendOTP} className="space-y-4 text-xs font-devanagari">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    {language === 'mr' ? 'नोंदणीकृत ईमेल किंवा मोबाईल नंबर *' : 'Registered Email or Mobile Number *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. pratik.bamne@parvatiganesh.org or treasurer@parvatiganesh.org"
                    value={contactInput}
                    onChange={(e) => setContactInput(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-orange-500 font-sans"
                  />
                </div>

                <div className="p-3 bg-orange-50/60 border border-orange-200 rounded-xl text-[11px] text-orange-900">
                  ℹ️ {language === 'mr' ? 'सुरक्षितता सूचना: केवळ प्रतिक बामणे व प्रथमेश बामणे यांचे ईमेल आयडी नोंदणीकृत आहेत.' : 'Security Notice: Strictly registered for Pratik Bamne and Prathamesh Bamne.'}
                </div>

                <div className="pt-2 flex justify-end gap-3 border-t border-stone-200">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-xl text-slate-600 hover:text-slate-900 font-bold"
                  >
                    {t('cancel')}
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold px-5 py-2.5 rounded-xl shadow-md"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{language === 'mr' ? 'OTP पाठवा' : 'Send OTP'}</span>
                  </button>
                </div>
              </form>
            )}

            {/* Step 2: Enter OTP */}
            {step === 2 && (
              <form onSubmit={handleVerifyOTP} className="space-y-4 text-xs font-devanagari">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    {language === 'mr' ? 'प्राप्त झालेला ४/६ अंकी OTP प्रविष्ट करा *' : 'Enter 6-Digit OTP *'}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="e.g. 123456"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 text-slate-900 text-center font-mono font-black text-lg focus:outline-none focus:border-orange-500"
                  />
                  <p className="text-[10px] text-slate-400 mt-1 text-center font-sans">
                    {language === 'mr' ? 'डेमो पासवर्ड OTP कोड: 123456' : 'Demo OTP Code: 123456'}
                  </p>
                </div>

                <div className="pt-2 flex justify-end gap-3 border-t border-stone-200">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-4 py-2 rounded-xl text-slate-600 hover:text-slate-900 font-bold"
                  >
                    {language === 'mr' ? 'मागे' : 'Back'}
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold px-5 py-2.5 rounded-xl shadow-md"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{language === 'mr' ? 'OTP पडताळा' : 'Verify OTP'}</span>
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: New Password */}
            {step === 3 && (
              <form onSubmit={handleResetPassword} className="space-y-4 text-xs font-devanagari">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    {language === 'mr' ? 'नवीन पासवर्ड प्रविष्ट करा *' : 'New Password *'}
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    placeholder="••••••••••••"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-orange-500 font-sans"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    {language === 'mr' ? 'पासवर्डची खात्री करा (Confirm Password) *' : 'Confirm New Password *'}
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    placeholder="••••••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-orange-500 font-sans"
                  />
                  {newPassword && confirmPassword && newPassword !== confirmPassword && (
                    <p className="text-[10px] text-rose-600 font-bold mt-1">
                      {language === 'mr' ? 'पासवर्ड जुळत नाही!' : 'Passwords do not match!'}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex justify-end gap-3 border-t border-stone-200">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-4 py-2 rounded-xl text-slate-600 hover:text-slate-900 font-bold"
                  >
                    {language === 'mr' ? 'मागे' : 'Back'}
                  </button>
                  <button
                    type="submit"
                    disabled={!newPassword || newPassword !== confirmPassword}
                    className="flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold px-5 py-2.5 rounded-xl shadow-md disabled:opacity-50"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>{language === 'mr' ? 'पासवर्ड जतन करा' : 'Save Password'}</span>
                  </button>
                </div>
              </form>
            )}
          </>
        )}

      </div>
    </div>
  );
};
