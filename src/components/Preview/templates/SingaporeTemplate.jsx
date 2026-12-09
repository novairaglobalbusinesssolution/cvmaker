import React from 'react';
import { Mail, Phone, MapPin, Globe, CheckCircle2, Award, Briefcase, GraduationCap, ExternalLink } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../../icons/SocialIcons';

export default function SingaporeTemplate({ data, design, minCanvasHeight }) {
  const { profile, experience, education, skills, projects, certifications, languages, customSections } = data;

  const baseSize = design.fontSize === 'small' ? 'text-[11.5px]' : design.fontSize === 'large' ? 'text-[13.5px]' : 'text-[12.5px]';
  const headingClass = 'text-xs font-black uppercase tracking-wider flex items-center gap-2 pb-1.5 mb-2.5 border-b-2';
  const avatarBorderRadius = design.photoShape === 'circle' ? 'rounded-full' : design.photoShape === 'rounded' ? 'rounded-xl' : 'rounded-none';

  return (
    <div
      className="w-full flex-1 min-h-full p-8 bg-white text-slate-800"
      style={{
        fontFamily: design.fontFamily || 'Inter',
        minHeight: minCanvasHeight ? `${minCanvasHeight}px` : '100%'
      }}
    >
      {/* Singapore High-Impact Header Card */}
      <div 
        className="rounded-2xl p-6 text-white mb-6 relative overflow-hidden shadow-sm"
        style={{ backgroundColor: design.primaryColor || '#0f172a' }}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-4">
            {design.showPhoto !== false && profile.showAvatar !== false && profile.avatar && (
              <img
                src={profile.avatar}
                alt="Avatar"
                crossOrigin="anonymous"
                className={`object-cover border-2 border-white/80 shadow-md ${avatarBorderRadius}`}
                style={{ width: `${design.photoSize || 76}px`, height: `${design.photoSize || 76}px` }}
              />
            )}
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-bold uppercase tracking-widest mb-1.5 backdrop-blur-xs">
                Verified Candidate • Google / FAANG Ready
              </span>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
                {profile.firstName || 'First'} {profile.lastName || 'Last'}
              </h1>
              <p className="text-xs font-semibold text-white/90 mt-0.5 tracking-wide">
                {profile.jobTitle || 'Your Professional Title'}
              </p>
            </div>
          </div>

          {/* Quick Contact Badge Grid */}
          <div className="flex flex-wrap sm:flex-col gap-1.5 text-[11px] text-white/90 sm:text-right font-medium">
            {profile.email && (
              <span className="flex items-center gap-1 sm:justify-end">
                <Mail className="w-3 h-3 opacity-80" /> {profile.email}
              </span>
            )}
            {profile.phone && (
              <span className="flex items-center gap-1 sm:justify-end">
                <Phone className="w-3 h-3 opacity-80" /> {profile.phone}
              </span>
            )}
            {profile.location && (
              <span className="flex items-center gap-1 sm:justify-end">
                <MapPin className="w-3 h-3 opacity-80" /> {profile.location}
              </span>
            )}
            {profile.linkedin && (
              <span className="flex items-center gap-1 sm:justify-end">
                <LinkedinIcon className="w-3 h-3 opacity-80" /> {profile.linkedin}
              </span>
            )}
            {profile.github && (
              <span className="flex items-center gap-1 sm:justify-end">
                <GithubIcon className="w-3 h-3 opacity-80" /> {profile.github}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Summary Card */}
      {profile.summary && (
        <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200/90 text-slate-700 leading-relaxed text-xs">
          <span className="font-bold text-slate-900 block mb-1 uppercase tracking-wider text-[10px]" style={{ color: design.primaryColor }}>
            Executive Summary
          </span>
          <p className={baseSize}>{profile.summary}</p>
        </div>
      )}

      {/* Main 2-Column Content */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left Column (8 cols): Experience & Projects */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          {/* Work Experience */}
          {experience && experience.length > 0 && (
            <div>
              <h2 className={headingClass} style={{ color: design.primaryColor, borderColor: `${design.primaryColor}30` }}>
                <Briefcase className="w-3.5 h-3.5" />
                Work Experience
              </h2>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp.id || Math.random()} className="relative pl-3.5 border-l-2" style={{ borderColor: `${design.primaryColor}50` }}>
                    <div className="flex justify-between items-baseline flex-wrap gap-1">
                      <h3 className="font-bold text-slate-900 text-xs sm:text-sm">{exp.title}</h3>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                      </span>
                    </div>
                    <div className="text-[11px] font-semibold text-slate-600 mb-1.5">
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

          {/* Key Projects */}
          {projects && projects.length > 0 && (
            <div>
              <h2 className={headingClass} style={{ color: design.primaryColor, borderColor: `${design.primaryColor}30` }}>
                Key Technical Projects
              </h2>
              <div className="space-y-3">
                {projects.map((proj) => (
                  <div key={proj.id || Math.random()} className="p-3 rounded-lg border border-slate-200/80 bg-white shadow-2xs">
                    <div className="flex justify-between items-baseline font-bold text-xs text-slate-900">
                      <span>{proj.title || proj.name}</span>
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noreferrer" className="text-[10px] text-blue-600 hover:underline flex items-center gap-1">
                          View Project <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                    {proj.subtitle && (
                      <div className="text-[11px] font-medium text-slate-500 mt-0.5">{proj.subtitle}</div>
                    )}
                    {proj.description && (
                      <p className={`${baseSize} text-slate-600 mt-1 leading-relaxed`}>
                        {proj.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column (4 cols): Skills, Education, Certifications */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          {/* Skills Grid */}
          {skills && skills.length > 0 && (
            <div>
              <h2 className={headingClass} style={{ color: design.primaryColor, borderColor: `${design.primaryColor}30` }}>
                Skills & Tech Stack
              </h2>
              <div className="space-y-3">
                {skills.map((skillGroup, idx) => {
                  if (skillGroup.items) {
                    return (
                      <div key={idx}>
                        <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                          {skillGroup.category}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {skillGroup.items.map((item, sIdx) => (
                            <span
                              key={sIdx}
                              className="text-[11px] font-bold px-2.5 py-0.5 rounded-md border"
                              style={{
                                backgroundColor: `${design.primaryColor}0d`,
                                borderColor: `${design.primaryColor}25`,
                                color: design.primaryColor
                              }}
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  }
                  return (
                    <span
                      key={idx}
                      className="text-[11px] font-bold px-2.5 py-0.5 rounded-md border mr-1 mb-1 inline-block"
                      style={{
                        backgroundColor: `${design.primaryColor}0d`,
                        borderColor: `${design.primaryColor}25`,
                        color: design.primaryColor
                      }}
                    >
                      {typeof skillGroup === 'string' ? skillGroup : skillGroup.name}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* Education */}
          {education && education.length > 0 && (
            <div>
              <h2 className={headingClass} style={{ color: design.primaryColor, borderColor: `${design.primaryColor}30` }}>
                <GraduationCap className="w-3.5 h-3.5" />
                Education
              </h2>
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

          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <div>
              <h2 className={headingClass} style={{ color: design.primaryColor, borderColor: `${design.primaryColor}30` }}>
                <Award className="w-3.5 h-3.5" />
                Certifications
              </h2>
              <div className="space-y-2">
                {certifications.map((cert) => (
                  <div key={cert.id || Math.random()} className="text-xs flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-bold text-slate-800">{cert.title || cert.name}</div>
                      <div className="text-[10px] text-slate-500">{cert.issuer} {cert.date ? `• ${cert.date}` : ''}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {languages && languages.length > 0 && (
            <div>
              <h2 className={headingClass} style={{ color: design.primaryColor, borderColor: `${design.primaryColor}30` }}>
                Languages
              </h2>
              <div className="space-y-1.5 text-xs">
                {languages.map((lang) => (
                  <div key={lang.id || Math.random()} className="flex justify-between items-center text-slate-700">
                    <span className="font-semibold">{lang.language || lang.name}</span>
                    <span className="text-[11px] text-slate-500">{lang.proficiency || lang.level}</span>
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
