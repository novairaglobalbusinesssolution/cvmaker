import React, { useState } from 'react';
import { Mail, Download, Sparkles, Building, Calendar, MapPin, User, FileText, Loader2 } from 'lucide-react';
import { exportResumeToPdf } from '../../utils/pdfExport';

export default function CoverLetterView({ resumeProfile, design }) {
  const [isExporting, setIsExporting] = useState(false);
  const [recipient, setRecipient] = useState({
    hiringManager: "Hiring Team",
    company: "Acme Corp",
    role: "Senior Full Stack Engineer",
    address: "San Francisco, CA",
    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  });

  const [body, setBody] = useState(
    `Dear ${recipient.hiringManager},\n\nI am writing to express my enthusiastic interest in the ${recipient.role} position at ${recipient.company}. With over 7 years of hands-on experience architecting high-scale distributed systems and user-centric web applications, I have consistently driven technical innovation and measurable business outcomes.\n\nThroughout my career, I have spearheaded microservices transformations, optimized database latency by over 38%, and scaled platforms serving millions of monthly active users. What excites me most about ${recipient.company} is your commitment to engineering excellence and user delight. I am confident that my deep expertise in cloud architectures, modern web frameworks, and collaborative team leadership will enable me to make an immediate, lasting impact on your product roadmap.\n\nThank you for your time and consideration. I welcome the opportunity to discuss how my background aligns with your vision.\n\nSincerely,\n${resumeProfile.firstName || 'Alex'} ${resumeProfile.lastName || 'Morgan'}`
  );

  const handleDownloadPdf = async () => {
    setIsExporting(true);
    const fileName = `DeepGya_Cover_Letter_${(resumeProfile.firstName || 'Candidate')}.pdf`;
    await exportResumeToPdf('resume-print-area', fileName);
    setIsExporting(false);
  };

  return (
    <div className="h-full flex flex-col md:flex-row overflow-hidden bg-slate-100">
      {/* Left Settings Panel */}
      <div className="w-full md:w-96 bg-white border-r border-slate-200 p-5 overflow-y-auto space-y-4 flex-shrink-0">
        <div className="flex items-center gap-2 mb-2">
          <FileText className="w-4 h-4 text-blue-600" />
          <h2 className="text-sm font-bold text-slate-800">Cover Letter Details</h2>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Company Name</label>
          <input
            type="text"
            value={recipient.company}
            onChange={(e) => setRecipient(prev => ({ ...prev, company: e.target.value }))}
            className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Target Job Role</label>
          <input
            type="text"
            value={recipient.role}
            onChange={(e) => setRecipient(prev => ({ ...prev, role: e.target.value }))}
            className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Hiring Manager / Team</label>
          <input
            type="text"
            value={recipient.hiringManager}
            onChange={(e) => setRecipient(prev => ({ ...prev, hiringManager: e.target.value }))}
            className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Letter Body</label>
          <textarea
            rows={12}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 bg-white font-sans leading-relaxed"
          />
        </div>

        <button
          onClick={handleDownloadPdf}
          disabled={isExporting}
          className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition disabled:opacity-70"
        >
          {isExporting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Downloading PDF...</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>Download Cover Letter PDF</span>
            </>
          )}
        </button>
      </div>

      {/* Right Live Preview Canvas */}
      <div className="flex-1 overflow-auto p-6 md:p-10 flex justify-center items-start">
        <div id="resume-print-area" className="a4-page p-12 bg-white text-slate-800 shadow-lg text-xs leading-relaxed space-y-6">
          {/* Header */}
          <div className="border-b pb-4 flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                {resumeProfile.firstName} {resumeProfile.lastName}
              </h1>
              <p className="font-semibold text-blue-600 text-xs mt-0.5">{resumeProfile.jobTitle}</p>
            </div>
            <div className="text-right text-[11px] text-slate-500 space-y-0.5">
              {resumeProfile.email && <div>{resumeProfile.email}</div>}
              {resumeProfile.phone && <div>{resumeProfile.phone}</div>}
              {resumeProfile.location && <div>{resumeProfile.location}</div>}
            </div>
          </div>

          {/* Date & Recipient */}
          <div className="text-xs text-slate-600 space-y-1">
            <div>{recipient.date}</div>
            <div className="font-bold text-slate-900 mt-3">{recipient.hiringManager}</div>
            <div>{recipient.company}</div>
            <div>{recipient.address}</div>
          </div>

          {/* Body Content */}
          <div className="text-xs text-slate-700 leading-relaxed whitespace-pre-line text-justify pt-2">
            {body}
          </div>
        </div>
      </div>
    </div>
  );
}
