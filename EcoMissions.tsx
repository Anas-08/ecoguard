import React, { useState } from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { MissionFrequency, EcoMission } from '../../types';
import { 
  Target, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  Gift, 
  Trophy, 
  Award, 
  TrendingUp, 
  Users, 
  Zap 
} from 'lucide-react';
import { sound } from '../../utils/soundEngine';

export const EcoMissions: React.FC = () => {
  const { missions, claimMissionReward, user, setActiveTab } = useEcoStore();
  const [selectedFrequency, setSelectedFrequency] = useState<MissionFrequency | 'ALL'>('ALL');

  const filteredMissions = missions.filter((m) => {
    if (selectedFrequency === 'ALL') return true;
    return m.frequency === selectedFrequency;
  });

  const getFrequencyBadge = (freq: MissionFrequency) => {
    switch (freq) {
      case 'DAILY':
        return 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30';
      case 'WEEKLY':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
      case 'COMMUNITY':
        return 'bg-purple-500/15 text-purple-300 border-purple-500/30';
      case 'GLOBAL':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.2)]';
    }
  };

  return (
    <section className="relative py-12 bg-[#05080d] min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold mb-2">
              <Target className="w-3.5 h-3.5" />
              <span>CIVIC RESTORATION MISSIONS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white font-heading">
              Gamified Environmental Missions
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Participate in verified daily actions, neighborhood audits, and global challenges to earn EcoPoints & planetary ranks.
            </p>
          </div>

          {/* Quick User Level Pill */}
          <div className="glass-panel px-4 py-2.5 rounded-2xl border border-emerald-500/30 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-mono font-bold text-sm">
              L{user.guardianLevel}
            </div>
            <div>
              <div className="text-xs font-bold text-white">{user.rankTitle}</div>
              <div className="text-[11px] font-mono text-emerald-400 font-bold">
                {user.ecoPoints.toLocaleString()} EcoPoints Available
              </div>
            </div>
          </div>
        </div>

        {/* Frequency Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar mb-8 pb-1 font-mono text-xs">
          {[
            { id: 'ALL', label: 'All Operations' },
            { id: 'DAILY', label: '⚡ Daily Missions' },
            { id: 'WEEKLY', label: '📅 Weekly Missions' },
            { id: 'COMMUNITY', label: '👥 Community Missions' },
            { id: 'GLOBAL', label: '🌍 Global Challenges' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                sound.playClick();
                setSelectedFrequency(tab.id as any);
              }}
              className={`px-4 py-2 rounded-xl transition-all border ${
                selectedFrequency === tab.id
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.2)] font-bold'
                  : 'bg-slate-900/60 text-slate-400 border-white/5 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Missions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMissions.map((mission) => {
            const isReadyToClaim = mission.isCompleted && !mission.isClaimed;
            const progressPercent = Math.min(100, Math.round((mission.progress / mission.target) * 100));

            return (
              <div
                key={mission.id}
                className={`glass-panel rounded-3xl p-6 border transition-all flex flex-col justify-between ${
                  isReadyToClaim
                    ? 'border-emerald-400/60 bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-950 shadow-[0_0_30px_rgba(16,185,129,0.25)] ring-1 ring-emerald-400/40'
                    : mission.isClaimed
                    ? 'border-white/5 opacity-75'
                    : 'border-white/10 hover:border-emerald-500/30'
                }`}
              >
                <div>
                  {/* Top Meta Bar */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${getFrequencyBadge(mission.frequency)}`}>
                      {mission.frequency}
                    </span>

                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      <span>{mission.expiresIn}</span>
                    </div>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-start gap-3 mt-2">
                    <div className="text-3xl p-2.5 rounded-2xl bg-slate-900 border border-white/10 shrink-0">
                      {mission.icon}
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white font-heading leading-snug">
                        {mission.title}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {mission.description}
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-5 space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-400">Mission Progress</span>
                      <span className="text-white font-bold">
                        {mission.progress.toLocaleString()} / {mission.target.toLocaleString()} {mission.unit}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden border border-white/5">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          mission.isCompleted
                            ? 'bg-emerald-400 shadow-[0_0_10px_#10b981]'
                            : 'bg-gradient-to-r from-emerald-500 to-cyan-400'
                        }`}
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Rewards & Action Claim */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="text-emerald-400 font-bold">+{mission.rewardPoints} PTS</span>
                    <span className="text-slate-600">|</span>
                    <span className="text-cyan-400 font-bold">+{mission.xpReward} XP</span>
                  </div>

                  {isReadyToClaim ? (
                    <button
                      onClick={() => claimMissionReward(mission.id)}
                      className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs flex items-center gap-1.5 shadow-[0_0_20px_rgba(16,185,129,0.5)] animate-bounce"
                    >
                      <Gift className="w-4 h-4" />
                      <span>CLAIM REWARD</span>
                    </button>
                  ) : mission.isClaimed ? (
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400 font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      CLAIMED
                    </span>
                  ) : (
                    <button
                      onClick={() => setActiveTab('report')}
                      className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs border border-white/10"
                    >
                      TAKE ACTION
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Leaderboard Teaser Callout */}
        <div className="mt-12 p-6 rounded-3xl glass-panel-glow border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white font-heading">
                Top 5% Monthly Guardian Ranking
              </h4>
              <p className="text-xs text-slate-400">
                You're ranked #2 in Surat and #4 globally. Complete 2 more weekly missions to unlock the Biosphere Commander badge.
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('leaderboard')}
            className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold text-xs border border-white/10 flex items-center gap-2 shrink-0 transition-all"
          >
            <span>VIEW GLOBAL LEADERBOARDS</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </button>
        </div>

      </div>
    </section>
  );
};
