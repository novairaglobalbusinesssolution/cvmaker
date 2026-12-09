import React from 'react';
import { Palette, Type, Sliders, Image, Check, ShieldCheck, ShieldAlert } from 'lucide-react';
import { colorPresets, fontPresets } from '../../data/defaultResume';
import { all100Templates } from '../../data/templatesData';
import {
  ATS_ALLOWED_FONTS,
  ATS_BW_SAFE_COLORS,
  isAtsStrictTemplateId,
  resolveAtsConfig
} from '../../data/atsTemplatesConfig';

export default function DesignTab({ design, setDesign }) {
  const updateDesign = (field, value) => {
    setDesign((prev) => ({ ...prev, [field]: value }));
  };

  const currentTpl =
    all100Templates.find((t) => t.id === design.template) || all100Templates[0];
  const isAtsStrict = isAtsStrictTemplateId(design.template);
  const atsCfg = isAtsStrict ? resolveAtsConfig(design) : null;

  return (
    <div className="space-y-5 pb-20">
      {/* 1. Active Template Overview Card */}
      <div
        className={`rounded-xl p-4 border shadow-sm flex items-center justify-between text-white ${
          isAtsStrict
            ? 'bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border-emerald-700/60'
            : 'bg-gradient-to-r from-slate-900 to-blue-950 border-slate-800'
        }`}
      >
        <div>
          <div className="text-[10px] uppercase font-bold tracking-wider text-blue-400">
            {isAtsStrict ? 'ATS-Strict Engine Active' : 'Active Layout Engine'}
          </div>
          <h3 className="font-bold text-sm text-white mt-0.5">
            {currentTpl?.name || 'Zurich Modern'}
          </h3>
          <p className="text-xs text-slate-300">
            {currentTpl?.role || 'Full Stack Architect'}
          </p>
        </div>
        <div className="text-right">
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full text-white ${
              isAtsStrict ? 'bg-emerald-600' : 'bg-blue-600'
            }`}
          >
            {currentTpl?.badge || 'Pro'}
          </span>
        </div>
      </div>

      {/* ATS-Strict Locked Controls Mode */}
      {isAtsStrict && atsCfg ? (
        <>
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-bold">ATS-Safe Restrictions Applied</div>
              <p className="text-[11px] text-emerald-800 mt-0.5">
                Only standard fonts (Arial, Times New Roman, Calibri), black body text on white paper, single-column spacing, and B&amp;W-safe heading accents are unlocked here.
              </p>
            </div>
          </div>

          {/* 2A. Allowed Fonts ONLY (3 ATS-Safe Fonts) */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-4 space-y-4">
            <div className="flex items-center gap-2">
              <Type className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-800">
                ATS-Safe Fonts (3 Allowed Only)
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {ATS_ALLOWED_FONTS.map((f) => {
                const selected = atsCfg.fontName === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() =>
                      setDesign((prev) => ({
                        ...prev,
                        atsFont: f.id,
                        fontFamily: f.id
                      }))
                    }
                    className={`w-full px-3.5 py-2.5 text-left rounded-lg border text-xs flex items-center justify-between transition ${
                      selected
                        ? 'border-emerald-600 bg-emerald-50/70 font-bold text-emerald-950 ring-1 ring-emerald-500'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold" style={{ fontFamily: f.css }}>
                        {f.name}
                      </div>
                      <div className="text-[10px] text-slate-500 font-normal">
                        {f.description}
                      </div>
                    </div>
                    {selected && <Check className="w-4 h-4 text-emerald-600" />}
                  </button>
                );
              })}
            </div>

            {/* Body Font Size (10 - 11pt) */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Body Font Size (10–11pt)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[10, 10.5, 11].map((pt) => (
                  <button
                    key={pt}
                    type="button"
                    onClick={() => updateDesign('atsBodySizePt', pt)}
                    className={`py-1.5 px-2 text-xs rounded-lg border font-semibold transition ${
                      atsCfg.bodySizePt === pt
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {pt}pt
                  </button>
                ))}
              </div>
            </div>

            {/* Section Heading Size (12 - 14pt) & Name Size (18 - 22pt) */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Name Size (18–22pt)
                </label>
                <div className="grid grid-cols-3 gap-1">
                  {[18, 20, 22].map((pt) => (
                    <button
                      key={pt}
                      type="button"
                      onClick={() => updateDesign('atsNameSizePt', pt)}
                      className={`py-1.5 text-xs rounded-lg border font-semibold transition ${
                        atsCfg.nameSizePt === pt
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {pt}pt
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Headings (12–14pt)
                </label>
                <div className="grid grid-cols-3 gap-1">
                  {[12, 13, 14].map((pt) => (
                    <button
                      key={pt}
                      type="button"
                      onClick={() => updateDesign('atsHeadingSizePt', pt)}
                      className={`py-1.5 text-xs rounded-lg border font-semibold transition ${
                        atsCfg.headingSizePt === pt
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {pt}pt
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 3A. Heading Accent Color (B&W-safe only, Body stays #000) */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-800">
                  Heading Color (B&amp;W Print Readable)
                </h3>
              </div>
              <input
                type="color"
                value={atsCfg.accentColor}
                onChange={(e) => updateDesign('atsHeadingColor', e.target.value)}
                className="w-7 h-7 rounded border border-slate-300 cursor-pointer p-0"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {ATS_BW_SAFE_COLORS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => updateDesign('atsHeadingColor', preset.color)}
                  className={`flex items-center gap-2 p-2 rounded-lg border text-xs font-semibold transition ${
                    atsCfg.accentColor === preset.color
                      ? 'border-emerald-600 bg-emerald-50/50 text-emerald-900 ring-1 ring-emerald-500'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: preset.color }}
                  />
                  <span className="truncate text-[11px]">{preset.name}</span>
                </button>
              ))}
            </div>
            <p className="text-[10.5px] text-slate-500">
              Body copy remains pure black (#000000) on white paper (#FFFFFF).
            </p>
          </div>

          {/* 4A. ATS Margins, Line Spacing, Paper Size, Dividers */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-4 space-y-4">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-800">
                Page Size, Margins &amp; Line Spacing
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Paper Format
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'a4', label: 'A4' },
                    { id: 'letter', label: 'US Letter' }
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => updateDesign('paperSize', p.id)}
                      className={`py-1.5 text-xs rounded-lg border font-semibold transition ${
                        atsCfg.paperSize === p.id
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Section Divider
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'solid', label: 'Thin Line' },
                    { id: 'none', label: 'None' }
                  ].map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => updateDesign('atsDividerStyle', d.id)}
                      className={`py-1.5 text-xs rounded-lg border font-semibold transition ${
                        atsCfg.dividerStyle === d.id
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Page Margins (0.75–1.0 inch)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { val: 0.75, label: '0.75 inch' },
                  { val: 0.85, label: '0.85 inch' },
                  { val: 1.0, label: '1.0 inch' }
                ].map((m) => (
                  <button
                    key={m.val}
                    type="button"
                    onClick={() => updateDesign('atsMarginInches', m.val)}
                    className={`py-1.5 text-xs rounded-lg border font-semibold transition ${
                      atsCfg.marginInches === m.val
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Line Spacing (1.0–1.15)
                </label>
                <div className="grid grid-cols-3 gap-1">
                  {[1.0, 1.08, 1.15].map((ls) => (
                    <button
                      key={ls}
                      type="button"
                      onClick={() => updateDesign('atsLineSpacing', ls)}
                      className={`py-1.5 text-xs rounded-lg border font-semibold transition ${
                        atsCfg.lineSpacing === ls
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {ls}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Heading Alignment
                </label>
                <div className="grid grid-cols-2 gap-1">
                  {[
                    { id: 'left', label: 'Left' },
                    { id: 'center', label: 'Center' }
                  ].map((al) => (
                    <button
                      key={al.id}
                      type="button"
                      onClick={() => updateDesign('atsHeaderAlign', al.id)}
                      className={`py-1.5 text-xs rounded-lg border font-semibold transition ${
                        atsCfg.headerAlign === al.id
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      {al.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Photo disabled notice */}
          <div className="bg-slate-100 rounded-xl border border-slate-300 p-4 flex items-start gap-2.5 text-xs text-slate-700">
            <ShieldAlert className="w-4 h-4 text-slate-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-slate-900">Photo &amp; Icons Disabled</div>
              <p className="text-[11px] text-slate-600 mt-0.5">
                Photo presentation is disabled for ATS-Strict Pro templates to guarantee zero parser rejection.
              </p>
            </div>
          </div>
        </>
      ) : (
        /* Non-ATS Visual Templates Mode (Preserved Full Controls) */
        <>
          {/* 2. Primary Color Theme */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-4 sm:p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-800">Accent &amp; Brand Color</h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 font-mono font-bold">
                  {design.primaryColor}
                </span>
                <input
                  type="color"
                  value={design.primaryColor}
                  onChange={(e) => updateDesign('primaryColor', e.target.value)}
                  className="w-7 h-7 rounded border border-slate-300 cursor-pointer p-0"
                  title="Pick custom hex color"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {colorPresets.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => updateDesign('primaryColor', preset.color)}
                  className={`flex items-center gap-2 p-2 rounded-lg border text-xs font-semibold transition ${
                    design.primaryColor === preset.color
                      ? 'border-blue-600 bg-blue-50/50 text-blue-900 ring-1 ring-blue-500'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full flex-shrink-0 shadow-2xs"
                    style={{ backgroundColor: preset.color }}
                  />
                  <span className="truncate text-[11px]">{preset.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Typography & Premium Fonts */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-4 sm:p-5 space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <Type className="w-4 h-4 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-800">Premium Typography &amp; Fonts</h3>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-2">Font Family</label>
              <div className="grid grid-cols-1 gap-1.5">
                {fontPresets.map((f) => (
                  <button
                    key={f.name}
                    onClick={() => updateDesign('fontFamily', f.family)}
                    className={`w-full px-3.5 py-2 text-left rounded-lg border text-xs flex items-center justify-between transition ${
                      design.fontFamily === f.family
                        ? 'border-blue-600 bg-blue-50/60 font-bold text-blue-900 ring-1 ring-blue-500'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div>
                      <div className="text-xs" style={{ fontFamily: f.family }}>{f.name}</div>
                      <div className="text-[10px] text-slate-400 font-normal">{f.description}</div>
                    </div>
                    {design.fontFamily === f.family && <Check className="w-3.5 h-3.5 text-blue-600" />}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Base Font Size</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'small', label: 'Compact (11.5px)' },
                  { id: 'medium', label: 'Balanced (13px)' },
                  { id: 'large', label: 'Prominent (14.5px)' }
                ].map((size) => (
                  <button
                    key={size.id}
                    onClick={() => updateDesign('fontSize', size.id)}
                    className={`py-1.5 px-2 text-xs rounded-lg border text-center font-semibold transition ${
                      design.fontSize === size.id
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Heading Size &amp; Weight</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'compact', label: 'Compact' },
                  { id: 'medium', label: 'Standard' },
                  { id: 'bold', label: 'Bold High-Impact' }
                ].map((h) => (
                  <button
                    key={h.id}
                    onClick={() => updateDesign('headingSize', h.id)}
                    className={`py-1.5 px-2 text-xs rounded-lg border text-center font-semibold transition ${
                      design.headingSize === h.id
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {h.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Page Margins & Spacing */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-4 sm:p-5 space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <Sliders className="w-4 h-4 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-800">Layout &amp; Spacing</h3>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Page Margins</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'compact', label: 'Compact (12mm)' },
                  { id: 'normal', label: 'Standard (18mm)' },
                  { id: 'spacious', label: 'Spacious (24mm)' }
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => updateDesign('pageMargin', m.id)}
                    className={`py-1.5 px-2 text-xs rounded-lg border text-center font-semibold transition ${
                      design.pageMargin === m.id
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Section Spacing</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'tight', label: 'Tight' },
                  { id: 'normal', label: 'Balanced' },
                  { id: 'relaxed', label: 'Relaxed' }
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => updateDesign('sectionSpacing', s.id)}
                    className={`py-1.5 px-2 text-xs rounded-lg border text-center font-semibold transition ${
                      design.sectionSpacing === s.id
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 5. Photo & Media Settings */}
          <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-4 sm:p-5 space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <Image className="w-4 h-4 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-800">Photo Presentation</h3>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">Display Profile Picture</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={design.showPhoto}
                  onChange={(e) => updateDesign('showPhoto', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            {design.showPhoto && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Photo Shape</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'circle', label: 'Circular' },
                      { id: 'rounded', label: 'Rounded Square' },
                      { id: 'square', label: 'Square' }
                    ].map((sh) => (
                      <button
                        key={sh.id}
                        onClick={() => updateDesign('photoShape', sh.id)}
                        className={`py-1.5 px-2 text-xs rounded-lg border text-center font-semibold transition ${
                          design.photoShape === sh.id
                            ? 'border-blue-600 bg-blue-50 text-blue-700'
                            : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        {sh.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-600 mb-1">
                    <span>Photo Dimensions</span>
                    <span className="font-mono font-bold">{design.photoSize || 76}px</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={design.photoSize || 76}
                    onChange={(e) => updateDesign('photoSize', Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
