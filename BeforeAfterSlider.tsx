import React, { useState, useRef, useCallback } from 'react';
import { Sparkles, ArrowRightLeft, Users, Clock, Trash2, CheckCircle2 } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  title: string;
  location: string;
  stats?: {
    wasteRemoved: string;
    volunteers: number;
    hours: number;
    recycledPercent: number;
  };
  className?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  beforeLabel = 'BEFORE RESTORATION',
  afterLabel = 'ECOGUARD RESTORED',
  title,
  location,
  stats = {
    wasteRemoved: '230 KG',
    volunteers: 27,
    hours: 3,
    recycledPercent: 68,
  },
  className = '',
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(percent);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  return (
    <div className={`glass-panel rounded-2xl overflow-hidden border border-emerald-500/20 shadow-2xl ${className}`}>
      {/* Header */}
      <div className="p-5 border-b border-white/5 flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-emerald-950/30 to-slate-900/50">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              VERIFIED RESTORATION
            </span>
            <span className="text-xs text-slate-400 font-mono">{location}</span>
          </div>
          <h4 className="text-lg font-bold text-white mt-1 font-heading">{title}</h4>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-white/10">
          <ArrowRightLeft className="w-3.5 h-3.5 text-emerald-400" />
          <span>DRAG SLIDER TO COMPARE</span>
        </div>
      </div>

      {/* Interactive Image Split View */}
      <div
        ref={containerRef}
        className="relative h-72 sm:h-96 w-full select-none cursor-ew-resize overflow-hidden bg-slate-950"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
        onTouchMove={handleTouchMove}
      >
        {/* After Image (Background full) */}
        <img
          src={afterImage}
          alt={afterLabel}
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />
        <div className="absolute top-4 right-4 bg-emerald-950/80 backdrop-blur-md border border-emerald-500/50 text-emerald-300 px-3 py-1 rounded-full text-xs font-mono font-bold shadow-lg flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          {afterLabel}
        </div>

        {/* Before Image (Clipped overlay) */}
        <div
          className="absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={beforeImage}
            alt={beforeLabel}
            className="absolute inset-0 h-full max-w-none object-cover"
            style={{ width: containerRef.current?.clientWidth || '100%' }}
            draggable={false}
          />
          <div className="absolute top-4 left-4 bg-rose-950/80 backdrop-blur-md border border-rose-500/50 text-rose-300 px-3 py-1 rounded-full text-xs font-mono font-bold shadow-lg">
            {beforeLabel}
          </div>
        </div>

        {/* Vertical Divider Handle */}
        <div
          className="absolute inset-y-0 w-1 bg-gradient-to-b from-emerald-400 via-cyan-400 to-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.8)]"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-900 border-2 border-emerald-400 flex items-center justify-center shadow-xl">
            <ArrowRightLeft className="w-4 h-4 text-emerald-400" />
          </div>
        </div>
      </div>

      {/* Impact Telemetry Bar */}
      <div className="p-4 sm:p-5 bg-slate-950/80 border-t border-white/5 grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
            <Trash2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <div className="text-[11px] font-mono text-slate-400">WASTE DIVERTED</div>
            <div className="text-sm sm:text-base font-bold font-mono text-white">{stats.wasteRemoved}</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
            <Users className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <div className="text-[11px] font-mono text-slate-400">VOLUNTEERS</div>
            <div className="text-sm sm:text-base font-bold font-mono text-white">{stats.volunteers} Active</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
          <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4 text-indigo-400" />
          </div>
          <div>
            <div className="text-[11px] font-mono text-slate-400">DURATION</div>
            <div className="text-sm sm:text-base font-bold font-mono text-white">{stats.hours} Hours</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
          <div>
            <div className="text-[11px] font-mono text-slate-400">RECYCLED RATE</div>
            <div className="text-sm sm:text-base font-bold font-mono text-emerald-400">{stats.recycledPercent}% Diverted</div>
          </div>
        </div>
      </div>
    </div>
  );
};
