import React, { useState } from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { 
  MapPin, 
  Search, 
  Filter, 
  Layers, 
  Sparkles, 
  PlusCircle, 
  CheckCircle, 
  AlertTriangle, 
  ShieldAlert, 
  Droplet, 
  Trash2, 
  TreePine, 
  FolderKanban, 
  ChevronRight, 
  Compass, 
  Maximize2 
} from 'lucide-react';
import { SeverityBadge, StatusBadge } from '../visual/StatusBadge';
import { sound } from '../../utils/soundEngine';

export const EcoLiveMap: React.FC = () => {
  const { 
    reports, 
    projects, 
    setSelectedReportId, 
    setActiveTab, 
    selectedCity, 
    setSelectedCity 
  } = useEcoStore();

  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedMarker, setSelectedMarker] = useState<any | null>(reports[0]);
  const [mapZoom, setMapZoom] = useState<number>(1);

  // Filtered markers
  const filteredReports = reports.filter((r) => {
    const matchesSearch = 
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.coordinates.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.coordinates.address.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'clean' && r.status === 'RESOLVED') return true;
    if (selectedFilter === 'hotspot' && r.severity === 'CRITICAL') return true;
    if (selectedFilter === 'water' && (r.category === 'water_pollution' || r.category === 'industrial_pollution')) return true;
    if (selectedFilter === 'waste' && (r.category === 'plastic_pollution' || r.category === 'illegal_dumping' || r.category === 'waste_burning')) return true;
    if (selectedFilter === 'green' && r.category === 'tree_damage') return true;
    if (selectedFilter === 'attention' && r.severity === 'HIGH') return true;

    return true;
  });

  const getMarkerIconAndColor = (item: any) => {
    if (item.status === 'RESOLVED') {
      return { label: '🟢 Clean Area', color: 'bg-emerald-500 border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.8)]', dot: '#10b981' };
    }
    if (item.severity === 'CRITICAL') {
      return { label: '🔴 Hotspot', color: 'bg-rose-500 border-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.9)] animate-pulse', dot: '#f43f5e' };
    }
    if (item.category === 'water_pollution' || item.category === 'industrial_pollution') {
      return { label: '🔵 Water Issue', color: 'bg-cyan-500 border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.8)]', dot: '#06b6d4' };
    }
    if (item.category === 'plastic_pollution' || item.category === 'illegal_dumping') {
      return { label: '🟣 Waste Location', color: 'bg-purple-500 border-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.8)]', dot: '#a855f7' };
    }
    if (item.category === 'tree_damage') {
      return { label: '🌳 Green Zone Alert', color: 'bg-emerald-600 border-emerald-300 shadow-[0_0_12px_rgba(5,150,105,0.8)]', dot: '#059669' };
    }
    return { label: '🟡 Needs Attention', color: 'bg-amber-500 border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.8)]', dot: '#f59e0b' };
  };

  const handleMarkerClick = (marker: any) => {
    sound.playRadarPing();
    setSelectedMarker(marker);
  };

  return (
    <section className="relative py-8 bg-[#05080d] min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header and Telemetry Stats */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping inline-block" />
              <span className="text-xs font-mono font-bold text-cyan-400 tracking-wider">
                ECOLIVE GIS ENVIRONMENTAL MAP
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white font-heading mt-1">
              Global Environmental Intelligence System
            </h2>
          </div>

          {/* Quick Action */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('report')}
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]"
            >
              <PlusCircle className="w-4 h-4" />
              <span>REPORT INCIDENT AT COORDINATES</span>
            </button>
          </div>
        </div>

        {/* Tactical Search & Filter Controls */}
        <div className="glass-panel p-4 rounded-2xl border border-white/10 mb-6 flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search city, hotspot, river, coordinates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900/90 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50 font-sans"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto no-scrollbar pb-1 lg:pb-0 text-xs font-mono">
            {[
              { id: 'all', label: 'All Active' },
              { id: 'clean', label: '🟢 Clean Area' },
              { id: 'attention', label: '🟡 Needs Attention' },
              { id: 'hotspot', label: '🔴 Hotspot' },
              { id: 'water', label: '🔵 Water Issue' },
              { id: 'waste', label: '🟣 Waste Location' },
              { id: 'green', label: '🌳 Green Zone' },
            ].map((filter) => (
              <button
                key={filter.id}
                onClick={() => {
                  sound.playClick();
                  setSelectedFilter(filter.id);
                }}
                className={`px-3 py-1.5 rounded-lg shrink-0 transition-all border ${
                  selectedFilter === filter.id
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.2)] font-bold'
                    : 'bg-slate-900/60 text-slate-400 border-white/5 hover:text-white'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Map Screen & Interactive Drawer Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Tactical GIS Map Surface */}
          <div className="lg:col-span-8 relative rounded-3xl overflow-hidden glass-panel border border-emerald-500/20 shadow-2xl h-[520px] sm:h-[600px] bg-slate-950 flex flex-col justify-between p-4">
            
            {/* Top Tactical Map HUD Bar */}
            <div className="relative z-10 flex items-center justify-between pointer-events-none">
              <div className="glass-panel px-3 py-1.5 rounded-xl border border-white/10 pointer-events-auto flex items-center gap-2 text-xs font-mono">
                <Compass className="w-3.5 h-3.5 text-emerald-400 animate-spin [animation-duration:12s]" />
                <span className="text-slate-300">GRID SECTOR: <strong className="text-white">SURAT-TAPI-04</strong></span>
              </div>

              <div className="glass-panel px-3 py-1.5 rounded-xl border border-white/10 pointer-events-auto flex items-center gap-2 text-xs font-mono">
                <span className="text-emerald-400 font-bold">{filteredReports.length}</span>
                <span className="text-slate-400">INCIDENTS IN VIEW</span>
              </div>
            </div>

            {/* Tactical Grid Visual Background with Simulated Geospatial Map */}
            <div className="absolute inset-0 bg-grid-cyber bg-[size:30px_30px] opacity-25 pointer-events-none" />

            {/* Simulated River / Geographic Contours SVG */}
            <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" preserveAspectRatio="none">
              {/* Tapi River Path */}
              <path
                d="M 50 120 Q 200 180 350 250 T 600 380 T 900 480"
                fill="none"
                stroke="#06b6d4"
                strokeWidth="28"
                strokeLinecap="round"
                opacity="0.6"
              />
              <path
                d="M 50 120 Q 200 180 350 250 T 600 380 T 900 480"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="4"
                strokeDasharray="6 6"
              />
              {/* Coastline arc */}
              <path
                d="M 20 400 Q 150 480 300 580"
                fill="none"
                stroke="#10b981"
                strokeWidth="14"
                opacity="0.4"
              />
            </svg>

            {/* Interactive Glowing Pins Overlay */}
            <div className="absolute inset-0 p-8 flex items-center justify-center">
              {filteredReports.map((report, idx) => {
                const markerMeta = getMarkerIconAndColor(report);
                const isSelected = selectedMarker?.id === report.id;

                // Deterministic spread coordinates across map visual surface
                const posX = 15 + ((idx * 28 + (report.coordinates.lng * 100)) % 70);
                const posY = 18 + ((idx * 24 + (report.coordinates.lat * 100)) % 65);

                return (
                  <div
                    key={report.id}
                    className="absolute cursor-pointer transition-transform duration-300 transform -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${posX}%`, top: `${posY}%` }}
                    onClick={() => handleMarkerClick(report)}
                  >
                    {/* Glowing outer pulse */}
                    <div
                      className={`relative flex items-center justify-center ${
                        isSelected ? 'scale-125' : 'hover:scale-115'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-full border-2 ${markerMeta.color} flex items-center justify-center shadow-lg transition-all`}>
                        <div className="w-2.5 h-2.5 rounded-full bg-white" />
                      </div>

                      {/* Tooltip Tag */}
                      <div className={`absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-md text-[10px] font-mono font-bold text-white glass-panel border border-white/20 shadow-lg pointer-events-none ${
                        isSelected ? 'opacity-100 ring-1 ring-emerald-400' : 'opacity-0 hover:opacity-100'
                      }`}>
                        {report.title.split(' ')[0]} • {report.severity}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Active Projects Marker Layer */}
              {projects.map((proj, pidx) => (
                <div
                  key={proj.id}
                  className="absolute cursor-pointer transition-transform duration-300 transform -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${35 + pidx * 30}%`, top: `${45 + pidx * 20}%` }}
                  onClick={() => {
                    sound.playRadarPing();
                    setActiveTab('projects');
                  }}
                >
                  <div className="relative group">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-emerald-400 p-0.5 shadow-[0_0_18px_rgba(6,182,212,0.8)] flex items-center justify-center">
                      <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-cyan-400">
                        <FolderKanban className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded bg-cyan-950/90 border border-cyan-500/40 text-cyan-300 text-[10px] font-mono font-bold shadow-md">
                      PROJECT ({proj.progressPercent}%)
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Map Legend */}
            <div className="relative z-10 glass-panel p-3 rounded-2xl border border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-slate-300">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> 🟢 Cleaned</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> 🟡 Attention</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" /> 🔴 Hotspot</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-cyan-500" /> 🔵 Water</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> 🟣 Dump</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-600" /> 🌳 Green</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-md bg-cyan-400" /> 📍 Project</span>
              </div>

              <div className="text-slate-400 text-[10px]">
                CLICK MARKER FOR INTELLIGENCE
              </div>
            </div>

          </div>

          {/* Right Selected Issue Intelligence Drawer */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {selectedMarker ? (
              <div className="glass-panel-glow rounded-3xl p-6 border border-emerald-500/30 flex flex-col justify-between h-full bg-slate-950/90 shadow-2xl">
                <div className="space-y-4">
                  {/* Status Badges */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-md border border-emerald-500/30">
                      {selectedMarker.trackingNumber}
                    </span>
                    <SeverityBadge severity={selectedMarker.severity} />
                  </div>

                  {/* Title & Location */}
                  <div>
                    <h3 className="text-lg font-bold text-white font-heading">{selectedMarker.title}</h3>
                    <p className="text-xs text-slate-400 font-mono flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      {selectedMarker.coordinates.address}, {selectedMarker.coordinates.city}
                    </p>
                  </div>

                  {/* Image Preview */}
                  <div className="relative rounded-2xl overflow-hidden h-44 border border-white/10 bg-slate-900">
                    <img
                      src={selectedMarker.imageUrl}
                      alt={selectedMarker.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <StatusBadge status={selectedMarker.status} />
                    </div>
                  </div>

                  {/* AI Detection Summary */}
                  {selectedMarker.aiAnalyzed && (
                    <div className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-950/40 to-slate-900 border border-emerald-500/20 text-xs">
                      <div className="flex items-center justify-between text-emerald-400 font-mono font-bold text-[11px] mb-1">
                        <span className="flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5" />
                          AI CLASSIFICATION
                        </span>
                        <span>{selectedMarker.aiConfidence}% Conf.</span>
                      </div>
                      <div className="text-slate-200 font-semibold">{selectedMarker.aiDetectedIssue}</div>
                    </div>
                  )}

                  {/* Description preview */}
                  <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                    {selectedMarker.description}
                  </p>
                </div>

                {/* Drawer Footer Actions */}
                <div className="pt-4 border-t border-white/10 space-y-2 mt-4">
                  <button
                    onClick={() => setSelectedReportId(selectedMarker.id)}
                    className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                  >
                    <span>VIEW FULL INCIDENT DOSSIER</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setActiveTab('projects')}
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-mono font-semibold text-xs border border-white/10 flex items-center justify-center gap-2 transition-all"
                  >
                    <FolderKanban className="w-3.5 h-3.5 text-cyan-400" />
                    <span>VIEW FIELD PROJECTS NEARBY</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="glass-panel rounded-3xl p-8 border border-white/10 text-center flex flex-col items-center justify-center h-full text-slate-400">
                <MapPin className="w-10 h-10 text-emerald-400/50 mb-3" />
                <h4 className="text-base font-bold text-white font-heading">Select Any Map Marker</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-xs">
                  Click on any incident or project point on the EcoLive GIS grid to inspect field telemetry.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
