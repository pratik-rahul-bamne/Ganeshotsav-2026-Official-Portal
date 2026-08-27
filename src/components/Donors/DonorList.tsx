import React, { useState } from 'react';
import { useMandal } from '../../context/MandalContext';
import { DonorProfileModal } from './DonorProfileModal';
import { Users, Search, Phone, MapPin, ChevronRight } from 'lucide-react';
import { EmptyState } from '../Common/EmptyState';

export const DonorList: React.FC = () => {
  const { donors, setViewingDonor, viewingDonor, language, t } = useMandal();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDonors = donors.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.phone.includes(searchTerm) ||
    d.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalDonorsCount = donors.length;
  const totalDonationsSum = donors.reduce((sum, d) => sum + d.totalDonations, 0);

  return (
    <div className="space-y-6 font-sans">
      
      {/* Top Banner */}
      <div className="glass-panel p-5 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-stone-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-orange-50 text-orange-600 border border-orange-200">
              <Users className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-extrabold text-slate-900 font-devanagari">
              {language === 'mr' ? 'देणगीदार डेटाबेस व प्रोफाइल' : 'Donor Database & Profiles'}
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-devanagari">
            एकूण {totalDonorsCount} नोंदणीकृत देणगीदार • एकूण जमा: <strong className="text-emerald-700 font-black">₹{totalDonationsSum.toLocaleString('en-IN')}</strong>
          </p>
        </div>

        {/* Search */}
        <div className="w-full md:w-72 relative text-xs">
          <input
            type="text"
            placeholder={language === 'mr' ? 'देणगीदाराचे नाव किंवा फोन शोधा...' : 'Search Donor Name or Phone...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-stone-50 border border-stone-300 rounded-xl pl-9 pr-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 font-devanagari"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </div>
      </div>

      {/* Donors Grid or Empty State */}
      {filteredDonors.length === 0 ? (
        <EmptyState 
          titleMr="देणगीदार सापडले नाहीत"
          titleEn="No Donors Found"
          descriptionMr="तुम्ही शोधलेले नाव किंवा मोबाईल नंबर डेटाबेसमध्ये उपलब्ध नाही."
          descriptionEn="No donor profile matched your search query."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDonors.map((donor) => (
            <div 
              key={donor.id}
              onClick={() => setViewingDonor(donor)}
              className="glass-panel glass-panel-hover p-5 rounded-2xl cursor-pointer border border-stone-200 bg-white shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200 text-orange-600 font-black flex items-center justify-center text-lg shadow-xs font-devanagari">
                      {donor.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-sm font-devanagari">{donor.name}</h3>
                      <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
                        <Phone className="w-3 h-3 text-slate-400" />
                        <span>{donor.phone}</span>
                      </div>
                    </div>
                  </div>

                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-devanagari">
                    {donor.donationCount} {language === 'mr' ? 'पावत्या' : 'Donations'}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3 font-devanagari">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{donor.address || 'Vita'}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold font-devanagari">एकूण देणगी</span>
                  <div className="font-black text-emerald-700 text-base">₹{donor.totalDonations.toLocaleString('en-IN')}</div>
                </div>

                <div className="text-right flex items-center gap-1 text-orange-600 font-bold text-xs font-devanagari">
                  <span>प्रोफाईल व पावती इतिहास</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Profile Modal */}
      <DonorProfileModal donor={viewingDonor} onClose={() => setViewingDonor(null)} />

    </div>
  );
};
