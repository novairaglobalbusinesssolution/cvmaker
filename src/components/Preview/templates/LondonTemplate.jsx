import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

export default function LondonTemplate({ data, design, minCanvasHeight }) {
  const { profile, experience, education, skills, projects, certifications, languages } = data;
  const baseSize = design.fontSize === 'small' ? 'text-[12px]' : design.fontSize === 'large' ? 'text-[14.5px]' : 'text-[13px]';

  return (
    <div
      className="w-full flex-1 min-h-full p-10 bg-white text-slate-900 border-t-8"
      style={{
        fontFamily: design.fontFamily,
        borderColor: design.primaryColor,
        minHeight: minCanvasHeight ? `${minCanvasHeight}px` : '100%'
      }}
    >
      {/* British Corporate Header */}
      <div className="flex justify-between items-start pb-5 mb-5 border-b border-slate-300 gap-4">
        <div className="flex items-center gap-4">
          {design.showPhoto !== false && profile.showAvatar !== false && profile.avatar && (
            <img
              src={profile.avatar}
              alt="Avatar"
              crossOrigin="anonymous"
              className={`object-cover border-2 shadow-sm ${design.photoShape === 'circle' ? 'rounded-full' : design.photoShape === 'rounded' ? 'rounded-xl' : 'rounded-none'}`}
              style={{ width: `${design.photoSize || 76}px`, height: `${design.photoSize || 76}px`, borderColor: design.primaryColor }}
            />
          )}
          <div>
            <h1 className="text-3xl font-serif font-bold text-slate-900 tracking-tight">
              {profile.firstName} {profile.lastName}
            </h1>
            <p className="text-sm font-semibold tracking-wide text-slate-600 mt-1 uppercase">
              {profile.jobTitle}
            </p>
          </div>
        </div>
        <div className="text-right text-xs text-slate-600 space-y-1">
          {profile.email && <div>{profile.email}</div>}
          {profile.phone && <div>{profile.phone}</div>}
          {profile.location && <div>{profile.location}</div>}
          {profile.website && <div>{profile.website.replace('https://', '')}</div>}
        </div>
      </div>

      {profile.summary && (
        <div className="mb-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-200 pb-1 mb-2">
            Executive Summary
          </h2>
          <p className={`${baseSize} text-slate-700 leading-relaxed text-justify`}>
            {profile.summary}
          </p>
        </div>
      )}

      <div className="space-y-6">
        {experience && experience.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-200 pb-1 mb-3">
              Professional Experience
            </h2>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between font-bold text-sm text-slate-900">
                    <span>{exp.title}</span>
                    <span className="text-xs font-normal text-slate-500">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-600 mb-1">{exp.company} — {exp.location}</div>
                  {exp.description && (
                    <div className={`${baseSize} text-slate-700 whitespace-pre-line leading-relaxed`}>
                      {exp.description}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {education && education.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-200 pb-1 mb-2">
              Education & Qualifications
            </h2>
            <div className="space-y-2 text-xs">
              {education.map((e) => (
                <div key={e.id} className="flex justify-between">
                  <div>
                    <span className="font-bold text-slate-900">{e.degree}</span>
                    <span className="text-slate-600">, {e.school}</span>
                  </div>
                  <span className="text-slate-500">{e.startDate} – {e.endDate}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {skills && skills.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-800 border-b border-slate-200 pb-1 mb-2">
              Core Competencies
            </h2>
            <div className="text-xs text-slate-700 space-y-1">
              {skills.map((grp, i) => (
                <div key={i}>
                  <span className="font-bold text-slate-800">{grp.category}: </span>
                  <span>{grp.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
