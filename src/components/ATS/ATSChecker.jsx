import React from 'react';
import { CheckCircle2, AlertCircle, ShieldCheck, Sparkles, AlertTriangle } from 'lucide-react';
import { isAtsStrictTemplateId, resolveAtsConfig } from '../../data/atsTemplatesConfig';
import { getNormalizedSkillGroups, validateAtsForm } from '../../utils/atsSchema';

/**
 * Mandatory 7-Point ATS Score & Compliance Checklist (<ATSChecker />):
 * 1. Single column layout
 * 2. Standard font used (Arial, Times New Roman, Calibri)
 * 3. No tables, images, or icons (and photo hidden)
 * 4. All 6 sections present (Heading, Summary, Experience, Education, Skills, Certifications & Awards)
 * 5. Keywords matched with job description (%)
 * 6. Contact info complete & valid
 * 7. Length within limits (1 page fresher / max 2 pages experienced)
 */
export default function ATSChecker({
  data = {},
  design = {},
  pageCount = 1,
  jdMatchStats = { hasJobDescription: false, percentage: null, matchedCount: 0 }
}) {
  const profile = data.profile || {};
  const experience = Array.isArray(data.experience) ? data.experience : [];
  const education = Array.isArray(data.education) ? data.education : [];
  const certifications = Array.isArray(data.certifications) ? data.certifications : [];
  const awards = Array.isArray(data.awards) ? data.awards : [];
  const { hardSkills, softSkills } = getNormalizedSkillGroups(data);
  const validation = validateAtsForm(data);

  const isStrictTemplate = isAtsStrictTemplateId(design.template);
  const singleColNonStrict = ['ats-pure-minimal', 'ats-classic-ivy', 'cs-backend-distributed', 'cs-embedded-systems', 'cern-lhc-cryogenics-lead'].includes(design.template);
  const isSingleColumn = isStrictTemplate || singleColNonStrict;

  const resolvedFont = isStrictTemplate
    ? resolveAtsConfig(design).fontName
    : (design.atsFont || design.fontFamily || '');
  const isStandardFont = ['arial', 'times new roman', 'calibri'].some((f) =>
    resolvedFont.toLowerCase().includes(f)
  );

  const noGraphicsOrPhoto = isStrictTemplate || (profile.showAvatar === false && !profile.avatar);

  const hasHeading = Boolean(validation.isValid || ((profile.firstName || profile.lastName) && profile.email && profile.phone));
  const hasSummary = Boolean(profile.summary && profile.summary.trim().length >= 50);
  const hasExperience = experience.length >= 1;
  const hasEducation = education.length >= 1;
  const hasSkills = hardSkills.length > 0 || softSkills.length > 0;
  const hasCertsOrAwards = certifications.length > 0 || awards.length > 0;
  const allSixSections = hasHeading && hasSummary && hasExperience && hasEducation && hasSkills && hasCertsOrAwards;

  const contactComplete = !validation.errors.name && !validation.errors.email && !validation.errors.phone && Boolean(profile.location && profile.location.trim());

  const jdPassed = jdMatchStats.hasJobDescription ? (jdMatchStats.percentage || 0) >= 50 : false;
  const lengthWithinLimits = pageCount <= 2;

  const checks = [
    {
      title: 'Single-Column Layout',
      passed: isSingleColumn,
      desc: isSingleColumn
        ? 'Single-column linear flow active — prevents multi-column parser scrambling.'
        : 'Current visual template uses multi-column sections. Switch to an ATS-Strict Pro template for 100% single-column parsing.'
    },
    {
      title: 'Standard ATS Font Used',
      passed: isStandardFont,
      desc: isStandardFont
        ? `Using standard safe font (${resolvedFont}).`
        : `Using "${resolvedFont || 'Custom'}". Use Arial, Times New Roman, or Calibri for maximum compatibility.`
    },
    {
      title: 'No Tables, Photos, Images, or Icons',
      passed: noGraphicsOrPhoto,
      desc: noGraphicsOrPhoto
        ? 'Plain text only: zero photos, zero SVG icons, and zero HTML tables.'
        : 'Photos or decorative icons enabled. Select an ATS-Strict Pro template to strip all non-text elements automatically.'
    },
    {
      title: 'All 6 Required Sections Present',
      passed: allSixSections,
      desc: allSixSections
        ? 'Heading, Summary / Objective, Experience, Education, Skills, and Certifications & Awards are all filled.'
        : `Missing: ${[
            !hasHeading && 'Heading',
            !hasSummary && 'Summary',
            !hasExperience && 'Experience',
            !hasEducation && 'Education',
            !hasSkills && 'Skills',
            !hasCertsOrAwards && 'Certifications & Awards'
          ].filter(Boolean).join(', ')}.`
    },
    {
      title: 'Job Description Keyword Match',
      passed: jdPassed,
      desc: jdMatchStats.hasJobDescription
        ? `${jdMatchStats.percentage ?? 0}% of target job keywords found in your CV.`
        : 'Paste a Job Description in the Keyword Matcher below to calculate keyword alignment (%).'
    },
    {
      title: 'Contact Info Complete & Valid',
      passed: contactComplete,
      desc: contactComplete
        ? 'Valid full name, email format, phone number, and city/state present.'
        : validation.errors.email || validation.errors.phone || validation.errors.name || 'Add City/State location alongside valid phone & email.'
    },
    {
      title: 'Page Length Within Limits',
      passed: lengthWithinLimits,
      desc:
        pageCount === 1
          ? '1 page — Ideal length for freshers and concise ATS review.'
          : pageCount === 2
          ? '2 pages — Within maximum limit for experienced candidates (1 page recommended for freshers).'
          : `${pageCount} pages detected! Exceeds the 2-page maximum limit. Trim bullets or tighten margins.`
    }
  ];

  const passedCount = checks.filter((c) => c.passed).length;
  const score = Math.round((passedCount / checks.length) * 100);

  return (
    <div className="space-y-4">
      {/* Score Header Card */}
      <div className="p-5 rounded-xl bg-slate-900 text-white relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              ATS Compliance Score
            </div>
            <h3 className="text-2xl font-black mt-1">{score} / 100</h3>
          </div>
          <div
            className="w-14 h-14 rounded-full border-4 flex items-center justify-center font-black text-base"
            style={{ borderColor: score >= 80 ? '#10b981' : score >= 50 ? '#f59e0b' : '#ef4444' }}
          >
            {score}%
          </div>
        </div>

        <div className="w-full bg-slate-800 rounded-full h-2 mb-2">
          <div
            className={`h-2 rounded-full transition-all duration-500 ${
              score >= 80 ? 'bg-emerald-500' : score >= 50 ? 'bg-amber-500' : 'bg-rose-500'
            }`}
            style={{ width: `${score}%` }}
          />
        </div>
        <p className="text-xs text-slate-300">
          {score >= 85
            ? 'Outstanding! Fully compliant with strict ATS parsers (Workday, Greenhouse, Lever, Taleo).'
            : 'Follow the checklist items below to maximize automated parser accuracy.'}
        </p>
      </div>

      {/* Tailoring Tip Banner (Rule 4.4) */}
      <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-950 flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-blue-600 flex-shrink-0" />
        <span>
          <strong>ATS Rule:</strong> Customize your resume for every job description.
        </span>
      </div>

      {/* Page Length Warning */}
      {pageCount > 1 && (
        <div
          className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
            pageCount > 2
              ? 'bg-rose-50 border-rose-200 text-rose-900'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <span>
            {pageCount > 2
              ? `Length Warning: ${pageCount} pages exceeds the 2-page maximum ATS recommendation.`
              : 'Page-Length Notice: Currently spans 2 pages (acceptable for experienced candidates; keep to 1 page for freshers).'}
          </span>
        </div>
      )}

      {/* 7-Point Mandatory Checklist */}
      <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-4 space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          7-Point ATS Screening Checklist
        </h4>
        <div className="space-y-3">
          {checks.map((c, idx) => (
            <div key={idx} className="flex items-start gap-2.5">
              {c.passed ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
              )}
              <div>
                <div className="text-xs font-bold text-slate-900">{c.title}</div>
                <div className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">{c.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
