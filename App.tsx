import React, { useEffect } from 'react';
import { useEcoStore } from './store/useEcoStore';
import { Navbar } from './components/layout/Navbar';
import { MobileNav } from './components/layout/MobileNav';
import { Footer } from './components/layout/Footer';
import { CommandPalette } from './components/layout/CommandPalette';
import { ToastContainer } from './components/layout/ToastContainer';
import { ParticleBackground } from './components/visual/ParticleBackground';

// Modals
import { AuthModal } from './components/modals/AuthModal';
import { ReportDetailModal } from './components/modals/ReportDetailModal';
import { SosEmergencyModal } from './components/modals/SosEmergencyModal';
import { TrustMethodologyModal } from './components/modals/TrustMethodologyModal';

// Section Components
import { HeroSection } from './components/sections/HeroSection';
import { LivePlanetStatus } from './components/sections/LivePlanetStatus';
import { EcoLiveMap } from './components/sections/EcoLiveMap';
import { AiVisionScanner } from './components/sections/AiVisionScanner';
import { ReportWizard } from './components/sections/ReportWizard';
import { EcoMissions } from './components/sections/EcoMissions';
import { LeaderboardSection } from './components/sections/LeaderboardSection';
import { MyImpactDashboard } from './components/sections/MyImpactDashboard';
import { CommunityFeed } from './components/sections/CommunityFeed';
import { EcoAiChat } from './components/sections/EcoAiChat';
import { CityEcoScore } from './components/sections/CityEcoScore';
import { BeforeAfterProjects } from './components/sections/BeforeAfterProjects';
import { ProjectTracking } from './components/sections/ProjectTracking';
import { AdminCommandCenter } from './components/sections/AdminCommandCenter';

export const App: React.FC = () => {
  const { activeTab } = useEcoStore();

  useEffect(() => {
    // Smooth scroll on tab change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  return (
    <div className="min-h-screen flex flex-col bg-[#05080c] text-slate-100 relative selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Ambient Cyber Particles Background */}
      <ParticleBackground />

      {/* Top Navbar */}
      <Navbar />

      {/* Main Dynamic Viewport */}
      <main className="flex-1 relative z-10">
        {activeTab === 'home' && (
          <div className="space-y-4">
            <HeroSection />
            <LivePlanetStatus />
            <BeforeAfterProjects />
          </div>
        )}

        {activeTab === 'ecolive' && <EcoLiveMap />}
        {activeTab === 'scanner' && <AiVisionScanner />}
        {activeTab === 'report' && <ReportWizard />}
        {activeTab === 'missions' && <EcoMissions />}
        {activeTab === 'leaderboard' && <LeaderboardSection />}
        {activeTab === 'impact' && <MyImpactDashboard />}
        {activeTab === 'community' && <CommunityFeed />}
        {activeTab === 'ai' && <EcoAiChat />}
        {activeTab === 'cityscore' && <CityEcoScore />}
        {activeTab === 'projects' && <ProjectTracking />}
        {activeTab === 'admin' && <AdminCommandCenter />}
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating UI Elements */}
      <MobileNav />
      <CommandPalette />
      <ToastContainer />

      {/* Modals */}
      <AuthModal />
      <ReportDetailModal />
      <SosEmergencyModal />
      <TrustMethodologyModal />
    </div>
  );
};

export default App;
