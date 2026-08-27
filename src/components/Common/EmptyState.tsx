import React from 'react';
import { useMandal } from '../../context/MandalContext';
import { PlusCircle } from 'lucide-react';

interface EmptyStateProps {
  titleMr: string;
  titleEn: string;
  descriptionMr: string;
  descriptionEn: string;
  actionTextMr?: string;
  actionTextEn?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  titleMr,
  titleEn,
  descriptionMr,
  descriptionEn,
  actionTextMr,
  actionTextEn,
  onAction
}) => {
  const { language } = useMandal();

  return (
    <div className="glass-panel p-8 sm:p-12 rounded-3xl text-center flex flex-col items-center justify-center my-6 border border-stone-200 shadow-sm bg-white">
      
      {/* 20% Cultural Identity SVG Illustration: Brass Diya & Modak Outline Motif */}
      <div className="w-20 h-20 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center mb-4 text-orange-600 shadow-inner">
        <svg viewBox="0 0 64 64" className="w-10 h-10 stroke-current fill-none stroke-[2]" strokeLinecap="round" strokeLinejoin="round">
          {/* Diya Lamp Base */}
          <path d="M 12 38 Q 32 54 52 38 Z" fill="rgba(245, 158, 11, 0.15)" />
          <path d="M 12 38 L 52 38" />
          <path d="M 32 46 L 32 52 M 24 52 L 40 52" />
          {/* Flame */}
          <path d="M 32 34 C 26 26 32 14 32 14 C 32 14 38 26 32 34 Z" fill="rgba(234, 88, 12, 0.3)" />
          {/* Subtle Sparkle */}
          <circle cx="18" cy="18" r="1.5" />
          <circle cx="46" cy="20" r="1.5" />
        </svg>
      </div>

      <h3 className="text-lg font-bold text-slate-900 font-devanagari">
        {language === 'mr' ? titleMr : titleEn}
      </h3>
      <p className="text-xs text-slate-500 max-w-sm mt-1 mb-6 leading-relaxed">
        {language === 'mr' ? descriptionMr : descriptionEn}
      </p>

      {onAction && (actionTextMr || actionTextEn) && (
        <button
          onClick={onAction}
          className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-orange-600/20 transition-all transform active:scale-95"
        >
          <PlusCircle className="w-4 h-4" />
          <span className="font-devanagari">
            {language === 'mr' ? actionTextMr : actionTextEn}
          </span>
        </button>
      )}
    </div>
  );
};
