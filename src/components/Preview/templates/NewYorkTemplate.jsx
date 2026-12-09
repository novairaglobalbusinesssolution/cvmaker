import React from 'react';

export default function NewYorkTemplate({ data, design, minCanvasHeight }) {
  const { profile, experience, education, skills, projects, certifications, languages, customSections } = data;
  const baseSize = design.fontSize === 'small' ? 'text-[12px]' : design.fontSize === 'large' ? 'text-[14.5px]' : 'text-[13px]';
  const avatarBorderRadius = design.photoShape === 'circle' ? 'rounded-full' : design.photoShape === 'rounded' ? 'rounded-xl' : 'rounded-none';

  return (
    <div
      className="w-full flex-1 min-h-full bg-white text-slate-800"
      style={{
        fontFamily: design.fontFamily,
        minHeight: minCanvasHeight ? `${minCanvasHeight}px` : '100%'
      }}
    >
      {/* Top Bold Header Banner */}
      <div className="p-8 text-white flex items-center justify-between" style={{ backgroundColor: design.primaryColor }}>
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white mb-1">
            {profile.firstName} {profile.lastName}
          </h1>
          <p className="text-sm font-semibold tracking-wide text-white/90">
            {profile.jobTitle}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-xs text-white/80">
            {profile.email && <span>{profile.email}</span>}
            {profile.phone && <span>• {profile.phone}</span>}
            {profile.location && <span>• {profile.location}</span>}
            {profile.website && <span>• {profile.website.replace('https://', '')}</span>}
          </div>
        </div>

        {design.showPhoto !== false && profile.showAvatar !== false && profile.avatar && (
          <img
            src={profile.avatar}
            alt="Avatar"
            crossOrigin="anonymous"
            className={`object-cover border-2 border-white shadow-md ${avatarBorderRadius}`}
            style={{ width: `${design.photoSize || 80}px`, height: `${design.photoSize || 80}px` }}
          />
        )}
      </div>

      {/* Main Body */}
      <div className="p-8 space-y-6">
        {profile.summary && (
          <div className="border-l-4 pl-4 py-1" style={{ borderColor: design.primaryColor }}>
            <p className={`${baseSize} text-slate-700 leading-relaxed text-justify`}>
              {profile.summary}
            </p>
          </div>
        )}

        <div className="grid grid-cols-12 gap-8">
          {/* Main 8-column for Experience & Projects */}
          <div className="col-span-8 space-y-6">
            {experience && experience.length > 0 && (
              <div>
                <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 border-b-2 pb-1 mb-3" style={{ borderColor: design.primaryColor }}>
                  Experience
                </h2>
                <div className="space-y-4">
                  {experience.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex justify-between items-baseline font-bold text-slate-900 text-sm">
                        <span>{exp.title}</span>
                        <span className="text-xs text-slate-500 font-normal">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                      </div>
                      <div className="text-xs font-semibold mb-1" style={{ color: design.primaryColor }}>
                        {exp.company} {exp.location && `| ${exp.location}`}
                      </div>
                      {exp.description && (
                        <div className={`${baseSize} text-slate-600 whitespace-pre-line leading-relaxed`}>
                          {exp.description}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {projects && projects.length > 0 && (
              <div>
                <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 border-b-2 pb-1 mb-3" style={{ borderColor: design.primaryColor }}>
                  Projects
                </h2>
                <div className="space-y-3">
                  {projects.map((p) => (
                    <div key={p.id}>
                      <div className="font-bold text-sm text-slate-900">{p.title}</div>
                      {p.subtitle && <div className="text-xs text-slate-500">{p.subtitle}</div>}
                      {p.description && <p className={`${baseSize} text-slate-600 mt-0.5`}>{p.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right 4-column for Education & Skills */}
          <div className="col-span-4 space-y-6">
            {skills && skills.length > 0 && (
              <div>
                <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 border-b-2 pb-1 mb-3" style={{ borderColor: design.primaryColor }}>
                  Skills
                </h2>
                <div className="space-y-3">
                  {skills.map((grp, idx) => (
                    <div key={idx}>
                      <div className="text-xs font-bold text-slate-700 uppercase mb-1">{grp.category}</div>
                      <div className="flex flex-wrap gap-1">
                        {grp.items.map((s, i) => (
                          <span key={i} className="text-xs px-2 py-0.5 bg-slate-100 rounded text-slate-700">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {education && education.length > 0 && (
              <div>
                <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 border-b-2 pb-1 mb-3" style={{ borderColor: design.primaryColor }}>
                  Education
                </h2>
                <div className="space-y-3">
                  {education.map((e) => (
                    <div key={e.id} className="text-xs">
                      <div className="font-bold text-slate-900">{e.degree}</div>
                      <div className="text-slate-600">{e.school}</div>
                      <div className="text-slate-400">{e.startDate} – {e.endDate}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {languages && languages.length > 0 && (
              <div>
                <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 border-b-2 pb-1 mb-3" style={{ borderColor: design.primaryColor }}>
                  Languages
                </h2>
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
    </div>
  );
}
