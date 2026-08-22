import React from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { EarthGlobeCanvas } from '../visual/EarthGlobeCanvas';
import { CounterNumber } from '../visual/CounterNumber';
import { 
  ArrowRight, 
  MapPin, 
  PlusCircle, 
  ShieldCheck, 
  Sparkles, 
  Activity, 
  Flame, 
  Camera 
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { setActiveTab, telemetry, setSosModalOpen } = useEcoStore();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-6 pb-16">
      {/* Background Radial Ambient Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[600px] sm:h-[900px] rounded-full bg-emerald-500/10 blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] rounded-full bg-cyan-500/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Copy & CTA */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Top Mission Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold shadow-[0_0_20px_rgba(16,185,129,0.2)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              <span>GLOBAL ENVIRONMENTAL COMMAND PLATFORM</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white font-heading uppercase leading-[1.08]">
                BUILD A <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 text-glow-emerald">CLEANER WORLD.</span> TOGETHER.
              </h1>
              <p className="text-lg sm:text-xl text-slate-300 font-sans max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
                “Technology, people and action working together to protect the planet.”
              </p>
            </div>

            {/* Quick Micro Value Prop Chips */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs font-mono text-slate-400">
              <span className="px-2.5 py-1 rounded-lg bg-slate-900/80 border border-white/5 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                AI-Powered Vision
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-900/80 border border-white/5 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-cyan-400" />
                Live Sentinel GIS
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-900/80 border border-white/5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Verified Impact Points
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => setActiveTab('report')}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-mono font-bold text-sm flex items-center justify-center gap-2.5 shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:shadow-[0_0_40px_rgba(16,185,129,0.7)] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <PlusCircle className="w-4 h-4" />
                <span>REPORT AN ISSUE</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveTab('ecolive')}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-white font-mono font-bold text-sm border border-white/15 hover:border-cyan-500/50 flex items-center justify-center gap-2.5 transition-all shadow-lg hover:shadow-[0_0_25px_rgba(6,182,212,0.25)]"
              >
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>EXPLORE ECOLIVE</span>
              </button>

              <button
                onClick={() => setActiveTab('scanner')}
                className="w-full sm:w-auto px-5 py-4 rounded-xl bg-cyan-950/40 hover:bg-cyan-900/60 text-cyan-300 font-mono font-semibold text-sm border border-cyan-500/30 flex items-center justify-center gap-2 transition-all"
                title="Launch AI Camera Scanner"
              >
                <Camera className="w-4 h-4 text-cyan-400" />
                <span>AI SCANNER</span>
              </button>
            </div>

            {/* Quick Live Telemetry Strip */}
            <div className="pt-4 grid grid-cols-3 gap-3 border-t border-white/10 max-w-lg mx-auto lg:mx-0">
              <div>
                <div className="text-[11px] font-mono text-slate-400">ACTIVE GUARDIANS</div>
                <div className="text-lg sm:text-xl font-bold font-mono text-white mt-0.5">
                  <CounterNumber value={telemetry.activeGuardiansOnline} />
                </div>
              </div>

              <div>
                <div className="text-[11px] font-mono text-slate-400">WASTE DIVERTED</div>
                <div className="text-lg sm:text-xl font-bold font-mono text-emerald-400 mt-0.5">
                  <CounterNumber value={telemetry.wasteRecoveredKg} suffix=" KG" />
                </div>
              </div>

              <div>
                <div className="text-[11px] font-mono text-slate-400">PROJECTS DONE</div>
                <div className="text-lg sm:text-xl font-bold font-mono text-cyan-400 mt-0.5">
                  <CounterNumber value={telemetry.projectsCompleted} />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Earth Globe Canvas & Orbital HUD */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-[480px] aspect-square rounded-full flex items-center justify-center">
              {/* Radar sweep ring */}
              <div className="absolute inset-0 rounded-full border border-emerald-500/20 pointer-events-none" />
              <div className="absolute -inset-6 rounded-full border border-dashed border-emerald-500/10 pointer-events-none animate-spin [animation-duration:90s]" />
              
              {/* Interactive 3D Canvas */}
              <EarthGlobeCanvas className="w-full h-full" interactive={true} />

              {/* Floating Telemetry Glass Tag #1 */}
              <div className="absolute -top-2 left-4 glass-panel p-2.5 rounded-xl border border-emerald-500/30 text-left shadow-xl hidden sm:block animate-pulse">
                <div className="text-[9px] font-mono text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  SENSOR STREAM ACTIVE
                </div>
                <div className="text-xs font-bold text-white font-mono">18,920 Sentinel Nodes</div>
              </div>

              {/* Floating Telemetry Glass Tag #2 */}
              <div className="absolute -bottom-2 right-4 glass-panel p-2.5 rounded-xl border border-cyan-500/30 text-left shadow-xl hidden sm:block">
                <div className="text-[9px] font-mono text-cyan-400 font-bold">CO2 OFFSET INDEX</div>
                <div className="text-xs font-bold text-white font-mono">{telemetry.estimatedCarbonOffsetTons} Tons CO2e</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
