import React from 'react';
import { Donor } from '../../types/mandal';
import { useMandal } from '../../context/MandalContext';
import { X, Phone, MapPin, History } from 'lucide-react';

interface DonorProfileModalProps {
  donor: Donor | null;
  onClose: () => void;
}

export const DonorProfileModal: React.FC<DonorProfileModalProps> = ({ donor, onClose }) => {
  const { donations, setViewingReceipt, language } = useMandal();

  if (!donor) return null;

  // Filter all donations for this donor
  const donorDonations = donations.filter(
    d => d.donorId === donor.id || d.phone === donor.phone || d.donorName.toLowerCase() === donor.name.toLowerCase()
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn font-sans">
      <div className="bg-white border border-stone-200 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-orange-50 border border-orange-200 text-orange-600 font-black flex items-center justify-center text-xl shadow-xs font-devanagari">
              {donor.name.charAt(0)}
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-lg font-devanagari">{donor.name}</h3>
              <p className="text-xs text-slate-500 font-devanagari">
                {language === 'mr' ? 'देणगीदार प्रोफाईल व इतिहास' : 'Donor Profile & Contribution History'}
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

        {/* Profile Card Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <div className="bg-stone-50 border border-stone-200 p-3.5 rounded-2xl">
            <div className="text-[10px] text-slate-500 uppercase font-extrabold font-devanagari">एकूण योगदान (Total)</div>
            <div className="text-lg font-black text-emerald-700">₹{donor.totalDonations.toLocaleString('en-IN')}</div>
          </div>

          <div className="bg-stone-50 border border-stone-200 p-3.5 rounded-2xl">
            <div className="text-[10px] text-slate-500 uppercase font-extrabold font-devanagari">देणगी संख्या (Count)</div>
            <div className="text-lg font-extrabold text-slate-900 font-devanagari">{donor.donationCount} वेळा</div>
          </div>

          <div className="bg-stone-50 border border-stone-200 p-3.5 rounded-2xl">
            <div className="text-[10px] text-slate-500 uppercase font-extrabold font-devanagari">शेवटची देणगी</div>
            <div className="text-base font-black text-emerald-700">₹{donor.lastDonationAmount.toLocaleString('en-IN')}</div>
            <div className="text-[10px] text-slate-400 font-medium">{donor.lastDonationDate}</div>
          </div>
        </div>

        {/* Contact Info Bar */}
        <div className="bg-stone-50 border border-stone-200 rounded-2xl p-3.5 mb-6 flex flex-wrap gap-4 text-xs font-devanagari">
          <div className="flex items-center gap-1.5 text-slate-700 font-medium">
            <Phone className="w-3.5 h-3.5 text-orange-600" />
            <span>{donor.phone || 'No phone'}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-700 font-medium">
            <MapPin className="w-3.5 h-3.5 text-orange-600" />
            <span>{donor.address || 'Vita'}</span>
          </div>
        </div>

        {/* Donation History Table */}
        <div className="space-y-3 font-sans">
          <div className="flex items-center justify-between">
            <h4 className="font-extrabold text-slate-900 text-xs flex items-center gap-1.5 font-devanagari">
              <History className="w-4 h-4 text-orange-600" />
              <span>संपूर्ण पावती इतिहास ({donorDonations.length})</span>
            </h4>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs">
            <div className="max-h-56 overflow-y-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-stone-50 text-slate-500 font-bold uppercase text-[10px] sticky top-0 border-b border-stone-200 font-devanagari">
                  <tr>
                    <th className="p-2.5">दिनांक</th>
                    <th className="p-2.5">पावती क्र.</th>
                    <th className="p-2.5">रक्कम</th>
                    <th className="p-2.5">पद्धत</th>
                    <th className="p-2.5">उद्देश</th>
                    <th className="p-2.5 text-right">पावती</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {donorDonations.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-4 text-center text-slate-400 font-devanagari">कोणताही इतिहास उपलब्ध नाही.</td>
                    </tr>
                  ) : (
                    donorDonations.map((don) => (
                      <tr key={don.id} className="hover:bg-orange-50/40 transition-colors">
                        <td className="p-2.5 text-slate-500">{don.date}</td>
                        <td className="p-2.5 font-mono text-orange-600 font-extrabold">{don.receiptNo}</td>
                        <td className="p-2.5 font-black text-emerald-700">₹{don.amount.toLocaleString('en-IN')}</td>
                        <td className="p-2.5 text-slate-700 font-medium">{don.paymentMethod}</td>
                        <td className="p-2.5 text-slate-700 font-devanagari">{don.purpose}</td>
                        <td className="p-2.5 text-right">
                          <button
                            onClick={() => {
                              onClose();
                              setViewingReceipt(don);
                            }}
                            className="bg-orange-50 hover:bg-orange-100 text-orange-700 font-bold text-[11px] px-2.5 py-1 rounded-lg border border-orange-200 transition-colors font-devanagari"
                          >
                            पावती
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-stone-200 flex justify-end">
          <button
            onClick={onClose}
            className="bg-stone-100 hover:bg-stone-200 text-slate-800 font-bold text-xs px-4 py-2.5 rounded-xl border border-stone-300 transition-colors font-devanagari"
          >
            बंद करा (Close)
          </button>
        </div>

      </div>
    </div>
  );
};
