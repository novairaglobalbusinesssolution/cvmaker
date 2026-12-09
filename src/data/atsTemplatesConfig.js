/**
 * Data-driven configuration for ATS-Strict Pro CV templates.
 * Allows creating 100+ ATS-parsable templates purely by altering spacing,
 * heading style, typography, and B&W-safe accent color while strictly enforcing:
 * - Single-column layout
 * - Zero icons, zero images/photos, zero tables, zero charts/gradients
 * - Fixed 6-section order: Heading -> Summary / Objective -> Experience -> Education -> Skills -> Certifications & Awards
 */

export const ATS_ALLOWED_FONTS = [
  {
    id: 'Arial',
    name: 'Arial',
    css: 'Arial, Helvetica, sans-serif',
    jsPdfFont: 'helvetica',
    description: 'Clean, universal sans-serif default for maximum ATS accuracy'
  },
  {
    id: 'Times New Roman',
    name: 'Times New Roman',
    css: "'Times New Roman', Times, serif",
    jsPdfFont: 'times',
    description: 'Traditional serif favored by academia, finance, and law'
  },
  {
    id: 'Calibri',
    name: 'Calibri',
    css: "Calibri, 'Segoe UI', Arial, sans-serif",
    jsPdfFont: 'helvetica',
    description: 'Modern corporate sans-serif standard across Microsoft Word & ATS'
  }
];

export const ATS_BW_SAFE_COLORS = [
  { name: 'Pure Black (Default)', color: '#000000' },
  { name: 'Charcoal Slate', color: '#1e293b' },
  { name: 'Executive Navy', color: '#1e3a8a' },
  { name: 'Deep Forest', color: '#14532d' },
  { name: 'Burgundy Ink', color: '#7f1d1d' }
];

export const ATS_STANDARD_SECTIONS = [
  'Heading',
  'Summary / Objective',
  'Experience',
  'Education',
  'Skills',
  'Certifications & Awards'
];

