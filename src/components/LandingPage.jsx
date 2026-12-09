import React, { useState } from 'react';
import { 
  Sparkles, CheckCircle2, ArrowRight, Download, Palette, 
  ShieldCheck, FileText, Briefcase, Zap, Star, ChevronDown, 
  ChevronUp, Layout, Eye, Cpu, Code, HardHat, Settings, Award
} from 'lucide-react';
import { all100Templates, templateCategories } from '../data/templatesData';
import TemplateRenderer from './Preview/TemplateRenderer';
import { initialResumeData, initialDesignConfig } from '../data/defaultResume';

export default function LandingPage({ onOpenEditor }) {
  const [activeFaq, setActiveFaq] = useState(null);
  const [heroTemplate, setHeroTemplate] = useState('cs-fullstack-pro');
  const [selectedGalleryCat, setSelectedGalleryCat] = useState('computer');

  const engineeringHighlights = [
    {
      icon: Code,
      title: "Computer & Software Engineering",
      count: "25+ Templates",
      desc: "Tailored for Full Stack, DevOps, Cloud Architects, AI/ML researchers, and backend systems engineers with tech-stack chips.",
      color: "border-blue-500/40 bg-blue-500/5 text-blue-400"
    },
    {
      icon: Zap,
      title: "Electrical & Electronics Engineering",
      count: "20+ Templates",
      desc: "Highlighting high-speed PCB layouts (Altium), embedded firmware (STM32/RTOS), power systems, and IEEE compliance.",
      color: "border-amber-500/40 bg-amber-500/5 text-amber-400"
    },
    {
      icon: HardHat,
      title: "Civil & Structural Engineering",
      count: "20+ Templates",
      desc: "Optimized for PE/SE structural design, ETABS/STAAD FEA modeling, Autodesk Revit BIM clash detection, and highway construction.",
      color: "border-emerald-500/40 bg-emerald-500/5 text-emerald-400"
    },
    {
      icon: Settings,
      title: "Mechanical & Industrial Design",
      count: "15+ Templates",
      desc: "Built for SolidWorks 3D CAD, Ansys FEA/CFD thermal simulations, ASME Y14.5 GD&T, and Lean manufacturing.",
      color: "border-purple-500/40 bg-purple-500/5 text-purple-400"
    }
  ];

  const faqs = [
    {
      q: "Why is DeepGya Resume Builder better than conventional CV tools?",
      a: "DeepGya Resume Builder separates content from design completely. You input your accomplishments once, and our real-time layout engine renders it across 100+ specialized engineering and executive templates without breaking margins or creating awkward blank pages."
    },
    {
      q: "Are the engineering templates optimized for Applicant Tracking Systems (ATS)?",
      a: "Yes! Every single template outputs semantic, recruiter-verified text structures with standard section titles recognized by Workday, Greenhouse, Lever, and Taleo."
    },
    {
      q: "Can I download un-watermarked high resolution PDFs for free?",
      a: "Yes! DeepGya Resume Builder provides unrestricted, high-resolution vector A4 PDF exports completely free with zero hidden paywalls or watermarks."
    },
    {
      q: "Does it support custom fonts, colors, and margins?",
      a: "Yes! You have granular control over typography (Inter, JetBrains Mono, Roboto, Outfit, Plus Jakarta Sans), base font sizing, heading weights, custom hex palettes, and margins."
    }
  ];

  const galleryTemplates = all100Templates.filter(t => t.category === selectedGalleryCat).slice(0, 8);

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500 selection:text-white">
      {/* 1. Hero Section */}
      <section className="relative pt-12 pb-24 overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/30 via-slate-950 to-slate-950 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            {/* Rating Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-300 text-xs font-bold shadow-inner">
              <span className="flex text-amber-400">
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
              </span>
              <span>DeepGya Resume Builder • 100+ Specialized Engineering Templates</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
              The World's Best <br />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-400 bg-clip-text text-transparent">
                Engineering & Executive CV Builder
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Engineered for Computer, Electrical, Civil, and Mechanical professionals. 100+ recruiter-approved templates, instant ATS scoring, and watermark-free PDF exports.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                onClick={onOpenEditor}
                className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-sm sm:text-base flex items-center gap-2.5 shadow-xl shadow-blue-600/30 hover:scale-[1.02] transition-all"
              >
                <span>Launch Resume Studio — Free</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('engineering-grid');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-bold text-sm sm:text-base border border-slate-700 transition"
              >
                Explore 100+ Templates
              </button>
            </div>

            {/* Quick Guarantees */}
            <div className="flex flex-wrap items-center justify-center gap-6 pt-3 text-xs text-slate-400">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 100% Free PDF Downloads</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> ATS 100% Scored</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> No Sign-Up Wall</span>
            </div>
          </div>

          {/* Interactive Live Hero Preview */}
          <div className="mt-12 max-w-4xl mx-auto bg-slate-900/80 rounded-2xl border border-slate-800 p-4 shadow-2xl backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between pb-3 mb-3 border-b border-slate-800 gap-3 px-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Preview Template:</span>
                <div className="flex gap-1.5 overflow-x-auto py-1">
                  {[
                    { id: 'cs-fullstack-pro', label: 'Computer (Full Stack)' },
                    { id: 'ee-power-systems', label: 'Electrical (Power/PCB)' },
                    { id: 'civil-structural-pro', label: 'Civil (Structural)' },
                    { id: 'mech-cad-product', label: 'Mechanical (SolidWorks)' }
                  ].map(t => (
                    <button
                      key={t.id}
                      onClick={() => setHeroTemplate(t.id)}
                      className={`text-xs px-2.5 py-1 rounded-md font-bold transition whitespace-nowrap ${
                        heroTemplate === t.id
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={onOpenEditor}
                className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1"
              >
                Open in Studio <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Scaled Realistic A4 Canvas */}
            <div className="bg-slate-950 rounded-xl p-4 flex justify-center overflow-hidden max-h-[500px]">
              <div className="transform scale-[0.55] sm:scale-[0.65] origin-top -mb-44">
                <div className="a4-page rounded shadow-2xl overflow-hidden pointer-events-none">
                  <TemplateRenderer
                    data={initialResumeData}
                    design={{ ...initialDesignConfig, template: heroTemplate }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Specialized Engineering Categories Showcase */}
      <section className="py-20 bg-slate-900 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
              Discipline-Specific Architecture
            </span>
            <h2 className="text-3xl font-black text-white">
              Specialized for Modern Engineering Disciplines
            </h2>
            <p className="text-slate-400 text-sm">
              Each discipline requires different keyword hierarchies, certifications, and technical showcase formats.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {engineeringHighlights.map((eng, idx) => {
              const Icon = eng.icon;
              return (
                <div
                  key={idx}
                  className={`p-6 rounded-2xl border ${eng.color} transition hover:scale-[1.02] flex flex-col justify-between`}
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center font-bold">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">{eng.title}</h3>
                      <span className="text-[11px] font-bold text-slate-400">{eng.count}</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {eng.desc}
                    </p>
                  </div>

                  <button
                    onClick={onOpenEditor}
                    className="mt-5 w-full py-2 bg-slate-900/90 hover:bg-blue-600 text-white rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 border border-slate-700"
                  >
                    <span>Use Template</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. 100+ Templates Grid Showcase */}
      <section id="engineering-grid" className="py-24 bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
                100+ Template Library
              </span>
              <h2 className="text-3xl font-black text-white mt-1">
                Explore the Template Grid
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Filter by engineering category and preview high-density layouts.
              </p>
            </div>

            {/* Category Select Tabs */}
            <div className="flex gap-2 overflow-x-auto mt-4 md:mt-0 py-1">
              {[
                { id: 'computer', label: 'Computer Eng' },
                { id: 'electrical', label: 'Electrical Eng' },
                { id: 'civil', label: 'Civil Eng' },
                { id: 'mechanical', label: 'Mechanical Eng' },
                { id: 'leadership', label: 'Leadership' }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedGalleryCat(cat.id)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-bold transition whitespace-nowrap ${
                    selectedGalleryCat === cat.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {galleryTemplates.map(t => (
              <div
                key={t.id}
                onClick={onOpenEditor}
                className="bg-slate-900 rounded-xl border border-slate-800 hover:border-blue-500/60 p-4 transition flex flex-col justify-between cursor-pointer group shadow-sm hover:shadow-lg"
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span
                      className="text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase"
                      style={{ backgroundColor: `${t.color}20`, color: t.color }}
                    >
                      {t.badge}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">A4 Ready</span>
                  </div>
                  <h4 className="font-bold text-sm text-white group-hover:text-blue-400 transition">
                    {t.name}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">{t.role}</p>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                    {t.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-mono text-[11px]">{t.font}</span>
                  <span className="text-blue-400 group-hover:translate-x-0.5 font-bold flex items-center gap-1 transition">
                    Customize <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={onOpenEditor}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl text-xs sm:text-sm font-extrabold text-white shadow-lg shadow-blue-500/20"
            >
              View Full 100+ Template Grid in Studio →
            </button>
          </div>
        </div>
      </section>

      {/* 4. FAQ */}
      <section className="py-20 bg-slate-900 border-b border-slate-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-center text-white mb-8">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={i} className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full p-4 text-left font-bold text-sm text-slate-200 flex justify-between items-center hover:text-white"
                >
                  <span>{f.q}</span>
                  {activeFaq === i ? <ChevronUp className="w-4 h-4 text-blue-400" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                </button>
                {activeFaq === i && (
                  <div className="px-4 pb-4 pt-1 text-xs text-slate-400 leading-relaxed border-t border-slate-800/60">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Footer */}
      <footer className="py-12 bg-slate-950 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-white font-bold">
            <span className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center text-xs font-black">DG</span>
            <span>DeepGya Resume Builder</span>
          </div>
          <p>© {new Date().getFullYear()} DeepGya Technologies. World-class 100+ Templates Resume Builder.</p>
          <div className="flex gap-4">
            <button onClick={onOpenEditor} className="hover:text-white transition">Resume Studio</button>
            <a href="https://flowcv.com" target="_blank" rel="noreferrer" className="hover:text-white transition">FlowCV Benchmark</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
