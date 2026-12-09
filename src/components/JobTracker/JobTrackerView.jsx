import React, { useState } from 'react';
import { Plus, MoreHorizontal, Building2, MapPin, DollarSign, Calendar, Trash2 } from 'lucide-react';

const initialColumns = [
  { id: 'wishlist', title: 'Wishlist / Preparing', color: 'border-slate-400' },
  { id: 'applied', title: 'Applied', color: 'border-blue-500' },
  { id: 'interviewing', title: 'Interviewing', color: 'border-amber-500' },
  { id: 'offer', title: 'Offer Received', color: 'border-emerald-500' },
  { id: 'rejected', title: 'Archived / Rejected', color: 'border-rose-400' }
];

const initialJobs = [
  {
    id: 'job-1',
    column: 'interviewing',
    title: 'Senior Staff Frontend Architect',
    company: 'Stripe',
    location: 'Remote, US',
    salary: '$190,000 - $220,000',
    appliedDate: '2026-11-10',
    notes: 'Technical system design interview scheduled for next Tuesday.'
  },
  {
    id: 'job-2',
    column: 'applied',
    title: 'Principal Full Stack Engineer',
    company: 'Vercel',
    location: 'San Francisco, CA',
    salary: '$180,000 - $210,000',
    appliedDate: '2026-11-18',
    notes: 'Application submitted via referral link.'
  },
  {
    id: 'job-3',
    column: 'offer',
    title: 'Lead Software Engineer',
    company: 'DeepGya Technologies',
    location: 'Remote',
    salary: '$200,000 + Equity',
    appliedDate: '2026-11-01',
    notes: 'Official offer letter received. Reviewing benefits package.'
  }
];

export default function JobTrackerView() {
  const [jobs, setJobs] = useState(initialJobs);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    location: '',
    salary: '',
    column: 'applied',
    notes: ''
  });

  const handleAddJob = (e) => {
    e.preventDefault();
    if (!newJob.title || !newJob.company) return;
    setJobs(prev => [
      ...prev,
      {
        id: `job-${Date.now()}`,
        ...newJob,
        appliedDate: new Date().toISOString().split('T')[0]
      }
    ]);
    setNewJob({ title: '', company: '', location: '', salary: '', column: 'applied', notes: '' });
    setShowAddModal(false);
  };

  const moveJob = (id, targetColumn) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, column: targetColumn } : j));
  };

  const deleteJob = (id) => {
    setJobs(prev => prev.filter(j => j.id !== id));
  };

  return (
    <div className="h-full flex flex-col bg-slate-50 overflow-hidden">
      {/* Top Bar */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-900">Job Application Tracker</h1>
          <p className="text-xs text-slate-500">Track all your active job searches in one organized Kanban board</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
        >
          <Plus className="w-4 h-4" /> Add Application
        </button>
      </div>

      {/* Kanban Columns */}
      <div className="flex-1 overflow-x-auto p-6 flex gap-5">
        {initialColumns.map((col) => {
          const colJobs = jobs.filter(j => j.column === col.id);
          return (
            <div key={col.id} className="w-80 flex-shrink-0 flex flex-col bg-slate-100/80 rounded-xl border border-slate-200/80 max-h-full">
              <div className={`p-3.5 border-t-4 bg-white rounded-t-xl border-b border-slate-200 flex items-center justify-between ${col.color}`}>
                <h3 className="font-bold text-xs text-slate-800">{col.title}</h3>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  {colJobs.length}
                </span>
              </div>

              {/* Cards List */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {colJobs.map((job) => (
                  <div key={job.id} className="bg-white p-4 rounded-lg border border-slate-200 shadow-xs hover:shadow-md transition space-y-2.5">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-xs text-slate-900">{job.title}</h4>
                        <div className="flex items-center gap-1 text-xs font-semibold text-blue-600 mt-0.5">
                          <Building2 className="w-3 h-3" />
                          <span>{job.company}</span>
                        </div>
                      </div>
                      <button onClick={() => deleteJob(job.id)} className="text-slate-400 hover:text-rose-600 p-0.5">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {job.location && (
                      <div className="text-[11px] text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        <span>{job.location}</span>
                      </div>
                    )}

                    {job.salary && (
                      <div className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
                        <DollarSign className="w-3 h-3 text-emerald-600" />
                        <span>{job.salary}</span>
                      </div>
                    )}

                    {job.notes && (
                      <p className="text-[11px] text-slate-600 bg-slate-50 p-2 rounded border border-slate-100">
                        {job.notes}
                      </p>
                    )}

                    {/* Column Shift dropdown */}
                    <div className="pt-1 border-t border-slate-100 flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">Move stage:</span>
                      <select
                        value={job.column}
                        onChange={(e) => moveJob(job.id, e.target.value)}
                        className="text-[11px] py-0.5 px-1.5 rounded border border-slate-200 bg-slate-50 text-slate-700 font-medium"
                      >
                        {initialColumns.map(c => (
                          <option key={c.id} value={c.id}>{c.title}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal to add application */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-4">Add Job Application</h3>
            <form onSubmit={handleAddJob} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Job Title *</label>
                <input
                  type="text"
                  required
                  value={newJob.title}
                  onChange={(e) => setNewJob(p => ({ ...p, title: e.target.value }))}
                  className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200"
                  placeholder="e.g. Senior Frontend Engineer"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Company Name *</label>
                <input
                  type="text"
                  required
                  value={newJob.company}
                  onChange={(e) => setNewJob(p => ({ ...p, company: e.target.value }))}
                  className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200"
                  placeholder="e.g. Google / Stripe"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Location</label>
                  <input
                    type="text"
                    value={newJob.location}
                    onChange={(e) => setNewJob(p => ({ ...p, location: e.target.value }))}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200"
                    placeholder="Remote / San Francisco"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Salary Range</label>
                  <input
                    type="text"
                    value={newJob.salary}
                    onChange={(e) => setNewJob(p => ({ ...p, salary: e.target.value }))}
                    className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200"
                    placeholder="$160k - $190k"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Stage</label>
                <select
                  value={newJob.column}
                  onChange={(e) => setNewJob(p => ({ ...p, column: e.target.value }))}
                  className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200"
                >
                  {initialColumns.map(c => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Notes / Next Steps</label>
                <textarea
                  rows={2}
                  value={newJob.notes}
                  onChange={(e) => setNewJob(p => ({ ...p, notes: e.target.value }))}
                  className="w-full text-xs px-3 py-2 rounded-lg border border-slate-200"
                  placeholder="Interviewer names, referral source, etc."
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg"
                >
                  Save Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
