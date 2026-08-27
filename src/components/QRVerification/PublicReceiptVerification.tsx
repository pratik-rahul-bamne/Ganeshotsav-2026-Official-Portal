import React, { useState, useEffect, useRef } from 'react';
import { useMandal } from '../../context/MandalContext';
import { Donation } from '../../types/mandal';
import { 
  ShieldCheck, XCircle, Search, Printer, Share2, 
  ArrowLeft, Lock, CheckCircle2, Calendar, Phone, 
  CreditCard, User, Landmark, Copy, Check, ImageIcon, Loader2, Download
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import html2canvas from 'html2canvas';

interface PublicReceiptVerificationProps {
  receiptNo: string;
  onGoToLogin: () => void;
  onClearReceiptParam?: () => void;
}

export const PublicReceiptVerification: React.FC<PublicReceiptVerificationProps> = ({
  receiptNo,
  onGoToLogin,
  onClearReceiptParam
}) => {
  const { verifyReceiptByNo, language, setLanguage, t } = useMandal();
  const [searchReceipt, setSearchReceipt] = useState(receiptNo);
  const [currentReceiptNo, setCurrentReceiptNo] = useState(receiptNo);
  const [copied, setCopied] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [shareNotice, setShareNotice] = useState<string | null>(null);
  const receiptCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentReceiptNo(receiptNo);
    setSearchReceipt(receiptNo);
  }, [receiptNo]);

  const matched: Donation | undefined = verifyReceiptByNo(currentReceiptNo);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchReceipt.trim()) {
      setCurrentReceiptNo(searchReceipt.trim());
      const newUrl = new URL(window.location.href);
      newUrl.searchParams.set('receipt', searchReceipt.trim());
      window.history.replaceState({}, '', newUrl.toString());
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = () => {
    const link = `${window.location.origin}/?receipt=${encodeURIComponent(currentReceiptNo)}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const verificationUrl = `${window.location.origin}/?receipt=${encodeURIComponent(currentReceiptNo)}`;

  // Generate canvas via html2canvas
  const generateReceiptCanvas = async (): Promise<HTMLCanvasElement | null> => {
    if (!receiptCardRef.current) return null;
    return await html2canvas(receiptCardRef.current, {
      scale: 2.5,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#FAF8F5'
    });
  };

  // Direct Image Download
  const handleDownloadImage = async () => {
    if (!matched) return;
    setIsGeneratingImage(true);
    try {
      const canvas = await generateReceiptCanvas();
      if (!canvas) return;

      const imageUri = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = imageUri;
      link.download = `PGM-Verified-${matched.receiptNo}.png`;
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
    if (!matched) return;
    setIsGeneratingImage(true);

    const shareCaption = 
      `*पार्वती गणेश मंडळ, विटा* (Parvati Ganesh Mandal, Vita) 🙏\n\n` +
      `*अधिकृत डिजिटल देणगी पावती (VERIFIED DONATION RECEIPT)*\n` +
      `पत्ता: विटा. ता. खानापूर, जि. सांगली. (Vita. Tal. Khanapur, Dist. Sangli.)\n\n` +
      `पावती क्र. (Receipt No): ${matched.receiptNo}\n` +
      `देणगीदार (Donor): ${matched.donorName}\n` +
      `रक्कम (Amount): ₹${matched.amount.toLocaleString('en-IN')}/-\n` +
      `देयक प्रकार (Payment): ${matched.paymentMethod}\n` +
      `उद्देश (Purpose): ${matched.purpose}\n` +
      `दिनांक (Date): ${matched.date}\n\n` +
      `🔗 ऑनलाईन पावती पडताळणी लिंक (Verify Online):\n${verificationUrl}\n\n` +
      `आपल्या बहुमूल्य देणगीबद्दल पार्वती गणेश मंडळ आपले आभारी आहे! 🚩`;

    try {
      const canvas = await generateReceiptCanvas();
      if (canvas) {
        const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
        
        if (blob) {
          const file = new File([blob], `PGM-Verified-${matched.receiptNo}.png`, { type: 'image/png' });

          // Mobile direct image share
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: `पावती ${matched.receiptNo}`,
              text: shareCaption,
              files: [file]
            });
            setIsGeneratingImage(false);
            return;
          }

          // Fallback: Download image
          const imageUri = canvas.toDataURL('image/png');
          const link = document.createElement('a');
          link.href = imageUri;
          link.download = `PGM-Verified-${matched.receiptNo}.png`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      }
    } catch (error) {
      console.warn('WhatsApp image share fallback:', error);
    } finally {
      setIsGeneratingImage(false);
    }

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
    <div className="min-h-screen bg-[#FAF8F5] text-slate-900 flex flex-col font-sans">
      
      {/* Top Auspicious Maroon Bar */}
      <header className="bg-[#4A0817] text-white border-b border-orange-500/30 px-4 py-3 shadow-lg no-print">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-1 rounded-xl bg-white shadow-xs shrink-0">
              <img src="/logo.png" alt="पार्वती गणेश मंडळ विटा" className="w-10 h-10 object-contain" />
            </div>
            <div>
              <h1 className="font-black text-sm sm:text-base text-amber-50 leading-tight font-devanagari">
                {t('mandalTitle')}
              </h1>
              <p className="text-[10px] text-amber-200/80 font-devanagari">विटा. ता. खानापूर, जि. सांगली.</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-[#340510] border border-rose-900/60 rounded-xl p-0.5 text-xs font-devanagari">
              <button
                onClick={() => setLanguage('mr')}
                className={`px-2 py-1 rounded-lg font-bold transition-all ${
                  language === 'mr' ? 'bg-orange-600 text-white' : 'text-rose-200/70 hover:text-white'
                }`}
              >
                मराठी
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded-lg font-bold transition-all ${
                  language === 'en' ? 'bg-orange-600 text-white' : 'text-rose-200/70 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <button
              onClick={onGoToLogin}
              className="flex items-center gap-1.5 bg-orange-500/20 hover:bg-orange-500/30 text-orange-200 border border-orange-500/40 text-xs font-bold px-3 py-1.5 rounded-xl transition-all font-devanagari"
              title="Admin Portal Login"
            >
              <Lock className="w-3.5 h-3.5 text-orange-400" />
              <span>{language === 'mr' ? 'व्यवस्थापक लॉगिन' : 'Admin Login'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-2xl w-full mx-auto p-4 sm:p-6 flex flex-col items-center justify-center my-4">
        
        {/* Public Search Bar */}
        <div className="w-full mb-5 no-print">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center shadow-lg rounded-2xl overflow-hidden bg-white border-2 border-orange-500/30">
            <input
              type="text"
              value={searchReceipt}
              onChange={(e) => setSearchReceipt(e.target.value)}
              placeholder={language === 'mr' ? 'पावती क्रमांक प्रविष्ट करा (e.g. PGM-2026-00125)' : 'Enter Receipt No (e.g. PGM-2026-00125)'}
              className="w-full py-3.5 pl-11 pr-28 text-xs sm:text-sm font-mono font-bold text-slate-900 bg-white focus:outline-none placeholder-slate-400"
            />
            <Search className="w-4 h-4 text-orange-600 absolute left-4" />
            <button
              type="submit"
              className="absolute right-2 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-extrabold text-xs px-4 py-2 rounded-xl shadow-md transition-all font-devanagari"
            >
              {language === 'mr' ? 'पडताळा' : 'Verify'}
            </button>
          </form>
        </div>

        {/* Share Notice Alert */}
        {shareNotice && (
          <div className="w-full mb-4 p-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-2 animate-fadeIn font-devanagari no-print">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{shareNotice}</span>
          </div>
        )}

        {matched ? (
          /* Verified Authentic Receipt Card */
          <div 
            ref={receiptCardRef}
            className="w-full bg-[#FAF8F5] border-2 border-orange-500/40 rounded-3xl shadow-xl p-6 sm:p-8 relative overflow-hidden text-slate-900"
          >
            {/* Watermark Ganesh Silhouette */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.035] select-none">
              <svg viewBox="0 0 400 400" className="w-96 h-96 text-orange-950 fill-current">
                <path d="M200,40 C170,40 145,55 130,80 C110,80 90,95 85,120 C80,145 95,170 115,185 C110,210 115,240 135,260 C155,280 180,290 200,290 C220,290 245,280 265,260 C285,240 290,210 285,185 C305,170 320,145 315,120 C310,95 290,80 270,80 C255,55 230,40 200,40 Z" />
              </svg>
            </div>

            {/* Header with Official Badge */}
            <div className="text-center space-y-2 pb-4 border-b border-orange-900/20 relative z-10">
              <p className="text-xs font-black text-orange-800 tracking-widest uppercase font-devanagari">
                ॥ श्री गणेशाय नमः ॥
              </p>
              
              {/* Official Logo & Bappa Idol Photo */}
              <div className="flex items-center justify-center gap-3 py-1">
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

              <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-devanagari">
                पार्वती गणेश मंडळ, विटा
              </h2>
              <p className="text-xs font-bold text-orange-800 tracking-wider font-devanagari">
                विटा. ता. खानापूर, जि. सांगली.
              </p>

              {/* Verified Green Badge */}
              <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-900 border-2 border-emerald-400 font-black text-xs sm:text-sm px-4 py-1.5 rounded-full uppercase tracking-wider shadow-xs mt-2 font-devanagari">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{language === 'mr' ? '✓ अधिकृत प्रमाणित डिजिटल पावती' : '✓ OFFICIAL VERIFIED DIGITAL RECEIPT'}</span>
              </div>
            </div>

            {/* Receipt Details Grid */}
            <div className="py-4 space-y-3 relative z-10 text-xs sm:text-sm font-devanagari">
              
              <div className="flex items-center justify-between bg-orange-50/90 border border-orange-200 p-3 rounded-2xl font-mono">
                <span className="font-bold text-orange-950 font-devanagari">{language === 'mr' ? 'पावती क्रमांक (Receipt No):' : 'Receipt No:'}</span>
                <span className="font-black text-orange-700 text-base sm:text-lg">{matched.receiptNo}</span>
              </div>

              <div className="grid grid-cols-3 gap-2 py-1 border-b border-stone-100 items-center">
                <span className="font-bold text-slate-600 flex items-center gap-1.5">
                  <User className="w-4 h-4 text-orange-600" />
                  {language === 'mr' ? 'देणगीदाराचे नाव:' : 'Donor Name:'}
                </span>
                <span className="col-span-2 font-black text-slate-900 text-base">{matched.donorName}</span>
              </div>

              <div className="grid grid-cols-3 gap-2 py-1 border-b border-stone-100 items-center">
                <span className="font-bold text-slate-600 flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-orange-600" />
                  {language === 'mr' ? 'मोबाईल क्र.:' : 'Mobile No:'}
                </span>
                <span className="col-span-2 font-semibold text-slate-800 font-sans">{matched.phone || 'N/A'}</span>
              </div>

              {/* Amount Highlight */}
              <div className="grid grid-cols-3 gap-2 p-3.5 rounded-2xl bg-emerald-50 border-2 border-emerald-300 items-center my-2">
                <span className="font-extrabold text-emerald-950 text-sm">
                  {language === 'mr' ? 'देणगी रक्कम:' : 'Donation Amount:'}
                </span>
                <span className="col-span-2 text-2xl font-black text-emerald-800 font-sans">
                  ₹{matched.amount.toLocaleString('en-IN')} <span className="text-xs font-semibold text-slate-600">/-</span>
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 py-1 border-b border-stone-100 items-center">
                <span className="font-bold text-slate-600 flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-orange-600" />
                  {language === 'mr' ? 'देयक प्रकार:' : 'Payment Mode:'}
                </span>
                <span className="col-span-2 font-bold text-slate-900">
                  {matched.paymentMethod} {matched.transactionId ? `(Txn: ${matched.transactionId})` : ''}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 py-1 border-b border-stone-100 items-center">
                <span className="font-bold text-slate-600 flex items-center gap-1.5">
                  <Landmark className="w-4 h-4 text-orange-600" />
                  {language === 'mr' ? 'देणगी उद्देश:' : 'Purpose:'}
                </span>
                <span className="col-span-2 font-semibold text-slate-800">{matched.purpose}</span>
              </div>

              <div className="grid grid-cols-3 gap-2 py-1 border-b border-stone-100 items-center">
                <span className="font-bold text-slate-600 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-orange-600" />
                  {language === 'mr' ? 'देणगी दिनांक:' : 'Date Issued:'}
                </span>
                <span className="col-span-2 font-semibold text-slate-800 font-sans">{matched.date}</span>
              </div>

              <div className="grid grid-cols-3 gap-2 py-1 border-b border-stone-100 items-center">
                <span className="font-bold text-slate-600">
                  {language === 'mr' ? 'स्वीकारकर्ता कार्यकर्ता:' : 'Collected By:'}
                </span>
                <span className="col-span-2 font-semibold text-slate-800">{matched.collectedBy}</span>
              </div>
            </div>

            {/* Live Timestamp & Authenticity Seal */}
            <div className="mt-4 pt-4 border-t border-orange-900/20 flex flex-col sm:flex-row items-center justify-between gap-3 bg-stone-50 p-4 rounded-2xl border border-stone-200 relative z-10">
              <div className="space-y-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-1.5 text-emerald-800 text-xs font-black font-devanagari">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>पार्वती गणेश मंडळ अधिकृत डिजिटल लेजरमध्ये नोंद</span>
                </div>
                <p className="text-[11px] text-slate-500 font-sans">
                  Live System Verification Hash: {matched.id} • {new Date().toLocaleTimeString()}
                </p>
              </div>

              <div className="bg-white p-2 rounded-xl border border-orange-300 shadow-xs shrink-0">
                <QRCodeSVG 
                  value={verificationUrl} 
                  size={72} 
                  level="M" 
                  fgColor="#4A0817" 
                />
              </div>
            </div>

            {/* Thank you note (Without trust) */}
            <div className="mt-4 text-center space-y-1 relative z-10 font-devanagari">
              <p className="font-black text-base text-orange-900">
                🙏 आपल्या बहुमूल्य सहकार्याबद्दल मनःपूर्वक धन्यवाद! 🙏
              </p>
              <p className="text-xs text-slate-500 font-bold">
                पार्वती गणेश मंडळ, विटा • सर्व हक्क राखीव © 2026
              </p>
              <p className="text-[10px] text-slate-400">
                विटा. ता. खानापूर, जि. सांगली.
              </p>
            </div>

            {/* Public Action Buttons */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 no-print pt-4 border-t border-stone-200">
              <button
                type="button"
                onClick={handlePrint}
                className="flex items-center gap-1.5 bg-[#4A0817] hover:bg-[#680D21] text-amber-50 font-bold text-xs px-3.5 py-2.5 rounded-xl transition-all shadow-md font-devanagari"
              >
                <Printer className="w-4 h-4 text-amber-400" />
                <span>{language === 'mr' ? 'प्रिंट करा' : 'Print'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadImage}
                disabled={isGeneratingImage}
                className="flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-xs px-3.5 py-2.5 rounded-xl border border-amber-300 transition-all font-devanagari disabled:opacity-50"
              >
                {isGeneratingImage ? <Loader2 className="w-4 h-4 animate-spin text-amber-700" /> : <ImageIcon className="w-4 h-4 text-amber-700" />}
                <span>{language === 'mr' ? 'इमेज डाउनलोड' : 'Download Image'}</span>
              </button>

              <button
                type="button"
                onClick={handleWhatsAppShare}
                disabled={isGeneratingImage}
                className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all font-devanagari disabled:opacity-50"
              >
                {isGeneratingImage ? <Loader2 className="w-4 h-4 animate-spin text-white" /> : <Share2 className="w-4 h-4" />}
                <span>{language === 'mr' ? 'WhatsApp वर इमेज पाठवा' : 'Share Image on WhatsApp'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="flex items-center gap-1.5 bg-stone-100 hover:bg-stone-200 text-slate-800 font-bold text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 transition-all font-devanagari"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-orange-600" />}
                <span>{copied ? (language === 'mr' ? 'लिंक कॉपी झाली!' : 'Link Copied!') : (language === 'mr' ? 'लिंक कॉपी करा' : 'Copy Link')}</span>
              </button>
            </div>

          </div>
        ) : (
          /* Invalid / Not Found Card */
          <div className="w-full bg-white border-2 border-rose-300 rounded-3xl shadow-xl p-6 sm:p-8 text-center space-y-4 font-devanagari">
            <div className="w-16 h-16 rounded-full bg-rose-50 border-2 border-rose-300 flex items-center justify-center mx-auto text-rose-600">
              <XCircle className="w-10 h-10" />
            </div>

            <div className="inline-block bg-rose-100 text-rose-900 border border-rose-300 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
              {language === 'mr' ? '⚠️ अवैध किंवा न सापडलेली पावती' : '⚠️ INVALID OR UNREGISTERED RECEIPT'}
            </div>

            <h3 className="text-xl font-black text-slate-900 font-mono">
              {currentReceiptNo}
            </h3>

            <p className="text-sm text-slate-600 max-w-md mx-auto">
              {language === 'mr' 
                ? `सदर पावती क्रमांक "${currentReceiptNo}" पार्वती गणेश मंडळ विटा यांच्या अधिकृत डिजिटल नोंदवहीत सापडला नाही. कृपया पावती क्रमांक तपासून पुन्हा प्रयत्न करा.`
                : `Receipt number "${currentReceiptNo}" is not found in the official Parvati Ganesh Mandal ledger. Please verify the receipt number and try again.`}
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3 no-print">
              <button
                onClick={() => {
                  setCurrentReceiptNo('PGM-2026-00125');
                  setSearchReceipt('PGM-2026-00125');
                }}
                className="bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-300 font-bold text-xs px-4 py-2.5 rounded-xl transition-all font-devanagari"
              >
                {language === 'mr' ? 'नमुना पावती (PGM-2026-00125) तपासा' : 'Test Sample Receipt (PGM-2026-00125)'}
              </button>

              <button
                onClick={onGoToLogin}
                className="bg-[#4A0817] hover:bg-[#680D21] text-amber-50 font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md font-devanagari"
              >
                {language === 'mr' ? 'मंडळ व्यवस्थापक लॉगिन' : 'Go to Admin Login'}
              </button>
            </div>
          </div>
        )}

      </main>

      {/* Public Footer */}
      <footer className="border-t border-stone-200 bg-white py-4 px-6 text-center text-xs text-slate-500 font-medium no-print">
        <p>© 2026 Parvati Ganesh Mandal, Vita • Official Online Mandal Management & Receipt Verification System</p>
      </footer>

    </div>
  );
};
