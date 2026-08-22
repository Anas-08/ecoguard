import React from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { ShieldCheck, Database, Cpu, CheckCircle2, X, FileCheck, Layers, Award } from 'lucide-react';

export const TrustMethodologyModal: React.FC = () => {
  const { methodologyModalOpen, setMethodologyModalOpen } = useEcoStore();

  if (!methodologyModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-3xl glass-panel-glow rounded-3xl overflow-hidden shadow-2xl border border-emerald-500/30 bg-slate-950/95 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-emerald-950/80 to-slate-950 border-b border-white/10 flex items-start justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-mono font-bold text-emerald-400">TRANSPARENT SCIENTIFIC STANDARD</div>
              <h3 className="text-xl font-bold text-white font-heading">Trust, Verification & Data Methodology</h3>
            </div>
          </div>
          <button
            onClick={() => setMethodologyModalOpen(false)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-300">
          {/* Zero Greenwashing Pledge */}
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold font-mono text-xs">
              <CheckCircle2 className="w-4 h-4" />
              THE ZERO-GREENWASHING PLEDGE
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              EcoGuard never manufactures artificial claims or offsets. Every kilogram of waste recovered, every tree protected, and every sensor reading is strictly differentiated into:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 text-[11px] font-mono">
              <div className="p-2 rounded-lg bg-slate-900 border border-emerald-500/30 text-emerald-400">
                ✅ <strong>VERIFIED IMPACT</strong>
                <div className="text-slate-400 text-[10px] font-sans">Multi-party audited with photo evidence</div>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-amber-500/30 text-amber-300">
                📝 <strong>USER-ENTERED</strong>
                <div className="text-slate-400 text-[10px] font-sans">Crowdsourced citizen observation</div>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-cyan-500/30 text-cyan-300">
                📊 <strong>ESTIMATED CO2e</strong>
                <div className="text-slate-400 text-[10px] font-sans">Calculated via EPA WARM model</div>
              </div>
            </div>
          </div>

          {/* Data Sources */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-slate-200 flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-400" />
              INTEGRATED SENSOR & SATELLITE TELEMETRY
            </h4>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between">
                <div>
                  <span className="font-bold text-white">Copernicus Sentinel-5P TROPOMI</span>
                  <p className="text-slate-400 text-[11px]">Atmospheric NO2, SO2, Carbon Monoxide, and Methane column density.</p>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                  Daily Orbit
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between">
                <div>
                  <span className="font-bold text-white">OpenAQ Global Air Feed API</span>
                  <p className="text-slate-400 text-[11px]">Ground-truth PM2.5, PM10, and Ozone from 18,000+ reference monitoring stations.</p>
                </div>
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">
                  15-Min Sync
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between">
                <div>
                  <span className="font-bold text-white">EcoGuard Sentinel Mesh Network</span>
                  <p className="text-slate-400 text-[11px]">Decentralized citizen IoT turbidity probes, acoustic wildfire listeners, and plastic booms.</p>
                </div>
                <span className="text-[10px] font-mono text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded">
                  Realtime LoRaWAN
                </span>
              </div>
            </div>
          </div>

          {/* AI Vision Architecture */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-slate-200 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-400" />
              ECOGUARD VISION AI ARCHITECTURE
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Our vision pipeline uses multi-stage object detection trained on 450,000+ annotated environmental damage images. The model identifies polymer types (PET, HDPE, PVC, LDPE, PP, PS) and flags severe toxic hazards. Confidence scores below 85% are automatically routed to human Guardian moderators before municipal alert dispatch.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-slate-900/90 flex justify-end">
          <button
            onClick={() => setMethodologyModalOpen(false)}
            className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs"
          >
            I UNDERSTAND
          </button>
        </div>
      </div>
    </div>
  );
};
