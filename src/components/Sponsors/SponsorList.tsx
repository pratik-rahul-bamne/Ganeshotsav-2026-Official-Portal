import React, { useState } from 'react';
import { useMandal } from '../../context/MandalContext';
import { AddSponsorModal } from './AddSponsorModal';
import { Award, PlusCircle, Building2 } from 'lucide-react';

export const SponsorList: React.FC = () => {
  const { sponsors, currentRole, language, t } = useMandal();
  const [isAddOpen, setIsAddOpen] = useState(false);

  const totalCommitted = sponsors.reduce((sum, s) => sum + s.amount, 0);
  const totalCollected = sponsors.reduce((sum, s) => sum + s.paidAmount, 0);
  const totalPending = totalCommitted - totalCollected;

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header Banner */}
      <div className="glass-panel p-5 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-stone-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-amber-50 text-amber-700 border border-amber-200">
              <Award className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-extrabold text-slate-900 font-devanagari">
              {language === 'mr' ? 'प्रायोजक व्यवस्थापन (Sponsorships)' : 'Sponsorship Management'}
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-devanagari">
            ठरलेली एकूण रक्कम: <strong className="text-amber-800 font-black">₹{totalCommitted.toLocaleString('en-IN')}</strong> • प्राप्त: <strong className="text-emerald-700 font-black">₹{totalCollected.toLocaleString('en-IN')}</strong> • बाकी: <strong className="text-rose-700 font-black">₹{totalPending.toLocaleString('en-IN')}</strong>
          </p>
        </div>

        {(currentRole === 'President' || currentRole === 'Secretary' || currentRole === 'Treasurer') && (
          <button
            onClick={() => setIsAddOpen(true)}
            className="flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-orange-600/20 transition-all font-devanagari"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{t('addSponsor')}</span>
          </button>
        )}
      </div>

      {/* Sponsors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sponsors.map((sponsor) => (
          <div key={sponsor.id} className="glass-panel p-5 rounded-2xl border border-stone-200 bg-white shadow-sm space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 uppercase tracking-wider font-devanagari">
                    {sponsor.category}
                  </span>
                  <h3 className="font-extrabold text-slate-900 text-base mt-2 font-devanagari">{sponsor.businessName}</h3>
                </div>

                <span className={`px-2.5 py-0.5 rounded text-[10px] font-extrabold font-devanagari ${
                  sponsor.status === 'Paid' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' :
                  sponsor.status === 'Partial' ? 'bg-amber-50 text-amber-800 border border-amber-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
                }`}>
                  {sponsor.status}
                </span>
              </div>

              <div className="space-y-1.5 mt-3 text-xs text-slate-600 font-devanagari">
                <div className="flex items-center gap-2 text-slate-600">
                  <Building2 className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                  <span>संपर्क: {sponsor.contactPerson} ({sponsor.phone})</span>
                </div>
                <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-200 text-[11px] text-slate-700 mt-2 font-devanagari">
                  <strong className="text-orange-700">जाहिरात सोयी:</strong> {sponsor.benefits}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-devanagari">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold">ठरलेली रक्कम</span>
                <div className="font-black text-slate-900 text-base">₹{sponsor.amount.toLocaleString('en-IN')}</div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 uppercase font-bold">प्राप्त जमा</span>
                <div className="font-black text-emerald-700 text-sm">₹{sponsor.paidAmount.toLocaleString('en-IN')}</div>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Add Sponsor Modal */}
      <AddSponsorModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} />

    </div>
  );
};
