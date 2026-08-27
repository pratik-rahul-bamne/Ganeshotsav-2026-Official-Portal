import React from 'react';
import { useMandal } from '../../context/MandalContext';
import { History, Clock } from 'lucide-react';

export const AuditLogView: React.FC = () => {
  const { auditLogs, language } = useMandal();

  return (
    <div className="space-y-6 font-sans">
      <div className="glass-panel p-5 rounded-3xl flex items-center justify-between bg-white border border-stone-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-orange-50 text-orange-600 border border-orange-200">
              <History className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-extrabold text-slate-900 font-devanagari">
              {language === 'mr' ? 'सिस्टम ऑडिट आणि सुरक्षा नोंदी' : 'System Audit Trail & Security Logs'}
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-devanagari">
            {language === 'mr' ? 'सर्व आर्थिक व्यवहार, पावत्या तयार करणे व लेजर लॉक करण्याच्या अनधिकृत बदल रोखणाऱ्या नोंदी' : 'Immutable log of all financial modifications, receipts generated, and day closes'}
          </p>
        </div>
      </div>

      <div className="glass-panel p-5 rounded-2xl bg-white border border-stone-200 shadow-sm">
        <div className="space-y-3">
          {auditLogs.map((log) => (
            <div key={log.id} className="bg-stone-50 border border-stone-200 p-3.5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-devanagari">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] font-extrabold px-2 py-0.5 rounded bg-orange-50 text-orange-700 border border-orange-200">
                    {log.action}
                  </span>
                  <span className="font-extrabold text-slate-900">{log.details}</span>
                </div>
                <div className="text-[11px] text-slate-600">
                  नोंद करणारा: <strong className="text-slate-900 font-bold">{log.performedBy}</strong>
                </div>
              </div>

              <div className="flex items-center gap-1 text-[10px] text-slate-500 shrink-0 font-sans">
                <Clock className="w-3 h-3 text-slate-400" />
                <span>{new Date(log.timestamp).toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
