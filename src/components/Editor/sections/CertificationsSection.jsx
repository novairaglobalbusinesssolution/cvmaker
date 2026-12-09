import React from 'react';
import { Award, Plus, Trash2, ChevronUp, ChevronDown, Trophy } from 'lucide-react';

/**
 * 6. <CertificationsSection />
 * Certifications (Name | Issuing Organization | Year) AND
 * Awards / Academic Papers / Achievements (simple bullet lines).
 */
export default function CertificationsSection({
  certifications = [],
  awards = [],
  setData,
  isOpen,
  onToggle,
  onOpenSection
}) {
  const addCertification = () => {
    const newCert = {
      id: `cert-${Date.now()}`,
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: new Date().getFullYear().toString(),
      credentialId: ''
    };
    setData((prev) => ({
      ...prev,
      certifications: [...(prev.certifications || []), newCert]
    }));
    if (onOpenSection) onOpenSection();
  };

  const updateCertification = (id, field, value) => {
    setData((prev) => ({
      ...prev,
      certifications: (prev.certifications || []).map((c) =>
        c.id === id ? { ...c, [field]: value } : c
      )
    }));
  };

  const removeCertification = (id) => {
    setData((prev) => ({
      ...prev,
      certifications: (prev.certifications || []).filter((c) => c.id !== id)
    }));
  };

  const addAward = () => {
    const newAward = {
      id: `award-${Date.now()}`,
      text: "Dean's Honors List / Hackathon Winner / Published Research Achievement"
    };
    setData((prev) => ({
      ...prev,
      awards: [...(prev.awards || []), newAward]
    }));
    if (onOpenSection) onOpenSection();
  };

  const updateAward = (idx, value) => {
    setData((prev) => {
      const next = [...(prev.awards || [])];
      const item = next[idx];
      next[idx] = typeof item === 'string' ? { id: `award-${Date.now()}-${idx}`, text: value } : { ...item, text: value };
      return { ...prev, awards: next };
    });
  };

  const removeAward = (idx) => {
    setData((prev) => ({
      ...prev,
      awards: (prev.awards || []).filter((_, i) => i !== idx)
    }));
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden transition-all">
      <div className="px-5 py-3.5 flex items-center justify-between bg-white hover:bg-slate-50/80 transition-colors">
        <button
          type="button"
          onClick={onToggle}
          className="flex items-center gap-2.5 flex-1 text-left cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <span className="text-sm font-bold text-slate-800">6. Certifications &amp; Awards</span>
            <span className="text-xs text-slate-400 font-semibold ml-2">
              ({certifications.length} certs, {awards.length} awards)
            </span>
          </div>
        </button>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={addCertification}
            className="text-xs px-2 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold transition flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Cert
          </button>
          <button
            type="button"
            onClick={addAward}
            className="text-xs px-2 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold transition flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Award
          </button>
          <button type="button" onClick={onToggle} className="p-1 text-slate-400 cursor-pointer">
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-4">
          {/* Certifications */}
          <div className="space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Certifications (Name | Issuing Organization | Year)
            </div>
            {certifications.length === 0 ? (
              <div className="text-center py-4 text-slate-400 text-xs bg-slate-50 rounded-lg border border-dashed border-slate-200">
                No certifications added yet. Click &quot;+ Cert&quot; above.
              </div>
            ) : (
              certifications.map((cert) => (
                <div key={cert.id} className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-900">
                      {cert.title || 'Untitled Certification'}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeCertification(cert.id)}
                      className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">Certification Name</label>
                      <input
                        type="text"
                        value={cert.title || ''}
                        onChange={(e) => updateCertification(cert.id, 'title', e.target.value)}
                        className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white"
                        placeholder="e.g. AWS Cloud Practitioner"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">Issuing Organization</label>
                      <input
                        type="text"
                        value={cert.issuer || ''}
                        onChange={(e) => updateCertification(cert.id, 'issuer', e.target.value)}
                        className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white"
                        placeholder="e.g. Amazon Web Services"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">Year</label>
                      <input
                        type="text"
                        value={cert.date || ''}
                        onChange={(e) => updateCertification(cert.id, 'date', e.target.value)}
                        className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white"
                        placeholder="e.g. 2025"
                      />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Awards / Academic Papers / Achievements */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-blue-600" />
                Awards, Academic Papers &amp; Achievements
              </div>
              <button
                type="button"
                onClick={addAward}
                className="text-[11px] font-bold text-blue-600 hover:underline"
              >
                + Add Bullet
              </button>
            </div>
            {awards.length === 0 ? (
              <div className="text-center py-3 text-slate-400 text-xs bg-slate-50 rounded-lg border border-dashed border-slate-200">
                No awards or honors added yet. Shows achievements beyond basic credentials.
              </div>
            ) : (
              awards.map((award, idx) => {
                const text = typeof award === 'string' ? award : award?.text || '';
                return (
                  <div key={award.id || idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={text}
                      onChange={(e) => updateAward(idx, e.target.value)}
                      placeholder="e.g. 1st Place, Annual Hackathon 2024 – Best Accessibility Tool"
                      className="flex-1 text-xs px-3 py-1.5 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => removeAward(idx)}
                      className="text-slate-400 hover:text-rose-600 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
