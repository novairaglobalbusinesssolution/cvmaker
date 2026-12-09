import React from 'react';
import { Terminal, ExternalLink, GitBranch } from 'lucide-react';

export default function SanFranciscoTemplate({ data, design, minCanvasHeight }) {
  const { profile, experience, education, skills, projects, certifications, languages } = data;
  const baseSize = design.fontSize === 'small' ? 'text-[11.5px]' : design.fontSize === 'large' ? 'text-[13.5px]' : 'text-[12.5px]';

  return (
    <div
      className="w-full flex-1 min-h-full p-8 bg-white text-slate-800"
      style={{
        fontFamily: design.fontFamily || "'JetBrains Mono', monospace",
        minHeight: minCanvasHeight ? `${minCanvasHeight}px` : '100%'
      }}
    >
      {/* Tech Header */}
      <div className="border-b-2 border-slate-900 pb-4 mb-4 flex justify-between items-end gap-4">
        <div className="flex items-center gap-4">
          {design.showPhoto !== false && profile.showAvatar !== false && profile.avatar && (
            <img
              src={profile.avatar}
              alt="Avatar"
              crossOrigin="anonymous"
              className={`object-cover border-2 shadow-sm ${design.photoShape === 'circle' ? 'rounded-full' : design.photoShape === 'rounded' ? 'rounded-xl' : 'rounded-none'}`}
              style={{ width: `${design.photoSize || 70}px`, height: `${design.photoSize || 70}px`, borderColor: design.primaryColor || '#0f172a' }}
            />
          )}
          <div>
            <div className="text-xs font-mono text-emerald-600 font-bold mb-1">
              // sys.profile.init()
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              {profile.firstName} {profile.lastName}
            </h1>
            <p className="text-xs font-bold text-slate-700 mt-0.5">{profile.jobTitle}</p>
          </div>
        </div>

        <div className="text-right text-[11px] text-slate-600 space-y-0.5 font-mono">
          {profile.email && <div>{profile.email}</div>}
          {profile.phone && <div>{profile.phone}</div>}
          {profile.location && <div>{profile.location}</div>}
          {profile.github && <div className="text-blue-600 font-bold">{profile.github}</div>}
        </div>
      </div>

      {profile.summary && (
        <div className="text-xs text-slate-600 mb-4 bg-slate-50 p-2.5 rounded border border-slate-200 font-sans leading-relaxed">
          {profile.summary}
        </div>
      )}

      {/* High Density Grid */}
      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-8 space-y-4">
          {experience && experience.length > 0 && (
            <div>
              <div className="text-xs font-black uppercase tracking-wider bg-slate-100 px-2 py-1 mb-2 border-l-2 border-slate-800">
                &gt; Experience
              </div>
              <div className="space-y-3">
                {experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between text-xs font-bold text-slate-900">
                      <span>{exp.title} @ <span style={{ color: design.primaryColor }}>{exp.company}</span></span>
                      <span className="font-mono text-slate-500 font-normal">{exp.startDate} - {exp.current ? 'NOW' : exp.endDate}</span>
                    </div>
                    {exp.description && (
                      <div className={`${baseSize} text-slate-600 whitespace-pre-line leading-relaxed mt-1 font-sans`}>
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
              <div className="text-xs font-black uppercase tracking-wider bg-slate-100 px-2 py-1 mb-2 border-l-2 border-slate-800">
                &gt; Projects
              </div>
              <div className="space-y-2">
                {projects.map((p) => (
                  <div key={p.id} className="text-xs font-sans">
                    <span className="font-bold text-slate-900">{p.title}</span> {p.subtitle && <span className="text-slate-500">[{p.subtitle}]</span>}
                    {p.description && <p className={`${baseSize} text-slate-600 mt-0.5`}>{p.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="col-span-4 space-y-4">
          {skills && skills.length > 0 && (
            <div>
              <div className="text-xs font-black uppercase tracking-wider bg-slate-100 px-2 py-1 mb-2 border-l-2 border-slate-800">
                &gt; Stack & Skills
              </div>
              <div className="space-y-2 text-xs">
                {skills.map((grp, i) => (
                  <div key={i}>
                    <div className="font-bold text-slate-700 text-[11px] mb-1">{grp.category}:</div>
                    <div className="flex flex-wrap gap-1">
                      {grp.items.map((s, idx) => (
                        <span key={idx} className="font-mono text-[10.5px] px-1.5 py-0.5 bg-slate-100 text-slate-800 rounded">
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
              <div className="text-xs font-black uppercase tracking-wider bg-slate-100 px-2 py-1 mb-2 border-l-2 border-slate-800">
                &gt; Education
              </div>
              <div className="space-y-2 text-xs">
                {education.map((e) => (
                  <div key={e.id}>
                    <div className="font-bold text-slate-800">{e.degree}</div>
                    <div className="text-slate-500">{e.school}</div>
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
