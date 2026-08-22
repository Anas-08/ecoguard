import { create } from 'zustand';
import { 
  ReportItem, 
  EcoMission, 
  Badge, 
  GuardianUser, 
  LeaderboardEntry, 
  EcoProject, 
  CityEcoScoreData, 
  CommunityPost, 
  PlanetStatusTelemetry,
  AiChatMessage,
  AIAnalysisResult,
  ReportCategory,
  SeverityLevel,
  ReportStatus
} from '../types';
import { 
  initialPlanetTelemetry, 
  initialCurrentUser, 
  initialReports, 
  initialMissions, 
  initialLeaderboards, 
  initialProjects, 
  initialCityScores, 
  initialCommunityPosts 
} from '../services/mockData';
import { INITIAL_AI_MESSAGES, askEcoAi } from '../services/ecoAiService';
import { sound } from '../utils/soundEngine';
import confetti from 'canvas-confetti';

export type NavigationTab = 
  | 'home'
  | 'ecolive'
  | 'scanner'
  | 'report'
  | 'missions'
  | 'leaderboard'
  | 'impact'
  | 'community'
  | 'projects'
  | 'cityscore'
  | 'ai'
  | 'admin';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
}

interface EcoStoreState {
  // Navigation & UI
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  sosModalOpen: boolean;
  setSosModalOpen: (open: boolean) => void;
  methodologyModalOpen: boolean;
  setMethodologyModalOpen: (open: boolean) => void;
  selectedReportId: string | null;
  setSelectedReportId: (id: string | null) => void;
  selectedProjectId: string | null;
  setSelectedProjectId: (id: string | null) => void;
  
  // Sound
  isMuted: boolean;
  toggleSound: () => void;

  // Toasts
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;

  // Telemetry & Stats
  telemetry: PlanetStatusTelemetry;
  incrementTelemetry: (wasteKgDelta: number) => void;

  // User & Gamification
  user: GuardianUser;
  addEcoPoints: (points: number, xp: number, reason: string) => void;
  unlockBadge: (badgeId: string) => void;

  // Reports
  reports: ReportItem[];
  reportFilter: {
    category: string;
    severity: string;
    status: string;
    search: string;
  };
  setReportFilter: (filter: Partial<EcoStoreState['reportFilter']>) => void;
  addReport: (newReport: Omit<ReportItem, 'id' | 'trackingNumber' | 'createdAt' | 'updatedAt' | 'verifiedCount' | 'timeline' | 'reportedBy'>) => ReportItem;
  updateReportStatus: (reportId: string, newStatus: ReportStatus, note?: string) => void;
  verifyReport: (reportId: string) => void;

  // AI Vision Scanner
  currentScan: AIAnalysisResult | null;
  isScanning: boolean;
  setCurrentScan: (scan: AIAnalysisResult | null) => void;
  setIsScanning: (scanning: boolean) => void;

  // Missions
  missions: EcoMission[];
  claimMissionReward: (missionId: string) => void;

  // Leaderboard
  leaderboards: {
    global: LeaderboardEntry[];
    country: LeaderboardEntry[];
    city: LeaderboardEntry[];
  };

  // Projects
  projects: EcoProject[];
  joinProject: (projectId: string) => void;
  addProjectUpdate: (projectId: string, message: string, kgDelta?: number) => void;

  // City Scores
  selectedCity: string;
  compareCity: string | null;
  setSelectedCity: (city: string) => void;
  setCompareCity: (city: string | null) => void;
  cityScores: Record<string, CityEcoScoreData>;

  // Community Feed
  communityPosts: CommunityPost[];
  addCommunityPost: (content: string, images: string[], location: string, highlight?: { type: string; value: string }) => void;
  togglePostReaction: (postId: string, reactionType: 'respect' | 'rapid' | 'inspire' | 'verify') => void;
  addPostComment: (postId: string, content: string) => void;

  // Eco AI
  aiMessages: AiChatMessage[];
  isAiThinking: boolean;
  sendAiMessage: (query: string) => Promise<void>;
  clearAiChat: () => void;
}

