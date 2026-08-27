import React, { useRef, useEffect, useState } from 'react';
import { Donation } from '../../types/mandal';
import { useMandal } from '../../context/MandalContext';
import { QRCodeSVG } from 'qrcode.react';
import { X, Printer, Share2, CheckCircle2, ShieldCheck, Download, ImageIcon, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';

interface DigitalReceiptModalProps {
  donation: Donation | null;
  onClose: () => void;
  onOpenVerify: (receiptNo: string) => void;
}

export const DigitalReceiptModal: React.FC<DigitalReceiptModalProps> = ({ 
  donation, 
  onClose,
  onOpenVerify 
}) => {
  const { t, language } = useMandal();
  const receiptRef = useRef<HTMLDivElement>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [shareNotice, setShareNotice] = useState<string | null>(null);

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (donation) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [donation, onClose]);

  if (!donation) return null;

  const handlePrint = () => {
    window.print();
  };

  const verificationUrl = `${window.location.origin}/?receipt=${encodeURIComponent(donation.receiptNo)}`;

  // Generate receipt image via html2canvas
  const generateReceiptCanvas = async (): Promise<HTMLCanvasElement | null> => {
    if (!receiptRef.current) return null;
    return await html2canvas(receiptRef.current, {
      scale: 2.5,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#FAF8F5'
    });
  };

  // Direct Image Download
  const handleDownloadImage = async () => {
    if (!donation) return;
    setIsGeneratingImage(true);
    try {
      const canvas = await generateReceiptCanvas();
      if (!canvas) return;

      const imageUri = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = imageUri;
      link.download = `PGM-Receipt-${donation.receiptNo}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setShareNotice(language === 'mr' ? '✓ पावती इमेज डाउनलोड झाली!' : '✓ Receipt image downloaded successfully!');
      setTimeout(() => setShareNotice(null), 3500);
    } catch (err) {
      console.error('Failed to download image:', err);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  // WhatsApp Share in Image Format
  const handleWhatsAppShare = async () => {
    if (!donation) return;
    setIsGeneratingImage(true);

    const shareCaption = 
      `*पार्वती गणेश मंडळ, विटा* (Parvati Ganesh Mandal, Vita) 🙏\n\n` +
      `*अधिकृत डिजिटल देणगी पावती (OFFICIAL DONATION RECEIPT)*\n` +
      `पत्ता: विटा. ता. खानापूर, जि. सांगली. (Vita. Tal. Khanapur, Dist. Sangli.)\n\n` +
      `पावती क्र. (Receipt No): ${donation.receiptNo}\n` +
      `देणगीदार (Donor): ${donation.donorName}\n` +
      `रक्कम (Amount): ₹${donation.amount.toLocaleString('en-IN')}/-\n` +
      `देयक पद्धती (Payment): ${donation.paymentMethod}\n` +
      `उद्देश (Purpose): ${donation.purpose}\n` +
      `दिनांक (Date): ${donation.date}\n\n` +
      `🔗 ऑनलाईन पावती पडताळणी लिंक (Verify Online):\n${verificationUrl}\n\n` +
      `आपल्या बहुमूल्य देणगीबद्दल मंडळ आपले आभारी आहे! 🚩`;

    try {
      const canvas = await generateReceiptCanvas();
      if (canvas) {
        const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
        
        if (blob) {
          const file = new File([blob], `PGM-Receipt-${donation.receiptNo}.png`, { type: 'image/png' });

          // If navigator.canShare supports files (Mobile devices / modern browsers)
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: `पावती ${donation.receiptNo}`,
              text: shareCaption,
              files: [file]
            });
            setIsGeneratingImage(false);
            return;
          }

          // Fallback for desktop / standard browsers:
          // 1. Download the receipt image to device
          const imageUri = canvas.toDataURL('image/png');
          const link = document.createElement('a');
          link.href = imageUri;
          link.download = `PGM-Receipt-${donation.receiptNo}.png`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      }
    } catch (error) {
      console.warn('Image share fallback:', error);
    } finally {
      setIsGeneratingImage(false);
    }

    // Open WhatsApp Web with text details and notification
    setShareNotice(
      language === 'mr' 
        ? '✓ पावती इमेज डाउनलोड झाली आहे. व्हाट्सॲप उघडून इमेज जोडून पाठवा!' 
        : '✓ Receipt image downloaded! Attach the image in WhatsApp to send.'
    );
    setTimeout(() => setShareNotice(null), 5000);

    const encodedText = encodeURIComponent(shareCaption);
    window.open(`https://wa.me/?text=${encodedText}`, '_blank');
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn font-sans"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-white border border-stone-200 rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl relative my-8 text-slate-900">
        
        {/* Top Header Actions */}
        <div className="flex items-center justify-between border-b border-stone-200 pb-3.5 mb-3.5 no-print">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-orange-600" />
            <h3 className="font-bold text-slate-900 text-base font-devanagari">
              {language === 'mr' ? 'अधिकृत डिजिटल देणगी पावती' : 'Official Digital Receipt'}
            </h3>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors flex items-center gap-1"
            title="Close Receipt (Esc)"
          >
            <X className="w-5 h-5" />
            <span className="text-xs font-bold font-devanagari hidden sm:inline">{language === 'mr' ? 'बंद करा' : 'Close'}</span>
          </button>
        </div>

        {/* Share Notification Alert */}
        {shareNotice && (
          <div className="mb-3 p-2.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-2 animate-fadeIn font-devanagari no-print">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{shareNotice}</span>
          </div>
        )}

        {/* Printable Receipt Card (Warm Ivory + Traditional Festive Ornamental Frame & Ganesh Silhouette) */}
        <div 
          id="printable-receipt"
          ref={receiptRef}
          className="bg-[#FAF8F5] text-slate-900 rounded-2xl p-5 sm:p-6 shadow-md border-2 border-orange-500/30 relative overflow-hidden"
        >
          {/* Subtle Watermark Ganesh Silhouette Background */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.035] select-none">
            <svg viewBox="0 0 400 400" className="w-72 h-72 text-orange-950 fill-current">
              <path d="M200,40 C170,40 145,55 130,80 C110,80 90,95 85,120 C80,145 95,170 115,185 C110,210 115,240 135,260 C155,280 180,290 200,290 C220,290 245,280 265,260 C285,240 290,210 285,185 C305,170 320,145 315,120 C310,95 290,80 270,80 C255,55 230,40 200,40 Z" />
            </svg>
          </div>

          {/* Mandal Header with Official Logo Image, Bappa Idol & Festive Mantra */}
          <div className="text-center space-y-1 pb-3.5 border-b border-orange-900/20 relative z-10">
            <p className="text-[11px] font-extrabold text-orange-800 tracking-widest uppercase font-devanagari">॥ श्री गणेशाय नमः ॥</p>
            
            {/* Official Logo & Sacred Idol Photo */}
            <div className="flex items-center justify-center gap-3 py-1">
              <img 
                src="/logo.png" 
                alt="पार्वती गणेश मंडळ विटा" 
                className="h-16 w-auto object-contain filter drop-shadow"
              />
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

            <h2 className="text-lg font-black text-slate-900 font-devanagari mt-1">पार्वती गणेश मंडळ, विटा</h2>
            <p className="text-xs font-bold text-orange-800 font-devanagari">विटा. ता. खानापूर, जि. सांगली.</p>
            
            <div className="inline-block mt-1 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-black text-xs px-4 py-1 rounded-full uppercase tracking-wider shadow-sm font-devanagari">
              {language === 'mr' ? 'देणगी पावती • DONATION RECEIPT' : 'DONATION RECEIPT'}
            </div>
          </div>

          {/* Receipt Info Table */}
          <div className="py-3.5 space-y-2.5 text-xs relative z-10 font-devanagari">
            <div className="flex items-center justify-between font-mono bg-orange-50/90 p-2 rounded-xl border border-orange-200">
              <span className="font-bold text-orange-950 font-devanagari">{language === 'mr' ? 'पावती क्र. (Receipt No):' : 'Receipt No:'}</span>
              <span className="font-extrabold text-orange-700 text-sm">{donation.receiptNo}</span>
            </div>

            <div className="grid grid-cols-3 gap-1">
              <span className="font-bold text-slate-700">{t('donorName')}:</span>
              <span className="col-span-2 font-black text-slate-950 text-sm">{donation.donorName}</span>
            </div>

            <div className="grid grid-cols-3 gap-1">
              <span className="font-bold text-slate-700">{t('mobileNumber')}:</span>
              <span className="col-span-2 font-semibold text-slate-800 font-mono">{donation.phone || 'N/A'}</span>
            </div>

            <div className="grid grid-cols-3 gap-1 items-center bg-emerald-50/90 p-2.5 rounded-xl border border-emerald-200">
              <span className="font-bold text-emerald-950">{t('amount')}:</span>
              <span className="col-span-2 text-xl font-black text-emerald-800 font-mono">
                ₹{donation.amount.toLocaleString('en-IN')} <span className="text-xs font-medium text-slate-700">/-</span>
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1">
              <span className="font-bold text-slate-700">{t('paymentMethod')}:</span>
              <span className="col-span-2 font-bold text-slate-900">
                {donation.paymentMethod} {donation.transactionId ? `(${donation.transactionId})` : ''}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1">
              <span className="font-bold text-slate-700">{t('purpose')}:</span>
              <span className="col-span-2 font-semibold text-slate-800">{donation.purpose}</span>
            </div>

            <div className="grid grid-cols-3 gap-1">
              <span className="font-bold text-slate-700">{t('collectedBy')}:</span>
              <span className="col-span-2 font-semibold text-slate-800">{donation.collectedBy}</span>
            </div>

            <div className="grid grid-cols-3 gap-1">
              <span className="font-bold text-slate-700">{t('date')}:</span>
              <span className="col-span-2 font-semibold text-slate-800 font-mono">{donation.date}</span>
            </div>
          </div>

          {/* QR Verification Section */}
          <div className="pt-2.5 border-t border-orange-900/20 flex items-center justify-between bg-stone-100/90 p-3 rounded-xl border border-stone-300 relative z-10">
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-emerald-800 text-xs font-black">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span className="font-devanagari">{t('validReceipt')}</span>
              </div>
              <p className="text-[10px] text-slate-600 font-medium font-devanagari">
                {language === 'mr' ? 'पावतीची सत्यता तपासण्यासाठी QR स्कॅन करा' : 'Scan QR Code to verify authenticity online'}
              </p>
              <button
                type="button"
                onClick={() => onOpenVerify(donation.receiptNo)}
                className="no-print text-[10px] font-bold text-orange-700 underline hover:text-orange-900 font-devanagari"
              >
                {language === 'mr' ? 'QR पडताळणी टेस्ट करा →' : 'Click to Test QR Scanner →'}
              </button>
            </div>

            <div className="bg-white p-1.5 rounded-xl border border-orange-300 shadow-sm shrink-0">
              <QRCodeSVG 
                value={verificationUrl} 
                size={64} 
                level="M" 
                fgColor="#4A0817" 
              />
            </div>
          </div>

          {/* Thank You Footer (Without word trust) */}
          <div className="mt-3 text-center space-y-0.5 relative z-10">
            <p className="font-black text-sm text-orange-900 font-devanagari">{t('thankYou')}</p>
            <p className="text-[10px] text-slate-600 font-bold font-devanagari">पार्वती गणेश मंडळ, विटा</p>
            <p className="text-[9px] text-slate-500 font-devanagari">विटा. ता. खानापूर, जि. सांगली.</p>
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 no-print pt-3.5 border-t border-stone-200">
          
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 bg-stone-100 hover:bg-stone-200 text-slate-800 font-bold text-xs px-3 py-2.5 rounded-xl border border-stone-300 transition-colors font-devanagari"
              title="Print Receipt"
            >
              <Printer className="w-4 h-4 text-orange-600" />
              <span>{t('printReceipt')}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadImage}
              disabled={isGeneratingImage}
              className="flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-xs px-3 py-2.5 rounded-xl border border-amber-300 transition-colors font-devanagari disabled:opacity-50"
              title="Download PNG Image of Receipt"
            >
              {isGeneratingImage ? <Loader2 className="w-4 h-4 animate-spin text-amber-700" /> : <ImageIcon className="w-4 h-4 text-amber-700" />}
              <span>{language === 'mr' ? 'इमेज डाउनलोड' : 'Download Image'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleWhatsAppShare}
              disabled={isGeneratingImage}
              className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-emerald-600/20 transition-all font-devanagari disabled:opacity-50"
              title="Share receipt directly as an image on WhatsApp"
            >
              {isGeneratingImage ? <Loader2 className="w-4 h-4 animate-spin text-white" /> : <Share2 className="w-4 h-4" />}
              <span>{language === 'mr' ? 'WhatsApp वर इमेज पाठवा' : 'Share Image on WhatsApp'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex items-center gap-1 bg-stone-100 hover:bg-stone-200 text-slate-700 font-bold text-xs px-3 py-2.5 rounded-xl border border-stone-300 transition-colors font-devanagari"
            >
              <X className="w-3.5 h-3.5" />
              <span>{language === 'mr' ? 'बंद करा' : 'Close'}</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
