import React, { useState } from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { 
  Trophy, 
  Globe, 
  Flag, 
  Building2, 
  Users, 
  Sparkles, 
  Award, 
  ShieldCheck, 
  Trash2, 
  CheckCircle2 
} from 'lucide-react';
import { CounterNumber } from '../visual/CounterNumber';
import { sound } from '../../utils/soundEngine';

export const LeaderboardSection: React.FC = () => {
  const { leaderboards, user, setAuthModalOpen } = useEcoStore();
  const [activeTab, setActiveTab] = useState<'global' | 'country' | 'city'>('global');

  const currentList = leaderboards[activeTab];

  return (
    <section className="relative py-12 bg-[#05080d] min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold mb-2">
            <Trophy className="w-3.5 h-3.5" />
            <span>GLOBAL CIVIC IMPACT REGISTRY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-heading">
            Guardian Ranks & Leaderboards
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Celebrating collective restoration and verified citizen science. Ranks are determined by audited environmental action and community leadership.
          </p>
        </div>

        {/* User Guardian Summary Banner */}
        <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-emerald-500/30 bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-950 shadow-2xl mb-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-20 h-20 rounded-2xl object-cover ring-2 ring-emerald-400 shadow-xl"
              />
              <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-emerald-500 to-cyan-400 text-slate-950 font-mono font-black text-xs px-2 py-0.5 rounded-full shadow-lg">
                LVL {user.guardianLevel}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <h3 className="text-2xl font-bold text-white font-heading">{user.name}</h3>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-md">
                  {user.handle}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">{user.rankTitle} • {user.city}, {user.country}</p>

              {/* Badges strip */}
              <div className="flex items-center justify-center sm:justify-start gap-2 mt-3">
                {user.badges.filter((b) => b.isUnlocked).map((b) => (
                  <span
                    key={b.id}
                    className="p-1.5 rounded-lg bg-slate-900 border border-white/10 text-lg shadow-sm"
                    title={`${b.name} - ${b.description}`}
                  >
                    {b.icon}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 border-t sm:border-t-0 sm:border-l border-white/10 pt-4 sm:pt-0 sm:pl-8 text-center sm:text-left">
            <div>
              <div className="text-xs font-mono text-slate-400">TOTAL ECOPOINTS</div>
              <div className="text-2xl sm:text-3xl font-bold font-mono text-emerald-400 mt-0.5">
                <CounterNumber value={user.ecoPoints} />
              </div>
            </div>

            <div>
              <div className="text-xs font-mono text-slate-400">VERIFIED WASTE</div>
              <div className="text-2xl sm:text-3xl font-bold font-mono text-cyan-400 mt-0.5">
                {user.impactStats.wasteRecoveredKg} KG
              </div>
            </div>
          </div>
        </div>

        {/* Tab Controls: Global, Country, City */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 font-mono text-xs">
            <button
              onClick={() => { sound.playClick(); setActiveTab('global'); }}
              className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 border ${
                activeTab === 'global'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.2)] font-bold'
                  : 'bg-slate-900/60 text-slate-400 border-white/5 hover:text-white'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Global Standings</span>
            </button>

            <button
              onClick={() => { sound.playClick(); setActiveTab('country'); }}
              className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 border ${
                activeTab === 'country'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.2)] font-bold'
                  : 'bg-slate-900/60 text-slate-400 border-white/5 hover:text-white'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>India</span>
            </button>

            <button
              onClick={() => { sound.playClick(); setActiveTab('city'); }}
              className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 border ${
                activeTab === 'city'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.2)] font-bold'
                  : 'bg-slate-900/60 text-slate-400 border-white/5 hover:text-white'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Surat</span>
            </button>
          </div>

          <div className="text-xs font-mono text-slate-500 hidden sm:block">
            AUDITED MONTHLY IMPACT
          </div>
        </div>

        {/* Leaderboard Table List */}
        <div className="glass-panel rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <div className="p-4 border-b border-white/5 bg-slate-900/60 grid grid-cols-12 text-xs font-mono font-bold text-slate-400">
            <div className="col-span-1 text-center">RANK</div>
            <div className="col-span-5 sm:col-span-5">GUARDIAN / SQUAD</div>
            <div className="col-span-3 sm:col-span-3 text-center">LOCATION</div>
            <div className="col-span-3 sm:col-span-3 text-right">ECOPOINTS</div>
          </div>

          <div className="divide-y divide-white/5">
            {currentList.map((entry) => {
              const isFirst = entry.rank === 1;
              const isUser = entry.isCurrentUser;

              return (
                <div
                  key={entry.id}
                  className={`p-4 grid grid-cols-12 items-center transition-all ${
                    isUser
                      ? 'bg-emerald-500/10 border-l-4 border-emerald-400 shadow-inner'
                      : 'hover:bg-white/[0.02]'
                  }`}
                >
                  {/* Rank Column */}
                  <div className="col-span-1 text-center font-mono font-black text-sm">
                    {isFirst ? (
                      <span className="inline-block px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                        👑 #1
                      </span>
                    ) : (
                      <span className={isUser ? 'text-emerald-400' : 'text-slate-400'}>
                        #{entry.rank}
                      </span>
                    )}
                  </div>

                  {/* User Profile */}
                  <div className="col-span-5 flex items-center gap-3">
                    <img
                      src={entry.avatar}
                      alt={entry.name}
                      className="w-10 h-10 rounded-xl object-cover border border-white/10 shadow-sm shrink-0"
                    />
                    <div>
                      <div className="text-sm font-bold text-white font-heading flex items-center gap-1.5">
                        <span>{entry.name}</span>
                        {isUser && (
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-500 text-slate-950 font-black">
                            YOU
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                        <span className="text-emerald-400 font-semibold">LVL {entry.guardianLevel}</span>
                        <span>•</span>
                        <span>{entry.wasteRecoveredKg} kg diverted</span>
                      </div>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="col-span-3 text-center text-xs font-mono text-slate-300 truncate">
                    {entry.city}, {entry.country}
                  </div>

                  {/* EcoPoints */}
                  <div className="col-span-3 text-right">
                    <div className="text-base font-bold font-mono text-emerald-400">
                      {entry.ecoPoints.toLocaleString()} <span className="text-xs text-slate-400">PTS</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
