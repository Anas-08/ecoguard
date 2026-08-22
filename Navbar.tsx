import React from 'react';
import { useEcoStore, NavigationTab } from '../../store/useEcoStore';
import { 
  ShieldCheck, 
  MapPin, 
  Camera, 
  PlusCircle, 
  Target, 
  FolderKanban, 
  Users, 
  Bot, 
  Activity, 
  Building2, 
  ShieldAlert, 
  Volume2, 
  VolumeX, 
  Search, 
  Sparkles, 
  UserCheck, 
  Lock
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    user, 
    isMuted, 
    toggleSound, 
    setCommandPaletteOpen,
    setAuthModalOpen,
    setSosModalOpen,
  } = useEcoStore();

  const navItems: Array<{ id: NavigationTab; label: string; icon: React.ElementType; badge?: string }> = [
    { id: 'ecolive', label: 'EcoLive', icon: MapPin },
    { id: 'scanner', label: 'Vision AI', icon: Camera, badge: 'AI' },
    { id: 'report', label: 'Report', icon: PlusCircle },
    { id: 'missions', label: 'Missions', icon: Target },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'ai', label: 'Eco AI', icon: Bot },
    { id: 'impact', label: 'My Impact', icon: Activity },
    { id: 'cityscore', label: 'City Scores', icon: Building2 },
    { id: 'admin', label: 'Command Hub', icon: Lock },
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/5 backdrop-blur-xl bg-[#070b13]/85">
      {/* Top Telemetry Live Alert Bar */}
      <div className="w-full bg-emerald-950/40 border-b border-emerald-500/10 px-4 py-1 flex items-center justify-between text-[11px] font-mono">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="flex items-center gap-1.5 text-emerald-400 font-semibold shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
            LIVE TELEMETRY
          </span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-300 shrink-0">Copernicus Sentinel-5P Sync: <strong className="text-white">OPTIMAL</strong></span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-300 shrink-0">Active Guardians Online: <strong className="text-emerald-400">3,219</strong></span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-300 shrink-0">Global Waste Diverted: <strong className="text-cyan-400">14,829 KG</strong></span>
        </div>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            onClick={() => setSosModalOpen(true)}
            className="flex items-center gap-1 text-rose-400 hover:text-rose-300 font-bold transition-colors animate-pulse"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>SOS HOTLINE</span>
          </button>
        </div>
      </div>

      {/* Main Command Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand / Logo */}
        <button
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 group text-left shrink-0"
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-600 p-0.5 shadow-[0_0_20px_rgba(16,185,129,0.4)] group-hover:shadow-[0_0_30px_rgba(16,185,129,0.7)] transition-all">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black tracking-wider text-white font-heading">
                ECO<span className="text-emerald-400">GUARD</span>
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                v2.4
              </span>
            </div>
            <p className="text-[10px] font-mono text-slate-400 tracking-wider">
              PEOPLE. PLANET. FUTURE.
            </p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative px-3 py-2 rounded-lg text-xs font-medium font-sans flex items-center gap-1.5 transition-all ${
                  isActive
                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                    : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Controls Right */}
        <div className="flex items-center gap-2">
          {/* Quick Search Palette Trigger */}
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="hidden sm:flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900/80 border border-white/10 text-xs font-mono text-slate-400 hover:text-white hover:border-emerald-500/40 transition-all"
            title="Command Palette (Ctrl + K)"
          >
            <Search className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden md:inline">Search / Jump</span>
            <kbd className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-400 border border-white/5">
              ⌘K
            </kbd>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className={`p-2 rounded-lg border transition-all ${
              isMuted
                ? 'bg-slate-900/80 border-white/10 text-slate-500 hover:text-slate-300'
                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
            }`}
            title={isMuted ? 'Unmute Audio Haptics' : 'Mute Audio Haptics'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* User / Guardian Profile Pill */}
          <button
            onClick={() => setAuthModalOpen(true)}
            className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl bg-gradient-to-r from-slate-900 to-slate-950 border border-emerald-500/30 hover:border-emerald-400/60 transition-all group shadow-md"
          >
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-7 h-7 rounded-lg object-cover ring-1 ring-emerald-400"
              />
              <span className="absolute -bottom-1 -right-1 text-[9px] font-mono font-bold bg-emerald-500 text-slate-950 px-1 rounded-sm leading-none">
                L{user.guardianLevel}
              </span>
            </div>
            <div className="text-left hidden sm:block">
              <div className="text-xs font-bold text-white flex items-center gap-1">
                <span>{user.name.split(' ')[0]}</span>
                <Sparkles className="w-3 h-3 text-emerald-400" />
              </div>
              <div className="text-[10px] font-mono text-emerald-400 font-medium">
                {user.ecoPoints.toLocaleString()} <span className="text-slate-400">PTS</span>
              </div>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
