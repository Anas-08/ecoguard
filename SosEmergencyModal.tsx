import React from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { ShieldAlert, PhoneCall, AlertTriangle, X, Flame, Droplet, Skull } from 'lucide-react';

export const SosEmergencyModal: React.FC = () => {
  const { sosModalOpen, setSosModalOpen, setActiveTab } = useEcoStore();

  if (!sosModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-xl glass-panel rounded-3xl overflow-hidden shadow-2xl border border-rose-500/40 bg-slate-950/95">
        {/* Urgent Header */}
        <div className="p-6 bg-gradient-to-r from-rose-950/90 to-slate-950 border-b border-rose-500/20 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.4)]">
              <ShieldAlert className="w-7 h-7 animate-pulse" />
            </div>
            <div>
              <div className="text-xs font-mono font-bold text-rose-400">RAPID ENVIRONMENTAL RESPONSE</div>
              <h3 className="text-xl font-bold text-white font-heading">Hazardous Incident SOS Hotline</h3>
            </div>
          </div>
          <button
            onClick={() => setSosModalOpen(false)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 leading-relaxed">
            <strong>CRITICAL PROTOCOL:</strong> If you observe active chemical spills, toxic gas leaks, or wild habitat fires threatening human life or drinking water aquifers, contact official disaster hotlines immediately.
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold text-slate-300">EMERGENCY CIVIC DIRECTORIES (INDIA & GLOBAL)</h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Flame className="w-5 h-5 text-amber-400" />
                  <div>
                    <div className="text-xs font-bold text-white">Fire & Hazmat</div>
                    <div className="text-[10px] text-slate-400 font-mono">National Fire Line</div>
                  </div>
                </div>
                <a
                  href="tel:101"
                  className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-mono font-bold text-xs flex items-center gap-1"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  101
                </a>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Droplet className="w-5 h-5 text-cyan-400" />
                  <div>
                    <div className="text-xs font-bold text-white">Pollution Control</div>
                    <div className="text-[10px] text-slate-400 font-mono">State Board (GPCB)</div>
                  </div>
                </div>
                <a
                  href="tel:18002336600"
                  className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-mono font-bold text-xs flex items-center gap-1"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  CALL
                </a>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setSosModalOpen(false);
                setActiveTab('report');
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-mono font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(244,63,94,0.3)]"
            >
              <AlertTriangle className="w-4 h-4" />
              DISPATCH RAPID SATELLITE HAZARD REPORT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
