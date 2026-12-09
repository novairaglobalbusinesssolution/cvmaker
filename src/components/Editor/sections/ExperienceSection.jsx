import React, { useState } from 'react';
import {
  Briefcase, Plus, Trash2, ChevronUp, ChevronDown,
  Sparkles, Code, Zap, HardHat, Settings, GripVertical
} from 'lucide-react';
import { BULLET_GUIDANCE_HINT } from '../../../utils/atsSchema';

/**
 * 3. <ExperienceSection />
 * Reverse-chronological experience entries (jobs & internships).
 * Supports drag-and-drop + arrow reordering, Activity + Result bullet tips,
 * and 3–5 bullet count indicator.
 */
export default function ExperienceSection({
  experience = [],
  setData,
  isOpen,
  onToggle,
  onOpenSection
}) {
  const [aiModalExpId, setAiModalExpId] = useState(null);
  const [dragIndex, setDragIndex] = useState(null);

  const addExperience = () => {
    const newExp = {
      id: `exp-${Date.now()}`,
      title: 'Software Engineer',
      company: 'Company Name',
      location: 'City, State',
      startDate: 'Jan 2024',
      endDate: 'Present',
      current: true,
      description:
        '• Built scalable web services using React and Node.js, improving page response speed by 30%.\n• Automated deployment workflows with CI/CD pipelines, reducing release errors by 40%.\n• Collaborated with product and QA engineers to deliver core user features on schedule.'
    };
    setData((prev) => ({ ...prev, experience: [newExp, ...(prev.experience || [])] }));
    if (onOpenSection) onOpenSection();
  };

  const updateExperience = (id, field, value) => {
    setData((prev) => ({
      ...prev,
      experience: (prev.experience || []).map((e) =>
        e.id === id ? { ...e, [field]: value } : e
      )
    }));
  };

  const removeExperience = (id) => {
    setData((prev) => ({
      ...prev,
      experience: (prev.experience || []).filter((e) => e.id !== id)
    }));
  };

  const reorderExperience = (fromIdx, toIdx) => {
    if (fromIdx === toIdx || toIdx < 0 || toIdx >= experience.length) return;
    const next = [...experience];
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);
    setData((prev) => ({ ...prev, experience: next }));
  };

  const engineeringBulletSuggestions = {
    computer: [
      '• Built distributed microservices in Go and Node.js handling 12M daily requests with 99.99% uptime.',
      '• Reduced database query latency by 44% by indexing PostgreSQL tables and implementing Redis caching.',
      '• Automated end-to-end CI/CD pipelines using Docker and Kubernetes, cutting release cycles by 50%.'
    ],
    electrical: [
      '• Designed 8-layer high-speed PCB schematics in Altium Designer meeting strict EMC/EMI compliance.',
      '• Programmed low-latency FreeRTOS firmware in Embedded C for STM32 MCUs, cutting idle power draw by 38%.',
      '• Conducted arc-flash and load-flow simulations in ETAP conforming to NFPA 70E standards.'
    ],
    civil: [
      '• Performed structural finite element analysis in ETABS for a 38-story tower, reducing concrete costs by 14%.',
      '• Coordinated multidisciplinary 3D BIM clash detection in Navisworks, resolving 120+ field RFIs pre-build.',
      '• Led foundation pile inspections and structural steel reviews per AISC 360 and ASCE 7 codes.'
    ],
    mechanical: [
      '• Engineered injection-molded and sheet-metal assemblies in SolidWorks following ASME Y14.5 GD&T.',
      '• Conducted structural FEA and thermal CFD simulations in Ansys, eliminating 4 costly prototype cycles.',
      '• Applied Lean Six Sigma tooling improvements on assembly lines, lifting first-pass yield to 99.2%.'
    ]
  };

  const applyBulletSet = (expId, categoryKey) => {
    updateExperience(expId, 'description', engineeringBulletSuggestions[categoryKey].join('\n'));
    setAiModalExpId(null);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="px-5 py-3.5 flex items-center justify-between hover:bg-slate-50/80">
        <button type="button" onClick={onToggle} className="flex items-center gap-3 text-left flex-1">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <Briefcase className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-sm">3. Experience (Most Recent First)</h3>
            <p className="text-xs text-slate-500">
              {experience.length} {experience.length === 1 ? 'entry' : 'entries'} • Jobs &amp; internships
            </p>
          </div>
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={addExperience}
            className="text-xs px-2.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold rounded-lg flex items-center gap-1 transition"
          >
            <Plus className="w-3.5 h-3.5" /> Add Role
          </button>
          <button type="button" onClick={onToggle} className="p-1 text-slate-400">
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-4">
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-600">
            <strong>Bullet Formula (3–5 bullets max):</strong> Start with strong action verbs, describe{' '}
            <em>Activity + Result</em> (e.g. &quot;Built X using Y, improving Z by 30%&quot;), keep each bullet to 1–2 lines.
          </div>

          {experience.length === 0 ? (
            <div className="text-center py-6 text-xs text-slate-400">
              No experience added yet. Click &quot;+ Add Role&quot; for jobs or internships.
            </div>
          ) : (
            experience.map((exp, index) => {
              const bulletCount = (exp.description || '')
                .split('\n')
                .map((l) => l.trim())
                .filter(Boolean).length;

              return (
                <div
                  key={exp.id}
                  draggable
                  onDragStart={() => setDragIndex(index)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (dragIndex !== null) reorderExperience(dragIndex, index);
                    setDragIndex(null);
                  }}
                  onDragEnd={() => setDragIndex(null)}
                  className={`p-4 rounded-xl border bg-slate-50/50 space-y-3 transition ${
                    dragIndex === index ? 'border-blue-400 opacity-60' : 'border-slate-200/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className="cursor-grab text-slate-400 hover:text-slate-600 p-0.5"
                        title="Drag to reorder"
                      >
                        <GripVertical className="w-4 h-4" />
                      </span>
                      <button
                        type="button"
                        onClick={() => reorderExperience(index, index - 1)}
                        disabled={index === 0}
                        className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-20"
                        title="Move Up"
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => reorderExperience(index, index + 1)}
                        disabled={index === experience.length - 1}
                        className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-20"
                        title="Move Down"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold text-slate-900 truncate">
                        {exp.title || 'Role'} <span className="text-slate-500 font-normal">@ {exp.company || 'Company'}</span>
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => setAiModalExpId(aiModalExpId === exp.id ? null : exp.id)}
                        className="text-[11px] px-2 py-1 bg-gradient-to-r from-amber-50 to-orange-50 text-amber-800 hover:bg-amber-100 font-bold rounded flex items-center gap-1 border border-amber-200"
                      >
                        <Sparkles className="w-3 h-3 text-amber-600" />
                        <span>Action Bullets</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => removeExperience(exp.id)}
                        className="text-slate-400 hover:text-rose-600 p-1"
                        title="Remove entry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {aiModalExpId === exp.id && (
                    <div className="p-3 bg-white border border-amber-300 rounded-xl shadow-lg space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-800 pb-1 border-b">
                        <span className="flex items-center gap-1 text-amber-600">
                          <Sparkles className="w-3.5 h-3.5" /> Insert Activity + Result Bullets:
                        </span>
                        <button type="button" onClick={() => setAiModalExpId(null)} className="text-slate-400 hover:text-slate-600">✕</button>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 text-xs">
                        <button type="button" onClick={() => applyBulletSet(exp.id, 'computer')} className="p-2 text-left rounded-lg bg-blue-50/70 hover:bg-blue-100 text-blue-900 font-semibold border border-blue-200">
                          <div className="font-bold flex items-center gap-1"><Code className="w-3 h-3 text-blue-600" /> Software / Cloud</div>
                        </button>
                        <button type="button" onClick={() => applyBulletSet(exp.id, 'electrical')} className="p-2 text-left rounded-lg bg-amber-50/70 hover:bg-amber-100 text-amber-900 font-semibold border border-amber-200">
                          <div className="font-bold flex items-center gap-1"><Zap className="w-3 h-3 text-amber-600" /> Electrical</div>
                        </button>
                        <button type="button" onClick={() => applyBulletSet(exp.id, 'civil')} className="p-2 text-left rounded-lg bg-emerald-50/70 hover:bg-emerald-100 text-emerald-900 font-semibold border border-emerald-200">
                          <div className="font-bold flex items-center gap-1"><HardHat className="w-3 h-3 text-emerald-600" /> Civil / BIM</div>
                        </button>
                        <button type="button" onClick={() => applyBulletSet(exp.id, 'mechanical')} className="p-2 text-left rounded-lg bg-purple-50/70 hover:bg-purple-100 text-purple-900 font-semibold border border-purple-200">
                          <div className="font-bold flex items-center gap-1"><Settings className="w-3 h-3 text-purple-600" /> Mechanical</div>
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Designation / Job Title</label>
                      <input
                        type="text"
                        value={exp.title || ''}
                        onChange={(e) => updateExperience(exp.id, 'title', e.target.value)}
                        className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white"
                        placeholder="e.g. Software Engineering Intern"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Company / Organization</label>
                      <input
                        type="text"
                        value={exp.company || ''}
                        onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                        className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white"
                        placeholder="e.g. Horizon Cloud Systems"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Location (Optional)</label>
                      <input
                        type="text"
                        value={exp.location || ''}
                        onChange={(e) => updateExperience(exp.id, 'location', e.target.value)}
                        className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white"
                        placeholder="Austin, TX"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Start Date</label>
                      <input
                        type="text"
                        value={exp.startDate || ''}
                        onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                        className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white"
                        placeholder="May 2025"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-[11px] font-semibold text-slate-600">End Date</label>
                        <label className="flex items-center gap-1 text-[10px] text-slate-500 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(exp.current)}
                            onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)}
                          />
                          Current
                        </label>
                      </div>
                      <input
                        type="text"
                        value={exp.current ? 'Present' : exp.endDate || ''}
                        onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                        disabled={Boolean(exp.current)}
                        className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white disabled:bg-slate-100"
                        placeholder="Aug 2025"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] font-semibold text-slate-600">
                        Achievement Bullets (3–5 max)
                      </label>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          bulletCount >= 3 && bulletCount <= 5
                            ? 'bg-emerald-50 text-emerald-700'
                            : bulletCount > 5
                            ? 'bg-amber-50 text-amber-800'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {bulletCount} / 3–5 bullets
                      </span>
                    </div>
                    <textarea
                      rows={4}
                      value={exp.description || ''}
                      onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                      placeholder={`• ${BULLET_GUIDANCE_HINT}`}
                      className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white font-mono text-[11px] leading-relaxed"
                    />
                    <p className="text-[10px] text-slate-500 mt-1">{BULLET_GUIDANCE_HINT}</p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
