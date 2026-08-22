import React from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { 
  X, 
  MapPin, 
  Sparkles, 
  ShieldCheck, 
  Users, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Share2, 
  ExternalLink 
} from 'lucide-react';
import { SeverityBadge, StatusBadge } from '../visual/StatusBadge';

export const ReportDetailModal: React.FC = () => {
  const { 
    selectedReportId, 
    setSelectedReportId, 
    reports, 
    verifyReport, 
    setActiveTab, 
    addToast 
  } = useEcoStore();

  if (!selectedReportId) return null;

  const report = reports.find((r) => r.id === selectedReportId);
  if (!report) return null;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${window.location.origin}/#report-${report.trackingNumber}`);
      addToast({
        type: 'info',
        title: 'Report Link Copied',
        message: `Tracking link for ${report.trackingNumber} copied to clipboard.`,
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-3xl glass-panel-glow rounded-3xl overflow-hidden shadow-2xl border border-emerald-500/30 bg-slate-950/95 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-start justify-between gap-4 bg-slate-900/80 shrink-0">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="font-mono text-xs font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-md">
                {report.trackingNumber}
              </span>
              <SeverityBadge severity={report.severity} />
              <StatusBadge status={report.status} />
            </div>
            <h3 className="text-xl font-bold text-white font-heading">{report.title}</h3>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1 font-mono">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>{report.coordinates.address}, {report.coordinates.city}, {report.coordinates.country}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              title="Share Report"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setSelectedReportId(null)}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Main Media & AI Telemetry Banner */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 h-64 bg-slate-900 group">
              <img
                src={report.imageUrl}
                alt={report.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-2 left-2 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-mono text-slate-300 border border-white/10">
                LAT {report.coordinates.lat.toFixed(4)} • LNG {report.coordinates.lng.toFixed(4)}
              </div>
            </div>

            {/* AI Vision Analysis Card */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-950/20 to-slate-900/80 border border-emerald-500/20 space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    AI ECO ANALYSIS
                  </span>
                  {report.aiConfidence && (
                    <span className="text-xs font-mono text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                      {report.aiConfidence}% Confidence
                    </span>
                  )}
                </div>

                <div className="mt-2 text-sm font-semibold text-white">
                  Issue: {report.aiDetectedIssue || 'Environmental Anomaly'}
                </div>

                {report.aiComposition && (
                  <div className="mt-3 space-y-1.5">
                    <div className="text-[11px] font-mono text-slate-400">Material Composition:</div>
                    {report.aiComposition.map((comp, idx) => (
                      <div key={idx} className="space-y-0.5">
                        <div className="flex justify-between text-[10px] font-mono">
                          <span className="text-slate-300">{comp.name}</span>
                          <span className="text-emerald-400">{comp.percentage}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className="h-full bg-emerald-400 rounded-full"
                            style={{ width: `${comp.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-white/5 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                <span>ESTIMATED VOLUME:</span>
                <span className="text-white font-bold">{report.estimatedVolumeKg || 120} KG</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
            <h4 className="text-xs font-mono font-bold text-slate-300">FIELD OBSERVATION LOG</h4>
            <p className="text-sm text-slate-300 leading-relaxed">{report.description}</p>
          </div>

          {/* Lifecycle Tracking Timeline */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-slate-300 tracking-wider">
              CRYPTOGRAPHIC STATUS TIMELINE
            </h4>

            <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-emerald-500/30">
              {report.timeline.map((event) => (
                <div key={event.id} className="relative">
                  <div className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-slate-900 border-2 border-emerald-400 flex items-center justify-center shadow-[0_0_8px_rgba(16,185,129,0.5)]">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h5 className="text-sm font-bold text-white font-heading">{event.title}</h5>
                      <span className="text-[10px] font-mono text-slate-500">{event.timestamp}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{event.description}</p>
                    <div className="mt-1 text-[10px] font-mono text-emerald-400/80">
                      Actor: {event.actor} ({event.actorRole})
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-white/10 bg-slate-900/90 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>{report.verifiedCount} Community Guardians Verified</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => verifyReport(report.id)}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-mono font-bold border border-white/10 flex items-center gap-1.5 transition-all"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              VERIFY ISSUE (+50 PTS)
            </button>

            <button
              onClick={() => {
                setSelectedReportId(null);
                setActiveTab('projects');
              }}
              className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]"
            >
              <Users className="w-4 h-4" />
              JOIN SQUAD ACTION
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
