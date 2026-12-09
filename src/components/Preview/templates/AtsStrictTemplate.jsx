import React from 'react';
import { resolveAtsConfig } from '../../../data/atsTemplatesConfig';
import { getNormalizedSkillGroups } from '../../../utils/atsSchema';

/**
 * ATS-Strict Single-Column Semantic Resume Template.
 *
 * Enforces 100% ATS parsability:
 * - Single-column linear DOM flow (no tables, no multi-column grids)
 * - Semantic HTML tags: <h1> (Name), <h2> (Standard Sections), <ul>/<li> (Bullets)
 * - ZERO icons, ZERO photos/signatures, ZERO gradients, ZERO decorative shapes
 * - Contact info placed directly inside document top body (not page header/footer)
 * - Standard safe fonts only: Arial, Times New Roman, or Calibri
 * - Exact fixed section order:
 *   1. Heading -> 2. Summary / Objective -> 3. Experience -> 4. Education -> 5. Skills -> 6. Certifications & Awards
 */
export default function AtsStrictTemplate({ data = {}, design = {}, minCanvasHeight }) {
  const cfg = resolveAtsConfig(design);
  const profile = data.profile || {};
  const experience = Array.isArray(data.experience) ? data.experience : [];
  const education = Array.isArray(data.education) ? data.education : [];
  const certifications = Array.isArray(data.certifications) ? data.certifications : [];
  const awards = Array.isArray(data.awards)
    ? data.awards.filter((a) => (typeof a === 'string' ? a.trim() : a?.text?.trim()))
    : [];

  const { hardSkills, softSkills } = getNormalizedSkillGroups(data);

  const fullName =
    `${profile.firstName || ''} ${profile.lastName || ''}`.trim() || 'Your Full Name';

  const contactItems = [
    profile.phone,
    profile.email,
    profile.location,
    profile.linkedin,
    profile.website ? profile.website.replace(/^https?:\/\//i, '') : '',
    profile.github
  ]
    .map((item) => (item || '').trim())
    .filter(Boolean);

  const sectionHeadingStyle = {
    fontSize: `${cfg.headingSizePt}pt`,
    color: cfg.accentColor,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.03em',
    marginTop: '14pt',
    marginBottom: '6pt',
    paddingBottom: cfg.dividerStyle === 'none' ? '0' : '2pt',
    borderBottom:
      cfg.dividerStyle === 'none' ? 'none' : `1px solid ${cfg.accentColor}`
  };

  const bodyStyle = {
    fontSize: `${cfg.bodySizePt}pt`,
    lineHeight: cfg.lineSpacing,
    color: '#000000'
  };

  return (
    <article
      className="w-full flex-1 bg-white text-black"
      style={{
        fontFamily: cfg.fontCss,
        padding: `${cfg.marginInches}in`,
        minHeight: minCanvasHeight ? `${minCanvasHeight}px` : '100%',
        color: '#000000',
        backgroundColor: '#ffffff',
        ...bodyStyle
      }}
    >
      {/* 1. HEADING (Plain text in body top, NO icons, NO photo) */}
      <div
        style={{
          textAlign: cfg.headerAlign === 'center' ? 'center' : 'left',
          marginBottom: '10pt'
        }}
      >
        <h1
          style={{
            fontSize: `${cfg.nameSizePt}pt`,
            fontWeight: 700,
            lineHeight: 1.15,
            color: '#000000',
            margin: 0
          }}
        >
          {fullName}
        </h1>
        {contactItems.length > 0 && (
          <p
            style={{
              fontSize: `${cfg.bodySizePt}pt`,
              lineHeight: cfg.lineSpacing,
              color: '#000000',
              marginTop: '4pt',
              marginBottom: 0
            }}
          >
            {contactItems.join(' | ')}
          </p>
        )}
      </div>

      {/* 2. SUMMARY / OBJECTIVE */}
      {profile.summary && profile.summary.trim() && (
        <section>
          <h2 style={sectionHeadingStyle}>Summary / Objective</h2>
          <p
            style={{
              ...bodyStyle,
              margin: 0
            }}
          >
            {profile.summary.trim()}
          </p>
        </section>
      )}

      {/* 3. EXPERIENCE (Reverse-chronological: most recent first) */}
      {experience.length > 0 && (
        <section>
          <h2 style={sectionHeadingStyle}>Experience</h2>
          <div>
            {experience.map((exp, idx) => {
              const dateRange = [exp.startDate, exp.current ? 'Present' : exp.endDate]
                .filter(Boolean)
                .join(' – ');
              const roleAndCompany = [
                exp.title,
                exp.company,
                exp.location
              ]
                .filter(Boolean)
                .join(' | ');

              const bullets = (exp.description || '')
                .split('\n')
                .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
                .filter(Boolean);

              return (
                <div
                  key={exp.id || idx}
                  style={{
                    marginBottom: idx < experience.length - 1 ? '9pt' : '0'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      gap: '12pt',
                      fontWeight: 700
                    }}
                  >
                    <span>{roleAndCompany}</span>
                    {dateRange && (
                      <span style={{ fontWeight: 400, whiteSpace: 'nowrap' }}>
                        {dateRange}
                      </span>
                    )}
                  </div>
                  {bullets.length > 0 && (
                    <ul
                      style={{
                        listStyleType: 'disc',
                        paddingLeft: '16pt',
                        marginTop: '3pt',
                        marginBottom: 0
                      }}
                    >
                      {bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          style={{
                            ...bodyStyle,
                            marginBottom: '2pt'
                          }}
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 4. EDUCATION (Most recent first) */}
      {education.length > 0 && (
        <section>
          <h2 style={sectionHeadingStyle}>Education</h2>
          <div>
            {education.map((edu, idx) => {
              const yearRange = [edu.startDate, edu.endDate]
                .filter(Boolean)
                .join(' – ');
              const degreeLine = [edu.degree, edu.specialisation]
                .filter(Boolean)
                .join(' – ');
              const schoolDetails = [
                edu.school,
                edu.location,
                edu.gpa ? `GPA: ${edu.gpa}` : ''
              ]
                .filter(Boolean)
                .join(' | ');

              const detailLines = (edu.description || '')
                .split('\n')
                .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
                .filter(Boolean);

              return (
                <div
                  key={edu.id || idx}
                  style={{
                    marginBottom: idx < education.length - 1 ? '8pt' : '0'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      gap: '12pt',
                      fontWeight: 700
                    }}
                  >
                    <span>{degreeLine || 'Degree'}</span>
                    {yearRange && (
                      <span style={{ fontWeight: 400, whiteSpace: 'nowrap' }}>
                        {yearRange}
                      </span>
                    )}
                  </div>
                  {schoolDetails && (
                    <div style={{ ...bodyStyle }}>{schoolDetails}</div>
                  )}
                  {detailLines.length > 0 && (
                    <ul
                      style={{
                        listStyleType: 'disc',
                        paddingLeft: '16pt',
                        marginTop: '2pt',
                        marginBottom: 0
                      }}
                    >
                      {detailLines.map((dLine, dIdx) => (
                        <li key={dIdx} style={{ ...bodyStyle, marginBottom: '2pt' }}>
                          {dLine}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 5. SKILLS (Plain comma-separated Hard Skills & Soft Skills, NO bars/charts) */}
      {(hardSkills.length > 0 || softSkills.length > 0) && (
        <section>
          <h2 style={sectionHeadingStyle}>Skills</h2>
          {hardSkills.length > 0 && (
            <p style={{ ...bodyStyle, marginTop: 0, marginBottom: '3pt' }}>
              <strong>Hard Skills:</strong> {hardSkills.join(', ')}
            </p>
          )}
          {softSkills.length > 0 && (
            <p style={{ ...bodyStyle, margin: 0 }}>
              <strong>Soft Skills:</strong> {softSkills.join(', ')}
            </p>
          )}
        </section>
      )}

      {/* 6. CERTIFICATIONS & AWARDS */}
      {(certifications.length > 0 || awards.length > 0) && (
        <section>
          <h2 style={sectionHeadingStyle}>Certifications &amp; Awards</h2>
          <ul
            style={{
              listStyleType: 'disc',
              paddingLeft: '16pt',
              marginTop: '2pt',
              marginBottom: 0
            }}
          >
            {certifications.map((cert, idx) => {
              const certLine = [cert.title, cert.issuer, cert.date]
                .filter(Boolean)
                .join(' | ');
              if (!certLine) return null;
              return (
                <li key={cert.id || `cert-${idx}`} style={{ ...bodyStyle, marginBottom: '2pt' }}>
                  {certLine}
                </li>
              );
            })}
            {awards.map((award, idx) => {
              const text = typeof award === 'string' ? award : award.text;
              if (!text) return null;
              return (
                <li key={award.id || `award-${idx}`} style={{ ...bodyStyle, marginBottom: '2pt' }}>
                  {text}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </article>
  );
}
