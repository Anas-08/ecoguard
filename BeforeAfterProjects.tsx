import React from 'react';
import { BeforeAfterSlider } from '../visual/BeforeAfterSlider';
import { Sparkles, ArrowRight, FolderKanban } from 'lucide-react';
import { useEcoStore } from '../../store/useEcoStore';

export const BeforeAfterProjects: React.FC = () => {
  const { setActiveTab } = useEcoStore();

  return (
    <section className="relative py-12 bg-slate-950/40 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>MEASURABLE RESTORATION STORYTELLING</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white font-heading">
              Before & After Environmental Transformations
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Visual proof of citizen action, drone surveys, and municipal recycling partnerships in motion.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('projects')}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold text-xs border border-white/10 flex items-center gap-2 transition-all shrink-0"
          >
            <FolderKanban className="w-4 h-4 text-emerald-400" />
            <span>EXPLORE ALL ACTIVE SITES</span>
          </button>
        </div>

        {/* Sliders Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Tapi Causeway Cleanup */}
          <BeforeAfterSlider
            title="Tapi River Causeway Silt & Plastic Extraction"
            location="Singanpore, Surat, India"
            beforeImage="https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=800&auto=format&fit=crop&q=80"
            afterImage="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80"
            beforeLabel="AUG 1: 320 KG WASTE"
            afterLabel="AUG 21: RESTORED BASIN"
            stats={{
              wasteRemoved: '320 KG',
              volunteers: 48,
              hours: 4.5,
              recycledPercent: 78,
            }}
          />

          {/* Dumas Coastal Mangrove Sanctuary */}
          <BeforeAfterSlider
            title="Dumas Tidal Creek Mangrove Restoration"
            location="Dumas Coastline, Surat, India"
            beforeImage="https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=800&auto=format&fit=crop&q=80"
            afterImage="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&auto=format&fit=crop&q=80"
            beforeLabel="JUL 10: ILLEGAL DUMP"
            afterLabel="AUG 19: 350 SEEDLINGS ROOTED"
            stats={{
              wasteRemoved: '1,850 KG',
              volunteers: 92,
              hours: 12,
              recycledPercent: 94,
            }}
          />
        </div>

      </div>
    </section>
  );
};
