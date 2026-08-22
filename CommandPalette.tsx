import React, { useState, useEffect } from 'react';
import { useEcoStore, NavigationTab } from '../../store/useEcoStore';
import { 
  Search, 
  MapPin, 
  Camera, 
  PlusCircle, 
  Target, 
  FolderKanban, 
  Users, 
  Bot, 
  Activity, 
  Building2, 
  Lock, 
  ShieldAlert, 
  X, 
  ArrowRight, 
  Sparkles 
} from 'lucide-react';

export const CommandPalette: React.FC = () => {
  const { 
    commandPaletteOpen, 
    setCommandPaletteOpen, 
    setActiveTab, 
    setSelectedCity,
    setSosModalOpen,
    setMethodologyModalOpen,
  } = useEcoStore();

  const [search, setSearch] = useState('');

  // Keyboard shortcut Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
      if (e.key === 'Escape' && commandPaletteOpen) {
        setCommandPaletteOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  if (!commandPaletteOpen) return null;

  const actions: Array<{
    title: string;
    description: string;
    icon: React.ElementType;
    badge?: string;
    action: () => void;
  }> = [
    {
      title: 'EcoLive Interactive GIS Map',
      description: 'Explore active pollution hotspots, water health indices, and restored zones',
      icon: MapPin,
      action: () => { setActiveTab('ecolive'); setCommandPaletteOpen(false); },
    },
    {
      title: 'EcoGuard Vision AI Scanner',
      description: 'Upload or capture environmental photos for neural material & severity analysis',
      icon: Camera,
      badge: 'AI',
      action: () => { setActiveTab('scanner'); setCommandPaletteOpen(false); },
    },
    {
      title: 'Report an Eco Issue',
      description: '5-step command wizard to report illegal dumping, plastic waste or water hazard',
      icon: PlusCircle,
      action: () => { setActiveTab('report'); setCommandPaletteOpen(false); },
    },
    {
      title: 'Daily & Weekly Eco Missions',
      description: 'Complete civic challenges to earn EcoPoints, XP and planetary badges',
      icon: Target,
      action: () => { setActiveTab('missions'); setCommandPaletteOpen(false); },
    },
    {
      title: 'Field Restoration Projects',
      description: 'Join volunteer squads, track waste diversion kilograms & real-time progress',
      icon: FolderKanban,
      action: () => { setActiveTab('projects'); setCommandPaletteOpen(false); },
    },
    {
      title: 'City Eco Score: Surat (Score: 74/100)',
      description: 'Inspect air, water, waste, and canopy metrics for Surat, India',
      icon: Building2,
      action: () => { setSelectedCity('Surat'); setActiveTab('cityscore'); setCommandPaletteOpen(false); },
    },
    {
      title: 'City Eco Score: Singapore (Score: 89/100)',
      description: 'Inspect air, water, waste, and canopy metrics for Singapore',
      icon: Building2,
      action: () => { setSelectedCity('Singapore'); setActiveTab('cityscore'); setCommandPaletteOpen(false); },
    },
    {
      title: 'Eco AI Assistant',
      description: 'Ask questions, build a 30-day eco challenge, or diagnose waste streams',
      icon: Bot,
      badge: 'AI',
      action: () => { setActiveTab('ai'); setCommandPaletteOpen(false); },
    },
    {
      title: 'My Impact Dashboard',
      description: 'Review verified waste diverted, cleanup hours, and carbon offset analytics',
      icon: Activity,
      action: () => { setActiveTab('impact'); setCommandPaletteOpen(false); },
    },
    {
      title: 'Admin Verification Command Center',
      description: 'Moderation queue, dispatch verified reports to field squads, export audit logs',
      icon: Lock,
      action: () => { setActiveTab('admin'); setCommandPaletteOpen(false); },
    },
    {
      title: 'Emergency Hazardous SOS Hotline',
      description: 'Immediate contact for chemical leaks, open fires or hazardous industrial effluent',
      icon: ShieldAlert,
      badge: 'URGENT',
      action: () => { setSosModalOpen(true); setCommandPaletteOpen(false); },
    },
    {
      title: 'Data Sources & Methodology Audit',
      description: 'Open source data citations, Copernicus satellite calibration, and zero-greenwashing standard',
      icon: Sparkles,
      action: () => { setMethodologyModalOpen(true); setCommandPaletteOpen(false); },
    },
  ];

  const filtered = actions.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase()) ||
    a.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-2xl glass-panel-glow rounded-2xl overflow-hidden shadow-2xl border border-emerald-500/30 bg-slate-950/95">
        {/* Search Header */}
        <div className="p-4 border-b border-white/10 flex items-center gap-3">
          <Search className="w-5 h-5 text-emerald-400 shrink-0" />
          <input
            type="text"
            placeholder="Type a command, city, feature, or action..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-white placeholder:text-slate-500 text-sm focus:outline-none font-sans"
          />
          <button
            onClick={() => setCommandPaletteOpen(false)}
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-sm">
              No matching commands found for "{search}".
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  onClick={item.action}
                  className="w-full p-3 rounded-xl flex items-center justify-between gap-3 text-left hover:bg-emerald-500/10 hover:border-emerald-500/30 border border-transparent transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-emerald-500/40 group-hover:text-emerald-400 transition-colors">
                      <Icon className="w-4 h-4 text-slate-300 group-hover:text-emerald-400" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white flex items-center gap-2">
                        <span>{item.title}</span>
                        {item.badge && (
                          <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded border ${
                            item.badge === 'URGENT' 
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' 
                              : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-400 line-clamp-1">{item.description}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all shrink-0" />
                </button>
              );
            })
          )}
        </div>

        {/* Footer shortcuts info */}
        <div className="p-3 bg-slate-900/60 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>NAVIGATION PROTOCOL</span>
          <div className="flex items-center gap-3">
            <span>ESC to exit</span>
            <span>ENTER to select</span>
          </div>
        </div>
      </div>
    </div>
  );
};
