import React from 'react';
import { useMandal } from '../../context/MandalContext';
import { EventItem } from '../../types/mandal';
import { CalendarDays, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface EventBudgetTrackerProps {
  event: EventItem;
}

export const EventBudgetTracker: React.FC<EventBudgetTrackerProps> = ({ event }) => {
  const { expenses, language } = useMandal();

  // Calculate actual expenses for this event or matching categories
  const categoryBudgets = event.budgetCategoryAllocations.map(alloc => {
    // Find expenses matching category
    const actualExpenses = expenses.filter(e => e.category === alloc.category);
    const actualSpent = actualExpenses.reduce((sum, e) => sum + e.amount, 0);
    const variance = alloc.budgetAmount - actualSpent;
    const percentUsed = Math.min(100, Math.round((actualSpent / alloc.budgetAmount) * 100));

    return {
      category: alloc.category,
      budgetAmount: alloc.budgetAmount,
      actualSpent,
      variance,
      percentUsed,
      isOverBudget: actualSpent > alloc.budgetAmount
    };
  });

  const totalBudget = categoryBudgets.reduce((sum, c) => sum + c.budgetAmount, 0);
  const totalSpent = categoryBudgets.reduce((sum, c) => sum + c.actualSpent, 0);
  const totalVariance = totalBudget - totalSpent;
  const overallPercent = Math.min(100, Math.round((totalSpent / totalBudget) * 100));

  return (
    <div className="glass-panel p-5 rounded-2xl space-y-4 border-l-4 border-l-orange-500 bg-white border border-stone-200 shadow-sm font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-orange-600" />
            <h4 className="font-extrabold text-slate-900 text-sm font-devanagari">{event.name} • खर्च नियंत्रण (Budget vs Actual)</h4>
          </div>
          <p className="text-xs text-slate-500 font-devanagari">{event.date} • स्थान: {event.location}</p>
        </div>

        <div className="flex items-center gap-3 text-xs font-devanagari">
          <div className="text-slate-600">
            अंदाजपत्रक: <strong className="text-slate-900 font-extrabold">₹{totalBudget.toLocaleString('en-IN')}</strong>
          </div>
          <div className="text-slate-600">
            प्रत्यक्ष खर्च: <strong className="text-rose-700 font-black">₹{totalSpent.toLocaleString('en-IN')}</strong>
          </div>
          <div className={`px-2.5 py-1 rounded-lg font-extrabold ${totalVariance >= 0 ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'}`}>
            {totalVariance >= 0 ? `शिल्लक बचत: ₹${totalVariance.toLocaleString('en-IN')} ✓` : `अतिरिक्त खर्च: ₹${Math.abs(totalVariance).toLocaleString('en-IN')} ⚠️`}
          </div>
        </div>
      </div>

      {/* Progress Bar Overall */}
      <div className="space-y-1.5 font-sans">
        <div className="flex justify-between text-xs font-bold font-devanagari">
          <span className="text-slate-600">एकूण अंदाजपत्रक वापर ({overallPercent}%)</span>
          <span className="text-slate-900">₹{totalSpent.toLocaleString('en-IN')} / ₹{totalBudget.toLocaleString('en-IN')}</span>
        </div>
        <div className="w-full h-3 bg-stone-100 rounded-full overflow-hidden border border-stone-200">
          <div 
            className={`h-full rounded-full transition-all duration-500 ${
              totalSpent > totalBudget ? 'bg-rose-600' : 'bg-gradient-to-r from-orange-500 to-emerald-600'
            }`}
            style={{ width: `${overallPercent}%` }}
          />
        </div>
      </div>

      {/* Breakdown per Category */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
        {categoryBudgets.map((item) => (
          <div 
            key={item.category}
            className={`bg-stone-50 border p-3.5 rounded-xl space-y-2 ${
              item.isOverBudget ? 'border-rose-300 bg-rose-50/50' : 'border-stone-200'
            }`}
          >
            <div className="flex items-center justify-between font-devanagari">
              <span className="font-extrabold text-xs text-slate-900">{item.category}</span>
              {item.isOverBudget ? (
                <span className="text-[10px] font-extrabold text-rose-700 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> जास्त खर्च
                </span>
              ) : (
                <span className="text-[10px] font-extrabold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> नियंत्रणात
                </span>
              )}
            </div>

            <div className="flex items-baseline justify-between text-xs font-devanagari">
              <span className="text-slate-500">अंदाज: ₹{item.budgetAmount.toLocaleString('en-IN')}</span>
              <span className="font-black text-slate-900">खर्च: ₹{item.actualSpent.toLocaleString('en-IN')}</span>
            </div>

            <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full ${item.isOverBudget ? 'bg-rose-600' : 'bg-orange-500'}`}
                style={{ width: `${item.percentUsed}%` }}
              />
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
