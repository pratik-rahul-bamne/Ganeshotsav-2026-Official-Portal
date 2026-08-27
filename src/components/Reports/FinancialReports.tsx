import React from 'react';
import { useMandal } from '../../context/MandalContext';
import { FileText, Printer, Calendar } from 'lucide-react';

export const FinancialReports: React.FC = () => {
  const { 
    filteredDonations: donations, 
    filteredExpenses: expenses, 
    sponsors, selectedYear, t, language 
  } = useMandal();

  // Calculations for selectedYear
  const totalDonations = donations.reduce((sum, d) => sum + d.amount, 0);
  const totalSponsorshipPaid = sponsors.reduce((sum, s) => sum + s.paidAmount, 0);
  const totalIncome = totalDonations + totalSponsorshipPaid;

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const netBalance = totalIncome - totalExpenses;

  // Category breakdown for expenses
  const categoryTotals: Record<string, number> = {};
  expenses.forEach(e => {
    categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount;
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header Banner */}
      <div className="glass-panel p-5 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-stone-200 shadow-sm no-print">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-orange-50 text-orange-600 border border-orange-200">
              <FileText className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-extrabold text-slate-900 font-devanagari flex items-center gap-2">
              <span>{t('reports')}</span>
              <span className="text-xs bg-orange-100 text-orange-800 border border-orange-300 font-black px-2.5 py-0.5 rounded-full flex items-center gap-1 font-sans">
                <Calendar className="w-3.5 h-3.5 text-orange-600" />
                {selectedYear}
              </span>
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-devanagari">
            {language === 'mr' ? `गणेशोत्सव ${selectedYear} मधील सर्व जमा आणि खर्चाचा अधिकृत अहवाल` : `Complete Income vs Expense breakdown for Ganeshotsav ${selectedYear}`}
          </p>
        </div>

        <button
          onClick={handlePrint}
          className="flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-orange-600/20 transition-all font-devanagari"
        >
          <Printer className="w-4 h-4" />
          <span>{language === 'mr' ? `अहवाल प्रिंट करा (${selectedYear})` : `Print Statement (${selectedYear})`}</span>
        </button>
      </div>

      {/* Financial Statement Card */}
      <div id="printable-report" className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6 bg-white border border-stone-200 shadow-sm text-slate-900">
        
        {/* Mandal Letterhead with Official Logo */}
        <div className="text-center space-y-1.5 border-b border-stone-200 pb-5">
          <p className="text-xs font-extrabold text-orange-800 tracking-widest uppercase font-devanagari">॥ श्री गणेशाय नमः ॥</p>
          
          <div className="flex items-center justify-center gap-4 py-1">
            <img src="/logo.png" alt="पार्वती गणेश मंडळ विटा" className="h-16 w-auto object-contain filter drop-shadow" />
            <div className="relative">
              <img 
                src="/ganesha.jpg" 
                alt="श्री पार्वती गणेश उत्सव मूर्ती" 
                className="h-16 w-14 object-cover rounded-xl border-2 border-amber-500 shadow-md ring-2 ring-amber-300/40" 
              />
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 bg-amber-700 text-white text-[7px] font-black px-1.5 py-0.2 rounded-full whitespace-nowrap shadow-xs font-devanagari">
                उत्सव मूर्ती
              </span>
            </div>
          </div>

          <h2 className="text-xl font-black text-slate-900 font-devanagari">पार्वती गणेश मंडळ, विटा</h2>
          <p className="text-xs text-slate-500 font-devanagari">{t('mandalSubtitle')}</p>
          <div className="inline-block mt-2 bg-orange-600 text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider shadow-xs font-devanagari">
            {language === 'mr' ? `गणेशोत्सव ${selectedYear} - अंतिम वार्षिक जमा-खर्च अहवाल` : `GANESHOTSAV ${selectedYear} FINANCIAL STATEMENT`}
          </div>
          <p className="text-[10px] text-slate-400 mt-1 font-devanagari">
            {language === 'mr' ? 'अहवाल तारीख: ' : 'Generated on: '} {new Date().toLocaleDateString()} • {t('officialSeal')}
          </p>
        </div>

        {/* Master Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-devanagari">
          <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl">
            <span className="text-xs font-extrabold text-emerald-950 uppercase">{language === 'mr' ? `एकूण जमा (${selectedYear})` : `Total Income (${selectedYear})`}</span>
            <div className="text-2xl font-black text-emerald-800 mt-1">₹{totalIncome.toLocaleString('en-IN')}</div>
            <p className="text-[10px] text-emerald-700/80 font-semibold mt-1">{language === 'mr' ? 'देणगी + प्रायोजक निधी' : 'Donations + Sponsorships'}</p>
          </div>

          <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl">
            <span className="text-xs font-extrabold text-rose-950 uppercase">{t('totalExpenses')} ({selectedYear})</span>
            <div className="text-2xl font-black text-rose-800 mt-1">₹{totalExpenses.toLocaleString('en-IN')}</div>
            <p className="text-[10px] text-rose-700/80 font-semibold mt-1">{expenses.length} {language === 'mr' ? 'तपासलेली बिले' : 'Verified Bills'}</p>
          </div>

          <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl">
            <span className="text-xs font-extrabold text-amber-950 uppercase">{t('netBalance')} ({selectedYear})</span>
            <div className="text-2xl font-black text-amber-800 mt-1">₹{netBalance.toLocaleString('en-IN')}</div>
            <p className="text-[10px] text-amber-700/80 font-semibold mt-1">{language === 'mr' ? 'निव्वळ खजिनदार बँक शिल्लक' : 'Net Treasury Funds'}</p>
          </div>
        </div>

        {/* Detailed Two-Column Accounting Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-stone-200 font-devanagari">
          
          {/* INCOME COLUMN */}
          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 space-y-3">
            <h3 className="font-extrabold text-sm text-emerald-800 border-b border-stone-200 pb-2 uppercase tracking-wider flex items-center justify-between">
              <span>{language === 'mr' ? `अ) एकूण जमा निधी (${selectedYear})` : `A. TOTAL INCOME (${selectedYear})`}</span>
              <span>₹{totalIncome.toLocaleString('en-IN')}</span>
            </h3>

            <table className="w-full text-xs text-left">
              <tbody className="divide-y divide-stone-200">
                <tr className="hover:bg-stone-100">
                  <td className="py-2.5 text-slate-700 font-semibold">1. {language === 'mr' ? 'भक्त व नागरिक देणगी पावत्या' : 'Devotee Donations'} ({donations.length})</td>
                  <td className="py-2.5 text-right font-black text-slate-900">₹{totalDonations.toLocaleString('en-IN')}</td>
                </tr>
                <tr className="hover:bg-stone-100">
                  <td className="py-2.5 text-slate-700 font-semibold">2. {language === 'mr' ? 'व्यापारी व कॉर्पोरेट प्रायोजक निधी' : 'Corporate Sponsorships'} ({sponsors.length})</td>
                  <td className="py-2.5 text-right font-black text-slate-900">₹{totalSponsorshipPaid.toLocaleString('en-IN')}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* EXPENSE COLUMN */}
          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 space-y-3">
            <h3 className="font-extrabold text-sm text-rose-800 border-b border-stone-200 pb-2 uppercase tracking-wider flex items-center justify-between">
              <span>{language === 'mr' ? `ब) एकूण मंडळ खर्च (${selectedYear})` : `B. TOTAL EXPENSE (${selectedYear})`}</span>
              <span>₹{totalExpenses.toLocaleString('en-IN')}</span>
            </h3>

            <table className="w-full text-xs text-left">
              <tbody className="divide-y divide-stone-200">
                {Object.keys(categoryTotals).length === 0 ? (
                  <tr>
                    <td colSpan={2} className="py-3 text-slate-400 text-center font-medium">
                      {language === 'mr' ? `वर्ष ${selectedYear} मध्ये कोणताही खर्च नोंदवलेला नाही` : `No expenses recorded for year ${selectedYear}`}
                    </td>
                  </tr>
                ) : (
                  Object.entries(categoryTotals).map(([cat, amt]) => (
                    <tr key={cat} className="hover:bg-stone-100">
                      <td className="py-2.5 text-slate-700 font-semibold">{cat}</td>
                      <td className="py-2.5 text-right font-black text-slate-900">₹{amt.toLocaleString('en-IN')}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>

        {/* Official Executive Committee Sign-off Footer */}
        <div className="pt-8 border-t border-stone-200 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 text-center text-xs text-slate-600 font-devanagari">
          <div>
            <div className="h-10 border-b border-stone-300 w-3/4 mx-auto mb-1"></div>
            <p className="font-extrabold text-slate-900">श्री अविनाश शिंदे</p>
            <p className="text-[10px] text-slate-500 font-bold">अध्यक्ष (President)</p>
          </div>

          <div>
            <div className="h-10 border-b border-stone-300 w-3/4 mx-auto mb-1"></div>
            <p className="font-extrabold text-slate-900">श्री सुशीलकुमार शितोळे</p>
            <p className="text-[10px] text-slate-500 font-bold">उपाध्यक्ष (Vice President)</p>
          </div>

          <div>
            <div className="h-10 border-b border-stone-300 w-3/4 mx-auto mb-1"></div>
            <p className="font-extrabold text-slate-900">श्री महेश शितोळे</p>
            <p className="text-[10px] text-slate-500 font-bold">सचिव (Secretary)</p>
          </div>

          <div>
            <div className="h-10 border-b border-stone-300 w-3/4 mx-auto mb-1"></div>
            <p className="font-extrabold text-slate-900">श्री प्रथमेश बामणे</p>
            <p className="text-[10px] text-slate-500 font-bold">खजिनदार (Treasurer)</p>
          </div>

          <div>
            <div className="h-10 border-b border-stone-300 w-3/4 mx-auto mb-1"></div>
            <p className="font-extrabold text-slate-900">प्रशांत शितोळे</p>
            <p className="text-[10px] text-slate-500 font-bold">कार्यकर्ता (Volunteer)</p>
          </div>

          <div>
            <div className="h-10 border-b border-stone-300 w-3/4 mx-auto mb-1"></div>
            <p className="font-extrabold text-slate-900">प्रतिक बामणे</p>
            <p className="text-[10px] text-slate-500 font-bold">निरीक्षक (Auditor)</p>
          </div>
        </div>

      </div>

    </div>
  );
};
