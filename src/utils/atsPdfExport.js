import { jsPDF } from 'jspdf';
import { resolveAtsConfig } from '../data/atsTemplatesConfig.js';
import { getNormalizedSkillGroups } from './atsSchema.js';

/**
 * Generates a pure text-based, 100% selectable & ATS-parsable PDF using jsPDF text primitives
 * (NO canvas rasterization, NO icons, NO tables, NO photos).
 * Fixed Section Order:
 * 1. Heading
 * 2. Summary / Objective
 * 3. Experience
 * 4. Education
 * 5. Skills
 * 6. Certifications & Awards
 */
export function buildAtsPdfDocument(data = {}, design = {}) {
  const cfg = resolveAtsConfig(design);
  const profile = data.profile || {};
  const format = cfg.paperSize === 'letter' ? 'letter' : 'a4';

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format,
    compress: true
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginPt = cfg.marginInches * 72; // 1 inch = 72pt
  const usableWidth = pageWidth - marginPt * 2;
  const font = cfg.jsPdfFont; // 'helvetica' | 'times'

  // Helper to convert hex (#1e3a8a) -> [r, g, b]
  const hexToRgb = (hex) => {
    const clean = (hex || '#000000').replace('#', '');
    if (clean.length !== 6) return [0, 0, 0];
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16)
    ];
  };
  const [accR, accG, accB] = hexToRgb(cfg.accentColor);

  let y = marginPt;

  const ensureSpace = (neededPt = 18) => {
    if (y + neededPt > pageHeight - marginPt) {
      doc.addPage(format, 'portrait');
      y = marginPt;
    }
  };

  const drawWrappedText = (text, opts = {}) => {
    const {
      x = marginPt,
      maxWidth = usableWidth,
      size = cfg.bodySizePt,
      style = 'normal',
      color = [0, 0, 0],
      lineHeight = cfg.lineSpacing,
      align = 'left'
    } = opts;

    if (!text) return;
    doc.setFont(font, style);
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);

    const lines = doc.splitTextToSize(String(text), maxWidth);
    const step = size * lineHeight;

    for (const line of lines) {
      ensureSpace(step);
      const drawX = align === 'center' ? pageWidth / 2 : x;
      doc.text(line, drawX, y, { align });
      y += step;
    }
  };

  const drawSectionHeading = (title) => {
    ensureSpace(cfg.headingSizePt * 2 + 12);
    y += 8;
    doc.setFont(font, 'bold');
    doc.setFontSize(cfg.headingSizePt);
    doc.setTextColor(accR, accG, accB);
    doc.text(title.toUpperCase(), marginPt, y);
    y += 4;
    if (cfg.dividerStyle !== 'none') {
      doc.setDrawColor(accR, accG, accB);
      doc.setLineWidth(0.75);
      doc.line(marginPt, y, pageWidth - marginPt, y);
    }
    y += cfg.bodySizePt * 1.05;
  };

  // =====================================================
  // 1. HEADING (Inside body top, plain text, " | " sep)
  // =====================================================
  const fullName = `${profile.firstName || ''} ${profile.lastName || ''}`.trim() || 'Candidate Name';
  doc.setFont(font, 'bold');
  doc.setFontSize(cfg.nameSizePt);
  doc.setTextColor(0, 0, 0);
  const nameAlign = cfg.headerAlign === 'center' ? 'center' : 'left';
  const nameX = nameAlign === 'center' ? pageWidth / 2 : marginPt;
  doc.text(fullName, nameX, y + cfg.nameSizePt * 0.35, { align: nameAlign });
  y += cfg.nameSizePt * 1.15;

  const contactParts = [
    profile.phone,
    profile.email,
    profile.location,
    profile.linkedin,
    profile.website ? profile.website.replace(/^https?:\/\//i, '') : '',
    profile.github
  ]
    .map((v) => (v || '').trim())
    .filter(Boolean);

  if (contactParts.length > 0) {
    drawWrappedText(contactParts.join(' | '), {
      size: cfg.bodySizePt,
      style: 'normal',
      color: [0, 0, 0],
      align: nameAlign
    });
  }
  y += 4;

  // =====================================================
  // 2. SUMMARY / OBJECTIVE
  // =====================================================
  if (profile.summary && profile.summary.trim()) {
    drawSectionHeading('Summary / Objective');
    drawWrappedText(profile.summary.trim(), {
      size: cfg.bodySizePt,
      style: 'normal',
      color: [0, 0, 0]
    });
  }

  // =====================================================
  // 3. EXPERIENCE (Reverse chronological)
  // =====================================================
  const experience = Array.isArray(data.experience) ? data.experience : [];
  if (experience.length > 0) {
    drawSectionHeading('Experience');
    for (let i = 0; i < experience.length; i++) {
      const exp = experience[i];
      ensureSpace(32);

      const dateStr = [exp.startDate, exp.current ? 'Present' : exp.endDate]
        .filter(Boolean)
        .join(' – ');

      const roleCompany = [exp.title, exp.company, exp.location]
        .filter(Boolean)
        .join(' | ');

      // Draw Designation | Company on left and Date range right-aligned on same baseline
      doc.setFont(font, 'bold');
      doc.setFontSize(cfg.bodySizePt);
      doc.setTextColor(0, 0, 0);

      const dateWidth = dateStr ? doc.getTextWidth(dateStr) + 12 : 0;
      const leftLines = doc.splitTextToSize(roleCompany, usableWidth - dateWidth);

      leftLines.forEach((line, idx) => {
        ensureSpace(cfg.bodySizePt * cfg.lineSpacing);
        doc.setFont(font, 'bold');
        doc.text(line, marginPt, y);
        if (idx === 0 && dateStr) {
          doc.setFont(font, 'normal');
          doc.text(dateStr, pageWidth - marginPt, y, { align: 'right' });
        }
        y += cfg.bodySizePt * cfg.lineSpacing;
      });

      // Bullets
      const bullets = (exp.description || '')
        .split('\n')
        .map((b) => b.replace(/^[•\-*]\s*/, '').trim())
        .filter(Boolean);

      for (const bullet of bullets) {
        const bulletIndent = 14;
        doc.setFont(font, 'normal');
        doc.setFontSize(cfg.bodySizePt);
        const wrappedBullet = doc.splitTextToSize(bullet, usableWidth - bulletIndent);
        wrappedBullet.forEach((bLine, idx) => {
          ensureSpace(cfg.bodySizePt * cfg.lineSpacing);
          if (idx === 0) {
            doc.text('•', marginPt + 3, y);
          }
          doc.text(bLine, marginPt + bulletIndent, y);
          y += cfg.bodySizePt * cfg.lineSpacing;
        });
      }

      if (i < experience.length - 1) y += 5;
    }
  }

  // =====================================================
  // 4. EDUCATION
  // =====================================================
  const education = Array.isArray(data.education) ? data.education : [];
  if (education.length > 0) {
    drawSectionHeading('Education');
    for (let i = 0; i < education.length; i++) {
      const edu = education[i];
      ensureSpace(26);

      const degreeLine = [edu.degree, edu.specialisation]
        .filter(Boolean)
        .join(' – ');
      const yearStr = [edu.startDate, edu.endDate].filter(Boolean).join(' – ');

      doc.setFont(font, 'bold');
      doc.setFontSize(cfg.bodySizePt);
      doc.setTextColor(0, 0, 0);

      const dateW = yearStr ? doc.getTextWidth(yearStr) + 12 : 0;
      const degLines = doc.splitTextToSize(degreeLine || 'Degree', usableWidth - dateW);

      degLines.forEach((line, idx) => {
        ensureSpace(cfg.bodySizePt * cfg.lineSpacing);
        doc.setFont(font, 'bold');
        doc.text(line, marginPt, y);
        if (idx === 0 && yearStr) {
          doc.setFont(font, 'normal');
          doc.text(yearStr, pageWidth - marginPt, y, { align: 'right' });
        }
        y += cfg.bodySizePt * cfg.lineSpacing;
      });

      const schoolLine = [
        edu.school,
        edu.location,
        edu.gpa ? `GPA: ${edu.gpa}` : ''
      ]
        .filter(Boolean)
        .join(' | ');

      if (schoolLine) {
        drawWrappedText(schoolLine, {
          size: cfg.bodySizePt,
          style: 'normal',
          color: [0, 0, 0]
        });
      }

      if (edu.description && edu.description.trim()) {
        const descLines = edu.description
          .split('\n')
          .map((d) => d.replace(/^[•\-*]\s*/, '').trim())
          .filter(Boolean);
        for (const dLine of descLines) {
          const indent = 14;
          doc.setFont(font, 'normal');
          doc.setFontSize(cfg.bodySizePt);
          const wrapped = doc.splitTextToSize(dLine, usableWidth - indent);
          wrapped.forEach((wLine, idx) => {
            ensureSpace(cfg.bodySizePt * cfg.lineSpacing);
            if (idx === 0) doc.text('•', marginPt + 3, y);
            doc.text(wLine, marginPt + indent, y);
            y += cfg.bodySizePt * cfg.lineSpacing;
          });
        }
      }

      if (i < education.length - 1) y += 4;
    }
  }

  // =====================================================
  // 5. SKILLS (Hard Skills & Soft Skills plain text)
  // =====================================================
  const { hardSkills, softSkills } = getNormalizedSkillGroups(data);
  if (hardSkills.length > 0 || softSkills.length > 0) {
    drawSectionHeading('Skills');
    if (hardSkills.length > 0) {
      drawWrappedText(`Hard Skills: ${hardSkills.join(', ')}`, {
        size: cfg.bodySizePt,
        style: 'normal',
        color: [0, 0, 0]
      });
    }
    if (softSkills.length > 0) {
      drawWrappedText(`Soft Skills: ${softSkills.join(', ')}`, {
        size: cfg.bodySizePt,
        style: 'normal',
        color: [0, 0, 0]
      });
    }
  }

  // =====================================================
  // 6. CERTIFICATIONS & AWARDS
  // =====================================================
  const certifications = Array.isArray(data.certifications) ? data.certifications : [];
  const awards = Array.isArray(data.awards) ? data.awards.filter((a) => (typeof a === 'string' ? a : a?.text)) : [];

  if (certifications.length > 0 || awards.length > 0) {
    drawSectionHeading('Certifications & Awards');

    for (const cert of certifications) {
      const certText = [cert.title, cert.issuer, cert.date].filter(Boolean).join(' | ');
      if (!certText) continue;
      const indent = 14;
      doc.setFont(font, 'normal');
      doc.setFontSize(cfg.bodySizePt);
      const wrapped = doc.splitTextToSize(certText, usableWidth - indent);
      wrapped.forEach((line, idx) => {
        ensureSpace(cfg.bodySizePt * cfg.lineSpacing);
        if (idx === 0) doc.text('•', marginPt + 3, y);
        doc.text(line, marginPt + indent, y);
        y += cfg.bodySizePt * cfg.lineSpacing;
      });
    }

    for (const aw of awards) {
      const text = typeof aw === 'string' ? aw : aw.text;
      if (!text) continue;
      const indent = 14;
      doc.setFont(font, 'normal');
      doc.setFontSize(cfg.bodySizePt);
      const wrapped = doc.splitTextToSize(text, usableWidth - indent);
      wrapped.forEach((line, idx) => {
        ensureSpace(cfg.bodySizePt * cfg.lineSpacing);
        if (idx === 0) doc.text('•', marginPt + 3, y);
        doc.text(line, marginPt + indent, y);
        y += cfg.bodySizePt * cfg.lineSpacing;
      });
    }
  }

  return doc;
}

/**
 * Triggers direct download of the pure text-selectable ATS PDF.
 */
export async function exportAtsResumeToPdf(
  data,
  design,
  fileName = 'DeepGya_ATS_Resume.pdf'
) {
  const doc = buildAtsPdfDocument(data, design);
  const blob = doc.output('blob');
  const blobUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = blobUrl;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
  return true;
}