export const useEcoStore = create<EcoStoreState>((set, get) => ({
  // Navigation
  activeTab: 'home',
  setActiveTab: (tab) => {
    sound.playClick();
    set({ activeTab: tab });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },
  commandPaletteOpen: false,
  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
  authModalOpen: false,
  setAuthModalOpen: (open) => set({ authModalOpen: open }),
  sosModalOpen: false,
  setSosModalOpen: (open) => set({ sosModalOpen: open }),
  methodologyModalOpen: false,
  setMethodologyModalOpen: (open) => set({ methodologyModalOpen: open }),
  selectedReportId: null,
  setSelectedReportId: (id) => set({ selectedReportId: id }),
  selectedProjectId: null,
  setSelectedProjectId: (id) => set({ selectedProjectId: id }),

  // Sound
  isMuted: sound.getMuted(),
  toggleSound: () => {
    const muted = sound.toggleMute();
    set({ isMuted: muted });
  },

  // Toasts
  toasts: [],
  addToast: (toast) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    set((state) => ({ toasts: [...state.toasts, { ...toast, id }] }));
    setTimeout(() => {
      get().removeToast(id);
    }, 4500);
  },
  removeToast: (id) => {
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
  },

  // Telemetry
  telemetry: initialPlanetTelemetry,
  incrementTelemetry: (wasteKgDelta) => {
    set((state) => ({
      telemetry: {
        ...state.telemetry,
        wasteRecoveredKg: state.telemetry.wasteRecoveredKg + wasteKgDelta,
        estimatedCarbonOffsetTons: +(state.telemetry.estimatedCarbonOffsetTons + (wasteKgDelta * 0.0028)).toFixed(2),
      }
    }));
  },

  // User
  user: initialCurrentUser,
  addEcoPoints: (points, xp, reason) => {
    sound.playRewardChime();
    try {
      confetti({
        particleCount: 80,
        spread: 65,
        origin: { y: 0.6 },
        colors: ['#10b981', '#06b6d4', '#34d399', '#ffffff']
      });
    } catch {
      // ignore
    }

    set((state) => {
      const newPoints = state.user.ecoPoints + points;
      const newXp = state.user.xpCurrent + xp;
      let newLevel = state.user.guardianLevel;
      let newNextLevel = state.user.xpNextLevel;

      if (newXp >= state.user.xpNextLevel) {
        newLevel += 1;
        newNextLevel = Math.round(newNextLevel * 1.35);
        get().addToast({
          type: 'success',
          title: `🎉 LEVEL UP! Guardian Level ${newLevel}`,
          message: `You advanced to ${state.user.rankTitle}! Higher verification authority granted.`,
        });
      }

      return {
        user: {
          ...state.user,
          ecoPoints: newPoints,
          guardianLevel: newLevel,
          xpCurrent: newXp,
          xpNextLevel: newNextLevel,
        }
      };
    });

    get().addToast({
      type: 'success',
      title: `+${points} EcoPoints Earned!`,
      message: reason,
    });
  },

  unlockBadge: (badgeId) => {
    set((state) => {
      const updatedBadges = state.user.badges.map((b) => 
        b.id === badgeId ? { ...b, isUnlocked: true, unlockedAt: new Date().toISOString().split('T')[0] } : b
      );
      const targetBadge = updatedBadges.find((b) => b.id === badgeId);
      if (targetBadge) {
        get().addToast({
          type: 'success',
          title: `🏆 Badge Unlocked: ${targetBadge.name}`,
          message: targetBadge.description,
        });
      }
      return {
        user: {
          ...state.user,
          badges: updatedBadges,
        }
      };
    });
  },

  // Reports
  reports: initialReports,
  reportFilter: {
    category: 'all',
    severity: 'all',
    status: 'all',
    search: '',
  },
  setReportFilter: (filter) => {
    set((state) => ({ reportFilter: { ...state.reportFilter, ...filter } }));
  },

  addReport: (reportData) => {
    sound.playScanSuccess();
    const trackingNumber = `EG-${Math.floor(10000 + Math.random() * 90000)}`;
    const newId = `rep-${Date.now()}`;

    const newReport: ReportItem = {
      ...reportData,
      id: newId,
      trackingNumber,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      verifiedCount: 1,
      reportedBy: {
        id: get().user.id,
        name: get().user.name,
        avatar: get().user.avatar,
        badge: 'Planet Guardian',
        guardianLevel: get().user.guardianLevel,
      },
      timeline: [
        {
          id: `tl-init-${Date.now()}`,
          status: 'RECEIVED',
          title: 'Report Received & Encrypted',
          description: 'Citizen submission authenticated with geospatial hash and AI visual telemetry.',
          timestamp: 'Just now',
          actor: get().user.name,
          actorRole: 'Guardian AI',
        }
      ],
    };

    set((state) => ({
      reports: [newReport, ...state.reports],
      user: {
        ...state.user,
        impactStats: {
          ...state.user.impactStats,
          reportsSubmitted: state.user.impactStats.reportsSubmitted + 1,
        }
      }
    }));

    get().addEcoPoints(150, 200, `Submitted verified incident report ${trackingNumber}`);
    
    get().addToast({
      type: 'success',
      title: `Report Dispatched (${trackingNumber})`,
      message: 'EcoGuard Vision has verified coordinates and assigned verification queue priority.',
    });

    return newReport;
  },

  updateReportStatus: (reportId, newStatus, note) => {
    set((state) => ({
      reports: state.reports.map((r) => {
        if (r.id !== reportId) return r;
        const newEvent = {
          id: `tl-${Date.now()}`,
          status: newStatus,
          title: `Status Updated to ${newStatus}`,
          description: note || `Report transitioned to ${newStatus} by field coordinator.`,
          timestamp: 'Just now',
          actor: state.user.name,
          actorRole: 'Squad Lead' as const,
        };
        return {
          ...r,
          status: newStatus,
          updatedAt: new Date().toISOString(),
          timeline: [...r.timeline, newEvent]
        };
      })
    }));

    get().addToast({
      type: 'info',
      title: 'Report Status Updated',
      message: `Report status moved to ${newStatus}.`,
    });
  },

  verifyReport: (reportId) => {
    sound.playClick();
    set((state) => ({
      reports: state.reports.map((r) => 
        r.id === reportId ? { ...r, verifiedCount: r.verifiedCount + 1 } : r
      ),
      user: {
        ...state.user,
        impactStats: {
          ...state.user.impactStats,
          reportsVerified: state.user.impactStats.reportsVerified + 1,
        }
      }
    }));
    get().addEcoPoints(50, 75, 'Verified civic environmental observation in queue');
  },

  // AI Scanner
  currentScan: null,
  isScanning: false,
  setCurrentScan: (scan) => set({ currentScan: scan }),
  setIsScanning: (scanning) => set({ isScanning: scanning }),

  // Missions
  missions: initialMissions,
  claimMissionReward: (missionId) => {
    const mission = get().missions.find((m) => m.id === missionId);
    if (!mission || mission.isClaimed || !mission.isCompleted) return;

    set((state) => ({
      missions: state.missions.map((m) => 
        m.id === missionId ? { ...m, isClaimed: true } : m
      )
    }));

    get().addEcoPoints(mission.rewardPoints, mission.xpReward, `Completed Mission: "${mission.title}"`);
  },

  // Leaderboard
  leaderboards: initialLeaderboards,

  // Projects
  projects: initialProjects,
  joinProject: (projectId) => {
    sound.playRewardChime();
    set((state) => ({
      projects: state.projects.map((p) => {
        if (p.id !== projectId) return p;
        const willJoin = !p.isJoined;
        return {
          ...p,
          isJoined: willJoin,
          volunteersJoined: willJoin ? p.volunteersJoined + 1 : p.volunteersJoined - 1,
        };
      })
    }));

    const project = get().projects.find((p) => p.id === projectId);
    if (project?.isJoined) {
      get().addEcoPoints(250, 350, `Enlisted in Field Project: ${project.title}`);
      get().addToast({
        type: 'success',
        title: 'Joined EcoGuard Field Squad!',
        message: `You are enlisted for ${project.title}. Coordinate with squad leads in the project hub.`,
      });
    }
  },

  addProjectUpdate: (projectId, message, kgDelta = 0) => {
    sound.playClick();
    set((state) => ({
      projects: state.projects.map((p) => {
        if (p.id !== projectId) return p;
        const newCollected = p.wasteCollectedKg + kgDelta;
        const newPercent = Math.min(100, Math.round((newCollected / p.wasteTargetKg) * 100));
        const newUpdate = {
          id: `up-${Date.now()}`,
          date: 'Just now',
          author: state.user.name,
          message,
          kgCollectedDelta: kgDelta > 0 ? kgDelta : undefined,
        };
        return {
          ...p,
          wasteCollectedKg: newCollected,
          progressPercent: newPercent,
          updates: [newUpdate, ...p.updates],
        };
      })
    }));

    if (kgDelta > 0) {
      get().incrementTelemetry(kgDelta);
      get().addEcoPoints(kgDelta * 2, kgDelta * 3, `Logged ${kgDelta} KG collected for project`);
    }
  },

  // City Scores
  selectedCity: 'Surat',
  compareCity: null,
  setSelectedCity: (city) => {
    sound.playClick();
    set({ selectedCity: city });
  },
  setCompareCity: (city) => {
    sound.playClick();
    set({ compareCity: city });
  },
  cityScores: initialCityScores,

  // Community
  communityPosts: initialCommunityPosts,
  addCommunityPost: (content, images, location, highlight) => {
    sound.playClick();
    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      author: {
        id: get().user.id,
        name: get().user.name,
        avatar: get().user.avatar,
        guardianLevel: get().user.guardianLevel,
        badge: 'Planet Guardian',
        city: get().user.city,
      },
      content,
      images,
      location,
      impactHighlight: highlight,
      timestamp: 'Just now',
      reactions: { respect: 1, rapid: 0, inspire: 0, verify: 0 },
      userReactions: { respect: true },
      comments: [],
      isVerifiedSquadAction: true,
    };

    set((state) => ({
      communityPosts: [newPost, ...state.communityPosts],
    }));

    get().addEcoPoints(100, 150, 'Shared verified environmental achievement with the community');
    get().addToast({
      type: 'success',
      title: 'Action Shared with Community!',
      message: 'Your field impact story is live on the global Guardian stream.',
    });
  },

  togglePostReaction: (postId, reactionType) => {
    sound.playClick();
    set((state) => ({
      communityPosts: state.communityPosts.map((post) => {
        if (post.id !== postId) return post;
        const currentVal = post.userReactions[reactionType];
        const nextVal = !currentVal;
        const countDelta = nextVal ? 1 : -1;
        return {
          ...post,
          reactions: {
            ...post.reactions,
            [reactionType]: Math.max(0, post.reactions[reactionType] + countDelta),
          },
          userReactions: {
            ...post.userReactions,
            [reactionType]: nextVal,
          }
        };
      })
    }));
  },

  addPostComment: (postId, content) => {
    sound.playClick();
    set((state) => ({
      communityPosts: state.communityPosts.map((post) => {
        if (post.id !== postId) return post;
        const newComment = {
          id: `c-${Date.now()}`,
          author: {
            name: state.user.name,
            avatar: state.user.avatar,
            level: state.user.guardianLevel,
          },
          content,
          timestamp: 'Just now',
        };
        return {
          ...post,
          comments: [...post.comments, newComment],
        };
      })
    }));
  },

  // Eco AI
  aiMessages: INITIAL_AI_MESSAGES,
  isAiThinking: false,
  sendAiMessage: async (query) => {
    sound.playClick();
    const userMsg: AiChatMessage = {
      id: `ai-user-${Date.now()}`,
      sender: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    set((state) => ({
      aiMessages: [...state.aiMessages, userMsg],
      isAiThinking: true,
    }));

    try {
      const aiResponse = await askEcoAi(query, get().aiMessages);
      sound.playScanSuccess();
      set((state) => ({
        aiMessages: [...state.aiMessages, aiResponse],
        isAiThinking: false,
      }));
    } catch {
      set({ isAiThinking: false });
    }
  },
  clearAiChat: () => {
    set({ aiMessages: INITIAL_AI_MESSAGES });
  },
}));
