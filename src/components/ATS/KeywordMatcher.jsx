import React, { useState, useMemo, useEffect } from 'react';
import { Search, Sparkles, CheckCircle2, AlertTriangle, Target, Lightbulb } from 'lucide-react';
import { getNormalizedSkillGroups } from '../../utils/atsSchema';

// Curated technical, domain, and soft skill dictionary + dynamic noun/phrase extractor
const KNOWN_KEYWORDS = [
  'javascript', 'typescript', 'react', 'next.js', 'nextjs', 'node.js', 'nodejs',
  'python', 'java', 'c++', 'go', 'golang', 'rust', 'sql', 'postgresql', 'mysql',
  'mongodb', 'redis', 'graphql', 'rest', 'rest api', 'docker', 'kubernetes', 'aws',
  'azure', 'gcp', 'terraform', 'ci/cd', 'git', 'github', 'linux', 'html', 'html5',
  'css', 'css3', 'tailwind', 'redux', 'express', 'fastapi', 'django', 'spring',
  'microservices', 'distributed systems', 'system design', 'agile', 'scrum',
  'testing', 'jest', 'cypress', 'playwright', 'unit testing', 'machine learning',
  'deep learning', 'ai', 'llm', 'rag', 'data structures', 'algorithms', 'oop',
  'figma', 'ui/ux', 'accessibility', 'performance optimization', 'firebase',
  'communication', 'problem solving', 'leadership', 'teamwork', 'collaboration',
  'project management', 'analytical', 'debugging', 'code review', 'mentoring'
];

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'have', 'will', 'your',
  'you', 'are', 'our', 'about', 'work', 'team', 'role', 'years', 'experience',
  'ability', 'skills', 'strong', 'knowledge', 'using', 'build', 'building',
  'develop', 'developing', 'software', 'engineer', 'developer', 'required',
  'preferred', 'plus', 'degree', 'computer', 'science', 'related', 'field',
  'such', 'well', 'also', 'must', 'good', 'great', 'high', 'level', 'into',
  'across', 'through', 'their', 'they', 'them', 'what', 'when', 'where', 'which',
  'both', 'each', 'more', 'other', 'some', 'time', 'than', 'very', 'just'
]);

/**
 * Extracts relevant skill and role keywords from a pasted job description.
 */
