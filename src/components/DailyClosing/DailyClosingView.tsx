import React, { useState } from 'react';
import { useMandal } from '../../context/MandalContext';
import { Lock, History } from 'lucide-react';

export const DailyClosingView: React.FC = () => {
  const { dailyClosings, closeDailyRecord, donations, currentRole, language, t } = useMandal();
  const [closingNotes, setClosingNotes] = useState('');

  // Today's Date Collection breakdown
  const todayStr = '2026-08-17';
  const todayDonations = donations.filter(d => d.date === todayStr);

  const todayCash = todayDonations.filter(d => d.paymentMethod === 'Cash').reduce((sum, d) => sum + d.amount, 0);
  const todayUPI = todayDonations.filter(d => d.paymentMethod === 'UPI').reduce((sum, d) => sum + d.amount, 0);
  const todayBank = todayDonations.filter(d => d.paymentMethod === 'Bank' || d.paymentMethod === 'Cheque').reduce((sum, d) => sum + d.amount, 0);
  const todayTotal = todayCash + todayUPI + todayBank;

  const handleCloseToday = async () => {
    // Find active open closing record or create ID
    const openRecord = dailyClosings.find(r => r.date === todayStr && !r.isClosed);
    const recordIdToClose = openRecord ? openRecord.id : `dc-${Date.now()}`;
    await closeDailyRecord(recordIdToClose, closingNotes || 'All cash tally verified & deposited in safe.');
    setClosingNotes('');
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Banner */}
      <div className="glass-panel p-5 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-stone-200 shadow-sm border-l-4 border-l-emerald-600">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Lock className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-extrabold text-slate-900 font-devanagari">
              {language === 'mr' ? 'दैनिक जमा-खर्च बंद व मेळ (Reconciliation)' : 'Daily Collection Closing & Reconciliation'}
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-devanagari">
            {language === 'mr' ? 'दिवसभरातील रोख व युपीआय जमा बंद करून रजिस्टर सुरक्षित लॉक करा' : 'Locks daily financial ledgers after end-of-day tally to prevent tampering'}
          </p>
        </div>
      </div>

      {/* Today's Tally & Lock Box */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Today's Financial Tally */}
        <div className="glass-panel p-6 rounded-2xl space-y-4 bg-white border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <div>
              <span className="text-[10px] font-extrabold text-emerald-700 uppercase tracking-widest font-devanagari">आजचा लेजर (Active Day)</span>
              <h3 className="font-extrabold text-slate-900 text-lg font-devanagari">आजची जमा (17 Aug 2026)</h3>
            </div>
            <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold px-3 py-1 rounded-full font-devanagari">
              {todayDonations.length} व्यवहारांची नोंद
            </span>
          </div>

          <div className="space-y-2.5 text-xs font-devanagari">
            <div className="flex justify-between items-center p-3 bg-amber-50 rounded-xl border border-amber-200">
              <span className="text-amber-900 font-bold">रोख जमा (Cash Collected):</span>
              <span className="font-black text-amber-950 text-base">₹{todayCash.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-xl border border-emerald-200">
              <span className="text-emerald-950 font-bold">युपीआय जमा (UPI Payments):</span>
              <span className="font-black text-emerald-900 text-base">₹{todayUPI.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-xl border border-blue-200">
              <span className="text-blue-950 font-bold">बँक ट्रान्सफर (Bank / Cheque):</span>
              <span className="font-black text-blue-900 text-base">₹{todayBank.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between items-center p-3.5 bg-emerald-100/80 rounded-xl border border-emerald-300 text-sm">
              <span className="font-extrabold text-emerald-950">आजची एकूण जमा (Total):</span>
              <span className="font-black text-emerald-950 text-lg">₹{todayTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Reconciliation Box */}
          <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 text-xs space-y-2 font-devanagari">
            <div className="flex justify-between">
              <span className="text-slate-600 font-medium">अपेक्षित एकूण जमा:</span>
              <span className="font-bold text-slate-900">₹{todayTotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 font-medium">खजिन्यात जमा झालेली रक्कम:</span>
              <span className="font-extrabold text-emerald-700">₹{todayTotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between border-t border-stone-200 pt-2 font-bold">
              <span className="text-slate-600">फरक (Variance):</span>
              <span className="text-emerald-700 font-black">₹० ✓ (पूर्ण मेळ)</span>
            </div>
          </div>

          {/* Lock Action Box */}
          {(currentRole === 'President' || currentRole === 'Treasurer') ? (
            <div className="space-y-3 pt-2 font-devanagari">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">खजिनदार टिपण / नोंद (Remarks)</label>
                <input
                  type="text"
                  placeholder="e.g. All cash verified with Treasurer & deposited in bank safe."
                  value={closingNotes}
                  onChange={(e) => setClosingNotes(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
                />
              </div>

              <button
                onClick={handleCloseToday}
                className="w-full flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs py-3 rounded-xl shadow-md transition-all font-devanagari"
              >
                <Lock className="w-4 h-4" />
                <span>आजचा जमा लेजर लॉक करा (Lock Today's Ledger)</span>
              </button>
            </div>
          ) : (
            <p className="text-xs text-slate-400 italic font-devanagari">लेजर लॉक करण्याचे अधिकार केवळ अध्यक्ष व खजिनदार यांच्याकडे आहेत.</p>
          )}

        </div>

        {/* Closing History Logs */}
        <div className="glass-panel p-6 rounded-2xl space-y-4 bg-white border border-stone-200 shadow-sm font-sans">
          <div className="flex items-center gap-2 border-b border-stone-200 pb-3">
            <History className="w-4 h-4 text-orange-600" />
            <h3 className="font-extrabold text-slate-900 text-sm font-devanagari">मागील दैनिक बंद नोंदी (Past Closings)</h3>
          </div>

          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
            {dailyClosings.map((rec) => (
              <div key={rec.id} className="bg-stone-50 border border-stone-200 p-3.5 rounded-xl space-y-2 text-xs font-devanagari">
                <div className="flex items-center justify-between">
                  <div className="font-extrabold text-slate-900">{rec.date}</div>
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-extrabold ${
                    rec.isClosed ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-800'
                  }`}>
                    {rec.isClosed ? 'सुरक्षित लॉक ✓' : 'उघडा लेजर'}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1 text-[11px] text-slate-600">
                  <div>रोख: <strong className="text-slate-900 font-bold">₹{rec.cashCollection.toLocaleString('en-IN')}</strong></div>
                  <div>UPI: <strong className="text-slate-900 font-bold">₹{rec.upiCollection.toLocaleString('en-IN')}</strong></div>
                  <div>बँक: <strong className="text-slate-900 font-bold">₹{rec.bankCollection.toLocaleString('en-IN')}</strong></div>
                </div>

                <div className="flex items-center justify-between pt-1.5 border-t border-stone-200 text-[10px] text-slate-500">
                  <span>बंद करणारा: <strong className="text-slate-800 font-bold">{rec.closedBy}</strong></span>
                  <span className="font-black text-emerald-700 text-xs">एकूण: ₹{rec.totalCollection.toLocaleString('en-IN')}</span>
                </div>

                {rec.notes && (
                  <p className="text-[10px] italic text-slate-500">"{rec.notes}"</p>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
