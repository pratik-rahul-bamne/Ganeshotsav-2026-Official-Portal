import React, { useState } from 'react';
import { useMandal } from '../../context/MandalContext';
import { X, Award, CheckCircle2 } from 'lucide-react';

interface AddSponsorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddSponsorModal: React.FC<AddSponsorModalProps> = ({ isOpen, onClose }) => {
  const { addSponsor, language, t } = useMandal();

  const [businessName, setBusinessName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<'Main Sponsor' | 'Title Sponsor' | 'Gold Sponsor' | 'Silver Sponsor' | 'Banner Sponsor'>('Gold Sponsor');
  const [amount, setAmount] = useState('25000');
  const [paidAmount, setPaidAmount] = useState('25000');
  const [benefits, setBenefits] = useState('Banner + Stage Announcement');
  const [agreementStatus, setAgreementStatus] = useState<'Agreed' | 'Pending' | 'Signed'>('Signed');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !amount) return;

    const amtNum = Number(amount);
    const paidNum = Number(paidAmount);
    const status = paidNum >= amtNum ? 'Paid' : paidNum > 0 ? 'Partial' : 'Pending';

    await addSponsor({
      businessName: businessName.trim(),
      contactPerson: contactPerson.trim() || 'Manager',
      phone: phone.trim() || '98XXXXXXXX',
      category,
      amount: amtNum,
      paidAmount: paidNum,
      status,
      benefits: benefits.trim() || 'Flex Banner Branding',
      agreementStatus
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn font-sans">
      <div className="bg-white border border-stone-200 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8">
        
        <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-700 border border-amber-200">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base font-devanagari">
                {language === 'mr' ? 'नवीन प्रायोजक जोडा' : 'Add Sponsor & Partner'}
              </h3>
              <p className="text-xs text-slate-500 font-devanagari">
                {language === 'mr' ? 'कंपनी प्रायोजकत्व व डिजिटल बॅनर सोयी नोंदवा' : 'Track corporate sponsorship & banner benefits'}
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

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          <div>
            <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('companyName')} *</label>
            <input
              type="text"
              required
              placeholder="e.g. XYZ Traders & Agro"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 font-devanagari"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('contactPerson')}</label>
              <input
                type="text"
                placeholder="e.g. Mahesh Shah"
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 font-devanagari"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('mobileNumber')}</label>
              <input
                type="text"
                placeholder="e.g. 9890011223"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">प्रायोजक श्रेणी</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
              >
                <option value="Title Sponsor">मुख्य टायटल प्रायोजक (Title Sponsor)</option>
                <option value="Main Sponsor">मुख्य प्रायोजक (Main Sponsor)</option>
                <option value="Gold Sponsor">गोल्ड प्रायोजक (Gold Sponsor)</option>
                <option value="Silver Sponsor">सिल्व्हर प्रायोजक (Silver Sponsor)</option>
                <option value="Banner Sponsor">बॅनर प्रायोजक (Banner Sponsor)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('agreedAmount')} *</label>
              <input
                type="number"
                required
                min="1"
                placeholder="e.g. 25000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 font-bold focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('receivedAmount')}</label>
              <input
                type="number"
                value={paidAmount}
                onChange={(e) => setPaidAmount(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 font-bold focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">करार स्थिती</label>
              <select
                value={agreementStatus}
                onChange={(e) => setAgreementStatus(e.target.value as any)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
              >
                <option value="Signed">स्वाक्षरी झालेला करार (Signed)</option>
                <option value="Agreed">तोंडी करार (Verbal Agreement)</option>
                <option value="Pending">प्रलंबित चर्चा (Pending)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('benefits')}</label>
            <input
              type="text"
              placeholder="e.g. Main Entrance Arch Flex Banner + 10 Daily Announcements"
              value={benefits}
              onChange={(e) => setBenefits(e.target.value)}
              className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
            />
          </div>

          <div className="pt-4 flex items-center justify-end gap-3 border-t border-stone-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-stone-100 text-xs font-bold font-devanagari"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold px-5 py-2.5 rounded-xl shadow-md shadow-orange-600/20 text-xs transition-all font-devanagari"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{t('save')}</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
