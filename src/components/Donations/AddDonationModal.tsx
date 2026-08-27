import React, { useState, useEffect } from 'react';
import { useMandal } from '../../context/MandalContext';
import { PaymentMethod } from '../../types/mandal';
import { X, HeartHandshake, IndianRupee, CheckCircle2, Calendar } from 'lucide-react';

interface AddDonationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddDonationModal: React.FC<AddDonationModalProps> = ({ isOpen, onClose }) => {
  const { addDonation, members, setViewingReceipt, selectedYear, language, t } = useMandal();

  const [donorName, setDonorName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [transactionId, setTransactionId] = useState('');
  const [purpose, setPurpose] = useState(`Ganesh Utsav ${selectedYear}`);
  const [collectedBy, setCollectedBy] = useState(members[0]?.name || 'Pratik Bamne');
  const [date, setDate] = useState(`${selectedYear}-08-17`);
  const [remarks, setRemarks] = useState('');

  useEffect(() => {
    setDate(`${selectedYear}-08-17`);
    setPurpose(`Ganesh Utsav ${selectedYear}`);
  }, [selectedYear]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName || !amount || Number(amount) <= 0) return;

    const createdDonation = await addDonation({
      donorName: donorName.trim(),
      phone: phone.trim() || '98XXXXXXXX',
      address: address.trim() || 'Vita',
      amount: Number(amount),
      paymentMethod,
      transactionId: transactionId.trim() || (paymentMethod === 'UPI' ? `UPI-${Math.floor(10000000 + Math.random() * 90000000)}` : undefined),
      purpose: purpose.trim(),
      collectedBy,
      date,
      remarks: remarks.trim()
    });

    onClose();
    // Automatically display the digital receipt modal right after saving!
    setViewingReceipt(createdDonation);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn font-sans">
      <div className="bg-white border border-stone-200 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8 text-slate-900">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600 border border-orange-200">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base font-devanagari flex items-center gap-2">
                <span>{language === 'mr' ? 'नवीन देणगी नोंदवा' : 'New Donation Entry'}</span>
                <span className="text-xs bg-orange-100 text-orange-800 border border-orange-300 font-extrabold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-orange-600" />
                  {selectedYear}
                </span>
              </h3>
              <p className="text-xs text-slate-500 font-devanagari">
                {language === 'mr' ? `वर्ष ${selectedYear} साठी डिजिटल पावती व QR कोड तयार होईल` : `Generates instant digital receipt for ${selectedYear}`}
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

        {/* Entry Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('donorName')} *</label>
              <input
                type="text"
                required
                placeholder="e.g. Rahul Patil"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 font-devanagari"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('mobileNumber')}</label>
              <input
                type="text"
                placeholder="e.g. 9822198221"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('address')}</label>
            <input
              type="text"
              placeholder="e.g. MG Road, Vita"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 font-devanagari"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('amount')} *</label>
              <div className="relative">
                <input
                  type="number"
                  required
                  min="1"
                  placeholder="e.g. 5001"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl pl-9 pr-3.5 py-2 text-slate-900 font-black text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20"
                />
                <IndianRupee className="w-4 h-4 text-emerald-700 absolute left-3 top-2.5" />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('paymentMethod')}</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
              >
                <option value="UPI">UPI (Google Pay / PhonePe / Paytm)</option>
                <option value="Cash">रोख जमा (Cash Collection)</option>
                <option value="Bank">बँक ट्रान्सफर (Bank / NEFT)</option>
                <option value="Cheque">चेक (Cheque)</option>
              </select>
            </div>
          </div>

          {paymentMethod !== 'Cash' && (
            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('transactionId')}</label>
              <input
                type="text"
                placeholder="e.g. UPI-9832128741"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20"
              />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('purpose')}</label>
              <select
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
              >
                <option value={`Ganesh Utsav ${selectedYear}`}>गणेशोत्सव {selectedYear}</option>
                <option value="Annadan / Mahaprasad">अन्नदान / महाप्रसाद</option>
                <option value="Murti Sponsorship">श्री मूर्ती प्रायोजकत्व</option>
                <option value="Decoration Sponsorship">देखावा / सजावट</option>
                <option value="Cultural Program">सांस्कृतिक कार्यक्रम</option>
                <option value="General Donation">सर्वसाधारण देणगी</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('collectedBy')}</label>
              <select
                value={collectedBy}
                onChange={(e) => setCollectedBy(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
              >
                {members.map(m => (
                  <option key={m.id} value={m.name}>{m.name} ({m.role})</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('date')}</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('remarks')}</label>
              <input
                type="text"
                placeholder="e.g. Special Aarti request"
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
              />
            </div>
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
              <span>{t('saveAndReceipt')} ({selectedYear})</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
