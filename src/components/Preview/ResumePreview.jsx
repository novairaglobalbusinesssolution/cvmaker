import React, { useState, useRef, useEffect } from 'react';
import { 
  ZoomIn, ZoomOut, Maximize2, Download, Printer, 
  Share2, Check, FileText, Pin, AlertTriangle, 
  Sparkles, CheckCircle2, Sliders, ChevronDown, 
  ChevronUp, Loader2, Layers, Scissors
} from 'lucide-react';
import TemplateRenderer from './TemplateRenderer';
import { exportResumeToPdf } from '../../utils/pdfExport';
import { exportAtsResumeToPdf } from '../../utils/atsPdfExport';
import { exportResumeToDocx } from '../../utils/docxExport';
import { isAtsStrictTemplateId } from '../../data/atsTemplatesConfig';

// Standard A4 & US Letter dimensions in pixels at 96 DPI
const A4_WIDTH_PX = 793.7;
const A4_HEIGHT_PX = 1122.5;
const LETTER_WIDTH_PX = 816;
const LETTER_HEIGHT_PX = 1056;

export default function ResumePreview({ data, design, setDesign, onPageCountChange }) {
  const [zoom, setZoom] = useState(0.75);
  const [copied, setCopied] = useState(false);
  const [pageCount, setPageCount] = useState(1);
  const [contentHeight, setContentHeight] = useState(1122);
  const [isExporting, setIsExporting] = useState(false);
  const [isExportingDocx, setIsExportingDocx] = useState(false);
  const [exportStep, setExportStep] = useState('');
  const [showOnePageAdvice, setShowOnePageAdvice] = useState(false);

  const isAtsStrict = isAtsStrictTemplateId(design?.template);
  const isLetter = isAtsStrict && design?.paperSize === 'letter';
  const pageWidthPx = isLetter ? LETTER_WIDTH_PX : A4_WIDTH_PX;
  const pageHeightPx = isLetter ? LETTER_HEIGHT_PX : A4_HEIGHT_PX;
  const pageFormatLabel = isLetter ? 'Letter' : 'A4';

  const containerRef = useRef(null);
  const contentMeasureRef = useRef(null);

  // Measure content height and calculate exact pages
  const measurePages = () => {
    if (contentMeasureRef.current) {
      const scrollH = contentMeasureRef.current.scrollHeight;
      setContentHeight(scrollH);
      const pages = Math.max(1, Math.ceil((scrollH - 10) / pageHeightPx));
      setPageCount(pages);
      if (onPageCountChange) onPageCountChange(pages);
    }
  };

  // Auto-fit function to fit page height inside vertical screen height
  const handleFitPage = () => {
    if (containerRef.current) {
      const containerHeight = containerRef.current.clientHeight;
      const targetZoom = Math.min(Math.max((containerHeight - 85) / pageHeightPx, 0.42), 1.15);
      setZoom(Number(targetZoom.toFixed(2)));
    } else {
      setZoom(0.75);
    }
  };

  useEffect(() => {
    measurePages();
    handleFitPage();
    window.addEventListener('resize', handleFitPage);
    return () => window.removeEventListener('resize', handleFitPage);
  }, []);

  // Re-measure whenever resume data or design layout changes
  useEffect(() => {
    const timer = setTimeout(() => {
      measurePages();
    }, 150);
    return () => clearTimeout(timer);
  }, [data, design]);

  const handleZoomIn = () => setZoom(prev => Math.min(Number((prev + 0.05).toFixed(2)), 1.3));
  const handleZoomOut = () => setZoom(prev => Math.max(Number((prev - 0.05).toFixed(2)), 0.42));

  // 1-Click Auto-Fit to 1 Page Optimization
  const handleAutoFitToOnePage = () => {
    if (!setDesign) return;
    setDesign(prev => ({
      ...prev,
      pageMargin: 'compact',
      fontSize: 'small',
      headingSize: 'compact',
      sectionSpacing: 'tight',
      itemSpacing: 'compact',
      photoSize: 64,
      ...(isAtsStrict
        ? {
            atsBodySizePt: 10,
            atsHeadingSizePt: 12,
            atsNameSizePt: 18,
            atsMarginInches: 0.75,
            atsLineSpacing: 1.05
          }
        : {})
    }));
    setShowOnePageAdvice(false);
  };

  // Direct PDF Download (uses pure selectable text PDF for ATS-Strict templates!)
  const handleDirectPdfDownload = async () => {
    setIsExporting(true);
    setExportStep(
      isAtsStrict
        ? `Generating text-selectable ATS ${pageFormatLabel} PDF...`
        : 'Preparing high-res A4 layout...'
    );

    const safeFirst = (data.profile?.firstName || 'Candidate').trim();
    const safeLast = (data.profile?.lastName || '').trim();
    const fileName = `DeepGya_${isAtsStrict ? 'ATS_' : ''}Resume_${safeFirst}${safeLast ? '_' + safeLast : ''}.pdf`;

    if (isAtsStrict) {
      await exportAtsResumeToPdf(data, design, fileName);
    } else {
      await exportResumeToPdf('resume-print-area', fileName, pageCount, (step) => {
        if (step === 'rendering') setExportStep('Rendering crisp vector canvas...');
        if (step === 'generating') setExportStep(`Generating ${pageCount} A4 PDF pages...`);
        if (step === 'saving') setExportStep('Saving PDF to your device...');
      });
    }

    setIsExporting(false);
    setExportStep('');
  };

  // Native Word (.docx) Download using `docx` package
  const handleDocxDownload = async () => {
    setIsExportingDocx(true);
    try {
      const safeFirst = (data.profile?.firstName || 'Candidate').trim();
      const safeLast = (data.profile?.lastName || '').trim();
      const fileName = `DeepGya_ATS_Resume_${safeFirst}${safeLast ? '_' + safeLast : ''}.docx`;
      await exportResumeToDocx(data, design, fileName);
    } catch (err) {
      console.error('DOCX export failed:', err);
    } finally {
      setIsExportingDocx(false);
    }
  };

  const handlePrint = () => {
    const printArea = document.getElementById('resume-print-area');
    if (!printArea) {
      window.print();
      return;
    }

    // 1. Create a clean isolated clone of the canvas
    const clone = printArea.cloneNode(true);
    clone.querySelectorAll('.no-print').forEach((el) => el.remove());
    clone.style.transform = 'none';
    clone.style.boxShadow = 'none';
    clone.style.border = 'none';
    clone.style.margin = '0 auto';
    clone.style.width = '210mm';

    // 2. Open hidden iframe dedicated exclusively to printing this canvas
    const iframe = document.createElement('iframe');
    iframe.id = 'print-dedicated-iframe';
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${data.profile?.firstName || 'Resume'} - Print</title>
          <style>
            @page {
              size: A4 portrait;
              margin: 0;
            }
            html, body {
              margin: 0 !important;
              padding: 0 !important;
              background: #ffffff !important;
              width: 210mm !important;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
            * {
              box-sizing: border-box;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
          </style>
        </head>
        <body>
          ${clone.outerHTML}
        </body>
      </html>
    `);

    // Copy all style & link tags from host document into iframe
    document.querySelectorAll('style, link[rel="stylesheet"]').forEach((tag) => {
      doc.head.appendChild(tag.cloneNode(true));
    });

    doc.close();

    setTimeout(() => {
      try {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
      } catch (e) {
        window.print();
      } finally {
        setTimeout(() => {
          if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
        }, 3000);
      }
    }, 400);
  };

  const copyShareLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Total canvas height rendered based on page count
  const minCanvasHeight = pageCount * pageHeightPx;

  return (
    <div className="h-full w-full flex flex-col bg-slate-200/80 overflow-hidden select-none sticky top-0">
      {/* 1. Top Fixed Control Bar */}
      <div className="bg-white/95 backdrop-blur border-b border-slate-300 px-4 py-2 flex flex-wrap items-center justify-between z-20 shadow-xs flex-shrink-0 gap-2">
        {/* Left: Page info, Zoom & Fixed status */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Page Count Badge */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800">
            <FileText className="w-3.5 h-3.5 text-blue-600" />
            <span>
              {pageCount === 1 ? `1 Page ${pageFormatLabel}` : `${pageCount} Pages ${pageFormatLabel}`}
            </span>
          </div>

          {/* Sticky Pin indicator */}
          <div className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[11px] font-bold border border-blue-200/60" title="Preview is fixed and pinned in place">
            <Pin className="w-3 h-3 text-blue-600 fill-current" />
            <span>Sticky Fixed</span>
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center bg-slate-100 rounded-lg p-0.5 border border-slate-200">
            <button
              onClick={handleZoomOut}
              className="p-1 text-slate-600 hover:text-slate-900 rounded hover:bg-white transition"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={handleFitPage}
              className="px-2 text-xs font-mono font-bold text-slate-700 hover:bg-white rounded py-0.5 transition flex items-center gap-1"
              title="Fit Full Height to Screen"
            >
              <Maximize2 className="w-3 h-3 text-slate-500" />
              <span>{Math.round(zoom * 100)}%</span>
            </button>

            <button
              onClick={handleZoomIn}
              className="p-1 text-slate-600 hover:text-slate-900 rounded hover:bg-white transition"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Quick Fit Buttons */}
          <div className="hidden xl:flex items-center gap-1 text-[11px] font-semibold">
            <button onClick={handleFitPage} className="px-2 py-0.5 text-blue-600 hover:bg-slate-100 rounded font-bold">
              Fit Screen
            </button>
            <button onClick={() => setZoom(0.70)} className={`px-1.5 py-0.5 rounded ${zoom === 0.70 ? 'bg-slate-200 font-bold' : ''}`}>
              70%
            </button>
            <button onClick={() => setZoom(0.85)} className={`px-1.5 py-0.5 rounded ${zoom === 0.85 ? 'bg-slate-200 font-bold' : ''}`}>
              85%
            </button>
            <button onClick={() => setZoom(1.0)} className={`px-1.5 py-0.5 rounded ${zoom === 1.0 ? 'bg-slate-200 font-bold' : ''}`}>
              100%
            </button>
          </div>
        </div>

        {/* Right: Actions (1-Page Alert, Direct PDF Download) */}
        <div className="flex items-center gap-2">
          {/* Multi-page notification trigger */}
          {pageCount > 1 ? (
            <button
              onClick={() => setShowOnePageAdvice(!showOnePageAdvice)}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg flex items-center gap-1.5 transition animate-pulse border ${
                pageCount > 2
                  ? 'text-rose-800 bg-rose-50 hover:bg-rose-100 border-rose-300'
                  : 'text-amber-800 bg-amber-50 hover:bg-amber-100 border-amber-300'
              }`}
              title="Click to view 1-page fit suggestions"
            >
              <AlertTriangle className={`w-3.5 h-3.5 ${pageCount > 2 ? 'text-rose-600' : 'text-amber-600'}`} />
              <span className="hidden sm:inline">{pageCount} Pages {pageCount > 2 ? '(Max 2)' : 'Detected'}</span>
              <span className="sm:hidden">{pageCount} Pgs</span>
            </button>
          ) : (
            <div className="hidden lg:flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Perfect 1-Page {pageFormatLabel}</span>
            </div>
          )}

          {/* Print Button */}
          <button
            onClick={handlePrint}
            className="px-2.5 py-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg flex items-center gap-1.5 transition active:scale-95 shadow-2xs"
            title="Open printer dialog"
          >
            <Printer className="w-3.5 h-3.5 text-slate-600" />
            <span className="hidden sm:inline">Print</span>
          </button>

          {/* Direct Word (.docx) Download Button */}
          <button
            onClick={handleDocxDownload}
            disabled={isExportingDocx}
            className="px-2.5 py-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 rounded-lg flex items-center gap-1.5 transition active:scale-95 shadow-2xs disabled:opacity-60"
            title="Download ATS-parsable Microsoft Word (.docx) file"
          >
            {isExportingDocx ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-700" />
            ) : (
              <Download className="w-3.5 h-3.5 text-emerald-700" />
            )}
            <span>Download DOCX</span>
          </button>

          {/* Direct PDF Download Button */}
          <button
            onClick={handleDirectPdfDownload}
            disabled={isExporting}
            className="px-3.5 py-1.5 text-xs font-extrabold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-lg flex items-center gap-1.5 shadow-md shadow-blue-500/25 transition active:scale-95 disabled:opacity-70"
            title={
              isAtsStrict
                ? `Download pure text-selectable ATS ${pageFormatLabel} PDF`
                : 'Download direct high-resolution A4 PDF'
            }
          >
            {isExporting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Downloading PDF...</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 2. Smart 1-Page Optimization Advice Banner */}
      {pageCount > 1 && (
        <div className="bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 border-b border-amber-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs z-10 shadow-xs">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-amber-200/80 text-amber-800 flex items-center justify-center font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            </div>
            <div>
              <span className="font-extrabold text-amber-950">Content spills onto Page 2 ({pageCount} Pages total). </span>
              <span className="text-amber-800 hidden md:inline">Most recruiters prefer a single-page resume.</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowOnePageAdvice(!showOnePageAdvice)}
              className="px-2.5 py-1 text-[11px] font-bold text-amber-900 bg-white border border-amber-300 rounded-md hover:bg-amber-50 transition"
            >
              {showOnePageAdvice ? 'Hide Tips' : 'View Tips'}
            </button>

            <button
              onClick={handleAutoFitToOnePage}
              className="px-3 py-1 text-xs font-extrabold text-white bg-amber-600 hover:bg-amber-700 rounded-md shadow-xs transition flex items-center gap-1 active:scale-95"
            >
              <Sparkles className="w-3 h-3 text-amber-200" />
              <span>1-Click Auto-Fit to 1 Page</span>
            </button>
          </div>
        </div>
      )}

      {/* Expanded Suggestions Dropdown */}
      {showOnePageAdvice && pageCount > 1 && (
        <div className="bg-white border-b border-slate-300 p-4 text-xs space-y-2 z-10 shadow-md">
          <div className="font-bold text-slate-900 flex items-center gap-1.5 text-xs uppercase tracking-wider">
            <Sliders className="w-3.5 h-3.5 text-blue-600" />
            How to fit your resume onto 1 single A4 page:
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 text-slate-700 pt-1">
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
              <div className="font-bold text-slate-900">1. Adjust Margins</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Switch Page Margin to <strong>Compact (12mm)</strong> in Design tab.</div>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
              <div className="font-bold text-slate-900">2. Compact Font Size</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Set Base Font Size to <strong>Small (11.5px)</strong>.</div>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
              <div className="font-bold text-slate-900">3. Tighten Spacing</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Change Section Spacing to <strong>Tight</strong>.</div>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
              <div className="font-bold text-slate-900">4. Trim 1-2 Bullets</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Shorten older roles or combine skill categories.</div>
            </div>
          </div>
        </div>
      )}

      {/* Export progress toast */}
      {isExporting && (
        <div className="bg-blue-600 text-white text-xs px-4 py-2 flex items-center justify-between z-30 shadow-md">
          <div className="flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span className="font-bold">{exportStep}</span>
          </div>
          <span className="font-mono text-[11px] opacity-80">Generating exact A4 PDF...</span>
        </div>
      )}

      {/* 3. Canvas Viewport (Permanently Fixed in screen) */}
      <div
        ref={containerRef}
        className="flex-1 overflow-auto p-4 sm:p-8 flex justify-center items-start relative scrollbar-thin"
      >
        <div
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'top center',
            transition: 'transform 0.12s ease-out'
          }}
          className="pb-24 flex flex-col items-center relative"
        >
          {/* Printable Target Container (A4 or US Letter) */}
          <div
            id="resume-print-area"
            ref={contentMeasureRef}
            className="a4-page rounded-sm overflow-hidden shadow-2xl border border-slate-300 relative bg-white flex flex-col"
            style={{
              width: `${pageWidthPx}px`,
              minHeight: `${minCanvasHeight}px`
            }}
          >
            {/* Visual Multi-page Page Break Lines & Markers */}
            {pageCount > 1 && Array.from({ length: pageCount - 1 }).map((_, i) => (
              <div
                key={i}
                style={{ top: `${(i + 1) * pageHeightPx}px` }}
                className="absolute left-0 right-0 z-30 pointer-events-none no-print"
              >
                {/* Visual Cut / Boundary Line */}
                <div className="h-0 border-b-2 border-dashed border-rose-500 relative flex items-center justify-between px-6">
                  <span className="bg-rose-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-md flex items-center gap-1 -translate-y-1/2">
                    <Scissors className="w-3 h-3" />
                    PAGE {i + 1} ENDS • PAGE {i + 2} STARTS ({pageFormatLabel} Boundary)
                  </span>
                  <span className="bg-slate-900 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded shadow-md -translate-y-1/2">
                    {pageFormatLabel} Page {i + 2}
                  </span>
                </div>
              </div>
            ))}

            {/* Template Content Engine */}
            <TemplateRenderer data={data} design={design} minCanvasHeight={minCanvasHeight} />

            {/* Page number indicators on canvas */}
            <div className="absolute bottom-2 right-4 text-[10px] font-mono text-slate-400 no-print">
              Page {pageCount} of {pageCount} • {pageFormatLabel} Format
            </div>
          </div>

          {/* Bottom Floating Page Status Badge */}
          <div className="mt-4 px-4 py-1.5 bg-slate-800 text-white rounded-full text-xs font-bold shadow-lg flex items-center gap-2 no-print">
            <span>{pageFormatLabel} Print View: {pageCount} {pageCount === 1 ? 'Page' : 'Pages'}</span>
            <span className="text-slate-400">•</span>
            <span>{isLetter ? `8.5 × ${pageCount * 11} in` : `210 × ${pageCount * 297} mm`}</span>
            <span className="text-slate-400">•</span>
            <span className={pageCount === 1 ? 'text-emerald-400' : 'text-amber-400'}>
              {pageCount === 1 ? '100% Single Page Fit' : 'Multi-Page Spanning'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
