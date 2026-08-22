import React from 'react';
import { useEcoStore, NavigationTab } from '../../store/useEcoStore';
import { Home, MapPin, Plus, Target, User, Bot, Camera } from 'lucide-react';

export const MobileNav: React.FC = () => {
  const { activeTab, setActiveTab, setAuthModalOpen } = useEcoStore();

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 xl:hidden">
      <div className="mx-auto max-w-md px-3 pb-3">
        <nav className="glass-panel-glow rounded-2xl p-1.5 flex items-center justify-around shadow-2xl bg-slate-950/95 border border-emerald-500/30">
          {/* Home */}
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center justify-center p-2 rounded-xl text-[10px] font-medium transition-all ${
              activeTab === 'home'
                ? 'text-emerald-400 bg-emerald-500/15 font-bold shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Home className="w-4 h-4 mb-0.5" />
            <span>Home</span>
          </button>

          {/* EcoLive Map */}
          <button
            onClick={() => setActiveTab('ecolive')}
            className={`flex flex-col items-center justify-center p-2 rounded-xl text-[10px] font-medium transition-all ${
              activeTab === 'ecolive'
                ? 'text-emerald-400 bg-emerald-500/15 font-bold shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <MapPin className="w-4 h-4 mb-0.5" />
            <span>Map</span>
          </button>

          {/* Vision AI */}
          <button
            onClick={() => setActiveTab('scanner')}
            className={`flex flex-col items-center justify-center p-2 rounded-xl text-[10px] font-medium transition-all ${
              activeTab === 'scanner'
                ? 'text-cyan-400 bg-cyan-500/15 font-bold shadow-[0_0_10px_rgba(6,182,212,0.3)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Camera className="w-4 h-4 mb-0.5" />
            <span>AI Scan</span>
          </button>

          {/* Center Floating Report Button */}
          <button
            onClick={() => setActiveTab('report')}
            className="relative -top-4 w-12 h-12 rounded-full bg-gradient-to-tr from-emerald-500 to-cyan-400 p-0.5 shadow-[0_0_20px_rgba(16,185,129,0.6)] flex items-center justify-center active:scale-95 transition-transform"
          >
            <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
              <Plus className="w-6 h-6 text-emerald-400" />
            </div>
          </button>

          {/* Missions */}
          <button
            onClick={() => setActiveTab('missions')}
            className={`flex flex-col items-center justify-center p-2 rounded-xl text-[10px] font-medium transition-all ${
              activeTab === 'missions'
                ? 'text-emerald-400 bg-emerald-500/15 font-bold shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Target className="w-4 h-4 mb-0.5" />
            <span>Missions</span>
          </button>

          {/* Eco AI */}
          <button
            onClick={() => setActiveTab('ai')}
            className={`flex flex-col items-center justify-center p-2 rounded-xl text-[10px] font-medium transition-all ${
              activeTab === 'ai'
                ? 'text-emerald-400 bg-emerald-500/15 font-bold shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Bot className="w-4 h-4 mb-0.5" />
            <span>AI Chat</span>
          </button>

          {/* Profile Modal */}
          <button
            onClick={() => setAuthModalOpen(true)}
            className="flex flex-col items-center justify-center p-2 rounded-xl text-[10px] font-medium text-slate-400 hover:text-white"
          >
            <User className="w-4 h-4 mb-0.5" />
            <span>Profile</span>
          </button>
        </nav>
      </div>
    </div>
  );
};
