import React, { useState, useEffect } from 'react';
import { useMandal } from '../../context/MandalContext';
import { ExpenseCategory, PaymentMethod } from '../../types/mandal';
import { X, Wallet, IndianRupee, Upload, CheckCircle2 } from 'lucide-react';

interface AddExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddExpenseModal: React.FC<AddExpenseModalProps> = ({ isOpen, onClose }) => {
  const { addExpense, members, selectedYear, language, t } = useMandal();

  const categories: ExpenseCategory[] = [
    'Decoration', 'Sound System', 'Lighting', 'Stage', 'Mandap', 
    'Prasad', 'Pooja Material', 'Advertising', 'Printing', 
    'Cultural Programs', 'Security', 'Cleaning', 'Transportation', 'Miscellaneous'
  ];

  const [category, setCategory] = useState<ExpenseCategory>('Decoration');
  const [vendor, setVendor] = useState('');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [paidBy, setPaidBy] = useState(members[0]?.name || 'Rahul Patil');
  const [date, setDate] = useState(`${selectedYear}-08-15`);
  const [billNo, setBillNo] = useState('');
  const [simulatedFile, setSimulatedFile] = useState<string | null>(null);

  useEffect(() => {
    setDate(`${selectedYear}-08-15`);
  }, [selectedYear]);

  if (!isOpen) return null;

  const handleFileSimulate = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSimulatedFile(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vendor || !amount || Number(amount) <= 0) return;

    await addExpense({
      category,
      vendor: vendor.trim(),
      description: description.trim() || `${category} expense`,
      amount: Number(amount),
      paymentMethod,
      paidBy,
      date,
      billNo: billNo.trim() || `BILL-${Math.floor(100 + Math.random() * 900)}`,
      billUrl: simulatedFile || 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=60',
      billType: 'image'
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn font-sans">
      <div className="bg-white border border-stone-200 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8 text-slate-900">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600 border border-rose-200">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base font-devanagari">
                {language === 'mr' ? `नवीन खर्च नोंदवा (${selectedYear})` : `Record Expense (${selectedYear})`}
              </h3>
              <p className="text-xs text-slate-500 font-devanagari">
                {language === 'mr' ? `वर्ष ${selectedYear} साठी बिल फोटो व पुरावा जोडा` : `Attach bill evidence for ${selectedYear}`}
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

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('category')} *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('vendor')} *</label>
              <input
                type="text"
                required
                placeholder="e.g. ABC Decoration Works"
                value={vendor}
                onChange={(e) => setVendor(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 font-devanagari"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('description')}</label>
            <input
              type="text"
              placeholder="e.g. Stage flower arches and main entrance backdrop"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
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
                  placeholder="e.g. 35000"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl pl-9 pr-3.5 py-2 text-slate-900 font-black text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20"
                />
                <IndianRupee className="w-4 h-4 text-rose-600 absolute left-3 top-2.5" />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('paymentMethod')}</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
              >
                <option value="UPI">UPI</option>
                <option value="Cash">Cash</option>
                <option value="Bank">Bank Transfer</option>
                <option value="Cheque">Cheque</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('paidBy')}</label>
              <select
                value={paidBy}
                onChange={(e) => setPaidBy(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
              >
                {members.map(m => (
                  <option key={m.id} value={m.name}>{m.name} ({m.role})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('billNo')}</label>
              <input
                type="text"
                placeholder="e.g. DEC-025"
                value={billNo}
                onChange={(e) => setBillNo(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20"
              />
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

            {/* Bill Evidence Upload */}
            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('uploadBill')}</label>
              <label className="w-full flex items-center justify-center gap-2 bg-stone-50 border border-dashed border-stone-300 rounded-xl px-3.5 py-2 text-slate-600 hover:text-slate-900 hover:border-orange-500 cursor-pointer transition-colors font-devanagari">
                <Upload className="w-4 h-4 text-orange-600" />
                <span className="truncate">{simulatedFile ? 'बिल अपलोड झाले ✓' : 'फोटो / PDF निवडा'}</span>
                <input type="file" accept="image/*,application/pdf" onChange={handleFileSimulate} className="hidden" />
              </label>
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
              className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-bold px-5 py-2.5 rounded-xl shadow-md shadow-rose-600/20 text-xs transition-all font-devanagari"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{t('save')} ({selectedYear})</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
