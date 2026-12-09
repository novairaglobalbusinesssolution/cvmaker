import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  convertInchesToTwip
} from 'docx';
import { resolveAtsConfig } from '../data/atsTemplatesConfig.js';
import { getNormalizedSkillGroups } from './atsSchema.js';

/**
 * Generates an ATS-strict native Microsoft Word (.docx) document using real
 * paragraphs, headings, and bullet lists.
 * Strictly avoids tables, images, text boxes, icons, and headers/footers.
 *
 * Fixed Section Order:
 * 1. Heading
 * 2. Summary / Objective
 * 3. Experience
 * 4. Education
 * 5. Skills
 * 6. Certifications & Awards
 */
export async function buildAtsDocxBlob(data = {}, design = {}) {
  const cfg = resolveAtsConfig(design);
  const profile = data.profile || {};
  const fontName = cfg.fontName; // Arial | Times New Roman | Calibri
  const accentHex = (cfg.accentColor || '#000000').replace('#', '');
  const bodySizeHalfPt = Math.round(cfg.bodySizePt * 2);
  const headingSizeHalfPt = Math.round(cfg.headingSizePt * 2);
  const nameSizeHalfPt = Math.round(cfg.nameSizePt * 2);
  const lineTwips = Math.round(cfg.lineSpacing * 240);
  const marginTwip = convertInchesToTwip(cfg.marginInches);

  // Page size: A4 (8.27in x 11.69in) vs US Letter (8.5in x 11in)
  const pageWidthTwip = convertInchesToTwip(cfg.paperSize === 'letter' ? 8.5 : 8.27);
  const pageHeightTwip = convertInchesToTwip(cfg.paperSize === 'letter' ? 11.0 : 11.69);

  const children = [];

  const createSectionHeading = (title) =>
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 180, after: 80, line: lineTwips },
      border:
        cfg.dividerStyle !== 'none'
          ? {
              bottom: {
                color: accentHex,
                space: 2,
                style: BorderStyle.SINGLE,
                size: 6
              }
            }
          : undefined,
      children: [
        new TextRun({
          text: title.toUpperCase(),
          bold: true,
          font: fontName,
          size: headingSizeHalfPt,
          color: accentHex
        })
      ]
    });

  // =====================================================
  // 1. HEADING (Inside body, plain text with " | ")
  // =====================================================
  const fullName = `${profile.firstName || ''} ${profile.lastName || ''}`.trim() || 'Candidate Name';
  const headingAlign =
    cfg.headerAlign === 'center' ? AlignmentType.CENTER : AlignmentType.LEFT;

  children.push(
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      alignment: headingAlign,
      spacing: { before: 0, after: 60, line: lineTwips },
      children: [
        new TextRun({
          text: fullName,
          bold: true,
          font: fontName,
          size: nameSizeHalfPt,
          color: '000000'
        })
      ]
    })
  );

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
    children.push(
      new Paragraph({
        alignment: headingAlign,
        spacing: { before: 0, after: 120, line: lineTwips },
        children: [
          new TextRun({
            text: contactParts.join(' | '),
            font: fontName,
            size: bodySizeHalfPt,
            color: '000000'
          })
        ]
      })
    );
  }

  // =====================================================
  // 2. SUMMARY / OBJECTIVE
  // =====================================================
  if (profile.summary && profile.summary.trim()) {
    children.push(createSectionHeading('Summary / Objective'));
    children.push(
      new Paragraph({
        spacing: { before: 0, after: 100, line: lineTwips },
        children: [
          new TextRun({
            text: profile.summary.trim(),
            font: fontName,
            size: bodySizeHalfPt,
            color: '000000'
          })
        ]
      })
    );
  }

  // =====================================================
  // 3. EXPERIENCE (Reverse chronological)
  // =====================================================
  const experience = Array.isArray(data.experience) ? data.experience : [];
  if (experience.length > 0) {
    children.push(createSectionHeading('Experience'));
    for (const exp of experience) {
      const dateRange = [exp.startDate, exp.current ? 'Present' : exp.endDate]
        .filter(Boolean)
        .join(' – ');
      const headerLine = [
        dateRange,
        exp.title,
        [exp.company, exp.location].filter(Boolean).join(', ')
      ]
        .filter(Boolean)
        .join(' | ');

      children.push(
        new Paragraph({
          spacing: { before: 80, after: 40, line: lineTwips },
          children: [
            new TextRun({
              text: headerLine,
              bold: true,
              font: fontName,
              size: bodySizeHalfPt,
              color: '000000'
            })
          ]
        })
      );

      const bullets = (exp.description || '')
        .split('\n')
        .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
        .filter(Boolean);

      for (const bullet of bullets) {
        children.push(
          new Paragraph({
            bullet: { level: 0 },
            spacing: { before: 20, after: 30, line: lineTwips },
            children: [
              new TextRun({
                text: bullet,
                font: fontName,
                size: bodySizeHalfPt,
                color: '000000'
              })
            ]
          })
        );
      }
    }
  }

  // =====================================================
  // 4. EDUCATION
  // =====================================================
  const education = Array.isArray(data.education) ? data.education : [];
  if (education.length > 0) {
    children.push(createSectionHeading('Education'));
    for (const edu of education) {
      const yearRange = [edu.startDate, edu.endDate].filter(Boolean).join(' – ');
      const degreeHeader = [
        edu.degree,
        edu.specialisation,
        edu.school,
        yearRange,
        edu.gpa ? `GPA: ${edu.gpa}` : ''
      ]
        .filter(Boolean)
        .join(' | ');

      children.push(
        new Paragraph({
          spacing: { before: 80, after: 40, line: lineTwips },
          children: [
            new TextRun({
              text: degreeHeader,
              bold: true,
              font: fontName,
              size: bodySizeHalfPt,
              color: '000000'
            })
          ]
        })
      );

      if (edu.description && edu.description.trim()) {
        const descLines = edu.description
          .split('\n')
          .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
          .filter(Boolean);
        for (const dLine of descLines) {
          children.push(
            new Paragraph({
              bullet: { level: 0 },
              spacing: { before: 20, after: 30, line: lineTwips },
              children: [
                new TextRun({
                  text: dLine,
                  font: fontName,
                  size: bodySizeHalfPt,
                  color: '000000'
                })
              ]
            })
          );
        }
      }
    }
  }

  // =====================================================
  // 5. SKILLS
  // =====================================================
  const { hardSkills, softSkills } = getNormalizedSkillGroups(data);
  if (hardSkills.length > 0 || softSkills.length > 0) {
    children.push(createSectionHeading('Skills'));
    if (hardSkills.length > 0) {
      children.push(
        new Paragraph({
          spacing: { before: 40, after: 40, line: lineTwips },
          children: [
            new TextRun({
              text: 'Hard Skills: ',
              bold: true,
              font: fontName,
              size: bodySizeHalfPt,
              color: '000000'
            }),
            new TextRun({
              text: hardSkills.join(', '),
              font: fontName,
              size: bodySizeHalfPt,
              color: '000000'
            })
          ]
        })
      );
    }
    if (softSkills.length > 0) {
      children.push(
        new Paragraph({
          spacing: { before: 20, after: 60, line: lineTwips },
          children: [
            new TextRun({
              text: 'Soft Skills: ',
              bold: true,
              font: fontName,
              size: bodySizeHalfPt,
              color: '000000'
            }),
            new TextRun({
              text: softSkills.join(', '),
              font: fontName,
              size: bodySizeHalfPt,
              color: '000000'
            })
          ]
        })
      );
    }
  }

  // =====================================================
  // 6. CERTIFICATIONS & AWARDS
  // =====================================================
  const certifications = Array.isArray(data.certifications) ? data.certifications : [];
  const awards = Array.isArray(data.awards)
    ? data.awards.filter((a) => (typeof a === 'string' ? a : a?.text))
    : [];

  if (certifications.length > 0 || awards.length > 0) {
    children.push(createSectionHeading('Certifications & Awards'));

    for (const cert of certifications) {
      const certLine = [cert.title, cert.issuer, cert.date].filter(Boolean).join(' | ');
      if (!certLine) continue;
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { before: 20, after: 30, line: lineTwips },
          children: [
            new TextRun({
              text: certLine,
              font: fontName,
              size: bodySizeHalfPt,
              color: '000000'
            })
          ]
        })
      );
    }

    for (const aw of awards) {
      const text = typeof aw === 'string' ? aw : aw.text;
      if (!text) continue;
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { before: 20, after: 30, line: lineTwips },
          children: [
            new TextRun({
              text,
              font: fontName,
              size: bodySizeHalfPt,
              color: '000000'
            })
          ]
        })
      );
    }
  }

  const document = new Document({
    sections: [
      {
        properties: {
          page: {
            size: {
              width: pageWidthTwip,
              height: pageHeightTwip
            },
            margin: {
              top: marginTwip,
              right: marginTwip,
              bottom: marginTwip,
              left: marginTwip
            }
          }
        },
        children
      }
    ]
  });

  return Packer.toBlob(document);
}

/**
 * Triggers immediate browser download of the generated .docx file.
 */
export async function exportResumeToDocx(
  data,
  design,
  fileName = 'DeepGya_ATS_Resume.docx'
) {
  const blob = await buildAtsDocxBlob(data, design);
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2500);
  return true;
}
