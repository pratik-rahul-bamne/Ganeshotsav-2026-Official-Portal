import React from 'react';
import { useMandal } from '../context/MandalContext';
import { TabType } from './Sidebar';
import { 
  TrendingUp, IndianRupee, HeartHandshake, 
  Users, Wallet, CalendarDays, Award, Lock, PlusCircle, 
  ArrowUpRight, ArrowDownRight, CheckCircle2, ChevronRight, Calendar
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';

interface DashboardProps {
  setActiveTab: (tab: TabType) => void;
  onOpenAddDonation: () => void;
  onOpenAddExpense: () => void;
  onOpenAddEvent: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  setActiveTab, 
  onOpenAddDonation, 
  onOpenAddExpense, 
  onOpenAddEvent 
}) => {
  const { 
    filteredDonations, filteredExpenses, filteredEvents,
    donors, members, sponsors, setViewingReceipt, 
    currentRole, selectedYear, t, language 
  } = useMandal();

  // Financial Calculations for Selected Year
  const totalDonations = filteredDonations.reduce((sum, d) => sum + d.amount, 0);
  const totalExpenses = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
  const totalSponsorshipPaid = sponsors.reduce((sum, s) => sum + s.paidAmount, 0);
  const totalIncome = totalDonations + totalSponsorshipPaid;
  const remainingBalance = totalIncome - totalExpenses;

  // Selected Year Collection Stats
  const upiTotal = filteredDonations.filter(d => d.paymentMethod === 'UPI').reduce((sum, d) => sum + d.amount, 0);
  const cashTotal = filteredDonations.filter(d => d.paymentMethod === 'Cash').reduce((sum, d) => sum + d.amount, 0);
  const bankTotal = filteredDonations.filter(d => d.paymentMethod === 'Bank' || d.paymentMethod === 'Cheque').reduce((sum, d) => sum + d.amount, 0);

  const paymentMethodData = [
    { name: 'UPI', value: upiTotal, color: '#059669' },
    { name: language === 'mr' ? 'रोख (Cash)' : 'Cash', value: cashTotal, color: '#D97706' },
    { name: language === 'mr' ? 'बँक (Bank)' : 'Bank / Cheque', value: bankTotal, color: '#2563EB' }
  ];

  // Income vs Expense Comparison Bar Chart Data
  const financialComparisonData = [
    { category: language === 'mr' ? 'देणगी जमा' : 'Donations', Amount: totalDonations, fill: '#059669' },
    { category: language === 'mr' ? 'प्रायोजक निधी' : 'Sponsorships', Amount: totalSponsorshipPaid, fill: '#D97706' },
    { category: language === 'mr' ? 'मंडळ खर्च' : 'Expenses', Amount: totalExpenses, fill: '#DC2626' },
    { category: language === 'mr' ? 'शिल्लक निधी' : 'Net Surplus', Amount: remainingBalance, fill: '#10B981' }
  ];

  return (
    <div className="space-y-6 font-sans">
      
      {/* Welcome & Quick Action Banner */}
      <div className="glass-panel p-5 sm:p-6 rounded-3xl flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-l-4 border-l-orange-500 shadow-sm bg-white">
        <div className="flex items-center gap-3.5">
          <div className="flex items-center gap-2 shrink-0">
            <div className="p-2 bg-[#FAF8F5] rounded-2xl shadow-sm border border-orange-500/20">
              <img src="/logo.png" alt="पार्वती गणेश मंडळ विटा" className="h-12 w-auto object-contain" />
            </div>
            <div className="relative">
              <img 
                src="/ganesha.jpg" 
                alt="श्री पार्वती गणेश उत्सव मूर्ती" 
                className="h-12 w-11 object-cover rounded-2xl border-2 border-amber-500 shadow-sm ring-2 ring-amber-300/40" 
              />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-amber-700 text-white text-[7px] font-black px-1 rounded-full whitespace-nowrap shadow-xs font-devanagari">
                मूर्ती
              </span>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight font-devanagari">
                {t('mandalTitle')} • <span className="text-orange-600 font-bold">{t('mandalSubtitle')}</span>
              </h2>
              <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 border border-amber-300 font-extrabold text-xs px-2.5 py-0.5 rounded-full font-devanagari">
                <Calendar className="w-3.5 h-3.5 text-orange-600" />
                <span>{language === 'mr' ? `गणेशोत्सव वर्ष ${selectedYear}` : `Year ${selectedYear}`}</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {t('roleAccessNotice')}: <span className="text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full font-bold border border-emerald-200">{currentRole}</span>
            </p>
          </div>
        </div>

        {/* Quick Saffron Shortcut Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          {(currentRole === 'IT Admin' || currentRole === 'President' || currentRole === 'Treasurer' || currentRole === 'Volunteer') && (
            <button
              onClick={onOpenAddDonation}
              className="flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-orange-600/20 transition-all transform active:scale-95 font-devanagari"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{t('addDonation')}</span>
            </button>
          )}

          {(currentRole === 'IT Admin' || currentRole === 'President' || currentRole === 'Treasurer') && (
            <button
              onClick={onOpenAddExpense}
              className="flex items-center gap-1.5 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-semibold text-xs px-3.5 py-2.5 rounded-xl transition-all font-devanagari"
            >
              <Wallet className="w-4 h-4 text-rose-600" />
              <span>{t('recordExpense')}</span>
            </button>
          )}

          {(currentRole === 'IT Admin' || currentRole === 'President' || currentRole === 'Secretary' || currentRole === 'Treasurer') && (
            <button
              onClick={onOpenAddEvent}
              className="flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 font-semibold text-xs px-3.5 py-2.5 rounded-xl transition-all font-devanagari"
            >
              <CalendarDays className="w-4 h-4 text-amber-600" />
              <span>{t('addEvent')}</span>
            </button>
          )}

          {(currentRole === 'IT Admin' || currentRole === 'President' || currentRole === 'Treasurer') && (
            <button
              onClick={() => setActiveTab('closing')}
              className="flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 font-semibold text-xs px-3.5 py-2.5 rounded-xl transition-all font-devanagari"
            >
              <Lock className="w-4 h-4 text-emerald-600" />
              <span>{t('closeDay')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Financial Status Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Income / Donations (Green Status) */}
        <div className="glass-panel glass-panel-hover p-4 sm:p-5 rounded-2xl border-l-4 border-l-emerald-600 bg-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider font-devanagari">
              {t('totalDonations')} ({selectedYear})
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100">
              <HeartHandshake className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-2xl sm:text-3xl font-black text-emerald-900">₹{totalDonations.toLocaleString('en-IN')}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>{filteredDonations.length} {language === 'mr' ? 'पावत्या जमा' : 'Receipts'}</span>
            <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 flex items-center font-bold">
              <ArrowUpRight className="w-3 h-3 mr-0.5" /> {selectedYear} Income
            </span>
          </div>
        </div>

        {/* Total Expenses (Red Status) */}
        <div className="glass-panel glass-panel-hover p-4 sm:p-5 rounded-2xl border-l-4 border-l-rose-600 bg-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-rose-900 uppercase tracking-wider font-devanagari">
              {t('totalExpenses')} ({selectedYear})
            </span>
            <div className="w-8 h-8 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600 border border-rose-100">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-2xl sm:text-3xl font-black text-rose-900">₹{totalExpenses.toLocaleString('en-IN')}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>{filteredExpenses.length} {language === 'mr' ? 'बिले नोंदवली' : 'Bills'}</span>
            <span className="text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200 flex items-center font-bold">
              <ArrowDownRight className="w-3 h-3 mr-0.5" /> Outflow
            </span>
          </div>
        </div>

        {/* Remaining Net Balance (Green Status) */}
        <div className="glass-panel glass-panel-hover p-4 sm:p-5 rounded-2xl border-l-4 border-l-emerald-500 bg-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider font-devanagari">{t('netBalance')} ({selectedYear})</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-2xl sm:text-3xl font-black text-emerald-700">₹{remainingBalance.toLocaleString('en-IN')}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>{language === 'mr' ? 'देणगी + प्रायोजक निधी' : 'Donations + Sponsors'}</span>
            <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              {language === 'mr' ? 'निव्वळ शिल्लक' : 'Surplus'}
            </span>
          </div>
        </div>

        {/* Gold Highlight Metric: Top Sponsorships / Key Collections (Gold Status) */}
        <div className="glass-panel glass-panel-hover p-4 sm:p-5 rounded-2xl border-l-4 border-l-amber-500 bg-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-900 uppercase tracking-wider font-devanagari">{t('activeSponsorships')}</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 border border-amber-200">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-2xl sm:text-3xl font-black text-amber-900">₹{totalSponsorshipPaid.toLocaleString('en-IN')}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>{sponsors.length} {language === 'mr' ? 'मुख्य प्रायोजक' : 'Key Sponsors'}</span>
            <span className="text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 font-bold">
              {language === 'mr' ? 'विशेष निधी' : 'Highlight'}
            </span>
          </div>
        </div>

      </div>

      {/* Secondary Metric Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white border border-stone-200 p-3 rounded-xl flex items-center gap-3 shadow-xs">
          <div className="p-2 rounded-lg bg-orange-50 text-orange-600 border border-orange-100"><Users className="w-4 h-4" /></div>
          <div>
            <div className="text-xs text-slate-500 font-devanagari">{t('registeredDonors')}</div>
            <div className="text-base font-bold text-slate-900">{donors.length}</div>
          </div>
        </div>

        <div className="bg-white border border-stone-200 p-3 rounded-xl flex items-center gap-3 shadow-xs">
          <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100"><IndianRupee className="w-4 h-4" /></div>
          <div>
            <div className="text-xs text-slate-500 font-devanagari">{language === 'mr' ? `वर्ष ${selectedYear} एकूण जमा` : `${selectedYear} Income`}</div>
            <div className="text-base font-bold text-emerald-700">₹{totalDonations.toLocaleString('en-IN')}</div>
          </div>
        </div>

        <div className="bg-white border border-stone-200 p-3 rounded-xl flex items-center gap-3 shadow-xs">
          <div className="p-2 rounded-lg bg-amber-50 text-amber-600 border border-amber-100"><CalendarDays className="w-4 h-4" /></div>
          <div>
            <div className="text-xs text-slate-500 font-devanagari">{t('scheduledEvents')} ({selectedYear})</div>
            <div className="text-base font-bold text-slate-900">{filteredEvents.length}</div>
          </div>
        </div>

        <div className="bg-white border border-stone-200 p-3 rounded-xl flex items-center gap-3 shadow-xs">
          <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100"><CheckCircle2 className="w-4 h-4" /></div>
          <div>
            <div className="text-xs text-slate-500 font-devanagari">{t('committeeMembers')}</div>
            <div className="text-base font-bold text-slate-900">{members.length}</div>
          </div>
        </div>
      </div>

      {/* Visual Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Income vs Expense Comparison Bar Chart */}
        <div className="lg:col-span-2 glass-panel p-5 rounded-2xl bg-white border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-sm text-slate-900 font-devanagari">{t('financialBreakdown')} ({selectedYear})</h3>
              <p className="text-xs text-slate-500">
                {language === 'mr' ? `वर्ष ${selectedYear} देणगी, प्रायोजक निधी आणि मंडळाचे सर्व खर्च` : `Year ${selectedYear} Donations, Sponsorships & Expenses`}
              </p>
            </div>
            <button 
              onClick={() => setActiveTab('reports')}
              className="text-xs text-orange-600 hover:underline flex items-center gap-1 font-semibold font-devanagari"
            >
              {language === 'mr' ? 'अहवाल पहा' : 'View Report'} <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={financialComparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="category" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', color: '#0F172A' }}
                  formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, 'रक्कम / Amount']}
                />
                <Bar dataKey="Amount" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment Methods Breakdown */}
        <div className="glass-panel p-5 rounded-2xl bg-white border border-stone-200 shadow-sm">
          <div className="mb-2">
            <h3 className="font-bold text-sm text-slate-900 font-devanagari">{t('paymentMethodBreakdown')} ({selectedYear})</h3>
            <p className="text-xs text-slate-500">{language === 'mr' ? 'रोख, यूपीआय व बँक व्यवहार' : 'Cash vs UPI vs Bank Collections'}</p>
          </div>

          <div className="h-52 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentMethodData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {paymentMethodData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E2E8F0', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                  formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, 'जमा']}
                />
                <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '11px', color: '#64748B' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-3 gap-2 text-center border-t border-stone-100 pt-3 mt-2 text-xs">
            <div>
              <span className="text-emerald-700 font-bold">UPI</span>
              <div className="text-slate-900 font-semibold">₹{upiTotal.toLocaleString('en-IN')}</div>
            </div>
            <div>
              <span className="text-amber-700 font-bold">{language === 'mr' ? 'रोख' : 'Cash'}</span>
              <div className="text-slate-900 font-semibold">₹{cashTotal.toLocaleString('en-IN')}</div>
            </div>
            <div>
              <span className="text-blue-700 font-bold">{language === 'mr' ? 'बँक' : 'Bank'}</span>
              <div className="text-slate-900 font-semibold">₹{bankTotal.toLocaleString('en-IN')}</div>
            </div>
          </div>
        </div>

      </div>

      {/* Recent Receipts Data Feed & Collection Team Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Receipts Table */}
        <div className="lg:col-span-2 glass-panel p-5 rounded-2xl bg-white border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-sm text-slate-900 font-devanagari">{t('recentDonations')} ({selectedYear})</h3>
              <p className="text-xs text-slate-500">{language === 'mr' ? 'डिजिटल पावती पहा किंवा व्हाट्सॲपवर पाठवा' : 'Click receipt to view, download or share'}</p>
            </div>
            <button
              onClick={() => setActiveTab('donations')}
              className="text-xs text-orange-600 hover:underline font-semibold font-devanagari"
            >
              {language === 'mr' ? 'सर्व पावत्या पहा' : 'View All'} ({filteredDonations.length}) →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-slate-500 bg-stone-50 uppercase text-[10px] tracking-wider border-b border-stone-200">
                <tr>
                  <th className="p-2.5 rounded-l-lg">{t('receiptNo')}</th>
                  <th className="p-2.5">{t('donorName')}</th>
                  <th className="p-2.5">{t('amount')}</th>
                  <th className="p-2.5">{t('paymentMethod')}</th>
                  <th className="p-2.5">{t('collectedBy')}</th>
                  <th className="p-2.5 text-right rounded-r-lg">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredDonations.slice(0, 5).map((don) => (
                  <tr key={don.id} className="hover:bg-orange-50/40 transition-colors">
                    <td className="p-2.5 font-mono text-orange-600 font-extrabold">{don.receiptNo}</td>
                    <td className="p-2.5 font-bold text-slate-900 font-devanagari">{don.donorName}</td>
                    <td className="p-2.5 font-extrabold text-emerald-700">₹{don.amount.toLocaleString('en-IN')}</td>
                    <td className="p-2.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        don.paymentMethod === 'UPI' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                        don.paymentMethod === 'Cash' ? 'bg-amber-50 text-amber-800 border border-amber-200' : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}>
                        {don.paymentMethod}
                      </span>
                    </td>
                    <td className="p-2.5 text-slate-600">{don.collectedBy}</td>
                    <td className="p-2.5 text-right">
                      <button
                        onClick={() => setViewingReceipt(don)}
                        className="bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 px-2.5 py-1 rounded-lg font-bold text-[11px] transition-colors font-devanagari"
                      >
                        {language === 'mr' ? 'पावती' : 'Receipt'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Collection Team Leaderboard */}
        <div className="glass-panel p-5 rounded-2xl bg-white border border-stone-200 shadow-sm">
          <div className="mb-3">
            <h3 className="font-bold text-sm text-slate-900 font-devanagari">{t('collectionLeaderboard')}</h3>
            <p className="text-xs text-slate-500">{language === 'mr' ? 'प्रत्येक कार्यकर्त्याचे एकूण संकलन' : 'Funds collected per volunteer'}</p>
          </div>

          <div className="space-y-2.5">
            {members.filter(m => m.totalCollected && m.totalCollected > 0).map((member, idx) => (
              <div key={member.id} className="bg-stone-50 border border-stone-200 p-3 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                    idx === 0 ? 'bg-amber-500 text-white shadow-sm' : idx === 1 ? 'bg-slate-300 text-slate-800' : 'bg-amber-800 text-amber-50'
                  }`}>
                    #{idx + 1}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 font-devanagari">{member.name}</div>
                    <div className="text-[10px] text-slate-500">{member.role}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-black text-emerald-700">₹{(member.totalCollected || 0).toLocaleString('en-IN')}</div>
                  <div className="text-[9px] text-slate-400 font-devanagari">{language === 'mr' ? 'जमा केले' : 'Collected'}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
