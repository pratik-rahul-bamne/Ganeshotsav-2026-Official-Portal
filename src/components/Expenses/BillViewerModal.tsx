import React, { useEffect } from 'react';
import { useMandal } from '../../context/MandalContext';
import { X, FileText, ShieldCheck, Download, Printer, Share2 } from 'lucide-react';

export const BillViewerModal: React.FC = () => {
  const { viewingBillUrl, setViewingBillUrl, language } = useMandal();

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setViewingBillUrl(null);
      }
    };
    if (viewingBillUrl) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewingBillUrl, setViewingBillUrl]);

  if (!viewingBillUrl) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleClose = () => {
    setViewingBillUrl(null);
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn font-sans"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
    >
      <div className="bg-white border border-stone-200 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative my-8 text-slate-900 animate-scaleUp">
        
        {/* Header with Prominent Close Button */}
        <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600 border border-orange-200 shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base font-devanagari">
                {viewingBillUrl.title || (language === 'mr' ? 'अधिकृत डिजिटल बिल / पावती' : 'Digital Expense Bill Evidence')}
              </h3>
              <p className="text-xs text-slate-500 font-devanagari">
                {language === 'mr' ? 'जोडलेले बिल फोटो किंवा इनव्हॉईस पुरावा' : 'Attached Bill / Invoice Evidence'}
              </p>
            </div>
          </div>
          
          {/* Top Close Button (Prominent & Accessible) */}
          <button 
            type="button"
            onClick={handleClose}
            className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-all flex items-center gap-1"
            title={language === 'mr' ? 'बिल बंद करा (Esc)' : 'Close Bill (Esc)'}
            aria-label="Close Bill"
          >
            <X className="w-5 h-5" />
            <span className="text-xs font-bold font-devanagari hidden sm:inline">
              {language === 'mr' ? 'बंद करा' : 'Close'}
            </span>
          </button>
        </div>

        {/* Bill Image / Document Display */}
        <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200 flex items-center justify-center min-h-[300px] overflow-hidden">
          {viewingBillUrl.url ? (
            <img 
              src={viewingBillUrl.url} 
              alt={viewingBillUrl.title}
              className="max-h-[480px] w-auto max-w-full object-contain rounded-xl shadow-md border border-stone-200"
            />
          ) : (
            <div className="text-center p-8 text-slate-500 space-y-2 font-devanagari">
              <FileText className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="font-bold text-slate-700">बिल दस्तऐवज पुरावा</p>
              <p className="text-xs text-slate-500">{viewingBillUrl.title}</p>
            </div>
          )}
        </div>

        {/* Footer with Prominent Actions & Close Button */}
        <div className="mt-4 pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-emerald-800 text-xs font-bold font-devanagari">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>{language === 'mr' ? 'परीक्षित व पडताळलेला खर्च पुरावा' : 'Audited Expense Evidence (Verified)'}</span>
          </div>

          <div className="flex items-center gap-2">
            {viewingBillUrl.url && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = viewingBillUrl.url;
                    link.download = `PGM-Bill-${viewingBillUrl.title || 'receipt'}.jpg`;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                  className="flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-xs px-3.5 py-2.5 rounded-xl border border-amber-300 transition-colors font-devanagari"
                  title="Download Bill Image"
                >
                  <Download className="w-3.5 h-3.5 text-amber-700" />
                  <span>{language === 'mr' ? 'इमेज डाउनलोड' : 'Download Image'}</span>
                </button>

                <button
                  type="button"
                  onClick={async () => {
                    const text = `*पार्वती गणेश मंडळ, विटा* 🙏\n*खर्च बिल पुरावा:* ${viewingBillUrl.title}\nपत्ता: विटा. ता. खानापूर, जि. सांगली.`;
                    try {
                      const res = await fetch(viewingBillUrl.url);
                      const blob = await res.blob();
                      const file = new File([blob], `PGM-Bill.jpg`, { type: blob.type || 'image/jpeg' });
                      if (navigator.canShare && navigator.canShare({ files: [file] })) {
                        await navigator.share({
                          title: viewingBillUrl.title,
                          text: text,
                          files: [file]
                        });
                        return;
                      }
                    } catch (e) {
                      console.warn('Bill share fallback', e);
                    }
                    window.open(`https://wa.me/?text=${encodeURIComponent(text + '\n' + window.location.origin)}`, '_blank');
                  }}
                  className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl shadow-md transition-all font-devanagari"
                  title="Share Bill on WhatsApp"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{language === 'mr' ? 'WhatsApp वर पाठवा' : 'WhatsApp'}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 bg-stone-100 hover:bg-stone-200 text-slate-700 font-bold text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 transition-colors font-devanagari"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{language === 'mr' ? 'प्रिंट' : 'Print'}</span>
                </button>
              </>
            )}

            {/* Bottom Explicit Close Button */}
            <button
              type="button"
              onClick={handleClose}
              className="flex items-center gap-1.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-orange-600/20 transition-all font-devanagari"
            >
              <X className="w-4 h-4" />
              <span>{language === 'mr' ? 'बंद करा (Close)' : 'Close'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
