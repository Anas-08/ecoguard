import React, { useState } from 'react';
import { useEcoStore } from '../../store/useEcoStore';
import { 
  ReportCategory, 
  SeverityLevel, 
  ReportItem 
} from '../../types';
import { 
  PlusCircle, 
  Upload, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  ShieldAlert, 
  Flame, 
  Droplet, 
  Trash2, 
  TreePine, 
  Building, 
  Factory, 
  Clock, 
  FileCheck, 
  Share2, 
  RefreshCw 
} from 'lucide-react';
import { SeverityBadge, StatusBadge } from '../visual/StatusBadge';
import { sound } from '../../utils/soundEngine';

const CATEGORIES: Array<{
  id: ReportCategory;
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;
}> = [
  { id: 'plastic_pollution', name: 'Plastic Pollution', description: 'Bottles, bags, microplastics in water or soil', icon: Trash2, color: 'text-cyan-400' },
  { id: 'illegal_dumping', name: 'Illegal Dumping', description: 'Commercial debris, bulk trash, open vacant dumps', icon: Trash2, color: 'text-purple-400' },
  { id: 'water_pollution', name: 'Water Pollution', description: 'River, lake, or coastal contamination', icon: Droplet, color: 'text-blue-400' },
  { id: 'waste_burning', name: 'Waste Burning', description: 'Open burning of plastics, toxic smoke drift', icon: Flame, color: 'text-rose-400' },
  { id: 'industrial_pollution', name: 'Industrial Pollution', description: 'Effluent discharge, factory chimneys, chemical spills', icon: Factory, color: 'text-amber-400' },
  { id: 'tree_damage', name: 'Tree Damage', description: 'Illegal felling, root severance, canopy damage', icon: TreePine, color: 'text-emerald-400' },
  { id: 'public_cleanliness', name: 'Public Cleanliness', description: 'Unsegregated street trash, overflowing bins', icon: Building, color: 'text-slate-300' },
  { id: 'other', name: 'Other Ecological Hazard', description: 'Wildlife danger, soil erosion, unclassified anomaly', icon: ShieldAlert, color: 'text-yellow-400' },
];

