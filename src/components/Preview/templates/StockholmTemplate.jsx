import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

export default function StockholmTemplate({ data, design, minCanvasHeight }) {
  const { profile, experience, education, skills, projects, certifications, languages } = data;
  const baseSize = design.fontSize === 'small' ? 'text-[12px]' : design.fontSize === 'large' ? 'text-[14.5px]' : 'text-[13px]';

  return (
    <div
      className="w-full flex-1 min-h-full p-10 bg-[#fafaf9] text-stone-800"
      style={{
        fontFamily: design.fontFamily || "'Merriweather', serif",
        minHeight: minCanvasHeight ? `${minCanvasHeight}px` : '100%'
      }}
    >
      {/* Refined Header */}
      <div className="border-b-2 border-stone-300 pb-6 mb-6 text-center">
        {design.showPhoto !== false && profile.showAvatar !== false && profile.avatar && (
          <div className="flex justify-center mb-3">
            <img
              src={profile.avatar}
              alt="Avatar"
              crossOrigin="anonymous"
              className={`object-cover border-2 shadow-sm ${design.photoShape === 'circle' ? 'rounded-full' : design.photoShape === 'rounded' ? 'rounded-xl' : 'rounded-none'}`}
              style={{ width: `${design.photoSize || 80}px`, height: `${design.photoSize || 80}px`, borderColor: design.primaryColor }}
            />
          </div>
        )}
        <h1 className="text-3xl font-normal tracking-wide text-stone-900 mb-1">
          {profile.firstName} {profile.lastName}
        </h1>
        <p className="text-sm italic text-stone-600 mb-3" style={{ color: design.primaryColor }}>
          {profile.jobTitle}
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-xs text-stone-500">
          {profile.email && <span>{profile.email}</span>}
          {profile.phone && <span>• {profile.phone}</span>}
          {profile.location && <span>• {profile.location}</span>}
          {profile.website && <span>• {profile.website.replace('https://', '')}</span>}
        </div>
      </div>

      {/* Summary */}
      {profile.summary && (
        <div className="mb-6 italic text-stone-600 text-center max-w-xl mx-auto leading-relaxed text-sm">
          "{profile.summary}"
        </div>
      )}

      {/* Main Sections */}
      <div className="space-y-6">
        {experience && experience.length > 0 && (
          <div>
            <h2 className="text-xs uppercase tracking-widest font-bold text-stone-500 border-b border-stone-200 pb-1 mb-4">
              Career History
            </h2>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline font-semibold text-stone-900 text-sm">
                    <span>{exp.title} — <span className="font-normal italic text-stone-700">{exp.company}</span></span>
                    <span className="text-xs text-stone-500">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  {exp.description && (
                    <div className={`${baseSize} text-stone-600 whitespace-pre-line leading-relaxed mt-1 pl-2 border-l border-stone-300`}>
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
            <h2 className="text-xs uppercase tracking-widest font-bold text-stone-500 border-b border-stone-200 pb-1 mb-3">
              Academic Background
            </h2>
            <div className="space-y-2 text-xs">
              {education.map((e) => (
                <div key={e.id} className="flex justify-between items-baseline">
                  <div>
                    <span className="font-semibold text-stone-900 text-sm">{e.degree}</span>
                    <span className="text-stone-600">, {e.school}</span>
                  </div>
                  <span className="text-stone-500">{e.startDate} – {e.endDate}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {skills && skills.length > 0 && (
          <div>
            <h2 className="text-xs uppercase tracking-widest font-bold text-stone-500 border-b border-stone-200 pb-1 mb-2">
              Areas of Expertise
            </h2>
            <div className="flex flex-wrap gap-2 text-xs">
              {skills.flatMap(g => g.items).map((item, idx) => (
                <span key={idx} className="px-2.5 py-1 bg-stone-200/60 rounded text-stone-800">
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
