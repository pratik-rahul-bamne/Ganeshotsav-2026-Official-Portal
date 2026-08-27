import React, { useState } from 'react';
import { useMandal } from '../../context/MandalContext';
import { 
  HeartHandshake, PlusCircle, Search, Filter, Download, QrCode, Calendar 
} from 'lucide-react';
import { EmptyState } from '../Common/EmptyState';

interface DonationListProps {
  onOpenAddModal: () => void;
}

export const DonationList: React.FC<DonationListProps> = ({ onOpenAddModal }) => {
  const { 
    filteredDonations: contextYearDonations, 
    donations, setViewingReceipt, currentRole, 
    setVerifyingReceiptNo, selectedYear, language, t 
  } = useMandal();

  const [searchTerm, setSearchTerm] = useState('');
  const [methodFilter, setMethodFilter] = useState('ALL');
  const [collectorFilter, setCollectorFilter] = useState('ALL');

  // Filter Logic over Year-filtered Donations
  const filteredDonations = contextYearDonations.filter(don => {
    const matchesSearch = 
      don.donorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      don.receiptNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      don.phone.includes(searchTerm);

    const matchesMethod = methodFilter === 'ALL' || don.paymentMethod === methodFilter;
    const matchesCollector = collectorFilter === 'ALL' || don.collectedBy === collectorFilter;

    return matchesSearch && matchesMethod && matchesCollector;
  });

  const totalFilteredAmount = filteredDonations.reduce((sum, d) => sum + d.amount, 0);

  // Extract unique collectors list
  const uniqueCollectors = Array.from(new Set(donations.map(d => d.collectedBy)));

  // Export CSV Handler
  const exportToCSV = () => {
    const headers = ['Receipt No', 'Donor Name', 'Phone', 'Address', 'Amount', 'Payment Method', 'Transaction ID', 'Purpose', 'Collected By', 'Date', 'Remarks'];
    const rows = filteredDonations.map(d => [
      d.receiptNo,
      `"${d.donorName}"`,
      d.phone,
      `"${d.address}"`,
      d.amount,
      d.paymentMethod,
      d.transactionId || '',
      `"${d.purpose}"`,
      `"${d.collectedBy}"`,
      d.date,
      `"${d.remarks || ''}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Parvati_Mandal_Donations_${selectedYear}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Top Banner & Header */}
      <div className="glass-panel p-5 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-stone-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-orange-50 text-orange-600 border border-orange-200">
              <HeartHandshake className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-extrabold text-slate-900 font-devanagari flex items-center gap-2">
              <span>{language === 'mr' ? 'देणगी व डिजिटल पावत्या' : 'Donation Records & Digital Receipts'}</span>
              <span className="text-xs bg-orange-100 text-orange-800 border border-orange-300 font-black px-2.5 py-0.5 rounded-full flex items-center gap-1 font-sans">
                <Calendar className="w-3 h-3 text-orange-600" />
                {selectedYear}
              </span>
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-devanagari">
            वर्ष {selectedYear} मध्ये एकूण {filteredDonations.length} पावत्या सापडल्या • जमा रक्कम: <strong className="text-emerald-700 font-black">₹{totalFilteredAmount.toLocaleString('en-IN')}</strong>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={exportToCSV}
            className="flex items-center gap-1.5 bg-stone-100 hover:bg-stone-200 text-slate-800 text-xs font-bold px-3.5 py-2.5 rounded-xl border border-stone-300 transition-colors font-devanagari"
          >
            <Download className="w-3.5 h-3.5 text-orange-600" />
            <span>CSV डाउनलोड ({selectedYear})</span>
          </button>

          {(currentRole === 'President' || currentRole === 'Treasurer' || currentRole === 'Volunteer') && (
            <button
              onClick={onOpenAddModal}
              className="flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-orange-600/20 transition-all font-devanagari"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{t('addDonation')} ({selectedYear})</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="glass-panel p-4 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-white border border-stone-200 shadow-sm">
        
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder={language === 'mr' ? `नाव, फोन किंवा पावती क्र. (PGM-${selectedYear})...` : 'Search Donor, Phone, or Receipt No...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-stone-50 border border-stone-300 rounded-xl pl-9 pr-3 py-2 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 font-devanagari"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </div>

        {/* Payment Method Filter */}
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <select
            value={methodFilter}
            onChange={(e) => setMethodFilter(e.target.value)}
            className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
          >
            <option value="ALL">सर्व देयक पद्धती (All Methods)</option>
            <option value="UPI">UPI Only</option>
            <option value="Cash">रोख (Cash Only)</option>
            <option value="Bank">बँक (Bank / NEFT)</option>
            <option value="Cheque">चेक (Cheque)</option>
          </select>
        </div>

        {/* Collector Filter */}
        <div className="flex items-center gap-2">
          <select
            value={collectorFilter}
            onChange={(e) => setCollectorFilter(e.target.value)}
            className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
          >
            <option value="ALL">सर्व संकलक (All Volunteers)</option>
            {uniqueCollectors.map(col => (
              <option key={col} value={col}>{col}</option>
            ))}
          </select>
        </div>

      </div>

      {/* Main Table or Empty State */}
      {filteredDonations.length === 0 ? (
        <EmptyState 
          titleMr={`वर्ष ${selectedYear} मध्ये देणगी नोंदी सापडल्या नाहीत`}
          titleEn={`No Donations Found for ${selectedYear}`}
          descriptionMr={`निवडलेले वर्ष ${selectedYear} मध्ये कोणतीही पावती उपलब्ध नाही.`}
          descriptionEn={`No receipts found for year ${selectedYear}.`}
          actionTextMr={`वर्ष ${selectedYear} साठी नवीन देणगी नोंदवा`}
          actionTextEn={`Add New Donation for ${selectedYear}`}
          onAction={onOpenAddModal}
        />
      ) : (
        <div className="glass-panel rounded-2xl overflow-hidden bg-white border border-stone-200 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-slate-500 font-bold uppercase text-[10px] tracking-wider border-b border-stone-200 font-devanagari">
                <tr>
                  <th className="p-3">{t('receiptNo')}</th>
                  <th className="p-3">{t('donorName')}</th>
                  <th className="p-3">{t('mobileNumber')}</th>
                  <th className="p-3">{t('amount')}</th>
                  <th className="p-3">{t('paymentMethod')}</th>
                  <th className="p-3">{t('purpose')}</th>
                  <th className="p-3">{t('collectedBy')}</th>
                  <th className="p-3">{t('date')}</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredDonations.map((don) => (
                  <tr key={don.id} className="hover:bg-orange-50/30 transition-colors">
                    <td className="p-3 font-mono font-extrabold text-orange-600">{don.receiptNo}</td>
                    <td className="p-3 font-bold text-slate-900 font-devanagari">{don.donorName}</td>
                    <td className="p-3 text-slate-500">{don.phone}</td>
                    <td className="p-3 font-black text-emerald-700 text-sm">₹{don.amount.toLocaleString('en-IN')}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        don.paymentMethod === 'UPI' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                        don.paymentMethod === 'Cash' ? 'bg-amber-50 text-amber-800 border border-amber-200' : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}>
                        {don.paymentMethod}
                      </span>
                    </td>
                    <td className="p-3 text-slate-700 font-medium font-devanagari">{don.purpose}</td>
                    <td className="p-3 text-slate-600 font-devanagari">{don.collectedBy}</td>
                    <td className="p-3 text-slate-500">{don.date}</td>
                    <td className="p-3 text-right space-x-1.5">
                      <button
                        onClick={() => setViewingReceipt(don)}
                        className="bg-orange-50 hover:bg-orange-100 text-orange-700 font-bold px-2.5 py-1 rounded-lg border border-orange-200 transition-all text-[11px] font-devanagari"
                        title="View Digital Receipt"
                      >
                        पावती
                      </button>
                      <button
                        onClick={() => setVerifyingReceiptNo(don.receiptNo)}
                        className="bg-stone-100 hover:bg-stone-200 text-slate-700 p-1.5 rounded-lg border border-stone-300 transition-colors"
                        title="Test QR Verification"
                      >
                        <QrCode className="w-3.5 h-3.5 text-orange-600" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
