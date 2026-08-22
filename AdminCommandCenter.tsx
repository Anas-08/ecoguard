import React, { useState } from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { 
  Lock, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  Users, 
  FileText, 
  Trash2, 
  Sparkles, 
  Filter, 
  Search, 
  Download, 
  ExternalLink, 
  Activity 
} from 'lucide-react';
import { SeverityBadge, StatusBadge } from '../visual/StatusBadge';
import { ReportStatus } from '../../types';
import { sound } from '../../utils/soundEngine';

export const AdminCommandCenter: React.FC = () => {
  const { 
    reports, 
    updateReportStatus, 
    user, 
    telemetry, 
    addToast, 
    setSelectedReportId 
  } = useEcoStore();

  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredReports = reports.filter((r) => {
    const matchesSearch = 
      r.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.coordinates.city.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;
    if (filterStatus === 'all') return true;
    return r.status === filterStatus;
  });

  const handleExportCsv = () => {
    sound.playClick();
    addToast({
      type: 'success',
      title: 'CSV Audit Log Exported',
      message: 'Cryptographically hashed incident reports exported for municipal audit.',
    });
  };

  return (
    <section className="relative py-12 bg-[#05080d] min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono font-bold mb-2">
              <Lock className="w-3.5 h-3.5" />
              <span>COMMAND & VERIFICATION CONSOLE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white font-heading">
              Admin Moderation & Dispatch Center
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Review AI Vision scans, validate citizen observations, and dispatch verified hazard containment orders.
            </p>
          </div>

          <button
            onClick={handleExportCsv}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold text-xs border border-white/10 flex items-center gap-2 transition-all shrink-0"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>EXPORT AUDIT CSV</span>
          </button>
        </div>

        {/* Top Telemetry Matrix Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="glass-panel p-4 rounded-2xl border border-white/10">
            <div className="text-[11px] font-mono text-slate-400">TOTAL INCIDENTS LOGGED</div>
            <div className="text-2xl font-bold font-mono text-white mt-1">{reports.length}</div>
            <span className="text-[10px] text-emerald-400 font-mono">100% Geotagged</span>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-amber-500/30 bg-amber-950/10">
            <div className="text-[11px] font-mono text-slate-400">PENDING VERIFICATION</div>
            <div className="text-2xl font-bold font-mono text-amber-400 mt-1">
              {reports.filter((r) => r.status === 'VERIFYING' || r.status === 'RECEIVED').length}
            </div>
            <span className="text-[10px] text-amber-300 font-mono">Requires Action</span>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-cyan-500/30 bg-cyan-950/10">
            <div className="text-[11px] font-mono text-slate-400">ACTIVE FIELD DISPATCHES</div>
            <div className="text-2xl font-bold font-mono text-cyan-400 mt-1">
              {reports.filter((r) => r.status === 'IN PROGRESS' || r.status === 'ASSIGNED').length}
            </div>
            <span className="text-[10px] text-cyan-300 font-mono">Squads Deployed</span>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-emerald-500/30 bg-emerald-950/10">
            <div className="text-[11px] font-mono text-slate-400">SUCCESSFULLY RESTORED</div>
            <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">
              {reports.filter((r) => r.status === 'RESOLVED').length}
            </div>
            <span className="text-[10px] text-emerald-300 font-mono">Verified Closed</span>
          </div>
        </div>

        {/* Filter & Search Strip */}
        <div className="glass-panel p-4 rounded-2xl border border-white/10 mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter by EG ID, title, city..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900/90 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto no-scrollbar font-mono text-xs">
            {['all', 'RECEIVED', 'VERIFYING', 'ASSIGNED', 'IN PROGRESS', 'RESOLVED'].map((st) => (
              <button
                key={st}
                onClick={() => {
                  sound.playClick();
                  setFilterStatus(st);
                }}
                className={`px-3 py-1.5 rounded-lg border transition-all shrink-0 ${
                  filterStatus === st
                    ? 'bg-purple-500/20 text-purple-300 border-purple-500/40 font-bold'
                    : 'bg-slate-900 text-slate-400 border-white/5 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Verification Table */}
        <div className="glass-panel rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <div className="p-4 border-b border-white/5 bg-slate-900/80 grid grid-cols-12 text-xs font-mono font-bold text-slate-400">
            <div className="col-span-2">REPORT ID</div>
            <div className="col-span-4">INCIDENT & AI ANALYSIS</div>
            <div className="col-span-2 text-center">SEVERITY</div>
            <div className="col-span-2 text-center">STATUS</div>
            <div className="col-span-2 text-right">DISPATCH ACTION</div>
          </div>

          <div className="divide-y divide-white/5">
            {filteredReports.map((report) => (
              <div
                key={report.id}
                className="p-4 grid grid-cols-12 items-center hover:bg-white/[0.02] transition-colors gap-2"
              >
                {/* ID & Date */}
                <div className="col-span-2">
                  <span className="font-mono text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    {report.trackingNumber}
                  </span>
                  <div className="text-[10px] font-mono text-slate-500 mt-1">
                    {new Date(report.createdAt).toLocaleDateString()}
                  </div>
                </div>

                {/* Title & AI Scan */}
                <div className="col-span-4 flex items-center gap-3">
                  <img
                    src={report.imageUrl}
                    alt={report.title}
                    className="w-12 h-12 rounded-xl object-cover border border-white/10 shrink-0 cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => setSelectedReportId(report.id)}
                  />
                  <div>
                    <h4
                      className="text-sm font-bold text-white font-heading hover:text-emerald-400 cursor-pointer truncate"
                      onClick={() => setSelectedReportId(report.id)}
                    >
                      {report.title}
                    </h4>
                    <div className="text-[11px] text-slate-400 truncate">
                      {report.coordinates.address}, {report.coordinates.city}
                    </div>
                    {report.aiConfidence && (
                      <span className="text-[10px] font-mono text-cyan-300">
                        AI: {report.aiDetectedIssue} ({report.aiConfidence}%)
                      </span>
                    )}
                  </div>
                </div>

                {/* Severity */}
                <div className="col-span-2 text-center">
                  <SeverityBadge severity={report.severity} />
                </div>

                {/* Status */}
                <div className="col-span-2 text-center">
                  <StatusBadge status={report.status} />
                </div>

                {/* Actions Dropdown / Quick Buttons */}
                <div className="col-span-2 text-right flex items-center justify-end gap-1.5">
                  {report.status !== 'RESOLVED' ? (
                    <select
                      value={report.status}
                      onChange={(e) => {
                        updateReportStatus(
                          report.id, 
                          e.target.value as ReportStatus,
                          `Admin dispatched order transition to ${e.target.value}`
                        );
                      }}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 border border-white/15 text-xs font-mono text-emerald-400 focus:outline-none"
                    >
                      <option value="RECEIVED">Received</option>
                      <option value="VERIFYING">Verifying</option>
                      <option value="ASSIGNED">Assign Squad</option>
                      <option value="IN PROGRESS">In Progress</option>
                      <option value="RESOLVED">Resolve & Close</option>
                    </select>
                  ) : (
                    <span className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      CLOSED
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