export const ReportWizard: React.FC = () => {
  const { addReport, currentScan, setActiveTab, setSelectedReportId } = useEcoStore();

  const [step, setStep] = useState<number>(1);
  const [category, setCategory] = useState<ReportCategory>(currentScan?.suggestedCategory || 'plastic_pollution');
  const [severity, setSeverity] = useState<SeverityLevel>(currentScan?.severity || 'HIGH');
  const [title, setTitle] = useState<string>(currentScan ? `Verified AI Detection: ${currentScan.primaryClassification}` : '');
  const [description, setDescription] = useState<string>(currentScan?.recommendedAction ? `Identified by EcoGuard Vision. ${currentScan.recommendedAction}` : '');
  const [imageUrl, setImageUrl] = useState<string>('https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=800&auto=format&fit=crop&q=80');
  const [address, setAddress] = useState<string>('Causeway Road, Singanpore');
  const [city, setCity] = useState<string>('Surat');
  const [country, setCountry] = useState<string>('India');
  const [estimatedKg, setEstimatedKg] = useState<number>(140);
  const [lat, setLat] = useState<number>(21.2185);
  const [lng, setLng] = useState<number>(72.8258);
  const [createdReport, setCreatedReport] = useState<ReportItem | null>(null);

  const handleNext = () => {
    sound.playClick();
    setStep((prev) => Math.min(5, prev + 1));
  };

  const handleBack = () => {
    sound.playClick();
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImageUrl(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitReport = () => {
    const report = addReport({
      title: title || `${CATEGORIES.find((c) => c.id === category)?.name || 'Environmental Incident'} at ${address}`,
      category,
      description: description || 'Observed pollution cluster requiring civic squad and municipal segregation.',
      severity,
      status: 'RECEIVED',
      coordinates: {
        lat,
        lng,
        address,
        city,
        country,
      },
      imageUrl,
      aiAnalyzed: Boolean(currentScan),
      aiConfidence: currentScan?.confidenceScore || 94.5,
      aiDetectedIssue: currentScan?.primaryClassification || 'Manual Citizen Incident Report',
      estimatedVolumeKg: estimatedKg,
    });

    setCreatedReport(report);
    setStep(5);
  };

  return (
    <section className="relative py-12 bg-[#05080d] min-h-[90vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Wizard Progress Stepper Header */}
        <div className="mb-8 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
            <PlusCircle className="w-3.5 h-3.5" />
            <span>INCIDENT REPORTING PROTOCOL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-heading">
            Report an Environmental Issue
          </h2>
          <p className="text-sm text-slate-400 max-w-lg mx-auto">
            5-step cryptographic reporting pipeline. Submissions are authenticated, analyzed by AI Vision, and dispatched to Guardian field squads.
          </p>

          {/* Steps Indicator Bar */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 pt-4">
            {[
              { num: 1, label: 'Category' },
              { num: 2, label: 'Evidence & Photo' },
              { num: 3, label: 'Description' },
              { num: 4, label: 'Confirm GIS' },
              { num: 5, label: 'Receipt & Tracking' },
            ].map((st) => (
              <div key={st.num} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all ${
                    step === st.num
                      ? 'bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.5)]'
                      : step > st.num
                      ? 'bg-emerald-950 border border-emerald-500/50 text-emerald-400'
                      : 'bg-slate-900 border border-white/10 text-slate-500'
                  }`}
                >
                  {step > st.num ? <CheckCircle2 className="w-4 h-4" /> : st.num}
                </div>
                <span className={`text-xs hidden md:inline font-mono ${step === st.num ? 'text-white font-bold' : 'text-slate-500'}`}>
                  {st.label}
                </span>
                {st.num < 5 && <div className="w-4 sm:w-8 h-0.5 bg-white/10" />}
              </div>
            ))}
          </div>
        </div>

        {/* Wizard Main Card */}
        <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-emerald-500/30 bg-slate-950/95 shadow-2xl">
          
          {/* STEP 1: Select Category */}
          {step === 1 && (
            <div className="space-y-5 animate-in fade-in duration-300">
              <div className="border-b border-white/10 pb-3">
                <h3 className="text-xl font-bold text-white font-heading">Step 1: Select Issue Category</h3>
                <p className="text-xs text-slate-400">Classify the environmental hazard according to municipal standards.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  const isSelected = category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => {
                        sound.playClick();
                        setCategory(cat.id);
                      }}
                      className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 ${
                        isSelected
                          ? 'bg-emerald-500/15 border-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                          : 'bg-slate-900/60 border-white/5 hover:border-white/20'
                      }`}
                    >
                      <div className={`p-2.5 rounded-xl bg-slate-900 border border-white/10 ${cat.color} shrink-0`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white font-heading">{cat.name}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{cat.description}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end pt-4">
                <button
                  onClick={handleNext}
                  className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs flex items-center gap-2 shadow-lg"
                >
                  <span>CONTINUE TO EVIDENCE</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Photo & AI Evidence */}
          {step === 2 && (
            <div className="space-y-5 animate-in fade-in duration-300">
              <div className="border-b border-white/10 pb-3">
                <h3 className="text-xl font-bold text-white font-heading">Step 2: Upload Photographic Evidence</h3>
                <p className="text-xs text-slate-400">Photos will automatically extract GPS metadata and pass through neural verification.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                {/* Preview Frame */}
                <div className="relative rounded-2xl overflow-hidden border border-emerald-500/30 h-64 bg-slate-900 group">
                  <img
                    src={imageUrl}
                    alt="Upload preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
                    <span className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Photo Ready for Neural Hashing
                    </span>
                  </div>
                </div>

                {/* Upload Action */}
                <div className="space-y-4">
                  <label className="cursor-pointer block p-6 rounded-2xl border-2 border-dashed border-emerald-500/40 hover:border-emerald-400 bg-slate-900/60 text-center space-y-2 transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto group-hover:scale-110 transition-transform">
                      <Upload className="w-6 h-6" />
                    </div>
                    <div className="text-sm font-bold text-white">Click to Upload Field Image</div>
                    <p className="text-xs text-slate-400">PNG, JPG, WEBP up to 25MB (EXIF Coordinates auto-extracted)</p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>

                  {/* AI Pre-fill Alert if available */}
                  {currentScan && (
                    <div className="p-3.5 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-xs text-cyan-300 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span>Attached EcoGuard Vision AI Scan ({currentScan.confidenceScore}% Confidence)</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={handleBack}
                  className="px-5 py-3 rounded-xl bg-slate-900 text-slate-300 font-mono font-bold text-xs flex items-center gap-2 border border-white/10"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>BACK</span>
                </button>

                <button
                  onClick={handleNext}
                  className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs flex items-center gap-2 shadow-lg"
                >
                  <span>CONTINUE TO DESCRIPTION</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Description & Severity Assessment */}
          {step === 3 && (
            <div className="space-y-5 animate-in fade-in duration-300">
              <div className="border-b border-white/10 pb-3">
                <h3 className="text-xl font-bold text-white font-heading">Step 3: Description & Severity Rating</h3>
                <p className="text-xs text-slate-400">Provide details on the volume, environmental hazards, and urgency.</p>
              </div>

              <div className="space-y-4">
                {/* Title Input */}
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-300 mb-1.5">
                    INCIDENT TITLE / SUMMARY:
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Plastic & Polymer Cluster Clogging Tapi Canal"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 text-sm text-white focus:outline-none focus:border-emerald-500/50"
                  />
                </div>

                {/* Severity Selector */}
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-300 mb-1.5">
                    SEVERITY LEVEL ASSESSMENT:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(['LOW', 'MODERATE', 'HIGH', 'CRITICAL'] as SeverityLevel[]).map((sev) => (
                      <button
                        key={sev}
                        type="button"
                        onClick={() => {
                          sound.playClick();
                          setSeverity(sev);
                        }}
                        className={`p-3 rounded-xl border text-center font-mono text-xs font-bold transition-all ${
                          severity === sev
                            ? 'bg-emerald-500/20 border-emerald-500/50 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                            : 'bg-slate-900/60 border-white/5 text-slate-400 hover:text-white'
                        }`}
                      >
                        <SeverityBadge severity={sev} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Description Textarea */}
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-300 mb-1.5">
                    DETAILED OBSERVATION LOG:
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe the materials, proximity to water bodies, odor, smoke drift, or visible hazard..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 text-sm text-white focus:outline-none focus:border-emerald-500/50"
                  />
                </div>

                {/* Estimated Mass */}
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-300 mb-1.5">
                    ESTIMATED VOLUME / MASS (KG):
                  </label>
                  <input
                    type="number"
                    value={estimatedKg}
                    onChange={(e) => setEstimatedKg(Number(e.target.value))}
                    className="w-full sm:w-60 px-4 py-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-sm font-mono text-emerald-400 font-bold focus:outline-none focus:border-emerald-500/50"
                  />
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={handleBack}
                  className="px-5 py-3 rounded-xl bg-slate-900 text-slate-300 font-mono font-bold text-xs flex items-center gap-2 border border-white/10"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>BACK</span>
                </button>

                <button
                  onClick={handleNext}
                  className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs flex items-center gap-2 shadow-lg"
                >
                  <span>CONFIRM LOCATION</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Confirm Location on GIS */}
          {step === 4 && (
            <div className="space-y-5 animate-in fade-in duration-300">
              <div className="border-b border-white/10 pb-3">
                <h3 className="text-xl font-bold text-white font-heading">Step 4: Confirm Location & Dispatch</h3>
                <p className="text-xs text-slate-400">Verify GPS coordinates to deploy nearest regional volunteer units.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-mono font-bold text-slate-300 mb-1">STREET ADDRESS:</label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-sm text-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-300 mb-1">CITY:</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-sm text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono font-bold text-slate-300 mb-1">COUNTRY:</label>
                      <input
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/10 text-sm text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/80 border border-white/5 text-xs font-mono text-slate-400 space-y-1">
                    <div>GPS LATITUDE: <strong className="text-emerald-400">{lat}</strong></div>
                    <div>GPS LONGITUDE: <strong className="text-emerald-400">{lng}</strong></div>
                    <div>NEAREST RESPONSE SQUAD: <strong className="text-cyan-400">Surat Aqua Sentinels (Squad #4)</strong></div>
                  </div>
                </div>

                {/* Simulated Mini-GIS Pinpoint Map */}
                <div className="relative rounded-2xl overflow-hidden border border-emerald-500/30 h-56 bg-slate-900 flex items-center justify-center p-4">
                  <div className="absolute inset-0 bg-grid-cyber bg-[size:20px_20px] opacity-40" />
                  <div className="relative flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.8)] animate-bounce">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <span className="mt-2 px-2.5 py-1 rounded-md bg-slate-950/90 border border-emerald-400 text-[10px] font-mono text-emerald-300 font-bold">
                      {address}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={handleBack}
                  className="px-5 py-3 rounded-xl bg-slate-900 text-slate-300 font-mono font-bold text-xs flex items-center gap-2 border border-white/10"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>BACK</span>
                </button>

                <button
                  onClick={handleSubmitReport}
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-mono font-bold text-xs flex items-center gap-2 shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-all"
                >
                  <FileCheck className="w-4 h-4" />
                  <span>SUBMIT & DISPATCH REPORT</span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: Report Received & Cryptographic Timeline */}
          {step === 5 && createdReport && (
            <div className="space-y-6 animate-in zoom-in-95 duration-400 text-center">
              
              <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 mx-auto shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div>
                <span className="text-xs font-mono font-bold text-emerald-400 tracking-wider">
                  INCIDENT LOGGED ON GLOBAL REGISTRY
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white font-heading mt-1">
                  Report Received: {createdReport.trackingNumber}
                </h3>
                <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                  Your observation is sealed with cryptographic geospatial proof and added to the Guardian verification queue.
                </p>
              </div>

              {/* Status Timeline UI */}
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-white/10 max-w-xl mx-auto text-left space-y-4">
                <h4 className="text-xs font-mono font-bold text-slate-300">DISPATCH LIFECYCLE TIMELINE:</h4>

                <div className="grid grid-cols-5 gap-1 text-center font-mono text-[10px]">
                  <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold">
                    1. RECEIVED
                  </div>
                  <div className="p-2 rounded-lg bg-purple-500/15 text-purple-300 border border-purple-500/30">
                    2. VERIFYING
                  </div>
                  <div className="p-2 rounded-lg bg-slate-800 text-slate-500 border border-white/5">
                    3. ASSIGNED
                  </div>
                  <div className="p-2 rounded-lg bg-slate-800 text-slate-500 border border-white/5">
                    4. PROGRESS
                  </div>
                  <div className="p-2 rounded-lg bg-slate-800 text-slate-500 border border-white/5">
                    5. RESOLVED
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-slate-300 space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Tracking Code:</span>
                    <strong className="text-emerald-400 font-mono">{createdReport.trackingNumber}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Assigned Verification:</span>
                    <span className="text-white">5 Nearest Guardians</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">EcoPoints Awarded:</span>
                    <strong className="text-emerald-400 font-mono">+150 PTS</strong>
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => {
                    setSelectedReportId(createdReport.id);
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs flex items-center justify-center gap-2 shadow-lg"
                >
                  <span>VIEW INCIDENT DOSSIER</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    setStep(1);
                    setCreatedReport(null);
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold text-xs border border-white/10 flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>SUBMIT ANOTHER REPORT</span>
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};
