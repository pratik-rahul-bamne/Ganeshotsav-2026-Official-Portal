import React, { useState } from 'react';
import { useMandal } from '../../context/MandalContext';
import { BillViewerModal } from './BillViewerModal';
import { ExpenseCategory } from '../../types/mandal';
import { Wallet, PlusCircle, Search, Filter, Eye, Calendar } from 'lucide-react';
import { EmptyState } from '../Common/EmptyState';

interface ExpenseListProps {
  onOpenAddModal: () => void;
}

export const ExpenseList: React.FC<ExpenseListProps> = ({ onOpenAddModal }) => {
  const { 
    filteredExpenses: contextYearExpenses, 
    setViewingBillUrl, currentRole, selectedYear, language, t 
  } = useMandal();

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');

  const categories: ExpenseCategory[] = [
    'Decoration', 'Sound System', 'Lighting', 'Stage', 'Mandap', 
    'Prasad', 'Pooja Material', 'Advertising', 'Printing', 
    'Cultural Programs', 'Security', 'Cleaning', 'Transportation', 'Miscellaneous'
  ];

  const filteredExpenses = contextYearExpenses.filter(exp => {
    const matchesSearch = 
      exp.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exp.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (exp.billNo && exp.billNo.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = categoryFilter === 'ALL' || exp.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const totalSpent = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header Banner */}
      <div className="glass-panel p-5 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-stone-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-rose-50 text-rose-600 border border-rose-200">
              <Wallet className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-extrabold text-slate-900 font-devanagari flex items-center gap-2">
              <span>{language === 'mr' ? 'खर्च व बिल पुरावे व्यवस्थापन' : 'Expense Management & Bill Evidence'}</span>
              <span className="text-xs bg-orange-100 text-orange-800 border border-orange-300 font-black px-2.5 py-0.5 rounded-full flex items-center gap-1 font-sans">
                <Calendar className="w-3 h-3 text-orange-600" />
                {selectedYear}
              </span>
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-devanagari">
            वर्ष {selectedYear} एकूण खर्च: <strong className="text-rose-700 font-black">₹{totalSpent.toLocaleString('en-IN')}</strong> ({filteredExpenses.length} बिले नोंदवली)
          </p>
        </div>

        {(currentRole === 'President' || currentRole === 'Treasurer') && (
          <button
            onClick={onOpenAddModal}
            className="flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-rose-600/20 transition-all font-devanagari"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{t('recordExpense')} ({selectedYear})</span>
          </button>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="glass-panel p-4 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-white border border-stone-200 shadow-sm">
        <div className="relative">
          <input
            type="text"
            placeholder={language === 'mr' ? 'विक्रेता, वर्णन किंवा बिल क्र. शोधा...' : 'Search Vendor, Description, or Bill No...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-stone-50 border border-stone-300 rounded-xl pl-9 pr-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 font-devanagari"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
          >
            <option value="ALL">सर्व खर्च प्रकार (All Categories)</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Expense Table or Empty State */}
      {filteredExpenses.length === 0 ? (
        <EmptyState 
          titleMr={`वर्ष ${selectedYear} मध्ये खर्च नोंदी सापडल्या नाहीत`}
          titleEn={`No Expenses Found for ${selectedYear}`}
          descriptionMr={`निवडलेले वर्ष ${selectedYear} मध्ये कोणताही खर्च नोंदवलेला नाही.`}
          descriptionEn={`No expense bills found for year ${selectedYear}.`}
          actionTextMr={`वर्ष ${selectedYear} साठी नवीन खर्च नोंदवा`}
          actionTextEn={`Record Expense for ${selectedYear}`}
          onAction={onOpenAddModal}
        />
      ) : (
        <div className="glass-panel rounded-2xl overflow-hidden bg-white border border-stone-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-slate-500 font-bold uppercase text-[10px] tracking-wider border-b border-stone-200 font-devanagari">
                <tr>
                  <th className="p-3">प्रकार (Category)</th>
                  <th className="p-3">विक्रेता (Vendor)</th>
                  <th className="p-3">वर्णन (Description)</th>
                  <th className="p-3">रक्कम (Amount)</th>
                  <th className="p-3">पद्धत</th>
                  <th className="p-3">रक्कम देणारा</th>
                  <th className="p-3">बिल क्र.</th>
                  <th className="p-3">दिनांक</th>
                  <th className="p-3 text-right">बिल फोटो</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredExpenses.map((exp) => (
                  <tr key={exp.id} className="hover:bg-rose-50/30 transition-colors">
                    <td className="p-3 font-bold text-orange-600 font-devanagari">{exp.category}</td>
                    <td className="p-3 font-bold text-slate-900 font-devanagari">{exp.vendor}</td>
                    <td className="p-3 text-slate-600 max-w-xs truncate font-devanagari">{exp.description}</td>
                    <td className="p-3 font-black text-rose-700 text-sm">₹{exp.amount.toLocaleString('en-IN')}</td>
                    <td className="p-3 text-slate-700 font-medium">{exp.paymentMethod}</td>
                    <td className="p-3 text-slate-600 font-devanagari">{exp.paidBy}</td>
                    <td className="p-3 font-mono text-slate-500">{exp.billNo || 'N/A'}</td>
                    <td className="p-3 text-slate-500">{exp.date}</td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => setViewingBillUrl({
                          url: exp.billUrl || 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=60',
                          title: `${exp.category} - ${exp.vendor} (Bill No: ${exp.billNo || 'N/A'})`
                        })}
                        className="bg-stone-100 hover:bg-stone-200 text-slate-800 font-bold px-2.5 py-1 rounded-lg border border-stone-300 transition-colors inline-flex items-center gap-1 text-[11px] font-devanagari"
                      >
                        <Eye className="w-3 h-3 text-orange-600" />
                        <span>बिल पहा</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Bill Viewer Modal */}
      <BillViewerModal />

    </div>
  );
};
