import React from 'react';
import { Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../../icons/SocialIcons';

export default function BerlinTemplate({ data, design, minCanvasHeight }) {
  const { profile, experience, education, skills, projects, certifications, languages, customSections } = data;

  const baseSize = design.fontSize === 'small' ? 'text-[12px]' : design.fontSize === 'large' ? 'text-[14.5px]' : 'text-[13px]';
  const headingClass = design.headingSize === 'compact' ? 'text-sm font-bold' : design.headingSize === 'bold' ? 'text-lg font-bold' : 'text-base font-bold';
  const avatarBorderRadius = design.photoShape === 'circle' ? 'rounded-full' : design.photoShape === 'rounded' ? 'rounded-xl' : 'rounded-none';

  return (
    <div
      className="w-full flex-1 min-h-full grid grid-cols-12 bg-white text-slate-800"
      style={{
        fontFamily: design.fontFamily,
        minHeight: minCanvasHeight ? `${minCanvasHeight}px` : '100%'
      }}
    >
      {/* Left Sidebar (35% width, subtle colored or dark slate background - covers 100% full page height) */}
      <div
        className="col-span-4 p-6 border-r border-slate-200 flex flex-col gap-6 text-slate-700 h-full self-stretch"
        style={{ backgroundColor: `${design.primaryColor}0d` }}
      >
        {/* Photo & Identity */}
        <div className="text-center">
          {design.showPhoto !== false && profile.showAvatar !== false && profile.avatar && (
            <div className="flex justify-center mb-4">
              <img
                src={profile.avatar}
                alt={`${profile.firstName} ${profile.lastName}`}
                crossOrigin="anonymous"
                className={`object-cover border-2 shadow-sm ${avatarBorderRadius}`}
                style={{ width: `${design.photoSize || 84}px`, height: `${design.photoSize || 84}px`, borderColor: design.primaryColor }}
              />
            </div>
          )}
          <h2 className="text-xl font-black tracking-tight text-slate-900">
            {profile.firstName} {profile.lastName}
          </h2>
          <p className="text-xs font-semibold mt-1" style={{ color: design.primaryColor }}>
            {profile.jobTitle}
          </p>
        </div>

        {/* Contact Info */}
        <div className="space-y-2.5 text-xs border-t border-slate-200/80 pt-4">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-2">
            Contact
          </div>
          {profile.email && (
            <div className="flex items-center gap-2 text-slate-700">
              <Mail className="w-3.5 h-3.5 flex-shrink-0" style={{ color: design.primaryColor }} />
              <span className="truncate">{profile.email}</span>
            </div>
          )}
          {profile.phone && (
            <div className="flex items-center gap-2 text-slate-700">
              <Phone className="w-3.5 h-3.5 flex-shrink-0" style={{ color: design.primaryColor }} />
              <span>{profile.phone}</span>
            </div>
          )}
          {profile.location && (
            <div className="flex items-center gap-2 text-slate-700">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" style={{ color: design.primaryColor }} />
              <span>{profile.location}</span>
            </div>
          )}
          {profile.website && (
            <div className="flex items-center gap-2 text-slate-700">
              <Globe className="w-3.5 h-3.5 flex-shrink-0" style={{ color: design.primaryColor }} />
              <span className="truncate">{profile.website.replace('https://', '')}</span>
            </div>
          )}
          {profile.linkedin && (
            <div className="flex items-center gap-2 text-slate-700">
              <LinkedinIcon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: design.primaryColor }} />
              <span className="truncate">{profile.linkedin}</span>
            </div>
          )}
          {profile.github && (
            <div className="flex items-center gap-2 text-slate-700">
              <GithubIcon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: design.primaryColor }} />
              <span className="truncate">{profile.github}</span>
            </div>
          )}
        </div>

        {/* Skills in Sidebar */}
        {skills && skills.length > 0 && (
          <div className="space-y-3 border-t border-slate-200/80 pt-4">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
              Skills & Expertise
            </div>
            {skills.map((grp, idx) => (
              <div key={idx}>
                <div className="text-[11px] font-bold text-slate-600 uppercase mb-1">
                  {grp.category}
                </div>
                <div className="flex flex-wrap gap-1">
                  {grp.items.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-white text-slate-800 border border-slate-200 shadow-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Languages in Sidebar */}
        {languages && languages.length > 0 && (
          <div className="space-y-2 border-t border-slate-200/80 pt-4">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
              Languages
            </div>
            {languages.map((l) => (
              <div key={l.id} className="text-xs flex justify-between">
                <span className="font-medium text-slate-800">{l.language}</span>
                <span className="text-slate-500 text-[11px]">{l.proficiency}</span>
              </div>
            ))}
          </div>
        )}

        {/* Certifications in Sidebar */}
        {certifications && certifications.length > 0 && (
          <div className="space-y-2 border-t border-slate-200/80 pt-4">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
              Certifications
            </div>
            {certifications.map((c) => (
              <div key={c.id} className="text-xs">
                <div className="font-semibold text-slate-800">{c.title}</div>
                <div className="text-slate-500 text-[11px]">{c.issuer}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right Content Area (65% width) */}
      <div className="col-span-8 p-8 space-y-6 h-full self-stretch">
        {/* Executive Summary */}
        {profile.summary && (
          <div>
            <h3 className={`${headingClass} uppercase tracking-wider pb-1 mb-2 border-b-2`} style={{ borderColor: design.primaryColor, color: design.primaryColor }}>
              Professional Profile
            </h3>
            <p className={`${baseSize} text-slate-600 leading-relaxed text-justify`}>
              {profile.summary}
            </p>
          </div>
        )}

        {/* Experience */}
        {experience && experience.length > 0 && (
          <div>
            <h3 className={`${headingClass} uppercase tracking-wider pb-1 mb-3.5 border-b-2`} style={{ borderColor: design.primaryColor, color: design.primaryColor }}>
              Work Experience
            </h3>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-baseline justify-between">
                    <span className="font-bold text-slate-900 text-sm">{exp.title}</span>
                    <span className="text-xs font-medium text-slate-500">
                      {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-slate-700 mb-1">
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

        {/* Education */}
        {education && education.length > 0 && (
          <div>
            <h3 className={`${headingClass} uppercase tracking-wider pb-1 mb-3 border-b-2`} style={{ borderColor: design.primaryColor, color: design.primaryColor }}>
              Education
            </h3>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex items-baseline justify-between">
                    <span className="font-bold text-slate-900 text-sm">{edu.degree}</span>
                    <span className="text-xs text-slate-500">{edu.startDate} — {edu.endDate}</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-600">{edu.school} {edu.gpa && `• GPA: ${edu.gpa}`}</div>
                  {edu.description && (
                    <p className={`${baseSize} text-slate-600 mt-1`}>{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects && projects.length > 0 && (
          <div>
            <h3 className={`${headingClass} uppercase tracking-wider pb-1 mb-3 border-b-2`} style={{ borderColor: design.primaryColor, color: design.primaryColor }}>
              Projects
            </h3>
            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">{proj.title}</span>
                    {proj.link && (
                      <a href={proj.link} target="_blank" rel="noreferrer" className="text-xs flex items-center gap-1 hover:underline text-blue-600">
                        View Project <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                  {proj.subtitle && <div className="text-xs text-slate-500 mb-1">{proj.subtitle}</div>}
                  {proj.description && <p className={`${baseSize} text-slate-600`}>{proj.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Custom Sections */}
        {customSections && customSections.map((sec) => (
          <div key={sec.id}>
            <h3 className={`${headingClass} uppercase tracking-wider pb-1 mb-3 border-b-2`} style={{ borderColor: design.primaryColor, color: design.primaryColor }}>
              {sec.sectionTitle}
            </h3>
            <div className="space-y-2">
              {sec.items.map((it, idx) => (
                <div key={idx}>
                  <div className="flex justify-between font-bold text-sm text-slate-900">
                    <span>{it.title}</span>
                    {it.date && <span className="text-xs text-slate-500 font-normal">{it.date}</span>}
                  </div>
                  {it.subtitle && <p className={`${baseSize} text-slate-600`}>{it.subtitle}</p>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
