import React from 'react';
import { useMandal } from '../../context/MandalContext';
import { ShieldCheck, X, XCircle } from 'lucide-react';

export const VerifyReceiptModal: React.FC = () => {
  const { verifyingReceiptNo, setVerifyingReceiptNo, verifyReceiptByNo, t, language } = useMandal();

  if (!verifyingReceiptNo) return null;

  const matched = verifyReceiptByNo(verifyingReceiptNo);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn font-sans">
      <div className="bg-white border border-stone-200 rounded-3xl max-w-sm w-full p-6 shadow-2xl relative my-8 text-center text-slate-900">
        
        <button 
          onClick={() => setVerifyingReceiptNo(null)}
          className="absolute top-4 right-4 p-1.5 rounded-xl text-slate-400 hover:text-slate-900 hover:bg-stone-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {matched ? (
          <div className="space-y-4">
            
            {/* Logo and Seal */}
            <div className="flex flex-col items-center justify-center gap-2">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-2xl bg-white shadow-xs border border-stone-200 inline-block">
                  <img src="/logo.png" alt="पार्वती गणेश मंडळ विटा" className="h-12 object-contain" />
                </div>
                <div className="relative">
                  <img src="/ganesha.jpg" alt="उत्सव मूर्ती" className="h-12 w-11 object-cover rounded-xl border border-amber-500 shadow-xs" />
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider font-devanagari">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>{t('validReceipt')}</span>
              </div>
            </div>

            <div>
              <h3 className="font-black text-slate-900 text-base font-devanagari">{t('mandalTitle')}</h3>
              <p className="text-[11px] text-slate-500 font-devanagari">{t('officialSeal')}</p>
            </div>

            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 text-left text-xs space-y-2.5 font-devanagari">
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="text-slate-500 font-bold">{t('receiptNo')}:</span>
                <span className="font-mono font-black text-orange-600 text-sm">{matched.receiptNo}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">{t('donorName')}:</span>
                <span className="font-extrabold text-slate-900">{matched.donorName}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-bold">{t('amount')}:</span>
                <span className="text-base font-black text-emerald-700">₹{matched.amount.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">{t('paymentMethod')}:</span>
                <span className="font-extrabold text-slate-900">{matched.paymentMethod} {matched.transactionId ? `(${matched.transactionId})` : ''}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">{t('purpose')}:</span>
                <span className="text-slate-800">{matched.purpose}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">{t('collectedBy')}:</span>
                <span className="text-slate-800">{matched.collectedBy}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">{t('date')}:</span>
                <span className="text-slate-800">{matched.date}</span>
              </div>
            </div>

            <div className="text-[10px] text-emerald-800 font-bold font-devanagari">
              {language === 'mr' ? 'पावतीची नोंद मंडळ नोंदवहीत पडताळली आहे • ' : 'Verified by Mandal Ledger • '} {new Date().toLocaleTimeString()}
            </div>

            <button
              onClick={() => setVerifyingReceiptNo(null)}
              className="w-full bg-stone-100 hover:bg-stone-200 text-slate-900 font-bold text-xs py-2.5 rounded-xl border border-stone-300 transition-colors font-devanagari"
            >
              {language === 'mr' ? 'पडताळणी खिडकी बंद करा' : 'Close Verification'}
            </button>

          </div>
        ) : (
          <div className="space-y-4 font-devanagari">
            <div className="w-16 h-16 rounded-full bg-rose-50 border-2 border-rose-300 flex items-center justify-center mx-auto text-rose-700">
              <XCircle className="w-10 h-10" />
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-800 border border-rose-200 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider mb-2 font-devanagari">
                <span>{t('invalidReceipt')}</span>
              </div>
              <h3 className="font-extrabold text-slate-900 text-base">{verifyingReceiptNo}</h3>
              <p className="text-xs text-slate-500 mt-1 font-devanagari">
                {language === 'mr' ? 'सदर पावती क्रमांक मंडळ नोंदवहीत उपलब्ध नाही.' : `Receipt "${verifyingReceiptNo}" is not registered in the system ledger.`}
              </p>
            </div>

            <button
              onClick={() => setVerifyingReceiptNo(null)}
              className="w-full bg-stone-100 hover:bg-stone-200 text-slate-900 font-bold text-xs py-2.5 rounded-xl border border-stone-300 transition-colors font-devanagari"
            >
              {t('cancel')}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