export const atsStrictTemplates = [
  {
    id: 'ats-strict-standard-arial',
    name: 'ATS-Strict Standard (Arial)',
    category: 'ats-special',
    role: 'Universal Fresher & Experienced ATS',
    baseLayout: 'ats-strict',
    isAtsStrict: true,
    color: '#000000',
    font: 'Arial',
    badge: 'ATS 100% Flagship',
    description: 'Strict single-column semantic layout in Arial (10.5pt) with zero graphics, zero icons, and standard ATS headers.',
    atsConfig: {
      font: 'Arial',
      nameSizePt: 20,
      headingSizePt: 13,
      bodySizePt: 10.5,
      accentColor: '#000000',
      marginInches: 0.8,
      lineSpacing: 1.12,
      dividerStyle: 'solid', // 'solid' | 'none'
      headerAlign: 'left',   // 'left' | 'center'
      paperSize: 'a4'        // 'a4' | 'letter'
    }
  },
  {
    id: 'ats-strict-fresher-1page',
    name: 'Entry-Level Fresher 1-Page (Arial)',
    category: 'ats-special',
    role: 'Fresh Graduate / Entry-Level Role',
    baseLayout: 'ats-strict',
    isAtsStrict: true,
    color: '#000000',
    font: 'Arial',
    badge: '1-Page Fresher',
    description: 'Compact 0.75in margins and 10pt Arial body engineered to fit internships, academics, and skills onto 1 crisp page.',
    atsConfig: {
      font: 'Arial',
      nameSizePt: 19,
      headingSizePt: 12,
      bodySizePt: 10,
      accentColor: '#000000',
      marginInches: 0.75,
      lineSpacing: 1.08,
      dividerStyle: 'solid',
      headerAlign: 'center',
      paperSize: 'a4'
    }
  },
  {
    id: 'ats-strict-times-classic',
    name: 'Ivy League Serif (Times New Roman)',
    category: 'ats-special',
    role: 'Consulting / Academic / Finance',
    baseLayout: 'ats-strict',
    isAtsStrict: true,
    color: '#000000',
    font: 'Times New Roman',
    badge: 'Ivy ATS Classic',
    description: 'Authoritative Times New Roman serif template with centered name, classic hairline dividers, and pure black ink.',
    atsConfig: {
      font: 'Times New Roman',
      nameSizePt: 21,
      headingSizePt: 13,
      bodySizePt: 10.5,
      accentColor: '#000000',
      marginInches: 0.85,
      lineSpacing: 1.12,
      dividerStyle: 'solid',
      headerAlign: 'center',
      paperSize: 'a4'
    }
  },
  {
    id: 'ats-strict-calibri-modern',
    name: 'Microsoft Word Standard (Calibri)',
    category: 'ats-special',
    role: 'Software / Product / Corporate',
    baseLayout: 'ats-strict',
    isAtsStrict: true,
    color: '#000000',
    font: 'Calibri',
    badge: 'DOCX Native',
    description: 'Matches native Microsoft Word Calibri ATS parsers line-for-line with crisp hierarchy and generous readability.',
    atsConfig: {
      font: 'Calibri',
      nameSizePt: 20,
      headingSizePt: 13,
      bodySizePt: 10.5,
      accentColor: '#000000',
      marginInches: 0.8,
      lineSpacing: 1.14,
      dividerStyle: 'solid',
      headerAlign: 'left',
      paperSize: 'a4'
    }
  },
  {
    id: 'ats-strict-faang-navy',
    name: 'FAANG Engineering Navy (Calibri)',
    category: 'ats-special',
    role: 'Software Engineer / SRE / Backend',
    baseLayout: 'ats-strict',
    isAtsStrict: true,
    color: '#1e3a8a',
    font: 'Calibri',
    badge: 'Tech Recruiter Pick',
    description: 'B&W-safe deep navy section headings with strict single-column engineering experience and hard/soft skill grouping.',
    atsConfig: {
      font: 'Calibri',
      nameSizePt: 20,
      headingSizePt: 12.5,
      bodySizePt: 10,
      accentColor: '#1e3a8a',
      marginInches: 0.75,
      lineSpacing: 1.1,
      dividerStyle: 'solid',
      headerAlign: 'left',
      paperSize: 'a4'
    }
  },
  {
    id: 'ats-strict-workday-plaintext',
    name: 'Workday Zero-Line Plaintext (Arial)',
    category: 'ats-special',
    role: 'Enterprise / Workday / Taleo',
    baseLayout: 'ats-strict',
    isAtsStrict: true,
    color: '#000000',
    font: 'Arial',
    badge: 'Zero Borders',
    description: 'Removes horizontal borders entirely for ultra-strict legacy enterprise ATS ingestion pipelines.',
    atsConfig: {
      font: 'Arial',
      nameSizePt: 18,
      headingSizePt: 12,
      bodySizePt: 10.5,
      accentColor: '#000000',
      marginInches: 0.85,
      lineSpacing: 1.12,
      dividerStyle: 'none',
      headerAlign: 'left',
      paperSize: 'a4'
    }
  },
  {
    id: 'ats-strict-executive-slate',
    name: 'Senior Lead Charcoal (Arial)',
    category: 'ats-special',
    role: 'Senior / Staff / Principal (1-2 Pages)',
    baseLayout: 'ats-strict',
    isAtsStrict: true,
    color: '#1e293b',
    font: 'Arial',
    badge: 'Senior 2-Page Max',
    description: 'Balanced 11pt body and 0.9in margins designed for experienced professionals spanning 1 to 2 pages cleanly.',
    atsConfig: {
      font: 'Arial',
      nameSizePt: 22,
      headingSizePt: 14,
      bodySizePt: 11,
      accentColor: '#1e293b',
      marginInches: 0.9,
      lineSpacing: 1.15,
      dividerStyle: 'solid',
      headerAlign: 'left',
      paperSize: 'a4'
    }
  },
  {
    id: 'ats-strict-us-letter',
    name: 'US Letter Enterprise (Times New Roman)',
    category: 'ats-special',
    role: 'North America / US Roles',
    baseLayout: 'ats-strict',
    isAtsStrict: true,
    color: '#000000',
    font: 'Times New Roman',
    badge: 'US Letter 8.5x11',
    description: 'Configured natively for 8.5" x 11" US Letter paper with 1.0in academic/corporate margins.',
    atsConfig: {
      font: 'Times New Roman',
      nameSizePt: 20,
      headingSizePt: 13,
      bodySizePt: 10.5,
      accentColor: '#000000',
      marginInches: 1.0,
      lineSpacing: 1.12,
      dividerStyle: 'solid',
      headerAlign: 'center',
      paperSize: 'letter'
    }
  },
  {
    id: 'ats-strict-forest-minimal',
    name: 'Deep Forest ATS (Calibri)',
    category: 'ats-special',
    role: 'Data / AI / Healthcare Tech',
    baseLayout: 'ats-strict',
    isAtsStrict: true,
    color: '#14532d',
    font: 'Calibri',
    badge: 'B&W Printable',
    description: 'High-contrast deep forest green heading accent that remains dark and legible in black-and-white prints.',
    atsConfig: {
      font: 'Calibri',
      nameSizePt: 20,
      headingSizePt: 13,
      bodySizePt: 10.5,
      accentColor: '#14532d',
      marginInches: 0.8,
      lineSpacing: 1.12,
      dividerStyle: 'solid',
      headerAlign: 'left',
      paperSize: 'a4'
    }
  },
  {
    id: 'ats-strict-burgundy-research',
    name: 'Research & Academic (Times New Roman)',
    category: 'ats-special',
    role: 'Research Scientist / Graduate',
    baseLayout: 'ats-strict',
    isAtsStrict: true,
    color: '#7f1d1d',
    font: 'Times New Roman',
    badge: 'Academic Paper Ready',
    description: 'Structured emphasis on specialisation, GPA, coursework, and academic achievements in Times New Roman.',
    atsConfig: {
      font: 'Times New Roman',
      nameSizePt: 21,
      headingSizePt: 13,
      bodySizePt: 10.5,
      accentColor: '#7f1d1d',
      marginInches: 0.85,
      lineSpacing: 1.15,
      dividerStyle: 'solid',
      headerAlign: 'left',
      paperSize: 'a4'
    }
  }
];

