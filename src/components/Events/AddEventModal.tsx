import React, { useState } from 'react';
import { useMandal } from '../../context/MandalContext';
import { ExpenseCategory } from '../../types/mandal';
import { X, CalendarDays, CheckCircle2 } from 'lucide-react';

interface AddEventModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddEventModal: React.FC<AddEventModalProps> = ({ isOpen, onClose }) => {
  const { addEvent, language, t } = useMandal();

  const [name, setName] = useState('');
  const [date, setDate] = useState('2026-08-27');
  const [time, setTime] = useState('10:00 AM');
  const [location, setLocation] = useState('Parvati Mandal Chowk, Vita');
  const [description, setDescription] = useState('');

  // Budget allocations
  const [decorationBudget, setDecorationBudget] = useState('50000');
  const [soundBudget, setSoundBudget] = useState('25000');
  const [foodBudget, setFoodBudget] = useState('30000');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    await addEvent({
      name: name.trim(),
      date,
      time,
      location: location.trim() || 'Vita',
      status: 'Upcoming',
      description: description.trim() || 'Mandal Ganeshotsav Event',
      budgetCategoryAllocations: [
        { category: 'Decoration', budgetAmount: Number(decorationBudget) || 0 },
        { category: 'Sound System', budgetAmount: Number(soundBudget) || 0 },
        { category: 'Prasad', budgetAmount: Number(foodBudget) || 0 }
      ]
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn font-sans">
      <div className="bg-white border border-stone-200 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600 border border-orange-200">
              <CalendarDays className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base font-devanagari">
                {language === 'mr' ? 'नवीन कार्यक्रम नोंदवा' : 'Schedule New Event'}
              </h3>
              <p className="text-xs text-slate-500 font-devanagari">
                {language === 'mr' ? 'उत्सव वेळ व खर्च अंदाजपत्रक निश्चित करा' : 'Set event timeline & budget allocations'}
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

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          <div>
            <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('eventName')} *</label>
            <input
              type="text"
              required
              placeholder="e.g. Mahaprasad & Bhandara Distribution"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/20 font-devanagari"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('date')}</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('eventTime')}</label>
              <input
                type="text"
                placeholder="e.g. 10:00 AM"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('eventLocation')}</label>
            <input
              type="text"
              placeholder="e.g. Parvati Mandal Chowk, Vita"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
            />
          </div>

          <div>
            <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('description')}</label>
            <textarea
              rows={2}
              placeholder="e.g. Grand procession followed by Vedic Sthapana Pooja and Aarti."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
            />
          </div>

          {/* Budget Allocations */}
          <div className="bg-stone-50 border border-stone-200 p-3.5 rounded-2xl space-y-3">
            <h4 className="font-extrabold text-slate-900 text-xs font-devanagari">कार्यक्रम खर्च अंदाजपत्रक (Budget Allocations ₹)</h4>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[10px] text-slate-600 font-bold font-devanagari">सजावट (Decoration)</label>
                <input
                  type="number"
                  value={decorationBudget}
                  onChange={(e) => setDecorationBudget(e.target.value)}
                  className="w-full bg-white border border-stone-300 rounded-xl px-2.5 py-1.5 text-slate-900 text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-600 font-bold font-devanagari">साऊंड सिस्टीम</label>
                <input
                  type="number"
                  value={soundBudget}
                  onChange={(e) => setSoundBudget(e.target.value)}
                  className="w-full bg-white border border-stone-300 rounded-xl px-2.5 py-1.5 text-slate-900 text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-600 font-bold font-devanagari">प्रसाद / जेवण</label>
                <input
                  type="number"
                  value={foodBudget}
                  onChange={(e) => setFoodBudget(e.target.value)}
                  className="w-full bg-white border border-stone-300 rounded-xl px-2.5 py-1.5 text-slate-900 text-xs font-bold"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-end gap-3 border-t border-stone-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-stone-100 text-xs font-bold font-devanagari"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold px-5 py-2.5 rounded-xl shadow-md shadow-orange-600/20 text-xs transition-all font-devanagari"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{t('save')}</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
