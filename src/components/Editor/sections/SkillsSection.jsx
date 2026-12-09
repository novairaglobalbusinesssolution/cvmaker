import React, { useState } from 'react';
import { Wrench, Plus, Trash2, ChevronUp, ChevronDown, AlertTriangle } from 'lucide-react';
import { getNormalizedSkillGroups } from '../../../utils/atsSchema';
import KeywordMatcher from '../../ATS/KeywordMatcher';

/**
 * 5. <SkillsSection />
 * Separates Hard Skills (technical/tools) and Soft Skills cleanly as comma-separated plain text
 * (no progress bars, star ratings, or charts), warns when empty, and embeds <KeywordMatcher />.
 */
export default function SkillsSection({
  data = {},
  setData,
  isOpen,
  onToggle,
  isAtsStrict = false,
  jobDescription = '',
  setJobDescription,
  onJdMatchUpdate
}) {
  const skills = Array.isArray(data.skills) ? data.skills : [];
  const { hardSkills, softSkills } = getNormalizedSkillGroups(data);
  const isEmpty = hardSkills.length === 0 && softSkills.length === 0;

  // Local text drafts so commas & spaces stay smooth while typing
  const [hardInput, setHardInput] = useState(() => hardSkills.join(', '));
  const [softInput, setSoftInput] = useState(() => softSkills.join(', '));

  // Sync draft values when external sample or uploaded CV changes dramatically
  React.useEffect(() => {
    setHardInput(hardSkills.join(', '));
    setSoftInput(softSkills.join(', '));
  }, [hardSkills.join(','), softSkills.join(',')]);

  const updateHardSoftSkills = (type, rawString) => {
    if (type === 'hard') setHardInput(rawString);
    else setSoftInput(rawString);

    const parsed = rawString
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    setData((prev) => {
      const prevSkills = Array.isArray(prev.skills) ? [...prev.skills] : [];
      if (type === 'hard') {
        const filtered = prevSkills.filter(
          (g) => !(g.category || '').toLowerCase().includes('hard')
        );
        const softOnly = prevSkills.filter((g) =>
          (g.category || '').toLowerCase().includes('soft')
        );
        // Replace all non-soft groups with unified Hard Skills when using ATS dual-box
        const nextSkills = [
          { category: 'Hard Skills', items: parsed },
          ...(softOnly.length > 0 ? softOnly : [{ category: 'Soft Skills', items: softSkills }])
        ];
        void filtered;
        return { ...prev, skills: nextSkills };
      } else {
        const hardOnly = prevSkills.filter(
          (g) => !(g.category || '').toLowerCase().includes('soft')
        );
        return {
          ...prev,
          skills: [
            ...(hardOnly.length > 0 ? hardOnly : [{ category: 'Hard Skills', items: hardSkills }]),
            { category: 'Soft Skills', items: parsed }
          ]
        };
      }
    });
  };

  // Classic visual-template multi-group controls
  const addSkillGroup = () => {
    const newGroup = {
      category: 'Technical Stack',
      items: ['Skill 1', 'Skill 2']
    };
    setData((prev) => ({ ...prev, skills: [...(prev.skills || []), newGroup] }));
  };

  const updateSkillCategory = (idx, value) => {
    const next = [...skills];
    next[idx] = { ...next[idx], category: value };
    setData((prev) => ({ ...prev, skills: next }));
  };

  const updateSkillItems = (idx, itemsString) => {
    const next = [...skills];
    next[idx] = {
      ...next[idx],
      items: itemsString.split(',').map((s) => s.trim()).filter(Boolean)
    };
    setData((prev) => ({ ...prev, skills: next }));
  };

  const removeSkillGroup = (idx) => {
    setData((prev) => ({
      ...prev,
      skills: skills.filter((_, i) => i !== idx)
    }));
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="px-5 py-3.5 flex items-center justify-between hover:bg-slate-50/80">
        <button type="button" onClick={onToggle} className="flex items-center gap-3 text-left flex-1">
          <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            <Wrench className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
              <span>5. Skills (Hard &amp; Soft)</span>
              {isEmpty && <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />}
            </h3>
            <p className="text-xs text-slate-500">
              {hardSkills.length} Hard • {softSkills.length} Soft skills (plain-text ATS list)
            </p>
          </div>
        </button>
        <div className="flex items-center gap-2">
          {!isAtsStrict && (
            <button
              type="button"
              onClick={addSkillGroup}
              className="text-xs px-2.5 py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold rounded-lg flex items-center gap-1 transition"
            >
              <Plus className="w-3.5 h-3.5" /> Add Group
            </button>
          )}
          <button type="button" onClick={onToggle} className="p-1 text-slate-400">
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-4">
          {isEmpty && (
            <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <span>Skills section is empty. Add Hard Skills and Soft Skills separated by commas.</span>
            </div>
          )}

          {/* Dedicated Hard Skills & Soft Skills plain-text comma inputs */}
          <div className="space-y-3">
            <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1.5">
              <label className="block text-xs font-bold text-slate-800">
                Hard Skills (Technical, Tools, Frameworks)
              </label>
              <input
                type="text"
                value={hardInput}
                onChange={(e) => updateHardSoftSkills('hard', e.target.value)}
                placeholder="JavaScript, TypeScript, React, Next.js, Node.js, Python, SQL, Git, Docker"
                className="w-full text-xs px-2.5 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
              <span className="text-[10px] text-slate-500 block">
                Comma-separated plain text only (no progress bars, stars, or charts).
              </span>
            </div>

            <div className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1.5">
              <label className="block text-xs font-bold text-slate-800">
                Soft Skills (Communication, Problem Solving, Collaboration)
              </label>
              <input
                type="text"
                value={softInput}
                onChange={(e) => updateHardSoftSkills('soft', e.target.value)}
                placeholder="Problem Solving, Cross-Team Collaboration, Technical Communication, Agile Execution"
                className="w-full text-xs px-2.5 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Optional custom category view when not in strict ATS mode */}
          {!isAtsStrict && skills.length > 2 && (
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <div className="text-[11px] font-bold text-slate-500 uppercase">
                Custom Skill Categories (Visual Templates)
              </div>
              {skills.map((grp, idx) => (
                <div key={idx} className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                  <div className="flex justify-between items-center">
                    <input
                      type="text"
                      value={grp.category}
                      onChange={(e) => updateSkillCategory(idx, e.target.value)}
                      className="text-xs font-bold text-slate-800 px-2.5 py-1 bg-white border border-slate-200 rounded-lg w-1/2"
                    />
                    <button
                      type="button"
                      onClick={() => removeSkillGroup(idx)}
                      className="text-slate-400 hover:text-rose-600 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={(grp.items || []).join(', ')}
                    onChange={(e) => updateSkillItems(idx, e.target.value)}
                    className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white"
                    placeholder="Items separated by commas"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Embedded Job Description Keyword Matcher */}
          <KeywordMatcher
            data={data}
            jobDescription={jobDescription}
            setJobDescription={setJobDescription}
            onMatchUpdate={onJdMatchUpdate}
          />
        </div>
      )}
    </div>
  );
}
