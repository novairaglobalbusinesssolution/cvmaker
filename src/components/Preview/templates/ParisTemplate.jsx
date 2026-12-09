import React from 'react';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';

export default function ParisTemplate({ data, design, minCanvasHeight }) {
  const { profile, experience, education, skills, projects, certifications, languages } = data;
  const baseSize = design.fontSize === 'small' ? 'text-[12px]' : design.fontSize === 'large' ? 'text-[14.5px]' : 'text-[13px]';

  return (
    <div
      className="w-full flex-1 min-h-full p-8 bg-white text-slate-800"
      style={{
        fontFamily: design.fontFamily,
        minHeight: minCanvasHeight ? `${minCanvasHeight}px` : '100%'
      }}
    >
      {/* Creative Header */}
      <div className="flex items-center justify-between pb-6 mb-6 border-b-2" style={{ borderColor: `${design.primaryColor}30` }}>
        <div>
          <div className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider mb-2" style={{ backgroundColor: `${design.primaryColor}15`, color: design.primaryColor }}>
            Resume & Portfolio
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {profile.firstName} <span style={{ color: design.primaryColor }}>{profile.lastName}</span>
          </h1>
          <p className="text-sm font-semibold text-slate-600 mt-1">{profile.jobTitle}</p>
        </div>

        {design.showPhoto !== false && profile.showAvatar !== false && profile.avatar && (
          <img
            src={profile.avatar}
            alt="Profile"
            crossOrigin="anonymous"
            className="w-20 h-20 rounded-2xl object-cover ring-4 ring-offset-2"
            style={{ ringColor: design.primaryColor }}
          />
        )}
      </div>

      {/* Contact Pills */}
      <div className="flex flex-wrap gap-2 mb-6 text-xs">
        {profile.email && <span className="px-3 py-1 bg-slate-100 rounded-full text-slate-700">✉️ {profile.email}</span>}
        {profile.phone && <span className="px-3 py-1 bg-slate-100 rounded-full text-slate-700">📞 {profile.phone}</span>}
        {profile.location && <span className="px-3 py-1 bg-slate-100 rounded-full text-slate-700">📍 {profile.location}</span>}
        {profile.website && <span className="px-3 py-1 bg-slate-100 rounded-full text-slate-700">🌐 {profile.website.replace('https://', '')}</span>}
      </div>

      {profile.summary && (
        <div className="p-4 rounded-xl mb-6 text-xs text-slate-600 leading-relaxed border" style={{ backgroundColor: `${design.primaryColor}08`, borderColor: `${design.primaryColor}20` }}>
          {profile.summary}
        </div>
      )}

      {/* 2-Column Creative Split */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8 space-y-6">
          {experience && experience.length > 0 && (
            <div>
              <h2 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: design.primaryColor }}></span>
                Work Experience
              </h2>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp.id} className="relative pl-4 border-l-2" style={{ borderColor: `${design.primaryColor}40` }}>
                    <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-white border-2" style={{ borderColor: design.primaryColor }}></div>
                    <div className="flex justify-between items-baseline font-bold text-slate-900 text-sm">
                      <span>{exp.title}</span>
                      <span className="text-xs text-slate-500 font-normal">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                    </div>
                    <div className="text-xs font-semibold mb-1" style={{ color: design.primaryColor }}>{exp.company}</div>
                    {exp.description && <div className={`${baseSize} text-slate-600 whitespace-pre-line leading-relaxed`}>{exp.description}</div>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {projects && projects.length > 0 && (
            <div>
              <h2 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: design.primaryColor }}></span>
                Featured Work
              </h2>
              <div className="space-y-3">
                {projects.map((p) => (
                  <div key={p.id} className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <div className="font-bold text-sm text-slate-900">{p.title}</div>
                    {p.subtitle && <div className="text-xs text-slate-500">{p.subtitle}</div>}
                    {p.description && <p className={`${baseSize} text-slate-600 mt-1`}>{p.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="col-span-4 space-y-6">
          {skills && skills.length > 0 && (
            <div>
              <h2 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-3">Skills</h2>
              <div className="space-y-3">
                {skills.map((grp, i) => (
                  <div key={i}>
                    <div className="text-[11px] font-bold text-slate-500 uppercase mb-1">{grp.category}</div>
                    <div className="flex flex-wrap gap-1.5">
                      {grp.items.map((s, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded-full text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200">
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
              <h2 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-3">Education</h2>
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
