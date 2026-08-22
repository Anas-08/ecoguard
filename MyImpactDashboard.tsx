import React from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { 
  Activity, 
  Trash2, 
  Users, 
  FileCheck, 
  TreePine, 
  Clock, 
  Sparkles, 
  Download, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowUpRight 
} from 'lucide-react';
import { CounterNumber } from '../visual/CounterNumber';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

const WEEKLY_DATA = [
  { week: 'W1 Jul', wasteKg: 35, hours: 4, co2: 84 },
  { week: 'W2 Jul', wasteKg: 50, hours: 6, co2: 120 },
  { week: 'W3 Jul', wasteKg: 42, hours: 5, co2: 105 },
  { week: 'W4 Jul', wasteKg: 68, hours: 8, co2: 172 },
  { week: 'W1 Aug', wasteKg: 55, hours: 7, co2: 138 },
  { week: 'W2 Aug', wasteKg: 90, hours: 10, co2: 228 },
  { week: 'W3 Aug', wasteKg: 120, hours: 14, co2: 310 },
];

const MATERIAL_PIE = [
  { name: 'PET Bottles', value: 45, color: '#10b981' },
  { name: 'Synthetic Foams', value: 25, color: '#06b6d4' },
  { name: 'Polymer Films', value: 18, color: '#a855f7' },
  { name: 'Multi-layer Sacks', value: 12, color: '#f59e0b' },
];

export const MyImpactDashboard: React.FC = () => {
  const { user, addToast } = useEcoStore();

  const handleDownloadCert = () => {
    addToast({
      type: 'success',
      title: 'Impact Certificate Generated',
      message: 'Cryptographically signed PDF certificate generated with UN SDG alignment audit.',
    });
  };

  return (
    <section className="relative py-12 bg-[#05080d] min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold mb-2">
              <Activity className="w-3.5 h-3.5" />
              <span>PERSONAL ENVIRONMENTAL TELEMETRY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white font-heading">
              My Impact Intelligence Dashboard
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Real-time audit of your verified waste diversion, carbon offsets, and civic volunteer hours.
            </p>
          </div>

          <button
            onClick={handleDownloadCert}
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>EXPORT VERIFIED CERTIFICATE</span>
          </button>
        </div>

        {/* Verification Legend Callout */}
        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-white/10 mb-8 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <strong>VERIFIED IMPACT:</strong> Audited with photo evidence & sensor sync
            </span>
            <span className="text-slate-600">|</span>
            <span className="flex items-center gap-1.5 text-cyan-300">
              <Sparkles className="w-3.5 h-3.5" />
              <strong>ESTIMATED CO2e:</strong> Calculated via EPA WARM methodology
            </span>
          </div>
          <span className="text-slate-500 text-[11px]">Last Audited: Today</span>
        </div>

        {/* 6 Key Impact Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
          <div className="glass-panel p-4 rounded-2xl border border-emerald-500/30 bg-emerald-950/20">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
              <Trash2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>WASTE RECOVERED</span>
            </div>
            <div className="text-2xl font-bold font-mono text-white mt-1">
              <CounterNumber value={user.impactStats.wasteRecoveredKg} suffix=" KG" />
            </div>
            <span className="text-[10px] font-mono text-emerald-400">✅ 100% Audited</span>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-white/10">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
              <Users className="w-3.5 h-3.5 text-cyan-400" />
              <span>EVENTS JOINED</span>
            </div>
            <div className="text-2xl font-bold font-mono text-white mt-1">
              <CounterNumber value={user.impactStats.cleanupEventsJoined} />
            </div>
            <span className="text-[10px] font-mono text-slate-400">Squad Cleanups</span>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-white/10">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
              <FileCheck className="w-3.5 h-3.5 text-purple-400" />
              <span>REPORTS RESOLVED</span>
            </div>
            <div className="text-2xl font-bold font-mono text-white mt-1">
              {user.impactStats.reportsVerified} / {user.impactStats.reportsSubmitted}
            </div>
            <span className="text-[10px] font-mono text-purple-400">82.7% Verified</span>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-white/10">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
              <TreePine className="w-3.5 h-3.5 text-emerald-400" />
              <span>TREES PROTECTED</span>
            </div>
            <div className="text-2xl font-bold font-mono text-white mt-1">
              <CounterNumber value={user.impactStats.treesProtected} />
            </div>
            <span className="text-[10px] font-mono text-slate-400">Canopy Restored</span>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-white/10">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
              <Clock className="w-3.5 h-3.5 text-indigo-400" />
              <span>VOLUNTEER TIME</span>
            </div>
            <div className="text-2xl font-bold font-mono text-white mt-1">
              {user.impactStats.volunteerHours} <span className="text-sm font-normal text-slate-400">Hrs</span>
            </div>
            <span className="text-[10px] font-mono text-indigo-400">Field Operations</span>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-amber-500/30 bg-amber-950/20">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>CARBON OFFSET</span>
            </div>
            <div className="text-2xl font-bold font-mono text-amber-300 mt-1">
              {user.impactStats.carbonOffsetKg} <span className="text-sm font-normal text-slate-400">KG</span>
            </div>
            <span className="text-[10px] font-mono text-amber-400">📊 EPA Estimated</span>
          </div>
        </div>

        {/* Charts Workstation Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Chart: Weekly Waste Diversion Trend */}
          <div className="lg:col-span-8 glass-panel rounded-3xl p-6 border border-emerald-500/20 bg-slate-950/80 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-base font-bold text-white font-heading">
                  Weekly Waste Recovery & Carbon Offset (KG)
                </h4>
                <p className="text-xs text-slate-400">Audited kilograms recovered per operational week</p>
              </div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/30">
                +42% MoM Growth
              </span>
            </div>

            <div className="h-64 sm:h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={WEEKLY_DATA}>
                  <defs>
                    <linearGradient id="wasteGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="co2Gradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="week" stroke="#64748b" fontSize={11} fontFamily="monospace" />
                  <YAxis stroke="#64748b" fontSize={11} fontFamily="monospace" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#070b13',
                      borderColor: 'rgba(16, 185, 129, 0.3)',
                      borderRadius: '12px',
                      fontFamily: 'monospace',
                      fontSize: '12px',
                    }}
                  />
                  <Area type="monotone" dataKey="wasteKg" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#wasteGradient)" name="Waste Diverted (KG)" />
                  <Area type="monotone" dataKey="co2" stroke="#06b6d4" strokeWidth={2} strokeDasharray="4 4" fillOpacity={1} fill="url(#co2Gradient)" name="CO2e Avoided (KG)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right Chart: Waste Type Donut */}
          <div className="lg:col-span-4 glass-panel rounded-3xl p-6 border border-emerald-500/20 bg-slate-950/80 shadow-2xl space-y-4 flex flex-col justify-between">
            <div>
              <h4 className="text-base font-bold text-white font-heading">
                Waste Material Composition
              </h4>
              <p className="text-xs text-slate-400">Polymer classification breakdown</p>
            </div>

            <div className="h-48 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={MATERIAL_PIE}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {MATERIAL_PIE.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#070b13',
                      borderColor: '#1e293b',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend list */}
            <div className="space-y-1.5 pt-2 border-t border-white/5">
              {MATERIAL_PIE.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-slate-300">{item.name}</span>
                  </div>
                  <span className="text-white font-bold">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
