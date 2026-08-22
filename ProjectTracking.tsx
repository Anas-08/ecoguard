import React, { useState } from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { 
  FolderKanban, 
  Users, 
  Trash2, 
  MapPin, 
  CheckCircle2, 
  Plus, 
  Clock, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  Send 
} from 'lucide-react';
import { StatusBadge } from '../visual/StatusBadge';
import { sound } from '../../utils/soundEngine';

export const ProjectTracking: React.FC = () => {
  const { 
    projects, 
    joinProject, 
    addProjectUpdate, 
    user, 
    setSelectedReportId, 
    setActiveTab 
  } = useEcoStore();

  const [activeProjectId, setActiveProjectId] = useState<string>(projects[0].id);
  const [updateMsg, setUpdateMsg] = useState('');
  const [updateKg, setUpdateKg] = useState<number>(20);

  const selectedProject = projects.find((p) => p.id === activeProjectId) || projects[0];

  const handlePostUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!updateMsg.trim()) return;

    addProjectUpdate(selectedProject.id, updateMsg, updateKg);
    setUpdateMsg('');
  };

  return (
    <section className="relative py-12 bg-[#05080d] min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold mb-2">
              <FolderKanban className="w-3.5 h-3.5" />
              <span>COMMUNITY FIELD OPERATIONS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white font-heading">
              Active Project Tracking & Field Squads
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Join active volunteer deployments, log segregated waste collection, and track milestones in real-time.
            </p>
          </div>
        </div>

        {/* Workstation Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Project Selector List */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-mono font-bold text-slate-400 tracking-wider">
              SELECT ACTIVE FIELD PROJECT:
            </h3>

            <div className="space-y-3">
              {projects.map((proj) => {
                const isSelected = proj.id === activeProjectId;
                return (
                  <div
                    key={proj.id}
                    onClick={() => {
                      sound.playClick();
                      setActiveProjectId(proj.id);
                    }}
                    className={`p-5 rounded-3xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'glass-panel-glow border-emerald-500/50 bg-gradient-to-r from-emerald-950/30 via-slate-900 to-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                        : 'glass-panel border-white/10 hover:border-white/20 bg-slate-950/70'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                        {proj.code}
                      </span>
                      <StatusBadge status={proj.status as any} />
                    </div>

                    <h4 className="text-base font-bold text-white font-heading">{proj.title}</h4>

                    <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono mt-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="truncate">{proj.location.name}, {proj.location.city}</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-4 space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-slate-400">Target Progress</span>
                        <span className="text-emerald-400 font-bold">
                          {proj.wasteCollectedKg} / {proj.wasteTargetKg} KG ({proj.progressPercent}%)
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full"
                          style={{ width: `${proj.progressPercent}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-xs font-mono text-slate-400 pt-2 border-t border-white/5">
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-cyan-400" />
                        {proj.volunteersJoined} Volunteers
                      </span>
                      {proj.isJoined && (
                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          ENLISTED
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Selected Project Detail Command Dossier */}
          <div className="lg:col-span-7 glass-panel-glow rounded-3xl p-6 sm:p-8 border border-emerald-500/30 bg-slate-950/90 shadow-2xl space-y-6">
            
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-md">
                    {selectedProject.code}
                  </span>
                  <StatusBadge status={selectedProject.status as any} />
                </div>
                <h3 className="text-2xl font-bold text-white font-heading">{selectedProject.title}</h3>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono mt-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{selectedProject.location.name}, {selectedProject.location.city}, {selectedProject.location.country}</span>
                </div>
              </div>

              {/* Join / Leave Action Button */}
              <button
                onClick={() => joinProject(selectedProject.id)}
                className={`px-6 py-3 rounded-xl font-mono font-bold text-xs flex items-center gap-2 transition-all shrink-0 ${
                  selectedProject.isJoined
                    ? 'bg-slate-800 text-slate-300 hover:bg-rose-950/60 hover:text-rose-300 border border-white/10'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.4)]'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>{selectedProject.isJoined ? 'ENLISTED IN SQUAD (LEAVE)' : 'JOIN PROJECT (+250 PTS)'}</span>
              </button>
            </div>

            {/* Metrics HUD */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                <div className="text-[11px] font-mono text-slate-400">VOLUNTEERS</div>
                <div className="text-xl font-bold font-mono text-cyan-400 mt-1">
                  {selectedProject.volunteersJoined} / {selectedProject.volunteerTarget}
                </div>
                <span className="text-[10px] text-slate-500 font-mono">Squad Roster</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                <div className="text-[11px] font-mono text-slate-400">WASTE COLLECTED</div>
                <div className="text-xl font-bold font-mono text-emerald-400 mt-1">
                  {selectedProject.wasteCollectedKg} KG
                </div>
                <span className="text-[10px] text-emerald-400 font-mono">Target: {selectedProject.wasteTargetKg} KG</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                <div className="text-[11px] font-mono text-slate-400">PROGRESS</div>
                <div className="text-xl font-bold font-mono text-white mt-1">
                  {selectedProject.progressPercent}%
                </div>
                <span className="text-[10px] text-slate-500 font-mono">Completion Rate</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                <div className="text-[11px] font-mono text-slate-400">TIMELINE</div>
                <div className="text-xs font-bold font-mono text-slate-200 mt-2 truncate">
                  Ends Aug 30
                </div>
                <span className="text-[10px] text-slate-500 font-mono">9 Days Left</span>
              </div>
            </div>

            {/* Coordinator & Supplies */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Lead Coordinator */}
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 flex items-center gap-3">
                <img
                  src={selectedProject.leadCoordinator.avatar}
                  alt={selectedProject.leadCoordinator.name}
                  className="w-11 h-11 rounded-xl object-cover ring-1 ring-emerald-400"
                />
                <div>
                  <div className="text-xs font-mono text-slate-400">FIELD COORDINATOR:</div>
                  <div className="text-sm font-bold text-white font-heading">{selectedProject.leadCoordinator.name}</div>
                  <div className="text-[11px] text-emerald-400">{selectedProject.leadCoordinator.role}</div>
                </div>
              </div>

              {/* Supplies Needed */}
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 space-y-1">
                <div className="text-xs font-mono text-slate-400">SUPPLIES NEEDED ON SITE:</div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedProject.suppliesNeeded.map((supply, sidx) => (
                    <span key={sidx} className="text-[10px] font-mono bg-white/5 text-slate-300 px-2 py-0.5 rounded-md border border-white/5">
                      {supply}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs text-slate-300 leading-relaxed">
              {selectedProject.description}
            </p>

            {/* Post Field Update Form */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 space-y-3">
              <div className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>LOG SQUAD FIELD WORK & DIVERTED WASTE:</span>
              </div>

              <form onSubmit={handlePostUpdate} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  placeholder="e.g. Zone 4 sweep completed. 20 kg plastic sent to recycling..."
                  value={updateMsg}
                  onChange={(e) => setUpdateMsg(e.target.value)}
                  className="flex-1 px-3.5 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none"
                />
                <input
                  type="number"
                  placeholder="KG"
                  value={updateKg}
                  onChange={(e) => setUpdateKg(Number(e.target.value))}
                  className="w-20 px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-xs font-mono text-emerald-400 font-bold"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs flex items-center justify-center gap-1.5 shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>LOG (+PTS)</span>
                </button>
              </form>
            </div>

            {/* Live Field Updates Feed */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-mono font-bold text-slate-300">RECENT SQUAD DISPATCH LOGS:</h4>
              <div className="space-y-2">
                {selectedProject.updates.map((update) => (
                  <div key={update.id} className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span className="text-white font-bold">{update.author}</span>
                      <span>{update.date}</span>
                    </div>
                    <p className="text-slate-300">{update.message}</p>
                    {update.kgCollectedDelta && (
                      <span className="inline-block text-[10px] font-mono text-emerald-400 font-bold">
                        +{update.kgCollectedDelta} KG Recorded & Diverted
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
