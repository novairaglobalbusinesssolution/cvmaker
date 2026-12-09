import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../../icons/SocialIcons';

export default function MilanTemplate({ data, design, minCanvasHeight }) {
  const { profile, experience, education, skills, projects, certifications, languages } = data;

  const baseSize = design.fontSize === 'small' ? 'text-[11.5px]' : design.fontSize === 'large' ? 'text-[13.5px]' : 'text-[12.5px]';
  const avatarBorderRadius = design.photoShape === 'circle' ? 'rounded-full' : design.photoShape === 'rounded' ? 'rounded-xl' : 'rounded-none';

  return (
    <div
      className="w-full flex-1 min-h-full p-10 bg-white text-slate-800"
      style={{
        fontFamily: design.fontFamily || "'Plus Jakarta Sans', sans-serif",
        minHeight: minCanvasHeight ? `${minCanvasHeight}px` : '100%'
      }}
    >
      {/* Milan Minimal Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start pb-6 mb-6 border-b-2 border-slate-900">
        <div className="flex items-center gap-5">
          {design.showPhoto !== false && profile.showAvatar !== false && profile.avatar && (
            <img
              src={profile.avatar}
              alt="Avatar"
              crossOrigin="anonymous"
              className={`object-cover border shadow-sm ${avatarBorderRadius}`}
              style={{ width: `${design.photoSize || 80}px`, height: `${design.photoSize || 80}px`, borderColor: design.primaryColor }}
            />
          )}
          <div>
            <h1 className="text-3xl font-light tracking-tight text-slate-900 uppercase">
              <span className="font-extrabold">{profile.firstName || 'First'}</span> {profile.lastName || 'Last'}
            </h1>
            <p className="text-xs font-bold uppercase tracking-widest mt-1" style={{ color: design.primaryColor }}>
              {profile.jobTitle || 'Your Professional Title'}
            </p>
          </div>
        </div>

        <div className="text-right text-xs text-slate-600 mt-4 sm:mt-0 space-y-0.5">
          {profile.email && <div>{profile.email}</div>}
          {profile.phone && <div>{profile.phone}</div>}
          {profile.location && <div>{profile.location}</div>}
          {profile.linkedin && <div>{profile.linkedin}</div>}
          {profile.github && <div>{profile.github}</div>}
        </div>
      </div>

      {/* Summary */}
      {profile.summary && (
        <div className="grid grid-cols-12 gap-6 pb-6 mb-6 border-b border-slate-200">
          <div className="col-span-3 text-[10px] uppercase font-bold tracking-widest text-slate-400">
            Profile Overview
          </div>
          <div className={`col-span-9 ${baseSize} text-slate-700 leading-relaxed text-justify`}>
            {profile.summary}
          </div>
        </div>
      )}

      {/* Experience Section */}
      {experience && experience.length > 0 && (
        <div className="pb-6 mb-6 border-b border-slate-200">
          <div className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-4">
            Professional Experience
          </div>
          <div className="space-y-5">
            {experience.map((exp) => (
              <div key={exp.id || Math.random()} className="grid grid-cols-12 gap-6">
                <div className="col-span-3 text-xs text-slate-500 font-medium">
                  <div className="font-bold text-slate-800">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</div>
                  <div className="text-[10px] text-slate-400">{exp.location}</div>
                </div>
                <div className="col-span-9">
                  <h3 className="font-bold text-slate-900 text-sm">{exp.title}</h3>
                  <div className="text-xs font-semibold mb-2" style={{ color: design.primaryColor }}>
                    {exp.company}
                  </div>
                  <p className={`${baseSize} text-slate-600 leading-relaxed whitespace-pre-line`}>
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills & Education Grid */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-6">
          <div className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-3">
            Core Competencies
          </div>
          <div className="space-y-2">
            {skills && skills.map((skillGroup, idx) => {
              if (skillGroup.items) {
                return (
                  <div key={idx}>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                      {skillGroup.category}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {skillGroup.items.map((it, i) => (
                        <span key={i} className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-medium">
                          {it}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              }
              return (
                <span key={idx} className="text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-medium mr-1 inline-block">
                  {typeof skillGroup === 'string' ? skillGroup : skillGroup.name}
                </span>
              );
            })}
          </div>
        </div>

        <div className="col-span-6">
          <div className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-3">
            Education & Background
          </div>
          <div className="space-y-3">
            {education && education.map((edu) => (
              <div key={edu.id || Math.random()} className="text-xs">
                <div className="font-bold text-slate-900">{edu.degree}</div>
                <div className="text-slate-600">{edu.school || edu.institution}</div>
                <div className="text-slate-400 text-[10px]">{edu.startDate} – {edu.endDate}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
