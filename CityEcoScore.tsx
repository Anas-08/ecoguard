import React from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { 
  Building2, 
  Wind, 
  Droplets, 
  Trash2, 
  TreePine, 
  Users, 
  Sparkles, 
  ArrowRightLeft, 
  Info, 
  CheckCircle2, 
  AlertTriangle 
} from 'lucide-react';
import { 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  ResponsiveContainer, 
  Tooltip 
} from 'recharts';
import { sound } from '../../utils/soundEngine';

export const CityEcoScore: React.FC = () => {
  const { 
    cityScores, 
    selectedCity, 
    setSelectedCity, 
    compareCity, 
    setCompareCity, 
    setMethodologyModalOpen 
  } = useEcoStore();

  const activeData = cityScores[selectedCity] || cityScores['Surat'];
  const compareData = compareCity ? cityScores[compareCity] : null;

  const radarData = [
    {
      subject: 'Air Quality',
      A: activeData.breakdown.airQuality.score,
      B: compareData ? compareData.breakdown.airQuality.score : 0,
      fullMark: 100,
    },
    {
      subject: 'Water Health',
      A: activeData.breakdown.waterHealth.score,
      B: compareData ? compareData.breakdown.waterHealth.score : 0,
      fullMark: 100,
    },
    {
      subject: 'Waste Mgmt',
      A: activeData.breakdown.wasteManagement.score,
      B: compareData ? compareData.breakdown.wasteManagement.score : 0,
      fullMark: 100,
    },
    {
      subject: 'Greenery',
      A: activeData.breakdown.urbanGreenery.score,
      B: compareData ? compareData.breakdown.urbanGreenery.score : 0,
      fullMark: 100,
    },
    {
      subject: 'Civic Action',
      A: activeData.breakdown.communityAction.score,
      B: compareData ? compareData.breakdown.communityAction.score : 0,
      fullMark: 100,
    },
  ];

  return (
    <section className="relative py-12 bg-[#05080d] min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold mb-2">
              <Building2 className="w-3.5 h-3.5" />
              <span>MUNICIPAL ENVIRONMENTAL INDEX</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white font-heading">
              City Eco Score Matrix
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Multi-dimensional planetary intelligence combining satellite atmospheric data, urban recycling rates, and grassroots citizen action.
            </p>
          </div>

          <button
            onClick={() => setMethodologyModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-slate-900 border border-white/10 hover:border-emerald-500/30 text-xs font-mono text-slate-300 flex items-center gap-2 transition-all self-start md:self-auto"
          >
            <Info className="w-3.5 h-3.5 text-emerald-400" />
            <span>Score Methodology</span>
          </button>
        </div>

        {/* City Switcher & Comparison Bar */}
        <div className="glass-panel p-4 rounded-2xl border border-white/10 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto no-scrollbar">
            <span className="text-xs font-mono text-slate-400 mr-2 shrink-0">SELECT PRIMARY CITY:</span>
            {Object.keys(cityScores).map((cityName) => (
              <button
                key={cityName}
                onClick={() => {
                  sound.playClick();
                  setSelectedCity(cityName);
                }}
                className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all shrink-0 ${
                  selectedCity === cityName
                    ? 'bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-white/5'
                }`}
              >
                {cityName}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <ArrowRightLeft className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="text-xs font-mono text-slate-400 shrink-0">COMPARE:</span>
            <select
              value={compareCity || ''}
              onChange={(e) => {
                sound.playClick();
                setCompareCity(e.target.value || null);
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono text-cyan-300 focus:outline-none"
            >
              <option value="">None (Single View)</option>
              {Object.keys(cityScores).filter((c) => c !== selectedCity).map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Scorecard Matrix Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Overall City Score & Radar Chart */}
          <div className="lg:col-span-6 glass-panel-glow rounded-3xl p-6 sm:p-8 border border-emerald-500/30 bg-slate-950/90 shadow-2xl space-y-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-mono text-slate-400">{activeData.country}</span>
                  <h3 className="text-3xl font-black text-white font-heading">{activeData.city}</h3>
                  <div className="text-xs font-mono text-slate-400 mt-0.5">
                    Rank #{activeData.rankInCountry} in {activeData.country}
                  </div>
                </div>

                {/* Big Score Badge */}
                <div className="text-right">
                  <div className="text-4xl sm:text-5xl font-black font-mono text-emerald-400 text-glow-emerald">
                    {activeData.overallScore} <span className="text-lg text-slate-400 font-normal">/ 100</span>
                  </div>
                  <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold">
                    Grade {activeData.grade}
                  </span>
                </div>
              </div>

              {/* Radar Chart */}
              <div className="h-64 sm:h-72 w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                    <PolarGrid stroke="#1e293b" />
                    <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={11} fontFamily="monospace" />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#334155" fontSize={9} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#070b13',
                        borderColor: 'rgba(16, 185, 129, 0.3)',
                        borderRadius: '10px',
                        fontSize: '12px',
                        fontFamily: 'monospace',
                      }}
                    />
                    <Radar name={activeData.city} dataKey="A" stroke="#10b981" fill="#10b981" fillOpacity={0.4} strokeWidth={2} />
                    {compareData && (
                      <Radar name={compareData.city} dataKey="B" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.3} strokeWidth={2} strokeDasharray="3 3" />
                    )}
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {compareData && (
                <div className="flex items-center justify-center gap-6 text-xs font-mono pt-2">
                  <span className="flex items-center gap-2 text-emerald-400 font-bold">
                    <span className="w-3 h-3 rounded-full bg-emerald-500" />
                    {activeData.city} ({activeData.overallScore}/100)
                  </span>
                  <span className="flex items-center gap-2 text-cyan-400 font-bold">
                    <span className="w-3 h-3 rounded-full bg-cyan-500" />
                    {compareData.city} ({compareData.overallScore}/100)
                  </span>
                </div>
              )}
            </div>

            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-[10px] font-mono text-slate-500 leading-relaxed">
              DataSource: {activeData.dataSource} (Updated: {new Date(activeData.lastUpdated).toLocaleDateString()})
            </div>
          </div>

          {/* Right Column: Category Breakdown & Recommendations */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* 5 Dimensional Category Cards */}
            <div className="space-y-2.5">
              {/* Air Quality */}
              <div className="glass-panel p-4 rounded-2xl border border-white/10 bg-slate-950/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                    <Wind className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white font-heading">Air Quality</div>
                    <div className="text-xs text-slate-400">{activeData.breakdown.airQuality.label}</div>
                  </div>
                </div>
                <div className="text-right font-mono">
                  <div className="text-lg font-bold text-cyan-400">{activeData.breakdown.airQuality.score}/100</div>
                  <div className="text-[10px] text-slate-500">AQI {activeData.breakdown.airQuality.aqi}</div>
                </div>
              </div>

              {/* Water Health */}
              <div className="glass-panel p-4 rounded-2xl border border-white/10 bg-slate-950/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                    <Droplets className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white font-heading">Water Health</div>
                    <div className="text-xs text-slate-400">{activeData.breakdown.waterHealth.label}</div>
                  </div>
                </div>
                <div className="text-right font-mono">
                  <div className="text-lg font-bold text-blue-400">{activeData.breakdown.waterHealth.score}/100</div>
                  <div className="text-[10px] text-slate-500">{activeData.breakdown.waterHealth.purityPercent}% Purity</div>
                </div>
              </div>

              {/* Waste Management */}
              <div className="glass-panel p-4 rounded-2xl border border-white/10 bg-slate-950/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                    <Trash2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white font-heading">Waste Management</div>
                    <div className="text-xs text-slate-400">{activeData.breakdown.wasteManagement.label}</div>
                  </div>
                </div>
                <div className="text-right font-mono">
                  <div className="text-lg font-bold text-emerald-400">{activeData.breakdown.wasteManagement.score}/100</div>
                  <div className="text-[10px] text-slate-500">{activeData.breakdown.wasteManagement.recyclingRatePercent}% Recycled</div>
                </div>
              </div>

              {/* Urban Greenery */}
              <div className="glass-panel p-4 rounded-2xl border border-white/10 bg-slate-950/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-600/10 border border-emerald-600/20 flex items-center justify-center text-emerald-400 shrink-0">
                    <TreePine className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white font-heading">Urban Greenery & Canopy</div>
                    <div className="text-xs text-slate-400">{activeData.breakdown.urbanGreenery.label}</div>
                  </div>
                </div>
                <div className="text-right font-mono">
                  <div className="text-lg font-bold text-emerald-400">{activeData.breakdown.urbanGreenery.score}/100</div>
                  <div className="text-[10px] text-slate-500">{activeData.breakdown.urbanGreenery.canopyCoverPercent}% Cover</div>
                </div>
              </div>

              {/* Community Action */}
              <div className="glass-panel p-4 rounded-2xl border border-white/10 bg-slate-950/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white font-heading">Civic Action Index</div>
                    <div className="text-xs text-slate-400">{activeData.breakdown.communityAction.label}</div>
                  </div>
                </div>
                <div className="text-right font-mono">
                  <div className="text-lg font-bold text-purple-400">{activeData.breakdown.communityAction.score}/100</div>
                  <div className="text-[10px] text-slate-500">{activeData.breakdown.communityAction.activeGuardians} Active</div>
                </div>
              </div>
            </div>

            {/* Recommendations Box */}
            <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/20 space-y-2">
              <h4 className="text-xs font-mono font-bold text-emerald-400">ACTIONABLE RECOMMENDATIONS TO ELEVATE SCORE:</h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {activeData.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
