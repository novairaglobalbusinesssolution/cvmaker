import React, { useState } from 'react';
import {
  FolderGit2, Languages as LangIcon, Plus, Trash2, ChevronDown, ChevronUp,
  Sparkles, Code, Zap, HardHat, Settings, Upload, AlertTriangle, RotateCcw, UserCheck
} from 'lucide-react';
import { sampleProfiles } from '../../data/defaultResume';
import { isAtsStrictTemplateId } from '../../data/atsTemplatesConfig';
import {
  janeSmithAtsSample,
  emptyAtsResume,
  validateAtsForm
} from '../../utils/atsSchema';
import UploadCvModal from '../UploadCv/UploadCvModal';

import HeadingSection from './sections/HeadingSection';
import SummarySection from './sections/SummarySection';
import ExperienceSection from './sections/ExperienceSection';
import EducationSection from './sections/EducationSection';
import SkillsSection from './sections/SkillsSection';
import CertificationsSection from './sections/CertificationsSection';

export default function ContentTab({
  data,
  setData,
  design = {},
  jobDescription = '',
  setJobDescription,
  onJdMatchUpdate
}) {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [openSections, setOpenSections] = useState({
    heading: true,
    summary: true,
    experience: true,
    education: false,
    skills: false,
    certifications: false,
    projects: false,
    languages: false
  });

  const isAtsStrict = isAtsStrictTemplateId(design.template);
  const validation = validateAtsForm(data);

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const updateProfile = (field, value) => {
    setData((prev) => ({
      ...prev,
      profile: { ...prev.profile, [field]: value }
    }));
  };

  // Projects handlers (for visual templates)
  const addProject = () => {
    const newProj = {
      id: `proj-${Date.now()}`,
      title: 'Featured Engineering Project',
      subtitle: 'Tools / Frameworks Used',
      link: 'https://',
      description: 'Engineered scalable solution addressing critical system performance constraints.'
    };
    setData((prev) => ({ ...prev, projects: [...(prev.projects || []), newProj] }));
    setOpenSections((prev) => ({ ...prev, projects: true }));
  };

  const updateProject = (id, field, value) => {
    setData((prev) => ({
      ...prev,
      projects: (prev.projects || []).map((p) => (p.id === id ? { ...p, [field]: value } : p))
    }));
  };

  const removeProject = (id) => {
    setData((prev) => ({
      ...prev,
      projects: (prev.projects || []).filter((p) => p.id !== id)
    }));
  };

  // Languages handlers (for visual templates)
  const addLanguage = () => {
    const newLang = {
      id: `lang-${Date.now()}`,
      language: '',
      proficiency: 'Professional Working'
    };
    setData((prev) => ({
      ...prev,
      languages: [...(prev.languages || []), newLang]
    }));
    setOpenSections((prev) => ({ ...prev, languages: true }));
  };

  const updateLanguage = (id, field, value) => {
    setData((prev) => ({
      ...prev,
      languages: (prev.languages || []).map((l) => (l.id === id ? { ...l, [field]: value } : l))
    }));
  };

  const removeLanguage = (id) => {
    setData((prev) => ({
      ...prev,
      languages: (prev.languages || []).filter((l) => l.id !== id)
    }));
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Quick ATS Sample / Clear Sample + Engineering Presets */}
      <div className="bg-gradient-to-r from-blue-900/10 via-indigo-900/10 to-emerald-900/10 rounded-xl p-3 border border-blue-200/80 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-blue-950 uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            Quick Samples &amp; Engineering Profiles
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setData(janeSmithAtsSample)}
              className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold flex items-center gap-1 transition shadow-2xs"
              title="Prefill Jane Smith entry-level ATS fresher sample"
            >
              <UserCheck className="w-3 h-3" />
              <span>Jane Smith (ATS)</span>
            </button>
            <button
              type="button"
              onClick={() => setData(emptyAtsResume)}
              className="px-2.5 py-1 bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 rounded-lg text-[11px] font-bold flex items-center gap-1 transition shadow-2xs"
              title="Clear all fields to start fresh"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Clear sample</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          <button
            type="button"
            onClick={() => setData(sampleProfiles.computerEngineer)}
            className="px-2 py-1.5 bg-white hover:bg-blue-50 text-blue-900 border border-blue-200 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition shadow-2xs"
          >
            <Code className="w-3 h-3 text-blue-600" />
            <span>Computer Eng</span>
          </button>

          <button
            type="button"
            onClick={() => setData(sampleProfiles.electricalEngineer)}
            className="px-2 py-1.5 bg-white hover:bg-amber-50 text-amber-900 border border-amber-200 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition shadow-2xs"
          >
            <Zap className="w-3 h-3 text-amber-600" />
            <span>Electrical Eng</span>
          </button>

          <button
            type="button"
            onClick={() => setData(sampleProfiles.civilEngineer)}
            className="px-2 py-1.5 bg-white hover:bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition shadow-2xs"
          >
            <HardHat className="w-3 h-3 text-emerald-600" />
            <span>Civil Eng</span>
          </button>

          <button
            type="button"
            onClick={() => setData(sampleProfiles.mechanicalEngineer)}
            className="px-2 py-1.5 bg-white hover:bg-purple-50 text-purple-900 border border-purple-200 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition shadow-2xs"
          >
            <Settings className="w-3 h-3 text-purple-600" />
            <span>Mechanical Eng</span>
          </button>
        </div>
      </div>

      {/* Form Validation Status Banner */}
      {!validation.isValid && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
          <div>
            <div className="font-bold">Required CV Fields Need Attention:</div>
            <ul className="list-disc pl-4 text-[11px] mt-0.5 space-y-0.5">
              {Object.values(validation.errors).map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Upload Existing Resume Card */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 rounded-xl p-4 text-white shadow-md flex items-center justify-between gap-3">
        <div>
          <div className="text-xs font-black uppercase tracking-wider flex items-center gap-1.5 text-blue-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            Fast Auto-Fill with AI
          </div>
          <h4 className="font-bold text-sm text-white mt-0.5">Have an existing CV or Resume?</h4>
          <p className="text-[11px] text-blue-100 max-w-sm mt-0.5">
            Upload your PDF, DOCX, or text file to auto-populate all your sections in seconds.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowUploadModal(true)}
          className="px-3.5 py-2 bg-white hover:bg-blue-50 text-blue-900 rounded-lg text-xs font-bold transition flex items-center gap-1.5 shadow-sm active:scale-95 flex-shrink-0 cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5 text-blue-600" />
          <span>Upload &amp; Scan</span>
        </button>
      </div>

      {/* 1. Heading Section */}
      <HeadingSection
        profile={data.profile}
        onUpdateProfile={updateProfile}
        setData={setData}
        isOpen={openSections.heading}
        onToggle={() => toggleSection('heading')}
        isAtsStrict={isAtsStrict}
        errors={validation.errors}
      />

      {/* 2. Summary / Objective Section */}
      <SummarySection
        summary={data.profile?.summary || ''}
        onChange={(val) => updateProfile('summary', val)}
        isOpen={openSections.summary}
        onToggle={() => toggleSection('summary')}
      />

      {/* 3. Experience Section */}
      <ExperienceSection
        experience={data.experience || []}
        setData={setData}
        isOpen={openSections.experience}
        onToggle={() => toggleSection('experience')}
        onOpenSection={() => setOpenSections((prev) => ({ ...prev, experience: true }))}
      />

      {/* 4. Education Section */}
      <EducationSection
        education={data.education || []}
        setData={setData}
        isOpen={openSections.education}
        onToggle={() => toggleSection('education')}
        onOpenSection={() => setOpenSections((prev) => ({ ...prev, education: true }))}
      />

      {/* 5. Skills + Job Description Keyword Matcher */}
      <SkillsSection
        data={data}
        setData={setData}
        isOpen={openSections.skills}
        onToggle={() => toggleSection('skills')}
        isAtsStrict={isAtsStrict}
        jobDescription={jobDescription}
        setJobDescription={setJobDescription}
        onJdMatchUpdate={onJdMatchUpdate}
      />

      {/* 6. Certifications & Awards Section */}
      <CertificationsSection
        certifications={data.certifications || []}
        awards={data.awards || []}
        setData={setData}
        isOpen={openSections.certifications}
        onToggle={() => toggleSection('certifications')}
        onOpenSection={() => setOpenSections((prev) => ({ ...prev, certifications: true }))}
      />

      {/* Additional Visual Template Sections (Hidden from ATS-Strict output to preserve fixed 6-section order) */}
      {!isAtsStrict && (
        <>
          {/* Projects */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="px-5 py-3.5 flex items-center justify-between hover:bg-slate-50/80">
              <button
                type="button"
                onClick={() => toggleSection('projects')}
                className="flex items-center gap-3 text-left flex-1"
              >
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                  <FolderGit2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">Key Engineering Projects</h3>
                  <p className="text-xs text-slate-500">{(data.projects || []).length} featured works</p>
                </div>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={addProject}
                  className="text-xs px-2.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold rounded-lg flex items-center gap-1 transition"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Project
                </button>
                <button type="button" onClick={() => toggleSection('projects')} className="p-1 text-slate-400">
                  {openSections.projects ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {openSections.projects && (
              <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-3">
                {(data.projects || []).map((proj) => (
                  <div key={proj.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-900">{proj.title}</span>
                      <button type="button" onClick={() => removeProject(proj.id)} className="text-slate-400 hover:text-rose-600 p-1">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) => updateProject(proj.id, 'title', e.target.value)}
                        className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white"
                        placeholder="Project Title"
                      />
                      <input
                        type="text"
                        value={proj.subtitle}
                        onChange={(e) => updateProject(proj.id, 'subtitle', e.target.value)}
                        className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white"
                        placeholder="Tools / Tech"
                      />
                    </div>
                    <input
                      type="text"
                      value={proj.link}
                      onChange={(e) => updateProject(proj.id, 'link', e.target.value)}
                      className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white"
                      placeholder="URL / Demo link"
                    />
                    <textarea
                      rows={2}
                      value={proj.description}
                      onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                      className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white"
                      placeholder="Brief impact description..."
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Languages */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden transition-all">
            <div className="px-5 py-3.5 flex items-center justify-between bg-white hover:bg-slate-50/80 transition-colors">
              <button
                type="button"
                onClick={() => toggleSection('languages')}
                className="flex items-center gap-2.5 flex-1 text-left cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                  <LangIcon className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-sm font-bold text-slate-800">Languages</span>
                  <span className="text-xs text-slate-400 font-semibold ml-2">({data.languages?.length || 0})</span>
                </div>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={addLanguage}
                  className="text-xs px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Language
                </button>
                <button type="button" onClick={() => toggleSection('languages')} className="p-1 text-slate-400 cursor-pointer">
                  {openSections.languages ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {openSections.languages && (
              <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-3">
                {(!data.languages || data.languages.length === 0) ? (
                  <div className="text-center py-6 text-slate-400 text-xs">
                    No languages added yet. Click &quot;+ Add Language&quot; above.
                  </div>
                ) : (
                  data.languages.map((lang) => (
                    <div key={lang.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center gap-3">
                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">Language</label>
                          <input
                            type="text"
                            value={lang.language || ''}
                            onChange={(e) => updateLanguage(lang.id, 'language', e.target.value)}
                            className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white"
                            placeholder="e.g. English, Bengali, German"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">Proficiency Level</label>
                          <select
                            value={lang.proficiency || 'Professional Working'}
                            onChange={(e) => updateLanguage(lang.id, 'proficiency', e.target.value)}
                            className="w-full text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white"
                          >
                            <option value="Native / Bilingual">Native / Bilingual</option>
                            <option value="Professional Working">Professional Working</option>
                            <option value="Full Professional">Full Professional</option>
                            <option value="Limited Working">Limited Working</option>
                            <option value="Elementary">Elementary</option>
                          </select>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeLanguage(lang.id)}
                        className="text-slate-400 hover:text-rose-600 p-1.5 mt-3 self-center cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </>
      )}

      {/* Upload CV Scanner Modal */}
      <UploadCvModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onApplyParsedResume={(parsedData) => {
          setData(parsedData);
        }}
      />
    </div>
  );
}
