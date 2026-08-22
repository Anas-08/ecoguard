import React, { useState } from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { 
  ShieldCheck, 
  Sparkles, 
  Award, 
  TreePine, 
  Trash2, 
  FileText, 
  X, 
  CheckCircle2, 
  Clock, 
  LogOut, 
  UserCheck 
} from 'lucide-react';
import { CounterNumber } from '../visual/CounterNumber';

export const AuthModal: React.FC = () => {
  const { authModalOpen, setAuthModalOpen, user, setActiveTab } = useEcoStore();
  const [activeTab, setActiveTabLocal] = useState<'profile' | 'badges' | 'rewards'>('profile');

  if (!authModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-2xl glass-panel-glow rounded-3xl overflow-hidden shadow-2xl border border-emerald-500/30 bg-slate-950/95 max-h-[90vh] flex flex-col">
        {/* Header with Guardian Level & Banner */}
        <div className="relative p-6 bg-gradient-to-r from-emerald-950/80 via-slate-900 to-slate-950 border-b border-white/10 shrink-0">
          <button
            onClick={() => setAuthModalOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-20 h-20 rounded-2xl object-cover ring-2 ring-emerald-400 shadow-xl"
              />
              <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-mono font-black text-xs px-2 py-0.5 rounded-full shadow-lg">
                LVL {user.guardianLevel}
              </div>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white font-heading">{user.name}</h3>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/30">
                  {user.handle}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">{user.rankTitle} • {user.city}, {user.country}</p>

              {/* XP Progress Bar */}
              <div className="mt-3 space-y-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-slate-400">XP Progress to Level {user.guardianLevel + 1}</span>
                  <span className="text-emerald-400 font-bold">{user.xpCurrent} / {user.xpNextLevel} XP</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden border border-white/5">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (user.xpCurrent / user.xpNextLevel) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Sub Navigation */}
          <div className="flex items-center gap-2 mt-6 border-b border-white/5 pb-2">
            <button
              onClick={() => setActiveTabLocal('profile')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                activeTab === 'profile'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              GUARDIAN DOSSIER
            </button>
            <button
              onClick={() => setActiveTabLocal('badges')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                activeTab === 'badges'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              BADGES ({user.badges.filter((b) => b.isUnlocked).length}/{user.badges.length})
            </button>
            <button
              onClick={() => setActiveTabLocal('rewards')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                activeTab === 'rewards'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ECOPOINTS MARKET
            </button>
          </div>
        </div>

        {/* Modal Body Scrollable */}
        <div className="p-6 overflow-y-auto space-y-6">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* Quick Telemetry Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    <span>ECOPOINTS</span>
                  </div>
                  <div className="text-xl font-bold font-mono text-emerald-400 mt-1">
                    <CounterNumber value={user.ecoPoints} />
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">Tier 1 Redeemable</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
                    <Trash2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>WASTE DIVERTED</span>
                  </div>
                  <div className="text-xl font-bold font-mono text-cyan-400 mt-1">
                    {user.impactStats.wasteRecoveredKg} KG
                  </div>
                  <span className="text-[10px] text-emerald-400 font-mono">100% Verified</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
                    <TreePine className="w-3.5 h-3.5 text-emerald-400" />
                    <span>TREES LOGGED</span>
                  </div>
                  <div className="text-xl font-bold font-mono text-emerald-400 mt-1">
                    {user.impactStats.treesProtected}
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">Canopy Protected</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
                    <FileText className="w-3.5 h-3.5 text-indigo-400" />
                    <span>REPORTS RESOLVED</span>
                  </div>
                  <div className="text-xl font-bold font-mono text-indigo-400 mt-1">
                    {user.impactStats.reportsVerified} / {user.impactStats.reportsSubmitted}
                  </div>
                  <span className="text-[10px] text-emerald-400 font-mono">82.7% Success</span>
                </div>
              </div>

              {/* Guardian Bio & Credentials */}
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 space-y-3">
                <h4 className="text-xs font-mono font-bold text-slate-300">GUARDIAN VERIFICATION CREDENTIALS</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/5">
                    <span className="text-slate-400">Security Clearance:</span>
                    <span className="font-mono text-emerald-400 font-bold">Sentinel Field Level 3</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/5">
                    <span className="text-slate-400">Assigned Squad:</span>
                    <span className="font-mono text-cyan-300 font-bold">Surat Aqua Sentinels (#4)</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/5">
                    <span className="text-slate-400">Joined Network:</span>
                    <span className="font-mono text-slate-300">{user.joinedDate}</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02] border border-white/5">
                    <span className="text-slate-400">Verified Volunteer Hours:</span>
                    <span className="font-mono text-white font-bold">{user.impactStats.volunteerHours} Hours</span>
                  </div>
                </div>
              </div>

              {/* Action Jump Button */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setAuthModalOpen(false);
                    setActiveTab('impact');
                  }}
                  className="flex-1 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                >
                  <Sparkles className="w-4 h-4" />
                  VIEW COMPREHENSIVE IMPACT DASHBOARD
                </button>
              </div>
            </div>
          )}

          {activeTab === 'badges' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {user.badges.map((badge) => (
                <div
                  key={badge.id}
                  className={`p-4 rounded-2xl border transition-all flex items-start gap-3.5 ${
                    badge.isUnlocked
                      ? 'bg-gradient-to-br from-emerald-950/30 to-slate-900 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                      : 'bg-white/[0.02] border-white/5 opacity-60'
                  }`}
                >
                  <div className="text-3xl p-2 rounded-xl bg-slate-900 border border-white/10 shadow-inner">
                    {badge.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h5 className="text-sm font-bold text-white font-heading">{badge.name}</h5>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                        badge.rarity === 'Legendary'
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                          : badge.rarity === 'Epic'
                          ? 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                      }`}>
                        {badge.rarity}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{badge.description}</p>
                    {badge.isUnlocked ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 mt-2">
                        <CheckCircle2 className="w-3 h-3" />
                        Unlocked {badge.unlockedAt}
                      </span>
                    ) : (
                      <div className="mt-2 text-[10px] font-mono text-slate-400">
                        Progress: {badge.progress} / {badge.target}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'rewards' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/20 flex items-center justify-between">
                <div>
                  <div className="text-xs font-mono text-slate-400">AVAILABLE ECOPOINTS</div>
                  <div className="text-2xl font-bold font-mono text-emerald-400">{user.ecoPoints.toLocaleString()} PTS</div>
                </div>
                <span className="text-xs text-slate-400 max-w-xs text-right">
                  Points can be redeemed for real verified planetary restoration or sustainable gear.
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 flex flex-col justify-between">
                  <div>
                    <span className="text-2xl mb-2 block">🌳</span>
                    <h5 className="text-sm font-bold text-white">Plant 5 Native Mangroves</h5>
                    <p className="text-xs text-slate-400 mt-1">
                      Dedicated coastal mangrove saplings planted & geotagged in Dumas Sanctuary.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/5">
                    <span className="text-xs font-mono font-bold text-emerald-400">1,500 EcoPoints</span>
                    <button className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs">
                      Redeem
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 flex flex-col justify-between">
                  <div>
                    <span className="text-2xl mb-2 block">💧</span>
                    <h5 className="text-sm font-bold text-white">Clean Water Filter Kit</h5>
                    <p className="text-xs text-slate-400 mt-1">
                      Sponsor a community gravity ceramic water filter for rural schools.
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/5">
                    <span className="text-xs font-mono font-bold text-emerald-400">3,000 EcoPoints</span>
                    <button className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs">
                      Redeem
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
