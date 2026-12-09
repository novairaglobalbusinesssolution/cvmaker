import React, { useState } from 'react';
import { Edit3, Palette, LayoutGrid, CheckSquare, Save, RefreshCw, Cloud, HardDrive } from 'lucide-react';
import ContentTab from './ContentTab';
import DesignTab from './DesignTab';
import TemplatesTab from './TemplatesTab';
import AtsTab from './AtsTab';
import { useAuth } from '../../context/AuthContext';

export default function EditorPanel({ data, setData, design, setDesign, pageCount = 1 }) {
  const [activeTab, setActiveTab] = useState('content'); // 'content' | 'design' | 'templates' | 'ats'
  const [jobDescription, setJobDescription] = useState('');
  const [jdMatchStats, setJdMatchStats] = useState({
    hasJobDescription: false,
    percentage: null,
    matchedCount: 0,
    extractedCount: 0
  });
  const { user, saveCurrentCv, saveStatus, autoSync } = useAuth();

  const tabs = [
    { id: 'content', label: 'Content', icon: Edit3 },
    { id: 'design', label: 'Design', icon: Palette },
    { id: 'templates', label: 'Templates', icon: LayoutGrid },
    { id: 'ats', label: 'ATS Score', icon: CheckSquare }
  ];

  return (
    <div className="h-full flex flex-col bg-slate-50 border-r border-slate-200">
      {/* Tab Switcher Bar */}
      <div className="bg-white border-b border-slate-200 px-4 pt-3 pb-0 sticky top-0 z-10 flex-shrink-0">
        <div className="flex space-x-1 overflow-x-auto scrollbar-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2.5 text-xs font-bold rounded-t-lg transition border-b-2 relative flex-shrink-0 ${
                  isActive
                    ? 'border-blue-600 text-blue-600 bg-blue-50/40'
                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-100/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.id === 'ats' && (
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                )}
              </button>
            );
          })}
        </div>

        {/* Live Auto-Sync & Database Status Bar */}
        <div className="flex items-center justify-between px-1 py-1.5 border-t border-slate-100 text-[11px] text-slate-500">
          <div className="flex items-center gap-1.5 truncate">
            {saveStatus === 'saving' ? (
              <>
                <RefreshCw className="w-3 h-3 text-amber-500 animate-spin flex-shrink-0" />
                <span className="text-amber-600 font-medium">Auto-syncing to database...</span>
              </>
            ) : saveStatus === 'offline' ? (
              <>
                <HardDrive className="w-3 h-3 text-amber-500 flex-shrink-0" />
                <span className="text-amber-700 font-medium">Offline • Saved locally</span>
              </>
            ) : autoSync ? (
              <>
                {user ? (
                  <Cloud className="w-3 h-3 text-blue-500 flex-shrink-0" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                )}
                <span className="text-slate-600 font-medium">
                  {user ? 'Auto-synced to Firebase' : 'Auto-synced to device'}
                </span>
              </>
            ) : (
              <span className="text-slate-400">Auto-sync paused</span>
            )}
          </div>

          <button
            onClick={() => saveCurrentCv(data, design)}
            className="flex items-center gap-1 font-bold text-blue-600 hover:text-blue-700 hover:underline px-1.5 py-0.5 rounded transition"
            title="Click to manually save all details & template to database now"
          >
            <Save className="w-3 h-3" />
            <span>Save Now</span>
          </button>
        </div>
      </div>

      {/* Tab Content Panel (Scrollable) */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5">
        {activeTab === 'content' && (
          <ContentTab
            data={data}
            setData={setData}
            design={design}
            jobDescription={jobDescription}
            setJobDescription={setJobDescription}
            onJdMatchUpdate={setJdMatchStats}
          />
        )}
        {activeTab === 'design' && (
          <DesignTab design={design} setDesign={setDesign} />
        )}
        {activeTab === 'templates' && (
          <TemplatesTab
            currentTemplate={design.template}
            setDesign={setDesign}
            setData={setData}
          />
        )}
        {activeTab === 'ats' && (
          <AtsTab
            data={data}
            design={design}
            pageCount={pageCount}
            jobDescription={jobDescription}
            setJobDescription={setJobDescription}
            jdMatchStats={jdMatchStats}
            onJdMatchUpdate={setJdMatchStats}
          />
        )}
      </div>
    </div>
  );
}
