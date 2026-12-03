export type UserRole = 'student';

export interface ApiResponse<T = unknown> {
  status: 'success' | 'error';
  success?: boolean;
  message?: string;
  data?: T;
}

export interface UserProfile {
  id: number;
  user_id?: number;
  name: string;
  email: string;
  phone?: string | null;
  role?: UserRole;
  course?: string | null;
  bio?: string | null;
  study_goal?: string | null;
  preferred_language?: string | null;
  interests?: string[];
  selected_interests?: string[] | string | null;
  avatar_url?: string | null;
  profile_image?: string | null;
  user_streak?: string;
  auth_token?: string;
}

export interface AuthResponse {
  status: 'success' | 'error';
  success?: boolean;
  message?: string;
  token?: string;
  auth_token?: string;
  user_id?: number;
  email?: string;
  name?: string;
  user?: UserProfile;
  data?: {
    user?: UserProfile;
    auth_token?: string;
    token?: string;
  };
}

export interface SubjectTrackItem {
  id: number;
  name: string;
  slug: string;
  iconSymbol?: string;
  colorHex?: string;
  totalChapters: number;
  completedChapters: number;
  progressPercent: number;
  isInterested?: boolean;
}

export interface RecentSessionItem {
  id: number;
  chapterId?: number;
  title: string;
  category?: string;
  subjectSlug?: string;
  timeAgo?: string;
  progress?: number;
}

export interface HomeDashboardData {
  student?: UserProfile;
  greeting?: string;
  mindPower?: number;
  overallProgress?: number;
  progressMessage?: string;
  topicsDone?: number;
  totalTopics?: number;
  quizScore?: number;
  quizzesAttempted?: number;
  latestQuizScore?: number;
  studyStreakDays?: number;
  recentSessions?: RecentSessionItem[];
  subjects?: SubjectTrackItem[];
  brainMap?: {
    overallKnowledgePercentage?: number;
    strongestSubject?: string;
    weakestSubject?: string;
    recommendationTitle?: string;
    recommendationSubtitle?: string;
  };
}

export interface AnalyticsData {
  userId?: number;
  timeFilter?: string;
  totalMinutes?: number;
  formattedStudyTime?: string;
  averageDailyTime?: string;
  mostProductiveDay?: string;
  currentStreak?: number;
  bestStreak?: number;
  weeklyConsistency?: string;
  weeklyConsistencyPercentage?: number;
  completedDailyGoals?: string;
  completedDailyGoalsCount?: number;
  chartDays?: string[];
  chartHeights?: number[];
  chartMinutes?: number[];
}

export interface QuizAttemptRecord {
  id: number;
  userId: number;
  subjectId: string;
  chapterId: string;
  score: number;
  totalQuestions: number;
  completedAt: number;
}

export interface SyncPullResponse {
  status: string;
  userId: number;
  synced_count: number;
  quiz_attempts?: QuizAttemptRecord[];
}

export interface LearningTask {
  id: number;
  title: string;
  category: string;
  duration: string;
  is_completed: number | boolean;
  created_at?: string;
}

export interface NoteItem {
  id: number;
  subject_id: string | number;
  chapter_id?: number | null;
  chapter_title: string;
  note_content: string;
  is_saved?: boolean | number;
  is_downloaded?: boolean | number;
  created_at?: string;
}

export interface AiChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface AiTutorSource {
  id: string;
  subject: string;
  topic: string;
  score: number;
}

export interface AiTutorResponse {
  status: 'success' | 'error';
  success?: boolean;
  reply?: string;
  sources?: AiTutorSource[];
  data?: {
    question?: string;
    reply?: string;
    paragraph1?: string;
    paragraph2?: string;
    answer?: string;
    matched_subject?: string | null;
    matched_chapter?: string | null;
    matched_topic?: string | null;
    confidence_score?: number;
    sources?: AiTutorSource[];
    tutor_name?: string;
  };
}
