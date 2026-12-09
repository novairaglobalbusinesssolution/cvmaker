import React, { useState } from 'react';
import { GraduationCap, Plus, Trash2, ChevronUp, ChevronDown, GripVertical } from 'lucide-react';

/**
 * 4. <EducationSection />
 * Most-recent-first academics supporting Degree, Specialisation, College/University/School,
 * Year, optional GPA, and optional coursework/project bullets, with drag-and-drop reordering.
 */
export default function EducationSection({
  education = [],
  setData,
  isOpen,
  onToggle,
  onOpenSection
}) {
  const [dragIndex, setDragIndex] = useState(null);

  const addEducation = () => {
    const newEdu = {
      id: `edu-${Date.now()}`,
      degree: 'Bachelor of Science',
      specialisation: 'Computer Science',
      school: 'University / College',
      location: 'City, State',
      startDate: '2021',
      endDate: '2025',
      current: false,
      gpa: '3.8 / 4.0',
      description: 'Relevant Coursework: Data Structures, Algorithms, Database Systems, Software Engineering.'
    };
    setData((prev) => ({ ...prev, education: [newEdu, ...(prev.education || [])] }));
    if (onOpenSection) onOpenSection();
  };

  const updateEducation = (id, field, value) => {
    setData((prev) => ({
      ...prev,
      education: (prev.education || []).map((e) =>
        e.id === id ? { ...e, [field]: value } : e
      )
    }));
  };

  const removeEducation = (id) => {
    setData((prev) => ({
      ...prev,
      education: (prev.education || []).filter((e) => e.id !== id)
    }));
  };

  const reorderEducation = (fromIdx, toIdx) => {
    if (fromIdx === toIdx || toIdx < 0 || toIdx >= education.length) return;
    const next = [...education];
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);
    setData((prev) => ({ ...prev, education: next }));
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="px-5 py-3.5 flex items-center justify-between hover:bg-slate-50/80">
        <button type="button" onClick={onToggle} className="flex items-center gap-3 text-left flex-1">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-sm">4. Education (Most Recent First)</h3>
            <p className="text-xs text-slate-500">
              {education.length} {education.length === 1 ? 'qualification' : 'qualifications'} recorded
            </p>
          </div>
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={addEducation}
            className="text-xs px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold rounded-lg flex items-center gap-1 transition"
          >
            <Plus className="w-3.5 h-3.5" /> Add Education
          </button>
          <button type="button" onClick={onToggle} className="p-1 text-slate-400">
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-3">
          {education.length === 0 ? (
            <div className="text-center py-6 text-xs text-slate-400">
              No education entries added yet. Click &quot;+ Add Education&quot; for Masters, Bachelors, Diploma, or School.
            </div>
          ) : (
            education.map((edu, index) => (
              <div
                key={edu.id}
                draggable
                onDragStart={() => setDragIndex(index)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragIndex !== null) reorderEducation(dragIndex, index);
                  setDragIndex(null);
                }}
                onDragEnd={() => setDragIndex(null)}
                className={`p-3.5 rounded-xl border bg-slate-50/50 space-y-2.5 transition ${
                  dragIndex === index ? 'border-blue-400 opacity-60' : 'border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="cursor-grab text-slate-400 hover:text-slate-600" title="Drag to reorder">
                      <GripVertical className="w-4 h-4" />
                    </span>
                    <button
                      type="button"
                      onClick={() => reorderEducation(index, index - 1)}
                      disabled={index === 0}
                      className="p-0.5 text-slate-400 hover:text-slate-700 disabled:opacity-20"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => reorderEducation(index, index + 1)}
                      disabled={index === education.length - 1}
                      className="p-0.5 text-slate-400 hover:text-slate-700 disabled:opacity-20"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-bold text-slate-900 truncate">
                      {edu.degree || 'Degree'} {edu.specialisation ? `– ${edu.specialisation}` : ''}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeEducation(edu.id)}
                    className="text-slate-400 hover:text-rose-600 p-1 flex-shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                      Degree (Masters / Bachelors / Diploma / School)
                    </label>
                    <input
                      type="text"
                      value={edu.degree || ''}
                      onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                      className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      placeholder="e.g. Bachelor of Science"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                      Specialisation / Major
                    </label>
                    <input
                      type="text"
                      value={edu.specialisation || ''}
                      onChange={(e) => updateEducation(edu.id, 'specialisation', e.target.value)}
                      className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      placeholder="e.g. Computer Science"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                      College / University / School
                    </label>
                    <input
                      type="text"
                      value={edu.school || ''}
                      onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                      className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      placeholder="e.g. University of Texas at Austin"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
                      Location (Optional)
                    </label>
                    <input
                      type="text"
                      value={edu.location || ''}
                      onChange={(e) => updateEducation(edu.id, 'location', e.target.value)}
                      className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      placeholder="e.g. Austin, TX"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">Year / Dates</label>
                    <input
                      type="text"
                      value={`${edu.startDate || ''}${edu.endDate ? ' - ' + edu.endDate : ''}`}
                      onChange={(e) => {
                        const parts = e.target.value.split('-');
                        updateEducation(edu.id, 'startDate', parts[0]?.trim() || '');
                        updateEducation(edu.id, 'endDate', parts[1]?.trim() || '');
                      }}
                      className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      placeholder="e.g. 2021 - 2025"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">GPA (Optional)</label>
                    <input
                      type="text"
                      value={edu.gpa || ''}
                      onChange={(e) => updateEducation(edu.id, 'gpa', e.target.value)}
                      className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      placeholder="e.g. 3.82 / 4.0"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-0.5">
                    <label className="block text-[10px] font-semibold text-slate-600">
                      Relevant Coursework, Projects, or Achievements (Optional Bullet)
                    </label>
                    {edu.description && (
                      <button
                        type="button"
                        onClick={() => updateEducation(edu.id, 'description', '')}
                        className="text-[10px] text-rose-500 hover:underline"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  <textarea
                    rows={2}
                    value={edu.description || ''}
                    onChange={(e) => updateEducation(edu.id, 'description', e.target.value)}
                    className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="Relevant Coursework: Data Structures, Databases. Capstone: Built accessible transit tracker."
                  />
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
