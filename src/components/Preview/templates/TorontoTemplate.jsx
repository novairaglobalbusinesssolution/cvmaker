import React from 'react';
import { Mail, Phone, MapPin, Globe, Award, Briefcase, GraduationCap } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../../icons/SocialIcons';

export default function TorontoTemplate({ data, design, minCanvasHeight }) {
  const { profile, experience, education, skills, projects, certifications, languages } = data;

  const baseSize = design.fontSize === 'small' ? 'text-[11.5px]' : design.fontSize === 'large' ? 'text-[13.5px]' : 'text-[12.5px]';
  const avatarBorderRadius = design.photoShape === 'circle' ? 'rounded-full' : design.photoShape === 'rounded' ? 'rounded-xl' : 'rounded-none';

  return (
    <div
      className="w-full flex-1 min-h-full p-8 bg-slate-50 text-slate-800"
      style={{
        fontFamily: design.fontFamily || 'Inter',
        minHeight: minCanvasHeight ? `${minCanvasHeight}px` : '100%'
      }}
    >
      {/* Top Banner Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs mb-6 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-4 text-center sm:text-left">
          {design.showPhoto !== false && profile.showAvatar !== false && profile.avatar && (
            <img
              src={profile.avatar}
              alt="Avatar"
              crossOrigin="anonymous"
              className={`object-cover border-2 shadow-sm ${avatarBorderRadius}`}
              style={{ width: `${design.photoSize || 80}px`, height: `${design.photoSize || 80}px`, borderColor: design.primaryColor }}
            />
          )}
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {profile.firstName || 'First'} {profile.lastName || 'Last'}
            </h1>
            <p className="text-sm font-bold mt-0.5" style={{ color: design.primaryColor }}>
              {profile.jobTitle || 'Your Professional Title'}
            </p>
          </div>
        </div>

        <div className="text-xs text-slate-600 sm:text-right space-y-1 bg-slate-50 sm:bg-transparent p-3 sm:p-0 rounded-xl w-full sm:w-auto">
          {profile.email && <div>{profile.email}</div>}
          {profile.phone && <div>{profile.phone}</div>}
          {profile.location && <div>{profile.location}</div>}
          {profile.linkedin && <div>{profile.linkedin}</div>}
        </div>
      </div>

      {/* Main Grid: Left Details & Right Timeline */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left Column (4 cols) */}
        <div className="col-span-12 lg:col-span-4 space-y-5">
          {/* Skills Card */}
          {skills && skills.length > 0 && (
            <div className="bg-white rounded-xl p-4 border border-slate-200/90 shadow-2xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3 pb-1 border-b border-slate-100">
                Skills & Technologies
              </h3>
              <div className="space-y-2">
                {skills.map((skillGroup, idx) => {
                  if (skillGroup.items) {
                    return (
                      <div key={idx}>
                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                          {skillGroup.category}
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {skillGroup.items.map((it, i) => (
                            <span key={i} className="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-800">
                              {it}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  }
                  return (
                    <span
                      key={idx}
                      className="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-800 mr-1 inline-block"
                    >
                      {typeof skillGroup === 'string' ? skillGroup : skillGroup.name}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* Education Card */}
          {education && education.length > 0 && (
            <div className="bg-white rounded-xl p-4 border border-slate-200/90 shadow-2xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3 pb-1 border-b border-slate-100 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-slate-500" />
                Education
              </h3>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id || Math.random()} className="text-xs">
                    <div className="font-bold text-slate-900">{edu.degree}</div>
                    <div className="text-slate-600 text-[11px]">{edu.school || edu.institution}</div>
                    <div className="text-slate-400 text-[10px]">{edu.startDate} – {edu.endDate}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications Card */}
          {certifications && certifications.length > 0 && (
            <div className="bg-white rounded-xl p-4 border border-slate-200/90 shadow-2xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3 pb-1 border-b border-slate-100 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-slate-500" />
                Certifications
              </h3>
              <div className="space-y-2 text-xs">
                {certifications.map((cert, i) => (
                  <div key={cert.id || i}>
                    <div className="font-bold text-slate-800">{cert.title || cert.name}</div>
                    <div className="text-[10px] text-slate-500">{cert.issuer}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column (8 cols): Experience & Projects */}
        <div className="col-span-12 lg:col-span-8 space-y-5">
          {/* Summary Card */}
          {profile.summary && (
            <div className="bg-white rounded-xl p-4 border border-slate-200/90 shadow-2xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-2 pb-1 border-b border-slate-100" style={{ color: design.primaryColor }}>
                Professional Bio
              </h3>
              <p className={`${baseSize} text-slate-700 leading-relaxed`}>
                {profile.summary}
              </p>
            </div>
          )}

          {/* Experience Timeline */}
          {experience && experience.length > 0 && (
            <div className="bg-white rounded-xl p-5 border border-slate-200/90 shadow-2xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 pb-1 border-b border-slate-100 flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-slate-500" />
                Experience History
              </h3>
              <div className="space-y-5">
                {experience.map((exp) => (
                  <div key={exp.id || Math.random()} className="relative pl-4 border-l-2 border-slate-200">
                    <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full" style={{ backgroundColor: design.primaryColor }} />
                    <div className="flex justify-between items-baseline flex-wrap">
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{exp.title}</h4>
                      <span className="text-[10px] font-bold text-slate-500">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                    </div>
                    <div className="text-[11px] font-semibold text-slate-600 mb-2">
                      {exp.company} {exp.location ? `• ${exp.location}` : ''}
                    </div>
                    <p className={`${baseSize} text-slate-700 leading-relaxed whitespace-pre-line`}>
                      {exp.description}
                    </p>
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
