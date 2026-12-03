import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
  Lock,
  RefreshCw,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardTitle,
  CardSkeleton,
  EmptyState,
} from '../../components/ui';
import { useToast } from '../../hooks/useToast';
import { learnService } from '../../services';
import { ApiError } from '../../services/apiClient';

interface ChapterItem {
  id: number;
  chapter_id: number;
  title: string;
  chapter_order: number;
  estimated_minutes?: number;
  is_completed?: boolean;
  is_unlocked?: boolean;
  status?: string;
}

export function SubjectDetailPage() {
  const { subjectId } = useParams<{ subjectId: string }>();
  const { showToast } = useToast();

  const [subjectName, setSubjectName] = useState(`Subject ${subjectId || ''}`);
  const [chapters, setChapters] = useState<ChapterItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [completingId, setCompletingId] = useState<number | null>(null);

  const loadChapters = useCallback(async () => {
    if (!subjectId) return;
    setIsLoading(true);
    setErrorMsg('');
    try {
      const isNum = /^\d+$/.test(subjectId);
      const res = await learnService.getSubjectChapters(
        isNum ? { subject_id: Number(subjectId) } : { subject_slug: subjectId }
      );
      const data = res?.data || res;
      if (data?.subject?.name) setSubjectName(data.subject.name);
      setChapters(Array.isArray(data?.chapters) ? data.chapters : []);
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to load chapters.');
    } finally {
      setIsLoading(false);
    }
  }, [subjectId]);

  useEffect(() => {
    loadChapters();
  }, [loadChapters]);

  const handleMarkComplete = async (chapterId: number) => {
    setCompletingId(chapterId);
    try {
      await learnService.completeChapter(chapterId, subjectId);
      showToast({ title: 'Chapter Completed', variant: 'success' });
      await loadChapters();
    } catch (err) {
      showToast({
        title: 'Could not update chapter',
        description: err instanceof ApiError ? err.message : 'Try again.',
        variant: 'error',
      });
    } finally {
      setCompletingId(null);
    }
  };

  const completedCount = chapters.filter((c) => Boolean(c.is_completed)).length;
  const pct = chapters.length > 0 ? Math.round((completedCount / chapters.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            to="/learn"
            className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Subjects
          </Link>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            {subjectName}
          </h2>
          <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
            {completedCount} of {chapters.length} chapters completed ({pct}%)
          </p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
          onClick={loadChapters}
        >
          Refresh
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : errorMsg ? (
        <Card className="p-6">
          <EmptyState
            icon={<AlertCircle className="h-6 w-6" />}
            title="Could Not Load Roadmap"
            description={errorMsg}
            action={<Button onClick={loadChapters}>Retry</Button>}
          />
        </Card>
      ) : chapters.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-6 w-6" />}
          title="No Chapters Found"
          description="No chapters are currently listed for this subject."
        />
      ) : (
        <div className="space-y-3">
          {chapters.map((ch) => {
            const done = Boolean(ch.is_completed);
            const unlocked = ch.is_unlocked !== false;
            return (
              <Card key={ch.id} className="p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                        done
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : unlocked
                          ? 'bg-[var(--accent-soft)] text-[#FF5500]'
                          : 'bg-[var(--bg-surface-elevated)] text-[var(--text-muted)]'
                      }`}
                    >
                      {done ? <CheckCircle2 className="h-4 w-4" /> : unlocked ? ch.chapter_order : <Lock className="h-4 w-4" />}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <CardTitle className="text-base">{ch.title}</CardTitle>
                        <Badge variant={done ? 'success' : unlocked ? 'accent' : 'neutral'}>
                          {done ? 'Completed' : unlocked ? 'Available' : 'Locked'}
                        </Badge>
                      </div>
                      <CardDescription className="mt-1 flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" /> {ch.estimated_minutes || 15} min estimated
                      </CardDescription>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link to={`/learn/${subjectId}/lesson/${ch.chapter_id || ch.id}`}>
                      <Button size="sm" variant="secondary" leftIcon={<BookOpen className="h-3.5 w-3.5" />}>
                        Lesson
                      </Button>
                    </Link>
                    <Link to={`/quiz/${subjectId}/${ch.chapter_id || ch.id}`}>
                      <Button size="sm" variant="outline" leftIcon={<HelpCircle className="h-3.5 w-3.5" />}>
                        Quiz
                      </Button>
                    </Link>
                    {!done && (
                      <Button
                        size="sm"
                        isLoading={completingId === (ch.chapter_id || ch.id)}
                        onClick={() => handleMarkComplete(ch.chapter_id || ch.id)}
                      >
                        Mark Done
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
