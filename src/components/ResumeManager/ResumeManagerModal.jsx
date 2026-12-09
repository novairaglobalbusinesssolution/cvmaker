import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  FileText, Pin, Copy, Trash2, Edit2, Plus, 
  Check, X, Sparkles, ExternalLink, Calendar 
} from 'lucide-react';

export default function ResumeManagerModal({ isOpen, onClose }) {
  const { 
    resumes, 
    activeResumeId, 
    setActiveResumeId, 
    togglePin, 
    duplicateCv, 
    deleteCv, 
    createNewCvFromProfile, 
    renameCv 
  } = useAuth();

  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'pinned'
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [showCreatePrompt, setShowCreatePrompt] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newRole, setNewRole] = useState('');

  if (!isOpen) return null;

  // Resumes sorted: Pinned first, then by updated date
  const sortedResumes = [...resumes].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.updatedAt) - new Date(a.updatedAt);
  });

  const filteredResumes = activeFilter === 'pinned' 
    ? sortedResumes.filter(r => r.isPinned) 
    : sortedResumes;

  const handleStartRename = (cv) => {
    setEditingId(cv.id);
    setEditTitle(cv.title);
  };

  const handleSaveRename = (cvId) => {
    if (editTitle.trim()) {
      renameCv(cvId, editTitle.trim());
    }
    setEditingId(null);
  };

  const handleCreateNew = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    createNewCvFromProfile(newTitle.trim(), newRole.trim() || 'Software Engineer');
    setNewTitle('');
    setNewRole('');
    setShowCreatePrompt(false);
  };

  const handleSelectCv = (cvId) => {
    setActiveResumeId(cvId);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="bg-slate-900 p-5 text-white flex items-center justify-between border-b border-slate-800 flex-shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-400" />
              <h3 className="text-base font-bold text-white">My Saved CVs & Resumes</h3>
              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-900 text-blue-300 font-bold font-mono">
                {resumes.length}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Switch, pin, or generate multiple tailored resumes using your saved master profile details.
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action & Filter Bar */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
          {/* Filter Pills */}
          <div className="flex gap-1.5 text-xs font-semibold">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1.5 rounded-lg transition ${
                activeFilter === 'all'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              All Resumes ({resumes.length})
            </button>
            <button
              onClick={() => setActiveFilter('pinned')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1 transition ${
                activeFilter === 'pinned'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <Pin className="w-3 h-3 text-amber-500 fill-current" />
              <span>Pinned ({resumes.filter(r => r.isPinned).length})</span>
            </button>
          </div>

          {/* Create New CV Button */}
          <button
            onClick={() => setShowCreatePrompt(true)}
            className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Generate New CV</span>
          </button>
        </div>

        {/* Create New CV Drawer / Inline Form */}
        {showCreatePrompt && (
          <form onSubmit={handleCreateNew} className="p-4 bg-blue-50/70 border-b border-blue-200 flex-shrink-0 space-y-3 animate-in fade-in">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-950 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                Generate New Tailored CV from Your Master Profile:
              </span>
              <button
                type="button"
                onClick={() => setShowCreatePrompt(false)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                Cancel
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Resume Title (e.g. Google Cloud Lead CV)"
                className="text-xs px-3 py-2 rounded-lg border border-blue-200 bg-white"
              />
              <input
                type="text"
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                placeholder="Target Job Title (e.g. Senior Cloud Architect)"
                className="text-xs px-3 py-2 rounded-lg border border-blue-200 bg-white"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="submit"
                className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-xs transition"
              >
                Create & Switch to This CV
              </button>
            </div>
          </form>
        )}

        {/* Resumes List (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredResumes.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              No pinned resumes yet. Click the 📌 icon on any resume to pin it to top!
            </div>
          ) : (
            filteredResumes.map((cv) => {
              const isActive = cv.id === activeResumeId;
              const formattedDate = new Date(cv.updatedAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              });

              return (
                <div
                  key={cv.id}
                  className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    isActive
                      ? 'border-blue-600 bg-blue-50/30 ring-2 ring-blue-500/20 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs'
                  }`}
                >
                  {/* Left: Info */}
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <button
                      onClick={() => togglePin(cv.id)}
                      className={`p-1.5 rounded-lg border transition flex-shrink-0 ${
                        cv.isPinned
                          ? 'border-amber-300 bg-amber-50 text-amber-600 shadow-2xs'
                          : 'border-slate-200 text-slate-300 hover:text-slate-600'
                      }`}
                      title={cv.isPinned ? 'Pinned to top (Click to unpin)' : 'Pin this resume to top'}
                    >
                      <Pin className={`w-4 h-4 ${cv.isPinned ? 'fill-current' : ''}`} />
                    </button>

                    <div className="min-w-0 flex-1">
                      {editingId === cv.id ? (
                        <div className="flex items-center gap-1.5 mb-1">
                          <input
                            type="text"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            className="text-xs font-bold px-2 py-1 border border-blue-400 rounded bg-white w-full max-w-xs"
                            autoFocus
                          />
                          <button
                            onClick={() => handleSaveRename(cv.id)}
                            className="p-1 text-emerald-600 hover:bg-emerald-50 rounded"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 mb-0.5">
                          <h4 className="font-bold text-xs text-slate-900 truncate">
                            {cv.title}
                          </h4>
                          <button
                            onClick={() => handleStartRename(cv)}
                            className="text-slate-400 hover:text-slate-600 p-0.5"
                            title="Rename"
                          >
                            <Edit2 className="w-3 h-3" />
                          </button>
                          {isActive && (
                            <span className="text-[10px] font-bold px-2 py-0.2 rounded-full bg-blue-600 text-white">
                              Active
                            </span>
                          )}
                          {cv.isPinned && (
                            <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 flex items-center gap-0.5">
                              📌 Pinned
                            </span>
                          )}
                        </div>
                      )}

                      <div className="text-[11px] text-slate-500 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                        <span className="font-semibold text-blue-600">{cv.targetRole || cv.data.profile.jobTitle}</span>
                        <span>• Template: <strong className="text-slate-700">{cv.design.template}</strong></span>
                        <span className="text-slate-400 flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {formattedDate}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2 self-end sm:self-center flex-shrink-0">
                    <button
                      onClick={() => duplicateCv(cv.id)}
                      className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg text-xs flex items-center gap-1 border border-slate-200"
                      title="Duplicate this resume"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span className="text-[11px] font-semibold hidden md:inline">Duplicate</span>
                    </button>

                    <button
                      onClick={() => deleteCv(cv.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg text-xs transition"
                      title="Delete this resume"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleSelectCv(cv.id)}
                      className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                      }`}
                    >
                      {isActive ? 'Editing' : 'Open CV'}
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
