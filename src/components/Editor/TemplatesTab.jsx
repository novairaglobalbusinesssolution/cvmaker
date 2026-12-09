import React, { useState, useMemo } from 'react';
import {
  all100Templates, templateCategories
} from '../../data/templatesData';
import { atsStrictTemplates } from '../../data/atsTemplatesConfig';
import { janeSmithAtsSample } from '../../utils/atsSchema';
import {
  Search, Check, Sparkles, Code, Zap,
  HardHat, Settings, Briefcase, Palette, ShieldCheck,
  Award, Grid, CheckCircle2, FileCheck, ArrowRight, UserCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const categoryIcons = {
  Grid,
  FileCheck,
  Code,
  Zap,
  HardHat,
  Settings,
  Briefcase,
  Palette,
  ShieldCheck,
  Award
};

export default function TemplatesTab({ currentTemplate, setDesign, setData }) {
  const { saveCurrentCv, user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  // Filter templates
  const filteredTemplates = useMemo(() => {
    return all100Templates.filter((t) => {
      const matchesCat = selectedCategory === 'all' || t.category === selectedCategory;
      const matchesSearch =
        !searchQuery ||
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.badge.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const applyTemplate = (t, withJaneSample = false) => {
    let nextData = null;
    if (withJaneSample && setData) {
      nextData = janeSmithAtsSample;
      setData(janeSmithAtsSample);
    }

    setDesign((prev) => {
      let updated = {
        ...prev,
        template: t.id,
        primaryColor: t.color || prev.primaryColor,
        fontFamily: t.font || prev.fontFamily
      };

      // When applying an ATS-Strict template, snap typography & photo rules cleanly
      if (t.isAtsStrict && t.atsConfig) {
        updated = {
          ...updated,
          template: t.id,
          primaryColor: t.atsConfig.accentColor,
          atsHeadingColor: t.atsConfig.accentColor,
          atsFont: t.atsConfig.font,
          fontFamily: t.atsConfig.font,
          atsNameSizePt: t.atsConfig.nameSizePt,
          atsHeadingSizePt: t.atsConfig.headingSizePt,
          atsBodySizePt: t.atsConfig.bodySizePt,
          atsMarginInches: t.atsConfig.marginInches,
          atsLineSpacing: t.atsConfig.lineSpacing,
          atsDividerStyle: t.atsConfig.dividerStyle,
          atsHeaderAlign: t.atsConfig.headerAlign,
          paperSize: t.atsConfig.paperSize || 'a4',
          showPhoto: false
        };
      }

      saveCurrentCv(nextData, updated);
      return updated;
    });

    setToastMessage(
      withJaneSample
        ? `ATS-Strict "${t.name}" + Jane Smith Sample Applied!`
        : `Template "${t.name}" Applied & Saved to Database!`
    );
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="space-y-4 pb-24">
      {/* Toast Banner for Immediate Save Feedback */}
      {toastMessage && (
        <div className="bg-emerald-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-lg flex items-center justify-between animate-in fade-in slide-in-from-top-2 sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
            <span>{toastMessage}</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-700 text-emerald-100 font-semibold">
            {user ? 'Firebase Cloud' : 'Local Device'}
          </span>
        </div>
      )}

      {/* Top Header Card */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 rounded-2xl p-5 text-white border border-slate-800 shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 text-[11px] font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            200+ Google / FAANG &amp; Strict ATS Templates
          </div>
          <h2 className="text-lg font-black text-white">
            DeepGya Resume Builder Design Gallery
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-xl">
            Choose from our dedicated Special ATS-Strict Pro engine (100% single-column text-selectable PDF &amp; DOCX) or 200+ modern engineering visual templates.
          </p>
        </div>
      </div>

      {/* SPECIAL TEMPLATE CATEGORY AREA: ATS-Strict Pro Builder Module */}
      <div className="rounded-2xl border-2 border-emerald-500/50 bg-gradient-to-br from-emerald-50/90 via-white to-slate-50 p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black uppercase tracking-wider mb-1.5">
              <FileCheck className="w-3 h-3" />
              Special Template Category • Zero Rejection
            </div>
            <h3 className="text-sm font-black text-slate-900">
              ATS-Strict Pro (Single-Column Semantic Engine)
            </h3>
            <p className="text-[11px] text-slate-600 mt-0.5 max-w-lg">
              100% compliant with Workday, Greenhouse, Lever &amp; Taleo: fixed 6 sections (Heading → Summary → Experience → Education → Skills → Certifications &amp; Awards), Arial/Times New Roman/Calibri only, zero icons, zero photos, selectable PDF &amp; native DOCX export.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('ats-special')}
              className="text-xs px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold flex items-center gap-1 transition shadow-xs"
            >
              <span>Explore All {atsStrictTemplates.length} ATS Layouts</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            {setData && (
              <button
                type="button"
                onClick={() => applyTemplate(atsStrictTemplates[0], true)}
                className="text-xs px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center gap-1 transition shadow-xs"
                title="Load Jane Smith entry-level fresher sample & apply ATS-Strict Arial flagship template"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Apply + Jane Smith Sample</span>
              </button>
            )}
          </div>
        </div>

        {/* Quick 3 flagship ATS cards inside the Special Category Area */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {atsStrictTemplates.slice(0, 3).map((tpl) => {
            const active = currentTemplate === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => applyTemplate(tpl)}
                className={`text-left p-2.5 rounded-xl border transition flex flex-col justify-between ${
                  active
                    ? 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-500/20'
                    : 'border-slate-200 bg-white hover:border-emerald-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-bold text-slate-900 truncate">{tpl.name}</span>
                    {active && <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{tpl.badge} • {tpl.font}</div>
                </div>
                <div className="mt-2 pt-1.5 border-t border-slate-100 text-[10px] font-semibold text-emerald-700">
                  {active ? 'Active ATS Template' : 'Click to Apply →'}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search & Category Filter Section */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-3.5 shadow-xs space-y-3">
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search templates (e.g. 'ATS-Strict', 'Arial', 'Times New Roman', 'Google', 'Full Stack')..."
            className="w-full text-xs pl-9 pr-4 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-2 text-xs text-slate-400 hover:text-slate-600 font-bold px-1.5"
            >
              ✕
            </button>
          )}
        </div>

        {/* Category Pills (Horizontal scroll) */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {templateCategories.map((cat) => {
            const Icon = categoryIcons[cat.icon] || Grid;
            const isSelected = selectedCategory === cat.id;
            const count =
              cat.id === 'all'
                ? all100Templates.length
                : all100Templates.filter((t) => t.category === cat.id).length;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  isSelected
                    ? cat.isSpecial
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-blue-600 text-white shadow-xs'
                    : cat.isSpecial
                    ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.name}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected
                      ? 'bg-black/20 text-white'
                      : cat.isSpecial
                      ? 'bg-emerald-200 text-emerald-900'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Showing count indicator */}
      <div className="flex justify-between items-center text-xs text-slate-500 px-1">
        <span>
          Showing <strong className="text-slate-800">{filteredTemplates.length}</strong> matching templates
        </span>
        {selectedCategory !== 'all' && (
          <button onClick={() => setSelectedCategory('all')} className="text-blue-600 hover:underline">
            Reset to all
          </button>
        )}
      </div>

      {/* Templates Grid View */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {filteredTemplates.map((t) => {
          const isActive = currentTemplate === t.id;

          return (
            <div
              key={t.id}
              onClick={() => applyTemplate(t)}
              className={`cursor-pointer rounded-xl border p-4 transition-all relative flex flex-col justify-between ${
                isActive
                  ? t.isAtsStrict
                    ? 'border-emerald-600 ring-2 ring-emerald-500/20 bg-emerald-50/20 shadow-md'
                    : 'border-blue-600 ring-2 ring-blue-500/20 bg-blue-50/20 shadow-md'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
              }`}
            >
              <div>
                {/* Header Row: Title & Badge */}
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div>
                    <h3 className="font-bold text-xs text-slate-900 transition flex items-center gap-1.5">
                      <span>{t.name}</span>
                    </h3>
                    <div className="text-[11px] font-medium text-slate-500 line-clamp-1">
                      {t.role}
                    </div>
                  </div>

                  <span
                    className="text-[9.5px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider flex-shrink-0"
                    style={{
                      backgroundColor: t.isAtsStrict ? '#ecfdf5' : `${t.color}15`,
                      color: t.isAtsStrict ? '#047857' : t.color
                    }}
                  >
                    {t.badge}
                  </span>
                </div>

                {/* Mini Visual Schematic Preview */}
                <div className="my-2.5 p-2 bg-slate-50 rounded-lg border border-slate-100 flex gap-1.5 h-14 overflow-hidden pointer-events-none">
                  {t.baseLayout === 'ats-strict' ? (
                    <div className="w-full space-y-1 px-1.5 pt-0.5">
                      <div
                        className={`h-1.5 w-1/2 bg-slate-900 rounded ${
                          t.atsConfig?.headerAlign === 'center' ? 'mx-auto' : ''
                        }`}
                      ></div>
                      <div
                        className={`h-0.5 w-3/4 bg-slate-400 rounded ${
                          t.atsConfig?.headerAlign === 'center' ? 'mx-auto' : ''
                        }`}
                      ></div>
                      <div
                        className="h-0.5 w-full mt-1"
                        style={{
                          backgroundColor:
                            t.atsConfig?.dividerStyle === 'none' ? 'transparent' : t.color || '#000'
                        }}
                      ></div>
                      <div className="w-full h-1 bg-slate-300 rounded"></div>
                      <div className="w-5/6 h-1 bg-slate-200 rounded"></div>
                    </div>
                  ) : t.baseLayout === 'berlin' ? (
                    <>
                      <div className="w-1/3 rounded p-1 space-y-1" style={{ backgroundColor: `${t.color}25` }}>
                        <div className="w-3.5 h-3.5 rounded-full mx-auto" style={{ backgroundColor: t.color }}></div>
                        <div className="w-full h-1 bg-slate-400 rounded"></div>
                        <div className="w-3/4 h-1 bg-slate-300 rounded"></div>
                      </div>
                      <div className="flex-1 space-y-1 pt-0.5">
                        <div className="w-1/2 h-1.5 bg-slate-400 rounded"></div>
                        <div className="w-full h-1 bg-slate-200 rounded"></div>
                        <div className="w-5/6 h-1 bg-slate-200 rounded"></div>
                      </div>
                    </>
                  ) : t.baseLayout === 'newyork' ? (
                    <div className="w-full space-y-1.5">
                      <div className="w-full h-3.5 rounded flex items-center px-1.5" style={{ backgroundColor: t.color }}>
                        <div className="w-12 h-1 bg-white/80 rounded"></div>
                      </div>
                      <div className="flex gap-1.5">
                        <div className="w-2/3 space-y-1">
                          <div className="w-full h-1 bg-slate-300 rounded"></div>
                          <div className="w-4/5 h-1 bg-slate-200 rounded"></div>
                        </div>
                        <div className="w-1/3 space-y-1">
                          <div className="w-full h-1 bg-slate-300 rounded"></div>
                        </div>
                      </div>
                    </div>
                  ) : t.baseLayout === 'tokyo' ? (
                    <div className="w-full space-y-1 text-center px-2 pt-0.5">
                      <div className="w-1/3 h-1.5 bg-slate-500 rounded mx-auto"></div>
                      <div className="w-1/2 h-1 rounded mx-auto" style={{ backgroundColor: t.color }}></div>
                      <div className="w-full h-1 bg-slate-200 rounded"></div>
                      <div className="w-4/5 h-1 bg-slate-200 rounded mx-auto"></div>
                    </div>
                  ) : (
                    <>
                      <div className="w-2/3 space-y-1">
                        <div className="w-1/2 h-1.5 rounded" style={{ backgroundColor: t.color }}></div>
                        <div className="w-full h-1 bg-slate-200 rounded"></div>
                        <div className="w-5/6 h-1 bg-slate-200 rounded"></div>
                      </div>
                      <div className="w-1/3 space-y-1 bg-slate-100 rounded p-1">
                        <div className="w-full h-1 bg-slate-300 rounded"></div>
                        <div className="w-3/4 h-1 bg-slate-200 rounded"></div>
                      </div>
                    </>
                  )}
                </div>

                <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                  {t.description}
                </p>
              </div>

              {/* Action Button & Active Status */}
              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-3.5 h-3.5 rounded-full flex-shrink-0 border border-slate-200"
                    style={{ backgroundColor: t.color }}
                    title={`Theme: ${t.color}`}
                  />
                  <span className="text-[10px] text-slate-500 font-mono">{t.font}</span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    applyTemplate(t);
                  }}
                  className={`text-xs px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition ${
                    isActive
                      ? t.isAtsStrict
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {isActive ? (
                    <>
                      <Check className="w-3 h-3" /> Selected
                    </>
                  ) : (
                    'Apply'
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
