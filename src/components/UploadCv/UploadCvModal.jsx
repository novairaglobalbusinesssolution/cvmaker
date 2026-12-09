import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { parseResumeFile, parseResumePlainText } from '../../utils/resumeParser';
import { 
  Upload, FileText, Sparkles, X, CheckCircle2, 
  AlertCircle, Loader2, Cloud, HardDrive, ArrowRight, FileCheck 
} from 'lucide-react';

export default function UploadCvModal({ isOpen, onClose, onApplyParsedResume }) {
  const { user, createNewCvFromProfile, updateActiveCvContent, isFirebaseConfigured } = useAuth();

  const [file, setFile] = useState(null);
  const [pasteText, setPasteText] = useState('');
  const [activeTab, setActiveTab] = useState('upload'); // 'upload' | 'paste'
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState('');
  const [error, setError] = useState('');
  const [parsedPreview, setParsedPreview] = useState(null);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setError('');
    }
  };

  const handleStartScan = async () => {
    setError('');
    setIsScanning(true);
    setScanStep('Reading document content...');

    try {
      let result = null;
      if (activeTab === 'upload') {
        if (!file) {
          setError('Please select a PDF or resume file to scan.');
          setIsScanning(false);
          return;
        }
        setScanStep('Analyzing document structure with AI parser...');
        result = await parseResumeFile(file);
      } else {
        if (!pasteText.trim()) {
          setError('Please paste your resume text.');
          setIsScanning(false);
          return;
        }
        setScanStep('Extracting contact details and career history...');
        result = parseResumePlainText(pasteText);
      }

      setScanStep('Formatting into DeepGya Resume structure...');
      setParsedPreview(result.data);

      // Apply to app state and cloud/local storage
      if (updateActiveCvContent) {
        updateActiveCvContent(result.data, result.design || null);
      }
      if (onApplyParsedResume) {
        onApplyParsedResume(result.data, result.design);
      }

      setScanStep('Done!');
      setTimeout(() => {
        setIsScanning(false);
        onClose();
      }, 1000);
    } catch (err) {
      console.error("Scan error:", err);
      setError('Could not scan the document. Please try pasting the text instead.');
      setIsScanning(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden relative">
        {/* Top Header */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 text-slate-400 hover:text-white p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[11px] font-bold mb-2">
            <Sparkles className="w-3 h-3 text-amber-400" />
            AI Resume Scanner
          </div>
          <h3 className="text-xl font-black text-white">
            Upload & Scan Your Existing CV
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            Auto-extract your career details, work history, and skills in seconds.
          </p>
        </div>

        {/* Storage Destination Notice */}
        <div className="bg-slate-50 px-6 py-2.5 border-b border-slate-200 flex items-center justify-between text-xs">
          <span className="text-slate-500 font-medium">Save Destination:</span>
          {user ? (
            <span className="flex items-center gap-1.5 font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              <Cloud className="w-3.5 h-3.5 text-emerald-600" />
              <span>Cloud Firestore Database ({user.email})</span>
            </span>
          ) : (
            <span className="flex items-center gap-1.5 font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-300">
              <HardDrive className="w-3.5 h-3.5 text-slate-500" />
              <span>Local Device Storage (Instant)</span>
            </span>
          )}
        </div>

        {/* Tab Selection */}
        <div className="p-6 space-y-4">
          <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-bold">
            <button
              onClick={() => setActiveTab('upload')}
              className={`flex-1 py-2 rounded-lg transition ${
                activeTab === 'upload' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Upload File (PDF / DOCX / JSON)
            </button>
            <button
              onClick={() => setActiveTab('paste')}
              className={`flex-1 py-2 rounded-lg transition ${
                activeTab === 'paste' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Paste Resume Text
            </button>
          </div>

          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {activeTab === 'upload' ? (
            <div className="border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-xl p-6 text-center transition bg-slate-50/50">
              <input
                type="file"
                id="cv-file-input"
                accept=".pdf,.txt,.json,.doc,.docx"
                onChange={handleFileChange}
                className="hidden"
              />
              <label htmlFor="cv-file-input" className="cursor-pointer block space-y-2">
                <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                  <Upload className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-blue-600 hover:underline">
                    Click to browse your CV file
                  </span>
                  <span className="text-xs text-slate-500 block mt-0.5">
                    Supports PDF, TXT, JSON, DOCX
                  </span>
                </div>
                {file && (
                  <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-blue-100 text-blue-900 rounded-lg text-xs font-bold">
                    <FileCheck className="w-4 h-4 text-blue-600" />
                    <span>{file.name}</span>
                  </div>
                )}
              </label>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Paste your existing resume text:
              </label>
              <textarea
                rows={6}
                value={pasteText}
                onChange={(e) => setPasteText(e.target.value)}
                placeholder="Paste your resume content here (Name, experience, education, skills)..."
                className="w-full text-xs p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          )}

          {/* Scanning Progress */}
          {isScanning && (
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 flex items-center justify-between animate-pulse">
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                <span className="font-bold">{scanStep}</span>
              </div>
              <span className="text-[11px] text-blue-700">Extracting details...</span>
            </div>
          )}

          {/* Action Button */}
          <button
            type="button"
            onClick={handleStartScan}
            disabled={isScanning || (activeTab === 'upload' && !file) || (activeTab === 'paste' && !pasteText.trim())}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold transition shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isScanning ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Scanning Resume...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Auto-Scan & Apply to CV Builder</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
