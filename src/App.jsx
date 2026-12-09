import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import EditorPanel from './components/Editor/EditorPanel';
import ResumePreview from './components/Preview/ResumePreview';
import CoverLetterView from './components/CoverLetter/CoverLetterView';
import JobTrackerView from './components/JobTracker/JobTrackerView';
import { initialResumeData, initialDesignConfig } from './data/defaultResume';
import { exportResumeToPdf } from './utils/pdfExport';
import { exportAtsResumeToPdf } from './utils/atsPdfExport';
import { isAtsStrictTemplateId } from './data/atsTemplatesConfig';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Eye, Edit3 } from 'lucide-react';

function AppContent() {
  const { activeResume, updateActiveCvContent, user } = useAuth();

  const [resumeData, setResumeData] = useState(() => activeResume?.data || initialResumeData);
  const [design, setDesign] = useState(() => activeResume?.design || initialDesignConfig);

  const [currentMode, setMode] = useState('editor');
  const [mobileTab, setMobileTab] = useState('editor');
  const [pageCount, setPageCount] = useState(1);

  const isIncomingSyncRef = useRef(false);
  const lastAuthVersionRef = useRef('');

  // When active resume updates in AuthContext (cloud load, switch CV, etc.), sync local state safely
  useEffect(() => {
    if (!activeResume?.data) return;

    const authVersion = `${activeResume.id}_${activeResume.updatedAt}_${JSON.stringify(activeResume.data)}_${JSON.stringify(activeResume.design)}`;
    if (authVersion !== lastAuthVersionRef.current) {
      lastAuthVersionRef.current = authVersion;
      isIncomingSyncRef.current = true;
      setResumeData(activeResume.data);
      setDesign(activeResume.design);
    }
  }, [activeResume]);

  // Sync edits back into active resume ONLY when user performs edits
  useEffect(() => {
    if (isIncomingSyncRef.current) {
      isIncomingSyncRef.current = false;
      return;
    }
    updateActiveCvContent(resumeData, design);
  }, [resumeData, design]);

  // Automatically take logged-in user straight to editor studio
  useEffect(() => {
    if (user?.id) {
      setMode('editor');
    }
  }, [user?.id]);

  const handleExportPdf = async () => {
    const fileName = `DeepGya_Resume_${(resumeData.profile.firstName || 'Candidate')}_${(resumeData.profile.lastName || '')}.pdf`;
    if (isAtsStrictTemplateId(design.template)) {
      await exportAtsResumeToPdf(resumeData, design, fileName);
      return;
    }
    await exportResumeToPdf('resume-print-area', fileName);
  };

  return (
    <div className={`flex flex-col bg-slate-100 font-sans ${currentMode === 'editor' ? 'h-screen overflow-hidden' : 'min-h-screen'}`}>
      {/* Top Global Navigation Bar */}
      <div className="no-print flex-shrink-0">
        <Navbar
          currentMode={currentMode}
          setMode={setMode}
          resumeData={resumeData}
          setResumeData={setResumeData}
          design={design}
          setDesign={setDesign}
          onExportPdf={handleExportPdf}
        />
      </div>

      {/* Main View Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {currentMode === 'landing' && (
          <LandingPage onOpenEditor={() => setMode('editor')} />
        )}

        {currentMode === 'coverLetter' && (
          <CoverLetterView resumeProfile={resumeData.profile} design={design} />
        )}

        {currentMode === 'jobTracker' && (
          <JobTrackerView />
        )}

        {currentMode === 'editor' && (
          <div className="flex-1 flex flex-col lg:flex-row h-full overflow-hidden">
            {/* Mobile View Toggle Buttons */}
            <div className="lg:hidden flex bg-white border-b border-slate-200 p-2 gap-2 flex-shrink-0 no-print z-20">
              <button
                onClick={() => setMobileTab('editor')}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition ${
                  mobileTab === 'editor' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Editor Panel</span>
              </button>
              <button
                onClick={() => setMobileTab('preview')}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition ${
                  mobileTab === 'preview' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Live Preview (Fixed)</span>
              </button>
            </div>

            {/* Left Panel: FlowCV Editor with Content, Design, Templates, ATS Score */}
            <div
              className={`w-full lg:w-[480px] xl:w-[540px] flex-shrink-0 h-full overflow-hidden no-print z-10 ${
                mobileTab === 'preview' ? 'hidden lg:block' : 'block'
              }`}
            >
              <EditorPanel
                data={resumeData}
                setData={setResumeData}
                design={design}
                setDesign={setDesign}
                pageCount={pageCount}
              />
            </div>

            {/* Right Panel: Sticky & Fixed Live A4 Canvas Preview */}
            <div
              className={`flex-1 h-full overflow-hidden relative bg-slate-200/80 ${
                mobileTab === 'editor' ? 'hidden lg:flex lg:flex-col' : 'flex flex-col'
              }`}
            >
              <ResumePreview
                data={resumeData}
                design={design}
                setDesign={setDesign}
                onExportPdf={handleExportPdf}
                onPageCountChange={setPageCount}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
