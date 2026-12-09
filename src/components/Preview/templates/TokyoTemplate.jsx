import React from 'react';

export default function TokyoTemplate({ data, design, minCanvasHeight }) {
  const { profile, experience, education, skills, projects, certifications, languages, customSections } = data;

  const baseSize = design.fontSize === 'small' ? 'text-[12px]' : design.fontSize === 'large' ? 'text-[14.5px]' : 'text-[13px]';
  const headingClass = 'text-sm font-bold tracking-widest uppercase border-b border-slate-300 pb-1 mb-3';

  return (
    <div
      className="w-full flex-1 min-h-full p-10 bg-white text-slate-800"
      style={{
        fontFamily: design.fontFamily,
        minHeight: minCanvasHeight ? `${minCanvasHeight}px` : '100%'
      }}
    >
      {/* Centered Minimal Header */}
      <div className="text-center pb-5 mb-5 border-b border-slate-200">
        {design.showPhoto !== false && profile.showAvatar !== false && profile.avatar && (
          <div className="flex justify-center mb-3">
            <img
              src={profile.avatar}
              alt="Avatar"
              crossOrigin="anonymous"
              className={`object-cover border-2 shadow-sm ${design.photoShape === 'circle' ? 'rounded-full' : design.photoShape === 'rounded' ? 'rounded-xl' : 'rounded-none'}`}
              style={{ width: `${design.photoSize || 80}px`, height: `${design.photoSize || 80}px`, borderColor: design.primaryColor }}
            />
          </div>
        )}
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 mb-1">
          {profile.firstName} {profile.lastName}
        </h1>
        <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: design.primaryColor }}>
          {profile.jobTitle}
        </p>

        {/* Contact Line */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-600">
          {profile.email && <span>{profile.email}</span>}
          {profile.phone && <span>• {profile.phone}</span>}
          {profile.location && <span>• {profile.location}</span>}
          {profile.website && <span>• {profile.website.replace('https://', '')}</span>}
          {profile.linkedin && <span>• {profile.linkedin}</span>}
          {profile.github && <span>• {profile.github}</span>}
        </div>
      </div>

      <div className="space-y-5">
        {/* Summary */}
        {profile.summary && (
          <div>
            <h2 className={headingClass} style={{ color: design.primaryColor }}>Summary</h2>
            <p className={`${baseSize} text-slate-700 leading-relaxed text-justify`}>
              {profile.summary}
            </p>
          </div>
        )}

        {/* Experience */}
        {experience && experience.length > 0 && (
          <div>
            <h2 className={headingClass} style={{ color: design.primaryColor }}>Experience</h2>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline font-bold text-slate-900 text-sm">
                    <span>{exp.title} — <span className="font-semibold text-slate-700">{exp.company}</span></span>
                    <span className="text-xs font-normal text-slate-500">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  {exp.location && <div className="text-xs text-slate-500 italic mb-1">{exp.location}</div>}
                  {exp.description && (
                    <div className={`${baseSize} text-slate-700 whitespace-pre-line leading-relaxed pl-2`}>
                      {exp.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education && education.length > 0 && (
          <div>
            <h2 className={headingClass} style={{ color: design.primaryColor }}>Education</h2>
            <div className="space-y-2.5">
              {education.map((edu) => (
                <div key={edu.id} className="flex justify-between items-start text-xs">
                  <div>
                    <span className="font-bold text-slate-900 text-sm">{edu.degree}</span>
                    <div className="text-slate-600">{edu.school} {edu.location && `| ${edu.location}`} {edu.gpa && `| GPA: ${edu.gpa}`}</div>
                    {edu.description && <p className="text-slate-500 mt-0.5">{edu.description}</p>}
                  </div>
                  <span className="text-slate-500 whitespace-nowrap">{edu.startDate} – {edu.endDate}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {skills && skills.length > 0 && (
          <div>
            <h2 className={headingClass} style={{ color: design.primaryColor }}>Skills & Competencies</h2>
            <div className="space-y-1.5 text-xs">
              {skills.map((grp, idx) => (
                <div key={idx} className="flex items-baseline gap-2">
                  <span className="font-bold text-slate-800 min-w-32">{grp.category}:</span>
                  <span className="text-slate-600">{grp.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects && projects.length > 0 && (
          <div>
            <h2 className={headingClass} style={{ color: design.primaryColor }}>Selected Projects</h2>
            <div className="space-y-2.5">
              {projects.map((proj) => (
                <div key={proj.id} className="text-xs">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-slate-900 text-sm">{proj.title}</span>
                    {proj.link && <span className="text-slate-500">{proj.link}</span>}
                  </div>
                  {proj.subtitle && <div className="text-slate-600 italic">{proj.subtitle}</div>}
                  {proj.description && <p className={`${baseSize} text-slate-700 mt-0.5`}>{proj.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications & Languages Grid */}
        <div className="grid grid-cols-2 gap-6 pt-1">
          {certifications && certifications.length > 0 && (
            <div>
              <h2 className={headingClass} style={{ color: design.primaryColor }}>Certifications</h2>
              <div className="space-y-1 text-xs">
                {certifications.map((c) => (
                  <div key={c.id}>
                    <span className="font-semibold text-slate-800">{c.title}</span>
                    <span className="text-slate-500"> — {c.issuer}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {languages && languages.length > 0 && (
            <div>
              <h2 className={headingClass} style={{ color: design.primaryColor }}>Languages</h2>
              <div className="space-y-1 text-xs">
                {languages.map((l) => (
                  <div key={l.id} className="flex justify-between">
                    <span className="font-medium text-slate-800">{l.language}</span>
                    <span className="text-slate-500">{l.proficiency}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
