import React from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { ShieldCheck, Globe, Database, Cpu, CheckCircle2, ArrowUpRight, Heart, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveTab, setMethodologyModalOpen, setSosModalOpen } = useEcoStore();

  return (
    <footer className="w-full bg-[#03060a] border-t border-white/5 pt-16 pb-28 xl:pb-16 text-slate-400 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/5">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-600 p-0.5 shadow-[0_0_15px_rgba(16,185,129,0.4)]">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                </div>
              </div>
              <span className="text-xl font-black tracking-wider text-white font-heading">
                ECO<span className="text-emerald-400">GUARD</span>
              </span>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Next-generation environmental command center + community platform + AI-powered civic technology product. People, planet, and action working together.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Zero-Greenwashing Audited
              </span>
            </div>
          </div>

          {/* Platform Links */}
          <div className="space-y-3">
            <h5 className="text-xs font-mono font-bold text-slate-200 tracking-wider">PLATFORM</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => setActiveTab('ecolive')} className="hover:text-emerald-400 transition-colors">
                  EcoLive GIS Map
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('scanner')} className="hover:text-emerald-400 transition-colors">
                  Vision AI Scanner
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('report')} className="hover:text-emerald-400 transition-colors">
                  Report Eco Issue
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('missions')} className="hover:text-emerald-400 transition-colors">
                  Eco Missions & XP
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('projects')} className="hover:text-emerald-400 transition-colors">
                  Field Restoration
                </button>
              </li>
            </ul>
          </div>

          {/* Intelligence & Data */}
          <div className="space-y-3">
            <h5 className="text-xs font-mono font-bold text-slate-200 tracking-wider">INTELLIGENCE</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => setActiveTab('cityscore')} className="hover:text-emerald-400 transition-colors">
                  City Eco Score Matrix
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('ai')} className="hover:text-emerald-400 transition-colors">
                  Eco AI Assistant
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('impact')} className="hover:text-emerald-400 transition-colors">
                  My Impact Analytics
                </button>
              </li>
              <li>
                <button onClick={() => setMethodologyModalOpen(true)} className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-emerald-400">
                  <span>Data Methodology</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('admin')} className="hover:text-emerald-400 transition-colors">
                  Admin Verification Hub
                </button>
              </li>
            </ul>
          </div>

          {/* Emergency & Civic */}
          <div className="space-y-3">
            <h5 className="text-xs font-mono font-bold text-slate-200 tracking-wider">EMERGENCY & CIVIC</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => setSosModalOpen(true)} className="text-rose-400 hover:text-rose-300 font-bold transition-colors">
                  🚨 Hazardous SOS Hotline
                </button>
              </li>
              <li>
                <span className="text-xs text-slate-500">Copernicus Sentinel Node v4.2</span>
              </li>
              <li>
                <span className="text-xs text-slate-500">OpenAQ Global Air Feed API</span>
              </li>
              <li>
                <span className="text-xs text-slate-500">UN SDG 13, 14 & 15 Aligned</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & status */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div className="flex items-center gap-2">
            <span>© 2026 ECOGUARD PLATFORM. ALL RIGHTS RESERVED.</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setMethodologyModalOpen(true)}
              className="hover:text-slate-300 underline"
            >
              Methodology & Sensor Disclaimer
            </button>
            <span className="text-slate-700">|</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              SYSTEMS 100% OPERATIONAL
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
