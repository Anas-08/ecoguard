import React, { useState } from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { analyzeEcoImage } from '../../services/aiScannerService';
import { 
  Camera, 
  Upload, 
  Sparkles, 
  ShieldAlert, 
  CheckCircle2, 
  ArrowRight, 
  RefreshCw, 
  Info, 
  Layers, 
  AlertTriangle, 
  FileCheck 
} from 'lucide-react';
import { SeverityBadge } from '../visual/StatusBadge';
import { sound } from '../../utils/soundEngine';

const SAMPLE_SCAN_IMAGES = [
  {
    name: 'Tapi River Plastic Silt',
    url: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=800&auto=format&fit=crop&q=80',
    type: 'Plastic Waste'
  },
  {
    name: 'Chemical Effluent Outflow',
    url: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&auto=format&fit=crop&q=80',
    type: 'Industrial Pollution'
  },
  {
    name: 'Open Smoldering Pit',
    url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=800&auto=format&fit=crop&q=80',
    type: 'Waste Burning'
  },
  {
    name: 'Mangrove Dumping',
    url: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=800&auto=format&fit=crop&q=80',
    type: 'Illegal Dumping'
  },
];

export const AiVisionScanner: React.FC = () => {
  const { currentScan, setCurrentScan, isScanning, setIsScanning, setActiveTab, addToast } = useEcoStore();
  const [selectedImage, setSelectedImage] = useState<string>(SAMPLE_SCAN_IMAGES[0].url);
  const [activeTabMode, setActiveTabMode] = useState<'upload' | 'camera' | 'samples'>('samples');

  const runAnalysis = async (imageUrl: string) => {
    sound.playRadarPing();
    setSelectedImage(imageUrl);
    setIsScanning(true);
    setCurrentScan(null);

    try {
      const result = await analyzeEcoImage(imageUrl, 1600);
      sound.playScanSuccess();
      setCurrentScan(result);
      setIsScanning(false);
      addToast({
        type: 'success',
        title: 'EcoGuard Vision AI Analysis Complete',
        message: `Detected: ${result.primaryClassification} (${result.confidenceScore}% confidence)`,
      });
    } catch {
      setIsScanning(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const url = event.target?.result as string;
        runAnalysis(url);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section className="relative py-12 bg-[#05080d] min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold mb-3 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ECOGUARD VISION NEURAL ANALYZER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-heading">
            AI Pollution & Environmental Damage Scanner
          </h2>
          <p className="text-sm text-slate-400 mt-2 leading-relaxed">
            Upload or capture real-time field photography. Our neural network segments polymer density, toxic effluent indicators, open burning signatures, and structural ecological hazards.
          </p>
        </div>

        {/* Scanner Workstation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Image Viewport & Scanner Bounding Box Canvas */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Viewport Frame */}
            <div className="relative rounded-3xl overflow-hidden glass-panel-glow border border-emerald-500/30 shadow-2xl h-80 sm:h-[450px] bg-slate-950 flex items-center justify-center group">
              <img
                src={selectedImage}
                alt="Scan target"
                className={`w-full h-full object-cover transition-opacity duration-300 ${
                  isScanning ? 'opacity-40 blur-[1px]' : 'opacity-100'
                }`}
              />

              {/* Scanning Active Overlay Animation */}
              {isScanning && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/60 backdrop-blur-sm z-20">
                  {/* Laser Scan Sweep Line */}
                  <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_20px_#06b6d4] animate-bounce [animation-duration:1.5s]" />
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-400 animate-spin mb-3">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <div className="text-sm font-bold font-mono text-emerald-400 animate-pulse">
                    PROCESSING NEURAL TENSORS...
                  </div>
                  <span className="text-xs font-mono text-slate-400 mt-1">
                    Detecting polymer chains & hazard indices
                  </span>
                </div>
              )}

              {/* Bounding Box Overlays (Rendered when scan is ready) */}
              {!isScanning && currentScan && currentScan.boundingBoxes.map((box, idx) => (
                <div
                  key={idx}
                  className="absolute border-2 border-emerald-400 bg-emerald-500/15 backdrop-blur-[1px] rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-all animate-in zoom-in-95 duration-500"
                  style={{
                    left: `${box.x}%`,
                    top: `${box.y}%`,
                    width: `${box.width}%`,
                    height: `${box.height}%`,
                  }}
                >
                  <div className="absolute -top-6 left-0 bg-slate-950/90 border border-emerald-400 text-emerald-300 font-mono text-[10px] font-bold px-2 py-0.5 rounded shadow-md whitespace-nowrap flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5" />
                    {box.label}
                  </div>
                </div>
              ))}

              {/* Viewport Corner HUD Brackets */}
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-emerald-400/80 pointer-events-none" />
              <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-emerald-400/80 pointer-events-none" />
              <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-emerald-400/80 pointer-events-none" />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-emerald-400/80 pointer-events-none" />
            </div>

            {/* Input Controls: Samples / Upload */}
            <div className="glass-panel p-4 rounded-2xl border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-slate-300">
                  SELECT TEST SPECIMEN OR UPLOAD FIELD PHOTO:
                </span>
                <label className="cursor-pointer px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 font-mono text-xs font-bold flex items-center gap-1.5 transition-all">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Sample Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SAMPLE_SCAN_IMAGES.map((sample, idx) => (
                  <button
                    key={idx}
                    onClick={() => runAnalysis(sample.url)}
                    disabled={isScanning}
                    className={`p-2 rounded-xl border text-left transition-all ${
                      selectedImage === sample.url
                        ? 'bg-emerald-500/20 border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.2)]'
                        : 'bg-slate-900/60 border-white/5 hover:border-white/20'
                    }`}
                  >
                    <img
                      src={sample.url}
                      alt={sample.name}
                      className="w-full h-14 rounded-lg object-cover mb-1.5"
                    />
                    <div className="text-[11px] font-bold text-white truncate">{sample.name}</div>
                    <div className="text-[9px] font-mono text-slate-400">{sample.type}</div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: AI Analysis Output Dossier Card */}
          <div className="lg:col-span-5 space-y-4">
            {currentScan ? (
              <div className="glass-panel-glow rounded-3xl p-6 border border-emerald-500/30 bg-slate-950/90 shadow-2xl space-y-5 animate-in fade-in duration-300">
                
                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold tracking-wider">
                      SCAN ID: {currentScan.scanId}
                    </span>
                    <h3 className="text-lg font-bold text-white font-heading mt-0.5">
                      AI Eco Analysis Result
                    </h3>
                  </div>
                  <div className="text-right">
                    <SeverityBadge severity={currentScan.severity} />
                    <div className="text-[10px] font-mono text-cyan-400 mt-1">
                      {currentScan.confidenceScore}% Confidence
                    </div>
                  </div>
                </div>

                {/* Primary Issue Detection */}
                <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
                  <div className="text-xs font-mono text-slate-400">DETECTED ISSUE:</div>
                  <div className="text-base font-bold text-white font-sans">
                    {currentScan.primaryClassification}
                  </div>
                </div>

                {/* Material Composition Breakdown */}
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold text-slate-300 flex items-center justify-between">
                    <span>MATERIAL COMPOSITION:</span>
                    <span className="text-slate-500 text-[10px]">Estimated Spectral Split</span>
                  </div>

                  <div className="space-y-2">
                    {currentScan.compositionBreakdown.map((comp, i) => (
                      <div key={i} className="p-2 rounded-xl bg-slate-900/80 border border-white/5 space-y-1">
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-slate-200">{comp.material}</span>
                          <span className="text-emerald-400 font-bold">{comp.percentage}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full"
                            style={{ width: `${comp.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hazard Indicators */}
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold text-slate-300">HAZARD INDICATORS:</div>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {currentScan.hazardIndicators.map((hazard, hidx) => (
                      <li key={hidx} className="flex items-center gap-2">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{hazard}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommended Action Protocol */}
                <div className="p-3.5 rounded-2xl bg-emerald-950/30 border border-emerald-500/20 space-y-1">
                  <div className="text-xs font-mono font-bold text-emerald-400">RECOMMENDED ACTION:</div>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {currentScan.recommendedAction}
                  </p>
                </div>

                {/* Convert to Official Report Button */}
                <div className="pt-2">
                  <button
                    onClick={() => setActiveTab('report')}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-mono font-bold text-xs flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(16,185,129,0.3)] transition-all"
                  >
                    <FileCheck className="w-4 h-4" />
                    <span>CONVERT AI SCAN TO OFFICIAL REPORT</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Scientific Disclaimer */}
                <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 text-[10px] text-slate-500 leading-relaxed font-mono">
                  ⚠️ <strong>DISCLAIMER:</strong> AI analysis is preliminary and intended for rapid civic triage. Scientific validation by accredited human verifiers is required for hazardous regulatory compliance.
                </div>

              </div>
            ) : (
              <div className="glass-panel rounded-3xl p-10 border border-white/10 text-center flex flex-col items-center justify-center h-full text-slate-400 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Camera className="w-7 h-7" />
                </div>
                <h4 className="text-base font-bold text-white font-heading">Ready for Neural Analysis</h4>
                <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                  Select any sample specimen on the left or upload a photo to launch computer vision inference.
                </p>
                <button
                  onClick={() => runAnalysis(SAMPLE_SCAN_IMAGES[0].url)}
                  className="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-mono font-bold text-xs flex items-center gap-2 transition-all shadow-md"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Run Demo Scan</span>
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
