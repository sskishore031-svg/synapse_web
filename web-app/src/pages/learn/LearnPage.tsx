import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Plus,
  RefreshCw,
  Search,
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
  ConfirmDialog,
  Dialog,
  EmptyState,
  Input,
} from '../../components/ui';
import { useAuth } from '../../hooks/useAuth';
import { useDebounce } from '../../hooks/useDebounce';
import { useToast } from '../../hooks/useToast';
import { homeService, learnService } from '../../services';
import { ApiError } from '../../services/apiClient';
import type { HomeDashboardData, SubjectTrackItem } from '../../types/api';

interface CustomSubjectItem {
  subject_id: string;
  added_at?: string;
}

const PRESET_EXTRAS = [
  { id: '105', label: 'Data Structures & Algorithms (DSA)' },
  { id: '106', label: 'Java & OOPs Mastery' },
  { id: '107', label: 'OS & Computer Networks' },
  { id: '108', label: 'Android & App Architecture' },
];

export function LearnPage() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [tracks, setTracks] = useState<SubjectTrackItem[]>([]);
  const [customSubjects, setCustomSubjects] = useState<CustomSubjectItem[]>([]);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 200);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newSubjectId, setNewSubjectId] = useState('');
  const [removeTargetId, setRemoveTargetId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const loadLearn = useCallback(async () => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const [homeRes, subjRes] = await Promise.all([
        homeService.getHomeDashboard(user?.id, user?.email),
        learnService.getActiveSubjects(user?.id, user?.email),
      ]);
      const hData = (homeRes.data || homeRes) as HomeDashboardData;
      setTracks(Array.isArray(hData?.subjects) ? hData.subjects : []);
      setCustomSubjects(Array.isArray(subjRes?.subjects) ? subjRes.subjects : []);
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Failed to load subjects.');
    } finally {
      setIsLoading(false);
    }
  }, [user?.id, user?.email]);

  useEffect(() => {
    loadLearn();
  }, [loadLearn]);

  const handleAddSubject = async (subjectIdToAdd: string) => {
    const clean = subjectIdToAdd.trim();
    if (!clean) return;
    setIsSaving(true);
    try {
      await learnService.addSubject(clean);
      showToast({ title: 'Subject Added', description: `Added "${clean}" to your tracks.`, variant: 'success' });
      setNewSubjectId('');
      setAddModalOpen(false);
      await loadLearn();
    } catch (err) {
      showToast({
        title: 'Could not add subject',
        description: err instanceof ApiError ? err.message : 'Try again.',
        variant: 'error',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleAddSubject(newSubjectId);
  };

  const handleRemoveSubject = async (subjectId: string) => {
    try {
      await learnService.removeSubject(subjectId);
      setCustomSubjects((prev) => prev.filter((s) => s.subject_id !== subjectId));
      showToast({ title: 'Subject Removed', variant: 'info' });
    } catch (err) {
      showToast({
        title: 'Remove failed',
        description: err instanceof ApiError ? err.message : 'Could not remove subject.',
        variant: 'error',
      });
    }
  };

  const filteredTracks = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    if (!q) return tracks;
    return tracks.filter((t) => t.name.toLowerCase().includes(q));
  }, [tracks, debouncedSearch]);

  if (errorMsg && tracks.length === 0) {
    return (
      <Card className="p-8">
        <EmptyState
          icon={<AlertCircle className="h-6 w-6" />}
          title="Unable to Load Subjects"
          description={errorMsg}
          action={
            <Button onClick={loadLearn} leftIcon={<RefreshCw className="h-4 w-4" />}>
              Retry
            </Button>
          }
        />
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Learn &amp; Career Tracks
          </h2>
          <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
            Explore structured chapters, lessons, and custom subjects synced with MySQL.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
            onClick={loadLearn}
          >
            Refresh
          </Button>
          <Button size="sm" leftIcon={<Plus className="h-4 w-4" />} onClick={() => setAddModalOpen(true)}>
            Add Subject
          </Button>
        </div>
      </div>

      <div className="max-w-md">
        <Input
          placeholder="Search subjects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          leftIcon={<Search className="h-4 w-4" />}
        />
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : filteredTracks.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-6 w-6" />}
          title="No Matching Tracks"
          description="Try another search query or add a custom subject."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {filteredTracks.map((track) => (
            <Card key={track.id} interactive className="flex flex-col justify-between">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-surface-elevated)] text-xl">
                      {track.iconSymbol || '📘'}
                    </span>
                    <div>
                      <CardTitle>{track.name}</CardTitle>
                      <CardDescription>
                        {track.completedChapters} of {track.totalChapters} chapters completed
                      </CardDescription>
                    </div>
                  </div>
                  <Badge variant={track.progressPercent >= 100 ? 'success' : 'accent'}>
                    {track.progressPercent}%
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-surface-elevated)]">
                  <div
                    className="h-full rounded-full bg-[#FF5500] transition-all"
                    style={{ width: `${Math.min(100, Math.max(0, track.progressPercent))}%` }}
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <Link to={`/learn/${track.id}`} className="flex-1">
                    <Button className="w-full" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                      Open Roadmap
                    </Button>
                  </Link>
                  <Link to={`/quiz?subject=${track.id}`}>
                    <Button variant="outline" size="sm">
                      Quiz
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Custom Subjects */}
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>Custom &amp; Enrolled Subjects</CardTitle>
            <CardDescription>Managed via auth/subjects.php</CardDescription>
          </div>
          <Badge variant="neutral">{customSubjects.length} enrolled</Badge>
        </CardHeader>
        <CardContent>
          {customSubjects.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">
              No custom subjects added yet. Click &quot;Add Subject&quot; to enroll in extra modules.
            </p>
          ) : (
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {customSubjects.map((cs) => (
                <div
                  key={cs.subject_id}
                  className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3.5 py-2.5"
                >
                  <Link
                    to={`/learn/${encodeURIComponent(cs.subject_id)}`}
                    className="min-w-0 flex-1 truncate text-sm font-semibold text-[var(--text-primary)] hover:text-[#FF5500]"
                  >
                    {cs.subject_id}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setRemoveTargetId(cs.subject_id)}
                    aria-label={`Remove ${cs.subject_id}`}
                    className="rounded-lg p-1.5 text-[var(--text-muted)] transition hover:text-rose-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Add Subject"
        description="Choose a preset track or enter a custom subject identifier."
      >
        <div className="space-y-4">
          <div className="grid gap-2">
            {PRESET_EXTRAS.map((p) => (
              <button
                key={p.id}
                type="button"
                disabled={isSaving}
                onClick={() => handleAddSubject(p.id)}
                className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3.5 py-2.5 text-left text-xs font-semibold text-[var(--text-primary)] hover:border-[#FF5500]"
              >
                <span>{p.label}</span>
                <Plus className="h-4 w-4 text-[#FF5500]" />
              </button>
            ))}
          </div>
          <form onSubmit={handleAddFormSubmit} className="flex gap-2 pt-2 border-t border-[var(--border-subtle)]">
            <Input
              placeholder="Or custom ID (e.g., system_design)"
              value={newSubjectId}
              onChange={(e) => setNewSubjectId(e.target.value)}
            />
            <Button type="submit" isLoading={isSaving}>
              Add
            </Button>
          </form>
        </div>
      </Dialog>

      <ConfirmDialog
        open={Boolean(removeTargetId)}
        onClose={() => setRemoveTargetId(null)}
        onConfirm={() => {
          if (removeTargetId) {
            handleRemoveSubject(removeTargetId);
            setRemoveTargetId(null);
          }
        }}
        title="Remove Custom Subject?"
        description={`Remove "${removeTargetId || ''}" from your active learning tracks?`}
        confirmLabel="Remove"
        variant="danger"
      />
    </div>
  );
}
