import React from 'react';

export default function CambridgeTemplate({ data, design, minCanvasHeight }) {
  const { profile, experience, education, skills, projects, certifications, languages } = data;

  const baseSize = design.fontSize === 'small' ? 'text-[11.5px]' : design.fontSize === 'large' ? 'text-[13.5px]' : 'text-[12.5px]';
  const headingClass = 'text-xs font-bold uppercase tracking-wider pb-1 mb-2 border-b-2 border-slate-900';
  const avatarBorderRadius = design.photoShape === 'circle' ? 'rounded-full' : design.photoShape === 'rounded' ? 'rounded-xl' : 'rounded-none';

  return (
    <div
      className="w-full flex-1 min-h-full p-10 bg-white text-slate-900"
      style={{
        fontFamily: design.fontFamily || 'Georgia, serif',
        minHeight: minCanvasHeight ? `${minCanvasHeight}px` : '100%'
      }}
    >
      {/* Cambridge Academic Header with Double Line */}
      <div className="text-center pb-4 mb-5 border-b-4 border-double border-slate-900">
        {design.showPhoto !== false && profile.showAvatar !== false && profile.avatar && (
          <div className="flex justify-center mb-3">
            <img
              src={profile.avatar}
              alt="Avatar"
              crossOrigin="anonymous"
              className={`object-cover border-2 shadow-sm ${avatarBorderRadius}`}
              style={{ width: `${design.photoSize || 80}px`, height: `${design.photoSize || 80}px`, borderColor: design.primaryColor }}
            />
          </div>
        )}
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 uppercase">
          {profile.firstName || 'First'} {profile.lastName || 'Last'}
        </h1>
        <p className="text-xs font-semibold tracking-widest uppercase mt-1 italic text-slate-700">
          {profile.jobTitle || 'Your Professional Title'}
        </p>

        {/* Contact details */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-600 mt-2 font-sans">
          {profile.email && <span>{profile.email}</span>}
          {profile.phone && <span>• {profile.phone}</span>}
          {profile.location && <span>• {profile.location}</span>}
          {profile.website && <span>• {profile.website.replace('https://', '')}</span>}
          {profile.linkedin && <span>• {profile.linkedin}</span>}
        </div>
      </div>

      <div className="space-y-5">
        {/* Research / Professional Summary */}
        {profile.summary && (
          <div>
            <h2 className={headingClass} style={{ color: design.primaryColor }}>
              Executive Summary
            </h2>
            <p className={`${baseSize} text-slate-700 leading-relaxed text-justify font-sans`}>
              {profile.summary}
            </p>
          </div>
        )}

        {/* Education First (Academic Convention) */}
        {education && education.length > 0 && (
          <div>
            <h2 className={headingClass} style={{ color: design.primaryColor }}>
              Education & Academic Credentials
            </h2>
            <div className="space-y-3 font-sans">
              {education.map((edu) => (
                <div key={edu.id || Math.random()} className="flex justify-between items-baseline text-xs">
                  <div>
                    <span className="font-bold text-slate-900">{edu.degree}</span>
                    <span className="text-slate-600"> — {edu.school || edu.institution}</span>
                  </div>
                  <span className="text-slate-500 font-medium">{edu.startDate} – {edu.endDate}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Professional Appointments / Experience */}
        {experience && experience.length > 0 && (
          <div>
            <h2 className={headingClass} style={{ color: design.primaryColor }}>
              Professional Appointments & Experience
            </h2>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id || Math.random()}>
                  <div className="flex justify-between items-baseline font-bold text-xs text-slate-900">
                    <span>{exp.title} — <span className="font-medium text-slate-700">{exp.company}</span></span>
                    <span className="text-slate-500 font-normal text-[11px]">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 italic mb-1.5">{exp.location}</div>
                  <p className={`${baseSize} text-slate-700 leading-relaxed whitespace-pre-line font-sans`}>
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills & Certifications */}
        <div className="grid grid-cols-2 gap-6 pt-2">
          {skills && skills.length > 0 && (
            <div>
              <h2 className={headingClass} style={{ color: design.primaryColor }}>
                Technical & Research Skills
              </h2>
              <div className="text-xs text-slate-700 font-sans leading-relaxed">
                {skills.map(s => {
                  if (s.items) return s.items.join(' • ');
                  return typeof s === 'string' ? s : s.name;
                }).join(' • ')}
              </div>
            </div>
          )}

          {certifications && certifications.length > 0 && (
            <div>
              <h2 className={headingClass} style={{ color: design.primaryColor }}>
                Certifications & Accreditations
              </h2>
              <div className="space-y-1.5 text-xs font-sans text-slate-700">
                {certifications.map((c, i) => (
                  <div key={c.id || i}>
                    <span className="font-bold">{c.title || c.name}</span>
                    <span className="text-slate-500 text-[11px]"> ({c.issuer})</span>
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
