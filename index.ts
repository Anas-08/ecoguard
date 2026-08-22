export type ReportCategory = 
  | 'illegal_dumping'
  | 'plastic_pollution'
  | 'water_pollution'
  | 'waste_burning'
  | 'tree_damage'
  | 'public_cleanliness'
  | 'industrial_pollution'
  | 'wildlife_hazard'
  | 'other';

export type SeverityLevel = 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';

export type ReportStatus = 
  | 'RECEIVED'
  | 'VERIFYING'
  | 'ASSIGNED'
  | 'IN PROGRESS'
  | 'RESOLVED';

export interface ReportTimelineEvent {
  id: string;
  status: ReportStatus;
  title: string;
  description: string;
  timestamp: string;
  actor: string;
  actorRole: 'Guardian AI' | 'Community Verifier' | 'Squad Lead' | 'Municipal Partner' | 'System';
}

export interface ReportItem {
  id: string;
  trackingNumber: string; // e.g. "EG-48291"
  title: string;
  category: ReportCategory;
  description: string;
  severity: SeverityLevel;
  status: ReportStatus;
  coordinates: {
    lat: number;
    lng: number;
    address: string;
    city: string;
    country: string;
  };
  imageUrl: string;
  aiAnalyzed: boolean;
  aiConfidence?: number;
  aiDetectedIssue?: string;
  aiComposition?: { name: string; percentage: number }[];
  reportedBy: {
    id: string;
    name: string;
    avatar: string;
    badge: string;
    guardianLevel: number;
  };
  createdAt: string;
  updatedAt: string;
  verifiedCount: number;
  timeline: ReportTimelineEvent[];
  assignedSquad?: string;
  resolutionProofUrl?: string;
  estimatedVolumeKg?: number;
}

export type MissionFrequency = 'DAILY' | 'WEEKLY' | 'COMMUNITY' | 'GLOBAL';

export interface EcoMission {
  id: string;
  title: string;
  description: string;
  frequency: MissionFrequency;
  category: 'cleanup' | 'conservation' | 'audit' | 'education' | 'monitoring';
  rewardPoints: number;
  xpReward: number;
  progress: number;
  target: number;
  unit: string;
  isCompleted: boolean;
  isClaimed: boolean;
  expiresIn: string; // e.g. "04h 32m"
  icon: string;
  badgeUnlockId?: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  unlockedAt?: string;
  isUnlocked: boolean;
  progress?: number;
  target?: number;
}

export interface GuardianUser {
  id: string;
  name: string;
  handle: string;
  email: string;
  avatar: string;
  guardianLevel: number;
  ecoPoints: number;
  xpCurrent: number;
  xpNextLevel: number;
  rankTitle: string;
  city: string;
  country: string;
  joinedDate: string;
  badges: Badge[];
  impactStats: {
    wasteRecoveredKg: number;
    cleanupEventsJoined: number;
    reportsSubmitted: number;
    reportsVerified: number;
    projectsCompleted: number;
    treesProtected: number;
    volunteerHours: number;
    carbonOffsetKg: number;
  };
}

export interface LeaderboardEntry {
  rank: number;
  id: string;
  name: string;
  avatar: string;
  city: string;
  country: string;
  guardianLevel: number;
  ecoPoints: number;
  wasteRecoveredKg: number;
  badgeCount: number;
  isCurrentUser?: boolean;
}

export type ProjectStatus = 'PLANNING' | 'IN PROGRESS' | 'VERIFYING' | 'RESOLVED';

export interface ProjectUpdate {
  id: string;
  date: string;
  author: string;
  message: string;
  image?: string;
  kgCollectedDelta?: number;
}

export interface EcoProject {
  id: string;
  code: string;
  title: string;
  location: {
    name: string;
    city: string;
    country: string;
    lat: number;
    lng: number;
  };
  status: ProjectStatus;
  volunteersJoined: number;
  volunteerTarget: number;
  wasteCollectedKg: number;
  wasteTargetKg: number;
  progressPercent: number;
  category: string;
  startDate: string;
  targetEndDate: string;
  leadCoordinator: {
    name: string;
    role: string;
    avatar: string;
  };
  beforeImage: string;
  afterImage?: string;
  description: string;
  updates: ProjectUpdate[];
  suppliesNeeded: string[];
  isJoined?: boolean;
}

export interface CityEcoScoreData {
  city: string;
  country: string;
  overallScore: number;
  rankInCountry: number;
  grade: 'A+' | 'A' | 'B+' | 'B' | 'C' | 'D';
  breakdown: {
    airQuality: { score: number; aqi: number; label: string };
    waterHealth: { score: number; purityPercent: number; label: string };
    wasteManagement: { score: number; recyclingRatePercent: number; label: string };
    urbanGreenery: { score: number; canopyCoverPercent: number; label: string };
    communityAction: { score: number; activeGuardians: number; label: string };
  };
  keyInitiatives: string[];
  recommendations: string[];
  lastUpdated: string;
  dataSource: string;
}

export interface BoundingBox {
  x: number; // percentage
  y: number;
  width: number;
  height: number;
  label: string;
  confidence: number;
  severity: SeverityLevel;
}

export interface AIAnalysisResult {
  scanId: string;
  timestamp: string;
  primaryClassification: string;
  confidenceScore: number;
  severity: SeverityLevel;
  compositionBreakdown: {
    material: string;
    percentage: number;
    recyclable: boolean;
  }[];
  estimatedMassRangeKg: string;
  hazardIndicators: string[];
  recommendedAction: string;
  suggestedCategory: ReportCategory;
  boundingBoxes: BoundingBox[];
  urgencyDays: number;
  disclaimer: string;
}

export interface PostReaction {
  type: 'respect' | 'rapid' | 'inspire' | 'verify';
  count: number;
  userReacted: boolean;
}

export interface PostComment {
  id: string;
  author: {
    name: string;
    avatar: string;
    level: number;
  };
  content: string;
  timestamp: string;
}

export interface CommunityPost {
  id: string;
  author: {
    id: string;
    name: string;
    avatar: string;
    guardianLevel: number;
    badge: string;
    city: string;
  };
  content: string;
  images: string[];
  location: string;
  impactHighlight?: {
    type: string;
    value: string;
  };
  timestamp: string;
  reactions: {
    respect: number;
    rapid: number;
    inspire: number;
    verify: number;
  };
  userReactions: Record<string, boolean>;
  comments: PostComment[];
  isVerifiedSquadAction?: boolean;
}

export interface PlanetStatusTelemetry {
  planetaryHealthIndex: number;
  airQualityMeanAqi: number;
  airQualityStatus: 'OPTIMAL' | 'MODERATE' | 'HAZARDOUS';
  waterHealthIndex: number;
  wasteRecoveredKg: number;
  treesProtected: number;
  activeGuardiansOnline: number;
  estimatedCarbonOffsetTons: number;
  projectsCompleted: number;
  activeSensorsOnline: number;
  liveIncidentsUnderway: number;
  lastTelemetrySync: string;
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestedPrompts?: string[];
  attachedReportId?: string;
  actionLinks?: { label: string; action: string }[];
}