/**
 * Check whether the active template ID uses the ATS-Strict engine.
 */
export function isAtsStrictTemplateId(templateId) {
  if (!templateId) return false;
  return (
    templateId.startsWith('ats-strict-') ||
    atsStrictTemplates.some((t) => t.id === templateId)
  );
}

/**
 * Resolve normalized ATS layout settings by combining template defaults
 * with user overrides in `design`.
 */
export function resolveAtsConfig(design = {}) {
  const tpl = atsStrictTemplates.find((t) => t.id === design.template) || atsStrictTemplates[0];
  const base = tpl.atsConfig;

  // Enforce one of the 3 allowed fonts strictly
  const allowedNames = ATS_ALLOWED_FONTS.map((f) => f.id);
  const rawFont = design.atsFont || design.fontFamily || base.font;
  const matchedFont = allowedNames.find((name) =>
    rawFont.toLowerCase().includes(name.toLowerCase())
  ) || base.font;

  const fontMeta = ATS_ALLOWED_FONTS.find((f) => f.id === matchedFont) || ATS_ALLOWED_FONTS[0];

  // Enforce bounds for ATS compliance: Name 18-22pt, Heading 12-14pt, Body 10-11pt, Margins 0.75-1.0in, Line 1.0-1.15
  const clamp = (val, min, max, fallback) => {
    const num = Number(val);
    if (Number.isNaN(num)) return fallback;
    return Math.min(Math.max(num, min), max);
  };

  return {
    fontName: fontMeta.id,
    fontCss: fontMeta.css,
    jsPdfFont: fontMeta.jsPdfFont,
    nameSizePt: clamp(design.atsNameSizePt, 18, 22, base.nameSizePt),
    headingSizePt: clamp(design.atsHeadingSizePt, 12, 14, base.headingSizePt),
    bodySizePt: clamp(design.atsBodySizePt, 10, 11, base.bodySizePt),
    accentColor: design.atsHeadingColor || design.primaryColor || base.accentColor || '#000000',
    marginInches: clamp(design.atsMarginInches, 0.75, 1.0, base.marginInches),
    lineSpacing: clamp(design.atsLineSpacing, 1.0, 1.15, base.lineSpacing),
    dividerStyle: design.atsDividerStyle || base.dividerStyle || 'solid',
    headerAlign: design.atsHeaderAlign || base.headerAlign || 'left',
    paperSize: design.paperSize || base.paperSize || 'a4'
  };
}
