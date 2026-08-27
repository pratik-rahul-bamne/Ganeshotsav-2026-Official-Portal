import React from 'react';
import { useMandal } from '../../context/MandalContext';
import { EventBudgetTracker } from './EventBudgetTracker';
import { CalendarDays, PlusCircle, MapPin, Clock, Sparkles, CheckCircle2 } from 'lucide-react';
import { EmptyState } from '../Common/EmptyState';

interface EventListProps {
  onOpenAddModal: () => void;
}

export const EventList: React.FC<EventListProps> = ({ onOpenAddModal }) => {
  const { events, currentRole, language, t } = useMandal();

  return (
    <div className="space-y-6 font-sans">
      
      {/* 20% Cultural Identity Header: Celebratory Ganeshotsav 2026 Event Banner */}
      <div className="glass-panel p-6 rounded-3xl bg-white border border-stone-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-orange-500/10 to-transparent rounded-full pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-orange-50 text-orange-600 border border-orange-200">
                <CalendarDays className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 font-devanagari">
                  {language === 'mr' ? 'गणेशोत्सव २०२६ कार्यक्रम व अंदाजपत्रक' : 'Ganeshotsav 2026 Events & Budget Control'}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {events.length} {language === 'mr' ? 'उत्सव कार्यक्रम नियोजित • थेट जमा व खर्च नियंत्रणासह' : 'Scheduled festival events with real-time budget tracking'}
                </p>
              </div>
            </div>
          </div>

          {(currentRole === 'President' || currentRole === 'Secretary') && (
            <button
              onClick={onOpenAddModal}
              className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-orange-600/20 transition-all font-devanagari shrink-0"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{t('addEvent')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Events List */}
      {events.length === 0 ? (
        <EmptyState 
          titleMr="कोणतेही कार्यक्रम नोंदवलेले नाहीत"
          titleEn="No Events Scheduled Yet"
          descriptionMr="गणेशोत्सवातील पूजा, आरती किंवा सांस्कृतिक कार्यक्रमांचे आयोजन करण्यासाठी नवीन कार्यक्रम जोडा."
          descriptionEn="Click below to add a new event, assign volunteer duties, and monitor budget allocation."
          actionTextMr="नवीन कार्यक्रम नोंदवा"
          actionTextEn="Schedule First Event"
          onAction={onOpenAddModal}
        />
      ) : (
        <div className="space-y-6">
          {events.map((ev) => (
            <div key={ev.id} className="space-y-4">
              
              {/* Event Header Card */}
              <div className="glass-panel p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 border-l-4 border-l-orange-500 bg-white border border-stone-200 shadow-sm">
                <div className="flex items-start gap-4">
                  
                  {/* Saffron / Gold Date Badge */}
                  <div className="bg-orange-50 border border-orange-200 text-orange-700 p-3 rounded-2xl text-center shrink-0 min-w-[75px] shadow-xs">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider font-devanagari">ऑगस्ट / सप्टें</div>
                    <div className="text-2xl font-black">{ev.date.slice(-2)}</div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-extrabold text-slate-900 text-base font-devanagari">{ev.name}</h3>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1 font-devanagari">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        {ev.status}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 mt-1 leading-relaxed font-devanagari">{ev.description}</p>
                    
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mt-2.5">
                      <div className="flex items-center gap-1.5 font-medium">
                        <Clock className="w-3.5 h-3.5 text-orange-600" />
                        <span>{ev.time}</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-orange-600" />
                        <span className="font-devanagari">{ev.location}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="self-start md:self-center text-right font-devanagari">
                  <div className="text-xs font-bold text-slate-500">अंदाजित खर्च (Budget)</div>
                  <div className="text-base font-black text-slate-900">
                    ₹{(ev.budgetCategoryAllocations ? ev.budgetCategoryAllocations.reduce((sum, b) => sum + b.budgetAmount, 0) : 0).toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              {/* Event Budget Tracker Component */}
              <EventBudgetTracker event={ev} />

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
