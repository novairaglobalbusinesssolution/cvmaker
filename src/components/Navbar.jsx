import React, { useState } from 'react';
import { 
  FileText, Palette, Layout, Briefcase, Mail, Download, 
  Upload, Sparkles, ChevronDown, Check, Home, Undo2,
  Code, Zap, HardHat, Settings, Printer, User, LogOut, 
  Pin, Plus, FolderKanban, ShieldCheck,
  Save, Cloud, CheckCircle, RefreshCw, Wifi, WifiOff, HardDrive
} from 'lucide-react';
import { sampleProfiles } from '../data/defaultResume';
import { useAuth } from '../context/AuthContext';
import AuthModal from './Auth/AuthModal';
import ResumeManagerModal from './ResumeManager/ResumeManagerModal';
import UploadCvModal from './UploadCv/UploadCvModal';

export default function Navbar({ 
  currentMode, 
  setMode, 
  resumeData, 
  setResumeData, 
  design, 
  setDesign, 
  onExportPdf 
}) {
  const { 
    user, logout, resumes, activeResume, togglePin, createNewCvFromProfile,
    saveCurrentCv, autoSync, toggleAutoSync, saveStatus, lastSaved
  } = useAuth();

  const [showSamplesMenu, setShowSamplesMenu] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showResumeManager, setShowResumeManager] = useState(false);
  const [showUploadCvModal, setShowUploadCvModal] = useState(false);

  const loadSample = (profileKey) => {
    if (sampleProfiles[profileKey]) {
      setResumeData(sampleProfiles[profileKey]);
      setShowSamplesMenu(false);
    }
  };

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ resumeData, design }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `deepgya_resume_${(resumeData.profile.firstName || 'cv').toLowerCase()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result);
        if (parsed.resumeData) setResumeData(parsed.resumeData);
        if (parsed.design) setDesign(parsed.design);
      } catch (err) {
        alert("Invalid resume JSON backup file.");
      }
    };
    reader.readAsText(file);
  };

  const pinnedCount = resumes.filter(r => r.isPinned).length;

  return (
    <>
      <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-40 select-none shadow-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-5 flex items-center justify-between h-13 sm:h-14">
          {/* Left: Brand Logo & Title */}
          <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0">
            <div 
              onClick={() => setMode('landing')}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 flex items-center justify-center font-black text-xs sm:text-sm shadow-md group-hover:scale-105 transition">
                DG
              </div>
              <div>
                <div className="text-xs sm:text-sm font-black tracking-tight flex items-center gap-1">
                  <span>DeepGya</span>
                  <span className="bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent font-extrabold">Resume Builder</span>
                </div>
                <div className="text-[9.5px] text-slate-400 font-medium -mt-0.5 hidden md:block">
                  100+ Engineering Templates
                </div>
              </div>
            </div>

            {/* Mode Navigation (Auto-sizing medium/compact) */}
            <nav className="hidden lg:flex items-center bg-slate-800/80 p-0.5 rounded-lg border border-slate-700/60 text-[11.5px] font-semibold">
              <button
                onClick={() => setMode('landing')}
                className={`px-2.5 py-1.5 rounded-md flex items-center gap-1.5 transition ${
                  currentMode === 'landing' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Home className="w-3.5 h-3.5" />
                <span>Overview</span>
              </button>

              <button
                onClick={() => setMode('editor')}
                className={`px-2.5 py-1.5 rounded-md flex items-center gap-1.5 transition ${
                  currentMode === 'editor' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Studio</span>
              </button>

              <button
                onClick={() => setMode('coverLetter')}
                className={`px-2.5 py-1.5 rounded-md flex items-center gap-1.5 transition ${
                  currentMode === 'coverLetter' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Cover Letter</span>
              </button>

              <button
                onClick={() => setMode('jobTracker')}
                className={`px-2.5 py-1.5 rounded-md flex items-center gap-1.5 transition ${
                  currentMode === 'jobTracker' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Job Tracker</span>
              </button>
            </nav>
          </div>

          {/* Center: Active CV Quick Switcher Pill (Matching User Dashboard) */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => setShowResumeManager(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800 hover:bg-slate-750 border border-slate-700/80 text-xs font-semibold text-slate-200 transition shadow-inner group cursor-pointer max-w-[270px]"
              title="Click to view and switch your saved CVs & Resumes"
            >
              {activeResume?.isPinned && <span className="text-amber-400 text-xs">📌</span>}
              <span className="truncate max-w-[150px] font-bold text-white">
                {activeResume?.title || 'Full Stack Cloud Architect (Primary)'}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-700/80 text-slate-300 font-bold ml-0.5 flex-shrink-0">
                {resumes.length} CVs
              </span>
              <ChevronDown className="w-3 h-3 text-slate-400 group-hover:text-white flex-shrink-0" />
            </button>
          </div>

          {/* Right Toolbar: Auth, Upload CV, Samples, Print, PDF Download */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            {/* Upload & Scan Existing CV Button */}
            <button
              onClick={() => setShowUploadCvModal(true)}
              className="text-xs px-2.5 py-1.5 bg-gradient-to-r from-blue-900/60 to-indigo-900/60 hover:from-blue-800 hover:to-indigo-800 text-blue-200 hover:text-white border border-blue-500/50 rounded-lg flex items-center gap-1.5 transition font-bold shadow-xs active:scale-95"
              title="Upload and scan your existing CV (PDF, DOCX, TXT) to auto-fill"
            >
              <Upload className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden sm:inline">Upload CV</span>
            </button>
            {/* Samples Menu */}
            <div className="relative">
              <button
                onClick={() => setShowSamplesMenu(!showSamplesMenu)}
                className="text-xs px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg flex items-center gap-1 transition font-semibold"
                title="Engineering Domain Profiles"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden xl:inline">Profiles</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {showSamplesMenu && (
                <div className="absolute right-0 mt-2 w-60 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl py-1 z-50 text-xs animate-in fade-in">
                  <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider text-slate-400 font-bold border-b border-slate-700/60">
                    Engineering Profiles
                  </div>
                  <button
                    onClick={() => loadSample('computerEngineer')}
                    className="w-full text-left px-3 py-2 hover:bg-slate-700 flex items-center gap-2 text-slate-200"
                  >
                    <Code className="w-3.5 h-3.5 text-blue-400" />
                    <div>
                      <div className="font-bold">Computer Engineer</div>
                      <div className="text-[10px] text-slate-400">Full stack cloud, microservices</div>
                    </div>
                  </button>
                  <button
                    onClick={() => loadSample('electricalEngineer')}
                    className="w-full text-left px-3 py-2 hover:bg-slate-700 flex items-center gap-2 text-slate-200"
                  >
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    <div>
                      <div className="font-bold">Electrical Engineer</div>
                      <div className="text-[10px] text-slate-400">PCB Altium, embedded C, ETAP</div>
                    </div>
                  </button>
                  <button
                    onClick={() => loadSample('civilEngineer')}
                    className="w-full text-left px-3 py-2 hover:bg-slate-700 flex items-center gap-2 text-slate-200"
                  >
                    <HardHat className="w-3.5 h-3.5 text-emerald-400" />
                    <div>
                      <div className="font-bold">Civil Engineer</div>
                      <div className="text-[10px] text-slate-400">ETABS, Revit BIM, ASCE</div>
                    </div>
                  </button>
                  <button
                    onClick={() => loadSample('mechanicalEngineer')}
                    className="w-full text-left px-3 py-2 hover:bg-slate-700 flex items-center gap-2 text-slate-200"
                  >
                    <Settings className="w-3.5 h-3.5 text-purple-400" />
                    <div>
                      <div className="font-bold">Mechanical Engineer</div>
                      <div className="text-[10px] text-slate-400">SolidWorks, Ansys FEA, GD&T</div>
                    </div>
                  </button>
                  <div className="border-t border-slate-700 my-1"></div>
                  <button
                    onClick={() => loadSample('blank')}
                    className="w-full text-left px-3 py-1.5 hover:bg-rose-900/40 text-rose-300 font-medium"
                  >
                    Clear / Blank CV
                  </button>
                </div>
              )}
            </div>

            {/* Auto-Sync Toggle & Database Status Pill */}
            <button
              onClick={toggleAutoSync}
              className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                autoSync
                  ? 'bg-emerald-950/40 border-emerald-700/60 text-emerald-300 hover:bg-emerald-900/50'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'
              }`}
              title={
                autoSync
                  ? (user 
                      ? "Auto-Sync is ON: Changes automatically save to Firebase Cloud database. Click to pause." 
                      : "Auto-Sync is ON: Changes automatically save to Local Device Database. Click to pause.")
                  : "Auto-Sync is OFF. Click to enable auto-sync."
              }
            >
              {saveStatus === 'saving' ? (
                <RefreshCw className="w-3 h-3 text-amber-400 animate-spin" />
              ) : saveStatus === 'offline' ? (
                <WifiOff className="w-3 h-3 text-amber-400" />
              ) : autoSync ? (
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              ) : (
                <span className="w-2 h-2 rounded-full bg-slate-500" />
              )}
              <span className="text-[11px] hidden lg:inline">
                {saveStatus === 'saving'
                  ? 'Syncing...'
                  : saveStatus === 'offline'
                  ? 'Saved (Offline)'
                  : autoSync
                  ? (user ? 'Cloud Synced' : 'Auto-Synced')
                  : 'Auto-Sync Off'}
              </span>
            </button>

            {/* Prominent Manual Save to Database Button */}
            <button
              onClick={async () => {
                await saveCurrentCv(resumeData, design);
              }}
              className={`text-xs px-2.5 sm:px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-bold transition shadow-xs active:scale-95 ${
                saveStatus === 'saving'
                  ? 'bg-amber-600 text-white'
                  : saveStatus === 'saved'
                  ? 'bg-emerald-700 hover:bg-emerald-600 text-white'
                  : 'bg-blue-600 hover:bg-blue-500 text-white'
              }`}
              title={user ? "Save all details and chosen template to Firebase Cloud database" : "Save details and template to Local Device Database"}
            >
              {saveStatus === 'saving' ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )}
              <span>{saveStatus === 'saving' ? 'Saving...' : 'Save'}</span>
            </button>



            {/* User Account / Auth Dropdown */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserDropdown(!showUserDropdown)}
                  className="flex items-center gap-1.5 p-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 transition"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-6 h-6 rounded-full object-cover border border-blue-400"
                  />
                  <span className="text-xs font-bold text-slate-200 hidden md:inline max-w-[90px] truncate">
                    {user.name.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>

                {showUserDropdown && (
                  <div className="absolute right-0 mt-2 w-56 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl py-2 z-50 text-xs animate-in fade-in">
                    <div className="px-3 pb-2 border-b border-slate-700">
                      <div className="font-bold text-white text-xs">{user.name}</div>
                      <div className="text-[10px] text-slate-400 truncate">{user.email}</div>
                    </div>

                    <div className="py-1">
                      <button
                        onClick={() => {
                          setShowResumeManager(true);
                          setShowUserDropdown(false);
                        }}
                        className="w-full text-left px-3 py-2 hover:bg-slate-700 text-slate-200 flex items-center justify-between"
                      >
                        <span className="flex items-center gap-2">
                          <FolderKanban className="w-3.5 h-3.5 text-blue-400" />
                          <span>My Saved CVs</span>
                        </span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-900 text-blue-300 font-bold">
                          {resumes.length}
                        </span>
                      </button>

                      <button
                        onClick={() => {
                          setShowResumeManager(true);
                          setShowUserDropdown(false);
                        }}
                        className="w-full text-left px-3 py-2 hover:bg-slate-700 text-slate-200 flex items-center justify-between"
                      >
                        <span className="flex items-center gap-2">
                          <Pin className="w-3.5 h-3.5 text-amber-400 fill-current" />
                          <span>Pinned Resumes</span>
                        </span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-900/60 text-amber-300 font-bold">
                          {pinnedCount}
                        </span>
                      </button>

                      <button
                        onClick={() => {
                          createNewCvFromProfile(`New CV #${resumes.length + 1}`);
                          setShowUserDropdown(false);
                        }}
                        className="w-full text-left px-3 py-2 hover:bg-slate-700 text-slate-200 flex items-center gap-2"
                      >
                        <Plus className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Create New CV</span>
                      </button>
                    </div>

                    <div className="border-t border-slate-700 pt-1">
                      <button
                        onClick={() => {
                          logout();
                          setShowUserDropdown(false);
                        }}
                        className="w-full text-left px-3 py-2 hover:bg-rose-900/40 text-rose-300 flex items-center gap-2"
                      >
                        <LogOut className="w-3.5 h-3.5 text-rose-400" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="text-xs px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white font-bold border border-slate-700 rounded-lg flex items-center gap-1.5 transition"
              >
                <User className="w-3.5 h-3.5 text-blue-400" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation Tabs */}
        <div className="flex lg:hidden border-t border-slate-800 px-2 py-1 overflow-x-auto gap-1 bg-slate-950 text-xs scrollbar-none">
          <button
            onClick={() => setMode('landing')}
            className={`px-2.5 py-1 rounded text-[11px] font-semibold whitespace-nowrap ${currentMode === 'landing' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
          >
            Overview
          </button>
          <button
            onClick={() => setMode('editor')}
            className={`px-2.5 py-1 rounded text-[11px] font-semibold whitespace-nowrap ${currentMode === 'editor' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
          >
            Studio
          </button>
          <button
            onClick={() => setMode('coverLetter')}
            className={`px-2.5 py-1 rounded text-[11px] font-semibold whitespace-nowrap ${currentMode === 'coverLetter' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
          >
            Cover Letter
          </button>
          <button
            onClick={() => setMode('jobTracker')}
            className={`px-2.5 py-1 rounded text-[11px] font-semibold whitespace-nowrap ${currentMode === 'jobTracker' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
          >
            Job Tracker
          </button>
          {user && (
            <button
              onClick={() => setShowResumeManager(true)}
              className="px-2.5 py-1 rounded text-[11px] font-semibold whitespace-nowrap text-amber-300 bg-amber-950/60 border border-amber-800 flex items-center gap-1"
            >
              <Pin className="w-2.5 h-2.5 fill-current" />
              <span>My CVs ({resumes.length})</span>
            </button>
          )}
        </div>
      </header>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />

      {/* Multiple CVs Manager Modal */}
      <ResumeManagerModal
        isOpen={showResumeManager}
        onClose={() => setShowResumeManager(false)}
      />

      {/* Upload Existing CV Scanner Modal */}
      <UploadCvModal
        isOpen={showUploadCvModal}
        onClose={() => setShowUploadCvModal(false)}
        onApplyParsedResume={(parsedData, parsedDesign) => {
          setResumeData(parsedData);
          if (parsedDesign) setDesign(parsedDesign);
          setMode('editor');
        }}
      />
    </>
  );
}
