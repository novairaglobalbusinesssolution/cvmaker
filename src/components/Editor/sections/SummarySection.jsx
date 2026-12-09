import React from 'react';
import { FileText, ChevronUp, ChevronDown } from 'lucide-react';
import { SUMMARY_PLACEHOLDER } from '../../../utils/atsSchema';

/**
 * 2. <SummarySection />
 * Summary / Objective section (2–3 lines, 250–350 recommended characters with live counter
 * and role/skills/career-goal writing guidance).
 */
export default function SummarySection({ summary = '', onChange, isOpen, onToggle }) {
  const charCount = (summary || '').trim().length;
  const isOptimal = charCount >= 250 && charCount <= 350;
  const isTooLong = charCount > 350;

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden transition-all">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-slate-50/80 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-700 flex items-center justify-center font-bold">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-sm">2. Summary / Objective</h3>
            <p className="text-xs text-slate-500">
              {charCount} characters • Recommended: 250–350 chars (2–3 lines)
            </p>
          </div>
        </div>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-slate-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-slate-400" />
        )}
      </button>

      {isOpen && (
        <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-2.5">
          {/* Guidance box */}
          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1">
            <div className="font-bold text-slate-800">Include these 3 points in 2–3 concise lines:</div>
            <ul className="list-disc pl-4 space-y-0.5">
              <li>Who you are (role / background)</li>
              <li>Your key skills and how they are valuable to the organization</li>
              <li>Your career goal</li>
            </ul>
          </div>

          <div className="flex items-center justify-between text-[11px]">
            <label className="font-semibold text-slate-700">Summary / Objective</label>
            <span
              className={`font-bold px-2 py-0.5 rounded-full ${
                isOptimal
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : isTooLong
                  ? 'bg-amber-50 text-amber-800 border border-amber-200'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {charCount} / 250–350 chars {isOptimal ? '✓ Optimal' : isTooLong ? '(Keep to 2–3 lines)' : ''}
            </span>
          </div>

          <textarea
            rows={4}
            value={summary}
            onChange={(e) => onChange(e.target.value)}
            placeholder={SUMMARY_PLACEHOLDER}
            className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white leading-relaxed"
          />
        </div>
      )}
    </div>
  );
}