function extractKeywordsFromJobDescription(jdText) {
  if (!jdText || !jdText.trim()) return [];
  const lower = jdText.toLowerCase();
  const found = new Set();

  // 1. Match canonical multi-word and single-word tech/soft terms
  for (const kw of KNOWN_KEYWORDS) {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(^|[^a-z0-9+#.])${escaped}([^a-z0-9+#.]|$)`, 'i');
    if (regex.test(lower)) {
      found.add(kw);
    }
  }

  // 2. Also capture capitalized acronyms / technologies (e.g., API, SDK, AWS, SQL, ETL)
  const rawTokens = jdText.match(/\b[A-Za-z][A-Za-z0-9.+#/-]{1,22}\b/g) || [];
  const freq = {};
  for (const token of rawTokens) {
    const norm = token.toLowerCase().replace(/[.,;:!?)]+$/, '');
    if (norm.length < 3 || STOP_WORDS.has(norm)) continue;
    // Prefer uppercase acronyms or tokens containing dots/plus/hash
    if (/^[A-Z0-9]{2,8}$/.test(token) || /[.+/#]/.test(token)) {
      found.add(norm);
    } else {
      freq[norm] = (freq[norm] || 0) + 1;
    }
  }

  // Include frequent non-stopword nouns (mentioned >= 2 times)
  Object.entries(freq)
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .forEach(([word]) => found.add(word));

  return Array.from(found).slice(0, 24);
}

/**
 * Job Description Keyword Matcher Component (<KeywordMatcher />)
 * Compares pasted JD keywords against the user's current CV and suggests natural
 * placement locations (Summary, Experience bullets, Skills) without auto-stuffing.
 */
export default function KeywordMatcher({
  data = {},
  jobDescription = '',
  setJobDescription,
  onMatchUpdate
}) {
  const [localJd, setLocalJd] = useState(jobDescription);
  const jdValue = setJobDescription ? jobDescription : localJd;
  const updateJd = setJobDescription || setLocalJd;

  const { hardSkills, softSkills } = useMemo(() => getNormalizedSkillGroups(data), [data]);
  const skillsEmpty = hardSkills.length === 0 && softSkills.length === 0;

  // Build searchable plain-text corpus of the current CV
  const cvCorpus = useMemo(() => {
    const p = data.profile || {};
    const expText = (data.experience || [])
      .map((e) => `${e.title || ''} ${e.company || ''} ${e.description || ''}`)
      .join(' ');
    const eduText = (data.education || [])
      .map((ed) => `${ed.degree || ''} ${ed.specialisation || ''} ${ed.school || ''} ${ed.description || ''}`)
      .join(' ');
    const certText = (data.certifications || [])
      .map((c) => `${c.title || ''} ${c.issuer || ''}`)
      .join(' ');
    const awardText = (data.awards || [])
      .map((a) => (typeof a === 'string' ? a : a?.text || ''))
      .join(' ');

    return [
      p.jobTitle,
      p.summary,
      expText,
      eduText,
      hardSkills.join(' '),
      softSkills.join(' '),
      certText,
      awardText
    ]
      .join(' ')
      .toLowerCase();
  }, [data, hardSkills, softSkills]);

  const analysis = useMemo(() => {
    const extracted = extractKeywordsFromJobDescription(jdValue);
    if (extracted.length === 0) {
      return { extracted: [], matched: [], missing: [], percentage: null };
    }

    const matched = [];
    const missing = [];

    for (const kw of extracted) {
      const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(^|[^a-z0-9+#.])${escaped}([^a-z0-9+#.]|$)`, 'i');
      if (regex.test(cvCorpus)) {
        matched.push(kw);
      } else {
        missing.push(kw);
      }
    }

    const percentage = Math.round((matched.length / extracted.length) * 100);
    return { extracted, matched, missing, percentage };
  }, [jdValue, cvCorpus]);

  useEffect(() => {
    if (onMatchUpdate) {
      onMatchUpdate({
        hasJobDescription: Boolean(jdValue.trim()),
        extractedCount: analysis.extracted.length,
        matchedCount: analysis.matched.length,
        percentage: analysis.percentage,
        missing: analysis.missing
      });
    }
  }, [analysis, jdValue, onMatchUpdate]);

  const suggestPlacement = (kw) => {
    const isSoft = ['communication', 'problem solving', 'leadership', 'teamwork', 'collaboration', 'mentoring', 'agile', 'time management'].includes(kw);
    if (isSoft) {
      return `Add "${kw}" under Soft Skills or demonstrate it inside an Experience action bullet.`;
    }
    if (kw.includes('management') || kw.includes('architecture') || kw.includes('optimization')) {
      return `Weave "${kw}" into your Summary / Objective or quantify how you applied it in Experience bullets.`;
    }
    return `List "${kw}" in Hard Skills and mention a project/result using it in Experience bullets.`;
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <Target className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900">Job Description Keyword Matcher</h4>
            <p className="text-[11px] text-slate-500">Customize your resume for every job description.</p>
          </div>
        </div>
        {analysis.percentage !== null && (
          <span
            className={`text-xs font-black px-2.5 py-1 rounded-full ${
              analysis.percentage >= 70
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : analysis.percentage >= 40
                ? 'bg-amber-50 text-amber-800 border border-amber-200'
                : 'bg-rose-50 text-rose-700 border border-rose-200'
            }`}
          >
            {analysis.percentage}% Match
          </span>
        )}
      </div>

      {/* Mandatory Warning: Empty Skills or Zero Keywords Matched */}
      {(skillsEmpty || (analysis.extracted.length > 0 && analysis.matched.length === 0)) && (
        <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <span>
            {skillsEmpty
              ? 'Warning: Your Skills section is empty. ATS systems rank candidates primarily on Hard & Soft skill keywords.'
              : 'Warning: 0 keywords from this job description match your CV yet. Incorporate relevant keywords naturally below.'}
          </span>
        </div>
      )}

      <div>
        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
          Paste Target Job Description:
        </label>
        <textarea
          rows={4}
          value={jdValue}
          onChange={(e) => updateJd(e.target.value)}
          placeholder="Paste the job posting requirements here (e.g. 'Seeking a Software Engineer with React, TypeScript, Node.js, PostgreSQL, REST APIs, unit testing, and strong communication skills')..."
          className="w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
        />
      </div>

      {analysis.extracted.length > 0 && (
        <div className="space-y-2.5 pt-1">
          {/* Matched Keywords */}
          {analysis.matched.length > 0 && (
            <div>
              <div className="text-[11px] font-bold text-emerald-700 flex items-center gap-1 mb-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Matched in Your CV ({analysis.matched.length}/{analysis.extracted.length})
              </div>
              <div className="flex flex-wrap gap-1">
                {analysis.matched.map((kw) => (
                  <span
                    key={kw}
                    className="text-[10.5px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Missing Keywords + Natural Placement Suggestions */}
          {analysis.missing.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-rose-700 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                Missing Keywords ({analysis.missing.length})
              </div>
              <div className="flex flex-wrap gap-1">
                {analysis.missing.map((kw) => (
                  <span
                    key={kw}
                    className="text-[10.5px] px-2 py-0.5 rounded bg-rose-50 text-rose-800 border border-rose-200 font-medium"
                  >
                    {kw}
                  </span>
                ))}
              </div>

              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5 mt-2">
                <div className="text-[11px] font-bold text-slate-800 flex items-center gap-1">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                  Where to Add Missing Keywords Naturally (No Auto-Stuffing):
                </div>
                <ul className="space-y-1 text-[11px] text-slate-600 list-disc pl-4">
                  {analysis.missing.slice(0, 5).map((kw) => (
                    <li key={kw}>{suggestPlacement(kw)}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
