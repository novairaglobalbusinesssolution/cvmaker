import React from 'react';
import { Mail, Phone, MapPin, Globe, ExternalLink, Calendar } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../../icons/SocialIcons';

export default function ZurichTemplate({ data, design, minCanvasHeight }) {
  const { profile, experience, education, skills, projects, certifications, languages, customSections } = data;

  // Margin mapping
  const marginClass = design.pageMargin === 'compact' ? 'p-6' : design.pageMargin === 'spacious' ? 'p-12' : 'p-8';
  // Spacing mapping
  const sectionGap = design.sectionSpacing === 'tight' ? 'space-y-4' : design.sectionSpacing === 'relaxed' ? 'space-y-8' : 'space-y-6';
  const itemGap = design.itemSpacing === 'compact' ? 'space-y-2' : design.itemSpacing === 'roomy' ? 'space-y-4' : 'space-y-3';

  // Font size mapping
  const baseSize = design.fontSize === 'small' ? 'text-[12px]' : design.fontSize === 'large' ? 'text-[14.5px]' : 'text-[13px]';
  const headingClass = design.headingSize === 'compact' ? 'text-base font-bold' : design.headingSize === 'bold' ? 'text-xl font-extrabold' : 'text-lg font-bold';

  const avatarBorderRadius = design.photoShape === 'circle' ? 'rounded-full' : design.photoShape === 'rounded' ? 'rounded-xl' : 'rounded-none';

  return (
    <div
      className={`w-full flex-1 min-h-full ${marginClass} text-slate-800 bg-white`}
      style={{
        fontFamily: design.fontFamily,
        minHeight: minCanvasHeight ? `${minCanvasHeight}px` : '100%'
      }}
    >
      {/* Header Section */}
      <div className="border-b border-slate-200 pb-5 mb-6 flex items-start justify-between gap-6">
        <div className="flex-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-1" style={{ color: design.headerColor }}>
            {profile.firstName || 'First'} {profile.lastName || 'Last'}
          </h1>
          <p className="text-base font-semibold mb-3 tracking-wide" style={{ color: design.primaryColor }}>
            {profile.jobTitle || 'Your Professional Title'}
          </p>
          {profile.summary && (
            <p className={`${baseSize} text-slate-600 leading-relaxed max-w-2xl text-justify`}>
              {profile.summary}
            </p>
          )}

          {/* Contact Details Grid */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 mt-3 text-xs text-slate-600">
            {profile.email && (
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <a href={`mailto:${profile.email}`} className="hover:underline">{profile.email}</a>
              </span>
            )}
            {profile.phone && (
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>{profile.phone}</span>
              </span>
            )}
            {profile.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{profile.location}</span>
              </span>
            )}
            {profile.website && (
              <span className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-slate-400" />
                <a href={profile.website} target="_blank" rel="noreferrer" className="hover:underline">{profile.website.replace('https://', '')}</a>
              </span>
            )}
            {profile.linkedin && (
              <span className="flex items-center gap-1.5">
                <LinkedinIcon className="w-3.5 h-3.5 text-slate-400" />
                <span>{profile.linkedin}</span>
              </span>
            )}
            {profile.github && (
              <span className="flex items-center gap-1.5">
                <GithubIcon className="w-3.5 h-3.5 text-slate-400" />
                <span>{profile.github}</span>
              </span>
            )}
          </div>
        </div>

        {/* Avatar */}
        {design.showPhoto !== false && profile.showAvatar !== false && profile.avatar && (
          <div className="flex-shrink-0">
            <img
              src={profile.avatar}
              alt={`${profile.firstName} ${profile.lastName}`}
              crossOrigin="anonymous"
              className={`object-cover border-2 shadow-sm ${avatarBorderRadius}`}
              style={{ width: `${design.photoSize || 76}px`, height: `${design.photoSize || 76}px`, borderColor: design.primaryColor }}
            />
          </div>
        )}
      </div>

      {/* Main Two-Column Body */}
      <div className="grid grid-cols-12 gap-7">
        {/* Left Column (Work Experience & Projects) */}
        <div className={`col-span-8 ${sectionGap}`}>
          {/* Experience */}
          {experience && experience.length > 0 && (
            <div>
              <div className="flex items-center gap-2 pb-1.5 border-b border-slate-200 mb-3.5">
                <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: design.primaryColor }}></div>
                <h2 className={`${headingClass} tracking-tight uppercase text-slate-900`}>
                  Professional Experience
                </h2>
              </div>
              <div className={itemGap}>
                {experience.map((exp) => (
                  <div key={exp.id} className="relative pl-3.5 border-l-2 border-slate-200">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-bold text-slate-900 text-sm">
                        {exp.title}
                      </h3>
                      <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
                        {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                      </span>
                    </div>
                    <div className="text-xs font-semibold mb-1.5" style={{ color: design.primaryColor }}>
                      {exp.company} {exp.location && `• ${exp.location}`}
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

          {/* Projects */}
          {projects && projects.length > 0 && (
            <div>
              <div className="flex items-center gap-2 pb-1.5 border-b border-slate-200 mb-3.5">
                <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: design.primaryColor }}></div>
                <h2 className={`${headingClass} tracking-tight uppercase text-slate-900`}>
                  Key Projects
                </h2>
              </div>
              <div className={itemGap}>
                {projects.map((proj) => (
                  <div key={proj.id} className="pl-3.5 border-l-2 border-slate-200">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 text-sm">{proj.title}</span>
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noreferrer" className="text-xs flex items-center gap-1 hover:underline" style={{ color: design.primaryColor }}>
                          View <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    {proj.subtitle && (
                      <div className="text-xs font-medium text-slate-500 mb-1">{proj.subtitle}</div>
                    )}
                    {proj.description && (
                      <p className={`${baseSize} text-slate-600 leading-relaxed`}>{proj.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Custom Sections */}
          {customSections && customSections.map((sec) => (
            <div key={sec.id}>
              <div className="flex items-center gap-2 pb-1.5 border-b border-slate-200 mb-3.5">
                <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: design.primaryColor }}></div>
                <h2 className={`${headingClass} tracking-tight uppercase text-slate-900`}>
                  {sec.sectionTitle}
                </h2>
              </div>
              <div className={itemGap}>
                {sec.items.map((it, idx) => (
                  <div key={idx} className="pl-3.5 border-l-2 border-slate-200">
                    <div className="flex items-baseline justify-between">
                      <span className="font-bold text-slate-900 text-sm">{it.title}</span>
                      {it.date && <span className="text-xs text-slate-500">{it.date}</span>}
                    </div>
                    {it.subtitle && <p className={`${baseSize} text-slate-600`}>{it.subtitle}</p>}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Right Column (Skills, Education, Certifications, Languages) */}
        <div className={`col-span-4 ${sectionGap}`}>
          {/* Skills */}
          {skills && skills.length > 0 && (
            <div>
              <div className="flex items-center gap-2 pb-1.5 border-b border-slate-200 mb-3.5">
                <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: design.primaryColor }}></div>
                <h2 className={`${headingClass} tracking-tight uppercase text-slate-900`}>
                  Core Skills
                </h2>
              </div>
              <div className="space-y-3">
                {skills.map((skillGroup, idx) => (
                  <div key={idx}>
                    <div className="text-xs font-bold text-slate-700 mb-1.5 tracking-wider uppercase">
                      {skillGroup.category}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {skillGroup.items.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded text-xs font-medium border"
                          style={{
                            backgroundColor: `${design.primaryColor}12`,
                            borderColor: `${design.primaryColor}30`,
                            color: design.primaryColor
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {education && education.length > 0 && (
            <div>
              <div className="flex items-center gap-2 pb-1.5 border-b border-slate-200 mb-3.5">
                <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: design.primaryColor }}></div>
                <h2 className={`${headingClass} tracking-tight uppercase text-slate-900`}>
                  Education
                </h2>
              </div>
              <div className={itemGap}>
                {education.map((edu) => (
                  <div key={edu.id} className="text-xs">
                    <div className="font-bold text-slate-900 text-sm">{edu.degree}</div>
                    <div className="font-medium text-slate-600">{edu.school}</div>
                    <div className="text-slate-500 mt-0.5">
                      {edu.startDate} — {edu.endDate} {edu.gpa && `• GPA: ${edu.gpa}`}
                    </div>
                    {edu.description && (
                      <p className="text-slate-600 mt-1 text-[11.5px] leading-relaxed">{edu.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <div>
              <div className="flex items-center gap-2 pb-1.5 border-b border-slate-200 mb-3.5">
                <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: design.primaryColor }}></div>
                <h2 className={`${headingClass} tracking-tight uppercase text-slate-900`}>
                  Certifications
                </h2>
              </div>
              <div className="space-y-2 text-xs">
                {certifications.map((cert) => (
                  <div key={cert.id} className="border-l-2 pl-2 border-slate-200">
                    <div className="font-bold text-slate-800">{cert.title}</div>
                    <div className="text-slate-500">{cert.issuer} {cert.date && `(${cert.date})`}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {languages && languages.length > 0 && (
            <div>
              <div className="flex items-center gap-2 pb-1.5 border-b border-slate-200 mb-3.5">
                <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: design.primaryColor }}></div>
                <h2 className={`${headingClass} tracking-tight uppercase text-slate-900`}>
                  Languages
                </h2>
              </div>
              <div className="space-y-1.5 text-xs">
                {languages.map((lang) => (
                  <div key={lang.id} className="flex justify-between items-center py-0.5 border-b border-slate-100">
                    <span className="font-medium text-slate-800">{lang.language}</span>
                    <span className="text-slate-500 text-[11px]">{lang.proficiency}</span>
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
