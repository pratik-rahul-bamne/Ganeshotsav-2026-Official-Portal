import React, { useState } from 'react';
import { useMandal } from '../../context/MandalContext';
import { UserRole } from '../../types/mandal';
import { UserCheck, PlusCircle, Phone, X } from 'lucide-react';

export const MemberList: React.FC = () => {
  const { members, addMember, currentRole, language, t } = useMandal();
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<UserRole>('Volunteer');

  const roleBadges: Record<UserRole, string> = {
    'IT Admin': 'bg-purple-100 text-purple-900 border-purple-300 font-black',
    President: 'bg-amber-50 text-amber-800 border-amber-200',
    'Vice President': 'bg-orange-50 text-orange-800 border-orange-200',
    Treasurer: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    Secretary: 'bg-blue-50 text-blue-800 border-blue-200',
    Volunteer: 'bg-purple-50 text-purple-800 border-purple-200',
    Viewer: 'bg-stone-50 text-stone-700 border-stone-200'
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    await addMember({
      name: name.trim(),
      phone: phone.trim() || '98XXXXXXXX',
      role,
      joiningDate: '2026-08-17',
      status: 'Active',
      totalCollected: 0
    });

    setName('');
    setPhone('');
    setIsAddOpen(false);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="glass-panel p-5 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-stone-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-orange-50 text-orange-600 border border-orange-200">
              <UserCheck className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-extrabold text-slate-900 font-devanagari">
              {language === 'mr' ? 'मंडळ समिती सदस्य व पदाधिकारी' : 'Mandal Executive Committee Members'}
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-devanagari">
            {members.length} {language === 'mr' ? 'सक्रिय पदाधिकारी व कार्यकर्ते • पद व जबाबदारीसह' : 'Active committee members & office bearers'}
          </p>
        </div>

        {(currentRole === 'IT Admin' || currentRole === 'President' || currentRole === 'Vice President' || currentRole === 'Secretary') && (
          <button
            onClick={() => setIsAddOpen(true)}
            className="flex items-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-orange-600/20 transition-all font-devanagari"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{t('addMember')}</span>
          </button>
        )}
      </div>

      {/* Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {members.map((member) => (
          <div key={member.id} className="glass-panel p-5 rounded-2xl border border-stone-200 bg-white shadow-sm space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200 text-orange-600 font-black flex items-center justify-center text-lg font-devanagari">
                    {member.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-sm font-devanagari">{member.name}</h3>
                    <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
                      <Phone className="w-3 h-3 text-slate-400" />
                      <span>{member.phone}</span>
                    </div>
                  </div>
                </div>

                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border font-devanagari ${roleBadges[member.role]}`}>
                  {member.role}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-devanagari">
              <div className="text-slate-500 text-[11px]">
                रूजू: {member.joiningDate}
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 uppercase font-bold">एकूण संकलन (Collection)</span>
                <div className="font-black text-emerald-700">₹{(member.totalCollected || 0).toLocaleString('en-IN')}</div>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Add Member Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn font-sans">
          <div className="bg-white border border-stone-200 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative my-8">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-4">
              <h3 className="font-extrabold text-slate-900 text-base font-devanagari">
                {language === 'mr' ? 'नवीन सदस्य जोडा' : 'Register Committee Member'}
              </h3>
              <button onClick={() => setIsAddOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-900"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleAddMember} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1 font-devanagari">सदस्याचे नाव *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Shri Avinash Shinde"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1 font-devanagari">मोबाईल क्रमांक</label>
                <input
                  type="text"
                  placeholder="e.g. 9822099887"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1 font-devanagari">{t('role')}</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl px-3.5 py-2 text-slate-900 focus:outline-none focus:border-orange-500 font-devanagari"
                >
                  <option value="IT Admin">आयटी प्रशासक (IT Admin - Pratik Bamne)</option>
                  <option value="President">अध्यक्ष (President)</option>
                  <option value="Vice President">उपाध्यक्ष (Vice President)</option>
                  <option value="Secretary">सचिव (Secretary)</option>
                  <option value="Treasurer">खजिनदार (Treasurer)</option>
                  <option value="Volunteer">कार्यकर्ता (Volunteer)</option>
                  <option value="Viewer">निरीक्षक (Auditor / Viewer)</option>
                </select>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-stone-200 font-devanagari">
                <button type="button" onClick={() => setIsAddOpen(false)} className="px-4 py-2 text-slate-600 hover:text-slate-900 font-bold">{t('cancel')}</button>
                <button type="submit" className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-4 py-2.5 rounded-xl shadow-md">{t('save')}</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
