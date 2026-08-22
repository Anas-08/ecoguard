import React, { useState, useEffect } from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { CounterNumber } from '../visual/CounterNumber';
import { 
  Globe, 
  Wind, 
  Droplets, 
  Trash2, 
  TreePine, 
  Users, 
  Sparkles, 
  Info, 
  RefreshCw, 
  CheckCircle2, 
  ArrowUpRight 
} from 'lucide-react';

export const LivePlanetStatus: React.FC = () => {
  const { telemetry, incrementTelemetry, setMethodologyModalOpen, setActiveTab } = useEcoStore();
  const [isSimulating, setIsSimulating] = useState(true);

  // Periodic subtle live counter increment to simulate real-time waste diversion happening globally
  useEffect(() => {
    if (!isSimulating) return;
    const interval = setInterval(() => {
      const randomDelta = Math.floor(Math.random() * 3) + 1; // 1-3 kg
      incrementTelemetry(randomDelta);
    }, 4000);

    return () => clearInterval(interval);
  }, [isSimulating, incrementTelemetry]);

  const cards = [
    {
      title: 'PLANET HEALTH INDEX',
      value: telemetry.planetaryHealthIndex,
      suffix: '%',
      subtext: 'Optimal Biosphere Equilibrium',
      icon: Globe,
      color: 'emerald',
      borderColor: 'border-emerald-500/30',
      textColor: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
    },
    {
      title: 'AIR QUALITY (MEAN AQI)',
      value: telemetry.airQualityMeanAqi,
      suffix: ' AQI',
      subtext: 'Copernicus TROPOMI Ground Sync',
      icon: Wind,
      color: 'cyan',
      borderColor: 'border-cyan-500/30',
      textColor: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
    },
    {
      title: 'WATER HEALTH INDEX',
      value: telemetry.waterHealthIndex,
      suffix: '%',
      subtext: 'Marine & Freshwater Basin Index',
      icon: Droplets,
      color: 'blue',
      borderColor: 'border-blue-500/30',
      textColor: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'WASTE RECOVERED',
      value: telemetry.wasteRecoveredKg,
      suffix: ' KG',
      subtext: '100% Diverted from Ecosystems',
      icon: Trash2,
      color: 'emerald',
      borderColor: 'border-emerald-500/40',
      textColor: 'text-emerald-300',
      bgColor: 'bg-emerald-500/15',
      highlight: true,
    },
    {
      title: 'TREES PROTECTED',
      value: telemetry.treesProtected,
      suffix: '',
      subtext: 'Urban Canopy & Native Forests',
      icon: TreePine,
      color: 'emerald',
      borderColor: 'border-emerald-500/30',
      textColor: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
    },
    {
      title: 'ACTIVE GUARDIANS',
      value: telemetry.activeGuardiansOnline,
      suffix: '',
      subtext: 'Civic Stewards Online Now',
      icon: Users,
      color: 'cyan',
      borderColor: 'border-cyan-500/30',
      textColor: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
    },
    {
      title: 'CARBON OFFSET',
      value: Math.round(telemetry.estimatedCarbonOffsetTons),
      suffix: ' Tons',
      subtext: 'Certified EPA WARM Equivalent',
      icon: Sparkles,
      color: 'amber',
      borderColor: 'border-amber-500/30',
      textColor: 'text-amber-400',
      bgColor: 'bg-amber-500/10',
    },
    {
      title: 'PROJECTS COMPLETED',
      value: telemetry.projectsCompleted,
      suffix: '',
      subtext: 'Restoration Sites Verified',
      icon: CheckCircle2,
      color: 'indigo',
      borderColor: 'border-indigo-500/30',
      textColor: 'text-indigo-400',
      bgColor: 'bg-indigo-500/10',
    },
  ];

  return (
    <section className="relative py-12 bg-slate-950/60 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">
                REAL-TIME TELEMETRY MATRIX
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white font-heading mt-1">
              Live Planetary Health Status
            </h2>
          </div>

          {/* Data Disclaimer Pill & Simulator Switch */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setMethodologyModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-white/10 hover:border-emerald-500/40 text-xs font-mono text-slate-300 transition-all"
            >
              <Info className="w-3.5 h-3.5 text-emerald-400" />
              <span>Data Source & Methodology</span>
            </button>

            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all border ${
                isSimulating
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  : 'bg-slate-900 text-slate-400 border-white/10'
              }`}
              title="Toggle Live Stream Simulation"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
              <span>{isSimulating ? 'Live Stream Active' : 'Stream Paused'}</span>
            </button>
          </div>
        </div>

        {/* 8-Card Telemetry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className={`glass-panel p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${card.borderColor} ${
                  card.highlight ? 'bg-gradient-to-br from-emerald-950/40 via-slate-900/90 to-slate-950 shadow-[0_0_25px_rgba(16,185,129,0.15)]' : 'bg-slate-950/80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-400 font-semibold tracking-wider">
                    {card.title}
                  </span>
                  <div className={`w-8 h-8 rounded-lg ${card.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-4 h-4 ${card.textColor}`} />
                  </div>
                </div>

                <div className="mt-3">
                  <div className={`text-2xl sm:text-3xl font-bold font-mono ${card.textColor}`}>
                    <CounterNumber value={card.value} suffix={card.suffix} />
                  </div>
                  <div className="text-xs text-slate-400 mt-1 font-sans font-light">
                    {card.subtext}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footnote on transparent scientific data */}
        <div className="mt-6 p-3 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-400 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-400">●</span>
            <span>Simulated & Ground Sentinel calibrated telemetry data. All real-world audits verified with cryptographic photo hashes.</span>
          </div>
          <button
            onClick={() => setActiveTab('ecolive')}
            className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 shrink-0"
          >
            <span>View Interactive GIS Telemetry</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
};
