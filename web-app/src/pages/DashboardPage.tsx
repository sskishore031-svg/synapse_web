import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Bot,
  CheckCircle2,
  Clock,
  Flame,
  HelpCircle,
  Layers,
  Network,
  Plus,
  RefreshCw,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardSkeleton,
  EmptyState,
  Input,
  StatCard,
  Table,
  TableBody,
  TableCell,
  TableEmpty,
  TableHead,
  TableHeaderCell,
  TableRow,
  TableSkeleton,
} from '../components/ui';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { LESSON_NOTES_BY_CHAPTER } from '../data/lessonNotes';
import { homeService, learnService, toolsService } from '../services';
import { ApiError } from '../services/apiClient';
import type {
  AnalyticsData,
  HomeDashboardData,
  LearningTask,
  QuizAttemptRecord,
  SyncPullResponse,
} from '../types/api';

export function DashboardPage() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [homeData, setHomeData] = useState<HomeDashboardData | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [tasks, setTasks] = useState<LearningTask[]>([]);
  const [recentQuizzes, setRecentQuizzes] = useState<QuizAttemptRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [isAddingTask, setIsAddingTask] = useState(false);

  const loadDashboard = useCallback(
    async (silent = false) => {
      if (silent) setIsRefreshing(true);
      else setIsLoading(true);
      setErrorMsg('');

      try {
        const [homeRes, analyticsRes, planRes, syncRes] = await Promise.all([
          homeService.getHomeDashboard(user?.id, user?.email),
          toolsService.getAnalytics('this_week'),
          homeService.getLearningPlan(user?.id, user?.email),
          toolsService.pullProgress() as Promise<SyncPullResponse>,
        ]);

        const hData = (homeRes.data || homeRes) as HomeDashboardData;
        const aData = (analyticsRes?.data || analyticsRes) as AnalyticsData;

        // Reconcile per-track progress using unified progress.php (Lessons + Quizzes = 100%)
        const unifiedRes = await learnService.getUnifiedProgress().catch(() => null);
        const subjectMap = unifiedRes?.subjects as
          | Record<
              string,
              {
                completed_lessons: number;
                total_lessons: number;
                completed_quizzes: number;
                total_quizzes: number;
                progress_percent: number;
              }
            >
          | undefined;

        if (Array.isArray(hData?.subjects) && subjectMap) {
          hData.subjects = hData.subjects.map((track) => {
            const u = subjectMap[String(track.id)];
            if (!u) return track;
            return {
              ...track,
              totalChapters: u.total_lessons,
              completedChapters: u.completed_lessons,
              progressPercent: u.progress_percent,
            };
          });
        }

        if (Array.isArray(unifiedRes?.weekly_minutes)) {
          const remoteSum = (aData?.chartMinutes || []).reduce((acc, v) => acc + Number(v || 0), 0);
          const unifiedSum = (unifiedRes.weekly_minutes as number[]).reduce((acc, v) => acc + Number(v || 0), 0);
          if (unifiedSum > remoteSum) {
            aData.chartMinutes = unifiedRes.weekly_minutes as number[];
          }
        }

        setHomeData(hData);
        setAnalytics(aData);
        setTasks(Array.isArray(planRes?.tasks) ? planRes.tasks : []);
        setRecentQuizzes(Array.isArray(syncRes?.quiz_attempts) ? syncRes.quiz_attempts.slice(0, 6) : []);
      } catch (err) {
        const msg = err instanceof ApiError ? err.message : 'Failed to load dashboard data.';
        setErrorMsg(msg);
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [user?.id, user?.email]
  );

  useEffect(() => {
    loadDashboard(false);
    const onFocus = () => loadDashboard(true);
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [loadDashboard]);

  const handleAddTask = async (e: FormEvent) => {
    e.preventDefault();
    const title = newTaskTitle.trim();
    if (!title) return;
    setIsAddingTask(true);
    try {
      const res = await homeService.addLearningTask(title, 'Lesson', '15 min');
      if (Array.isArray(res?.tasks)) {
        setTasks(res.tasks);
      } else {
        await loadDashboard(true);
      }
      setNewTaskTitle('');
      showToast({ title: 'Task added to learning plan', variant: 'success' });
    } catch (err) {
      showToast({
        title: 'Could not add task',
        description: err instanceof ApiError ? err.message : 'Try again.',
        variant: 'error',
      });
    } finally {
      setIsAddingTask(false);
    }
  };

  const handleToggleTask = async (task: LearningTask) => {
    const nextDone = !Boolean(task.is_completed);
    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, is_completed: nextDone } : t))
    );
    try {
      await homeService.toggleLearningTask(task.id, nextDone);
    } catch (err) {
      setTasks((prev) =>
        prev.map((t) => (t.id === task.id ? { ...t, is_completed: task.is_completed } : t))
      );
      showToast({
        title: 'Update failed',
        description: err instanceof ApiError ? err.message : 'Could not update task.',
        variant: 'error',
      });
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    const prevTasks = tasks;
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    try {
      await homeService.deleteLearningTask(taskId);
    } catch (err) {
      setTasks(prevTasks);
      showToast({
        title: 'Delete failed',
        description: err instanceof ApiError ? err.message : 'Could not remove task.',
        variant: 'error',
      });
    }
  };

  const studentName = homeData?.student?.name || user?.name || 'Student';
  const studyGoal = homeData?.student?.study_goal || '25 min / day';
  const course = homeData?.student?.course || 'Placement & Micro-Learning Prep';
  const streakDays = analytics?.currentStreak ?? homeData?.studyStreakDays ?? 0;
  const bestStreak = analytics?.bestStreak ?? streakDays;
  const overallProgress = homeData?.overallProgress ?? 0;
  const topicsDone = homeData?.topicsDone ?? 0;
  const quizScore = homeData?.quizScore ?? 0;
  const quizzesAttempted = homeData?.quizzesAttempted ?? 0;
  const weeklyConsistency = analytics?.weeklyConsistency ?? '0%';
  const completedGoals = analytics?.completedDailyGoals ?? '0 / 7';

  const chartDays = analytics?.chartDays ?? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const chartMinutes = analytics?.chartMinutes ?? [0, 0, 0, 0, 0, 0, 0];
  const maxMinutes = Math.max(...chartMinutes, 10);

  if (errorMsg && !homeData) {
    return (
      <Card className="p-8">
        <EmptyState
          icon={<AlertCircle className="h-6 w-6" />}
          title="Unable to Load Dashboard"
          description={errorMsg}
          action={
            <Button onClick={() => loadDashboard(false)} leftIcon={<RefreshCw className="h-4 w-4" />}>
              Retry
            </Button>
          }
        />
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{course}</Badge>
            <Badge variant="neutral">Goal: {studyGoal}</Badge>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            {homeData?.greeting || 'Welcome Back,'} {studentName}
          </h2>
          <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
            {homeData?.progressMessage || 'Stay consistent with your daily placement prep.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="secondary"
            size="sm"
            isLoading={isRefreshing}
            leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
            onClick={() => loadDashboard(true)}
          >
            Sync
          </Button>
          <Link to="/ai-tutor">
            <Button variant="outline" size="sm" leftIcon={<Bot className="h-3.5 w-3.5 text-[#FF5500]" />}>
              AI Tutor
            </Button>
          </Link>
          <Link to="/quiz">
            <Button size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
              Start Quiz
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {isLoading ? (
          <>
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </>
        ) : (
          <>
            <StatCard
              label="Study Streak"
              value={`${streakDays} Day${streakDays === 1 ? '' : 's'}`}
              hint={`Best streak: ${bestStreak} days`}
              icon={<Flame className="h-5 w-5" />}
            />
            <StatCard
              label="Overall Progress"
              value={`${overallProgress}%`}
              hint={`${topicsDone} records completed`}
              icon={<BookOpen className="h-5 w-5" />}
            />
            <StatCard
              label="Quiz Average"
              value={`${quizScore}%`}
              hint={`${quizzesAttempted} total attempts`}
              icon={<HelpCircle className="h-5 w-5" />}
            />
            <StatCard
              label="Weekly Consistency"
              value={weeklyConsistency}
              hint={`Daily goals: ${completedGoals}`}
              icon={<BarChart3 className="h-5 w-5" />}
            />
          </>
        )}
      </section>

      {/* Main 2-Column Layout */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column */}
        <div className="space-y-6 lg:col-span-8">
          {/* Subject Tracks */}
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle>Your Study Tracks</CardTitle>
                <CardDescription>
                  {homeData?.brainMap?.recommendationSubtitle || 'Select a track to resume lessons'}
                </CardDescription>
              </div>
              <Link to="/learn" className="text-xs font-semibold text-[#FF8C00] hover:text-[#FF5500]">
                View All →
              </Link>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  <CardSkeleton />
                  <CardSkeleton />
                </div>
              ) : !homeData?.subjects?.length ? (
                <EmptyState
                  icon={<BookOpen className="h-5 w-5" />}
                  title="No Active Subjects"
                  description="Add subjects from the Learn catalog to start tracking chapters."
                  action={
                    <Link to="/learn">
                      <Button size="sm">Browse Subjects</Button>
                    </Link>
                  }
                />
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {homeData.subjects.map((subj) => (
                    <Link
                      key={subj.id}
                      to={`/learn/${subj.id}`}
                      className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-4 transition-all hover:border-[#FF5500]/50"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--bg-surface)] text-base">
                            {subj.iconSymbol || '📘'}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[#FF5500]">
                              {subj.name}
                            </p>
                            <p className="text-xs text-[var(--text-muted)]">
                              {subj.completedChapters} / {subj.totalChapters} chapters
                            </p>
                          </div>
                        </div>
                        <Badge variant="neutral">{subj.progressPercent}%</Badge>
                      </div>
                      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
                        <div
                          className="h-full rounded-full bg-[#FF5500] transition-all"
                          style={{ width: `${Math.min(100, Math.max(0, subj.progressPercent))}%` }}
                        />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Weekly Study Chart */}
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle>Weekly Study Activity</CardTitle>
                <CardDescription>
                  {(() => {
                    const totalWeek = chartMinutes.reduce((a, b) => a + Number(b || 0), 0);
                    const avgWeek = Math.round(totalWeek / Math.max(chartMinutes.length, 7));
                    return `Total this week: ${totalWeek}m · Avg: ${avgWeek}m`;
                  })()}
                </CardDescription>
              </div>
              <Link to="/analytics" className="text-xs font-semibold text-[#FF8C00] hover:text-[#FF5500]">
                Full Analytics →
              </Link>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2 pt-2">
                {chartDays.map((day, idx) => {
                  const mins = chartMinutes[idx] ?? 0;
                  const heightPct = mins > 0 ? Math.max(12, Math.round((mins / maxMinutes) * 100)) : 6;
                  return (
                    <div key={day} className="flex flex-col items-center gap-2">
                      <span className="text-[11px] text-[var(--text-muted)]">{mins}m</span>
                      <div className="flex h-28 w-full max-w-[36px] items-end rounded-lg bg-[var(--bg-surface-elevated)] p-1">
                        <div
                          className={`w-full rounded-md transition-all ${
                            mins > 0 ? 'bg-[#FF5500]' : 'bg-[var(--border-subtle)]'
                          }`}
                          style={{ height: `${heightPct}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-[var(--text-secondary)]">{day}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Quiz Attempts Table */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[var(--text-primary)]">Recent Quiz Attempts</h3>
              <Link to="/quiz" className="text-xs font-semibold text-[#FF8C00] hover:text-[#FF5500]">
                Take Quiz →
              </Link>
            </div>
            {isLoading ? (
              <TableSkeleton rows={4} />
            ) : (
              <Table>
                <TableHead>
                  <tr>
                    <TableHeaderCell>Subject</TableHeaderCell>
                    <TableHeaderCell>Chapter</TableHeaderCell>
                    <TableHeaderCell>Score</TableHeaderCell>
                    <TableHeaderCell>Date</TableHeaderCell>
                  </tr>
                </TableHead>
                <TableBody>
                  {recentQuizzes.length === 0 ? (
                    <TableEmpty colSpan={4} message="No quiz attempts recorded yet." />
                  ) : (
                    recentQuizzes.map((attempt) => {
                      const pct =
                        attempt.totalQuestions > 0
                          ? Math.round((attempt.score / attempt.totalQuestions) * 100)
                          : 0;
                      const dateLabel = attempt.completedAt
                        ? new Date(attempt.completedAt).toLocaleDateString()
                        : 'Recent';
                      const subjectNames: Record<string, string> = {
                        '101': 'Python & Coding Logic',
                        '102': 'SQL & Database Management',
                        '103': 'AI & Modern Tech Concepts',
                        '104': 'Aptitude & Interview Prep',
                        '105': 'Data Structures & Algorithms',
                        '106': 'Java & OOPs Mastery',
                        '107': 'OS & Computer Networks',
                        '108': 'Android & App Architecture',
                      };
                      const chapterMeta = LESSON_NOTES_BY_CHAPTER[Number(attempt.chapterId)];
                      const subjectLabel =
                        chapterMeta?.subject_name ||
                        subjectNames[String(attempt.subjectId)] ||
                        attempt.subjectId;
                      const chapterLabel = chapterMeta?.title || `Chapter ${attempt.chapterId}`;
                      return (
                        <TableRow key={attempt.id}>
                          <TableCell className="font-semibold">{subjectLabel}</TableCell>
                          <TableCell>{chapterLabel}</TableCell>
                          <TableCell>
                            <Badge variant={pct >= 70 ? 'success' : pct >= 40 ? 'warning' : 'danger'}>
                              {attempt.score} / {attempt.totalQuestions} ({pct}%)
                            </Badge>
                          </TableCell>
                          <TableCell className="text-xs text-[var(--text-muted)]">{dateLabel}</TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            )}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6 lg:col-span-4">
          {/* Today's Learning Plan */}
          <Card>
            <CardHeader>
              <CardTitle>Learning Plan</CardTitle>
              <CardDescription>Manage your daily study tasks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleAddTask} className="flex gap-2">
                <Input
                  placeholder="Add a study task..."
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                />
                <Button type="submit" size="md" isLoading={isAddingTask} aria-label="Add task">
                  <Plus className="h-4 w-4" />
                </Button>
              </form>

              {tasks.length === 0 ? (
                <p className="py-4 text-center text-xs text-[var(--text-muted)]">
                  No tasks yet. Add one above to plan your session.
                </p>
              ) : (
                <ul className="space-y-2">
                  {tasks.map((task) => {
                    const done = Boolean(task.is_completed);
                    return (
                      <li
                        key={task.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-2.5"
                      >
                        <button
                          type="button"
                          onClick={() => handleToggleTask(task)}
                          className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                        >
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 ${
                              done ? 'text-emerald-400' : 'text-[var(--text-muted)]'
                            }`}
                          />
                          <div className="min-w-0">
                            <p
                              className={`truncate text-xs font-semibold ${
                                done
                                  ? 'line-through text-[var(--text-muted)]'
                                  : 'text-[var(--text-primary)]'
                              }`}
                            >
                              {task.title}
                            </p>
                            <p className="text-[10px] text-[var(--text-muted)]">
                              {task.category} · {task.duration}
                            </p>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteTask(task.id)}
                          aria-label="Delete task"
                          className="rounded-lg p-1 text-[var(--text-muted)] hover:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </CardContent>
          </Card>

          {/* Recent Sessions */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest notes and study sessions</CardDescription>
            </CardHeader>
            <CardContent>
              {!homeData?.recentSessions?.length ? (
                <p className="py-4 text-center text-xs text-[var(--text-muted)]">
                  No recent sessions yet.
                </p>
              ) : (
                <ul className="space-y-2.5">
                  {homeData.recentSessions.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                          <Clock className="h-3 w-3" /> {item.timeAgo || 'Recently'}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          {/* Quick Tools */}
          <Card>
            <CardHeader>
              <CardTitle>Study Tools</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2">
              <Link
                to="/mistake-vault"
                className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-3 text-xs font-semibold text-[var(--text-primary)] hover:border-[#FF5500]/50"
              >
                <RotateCcw className="h-4 w-4 text-[#FF5500]" /> Mistake Vault
              </Link>
              <Link
                to="/flashcards"
                className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-3 text-xs font-semibold text-[var(--text-primary)] hover:border-[#FF5500]/50"
              >
                <Layers className="h-4 w-4 text-[#FF5500]" /> Flashcards
              </Link>
              <Link
                to="/brainmap"
                className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-3 text-xs font-semibold text-[var(--text-primary)] hover:border-[#FF5500]/50"
              >
                <Network className="h-4 w-4 text-[#FF5500]" /> BrainMap
              </Link>
              <Link
                to="/achievements"
                className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-3 text-xs font-semibold text-[var(--text-primary)] hover:border-[#FF5500]/50"
              >
                <Award className="h-4 w-4 text-[#FF5500]" /> Badges
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
