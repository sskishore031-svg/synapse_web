import { useCallback, useEffect, useState } from 'react';
import { Award, Lock, RefreshCw } from 'lucide-react';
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
} from '../../components/ui';
import { toolsService } from '../../services';
import { ApiError } from '../../services/apiClient';

interface AchievementItem {
  id: number;
  title: string;
  description: string;
  icon?: string;
  is_unlocked: boolean;
  unlocked_at?: string;
}

export function AchievementsPage() {
  const [items, setItems] = useState<AchievementItem[]>([]);
  const [unlockedCount, setUnlockedCount] = useState(0);
  const [totalBadges, setTotalBadges] = useState(8);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const loadAchievements = useCallback(async () => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const res = await toolsService.getAchievements();
      setItems(Array.isArray(res?.achievements) ? res.achievements : []);
      setUnlockedCount(Number(res?.unlocked_count ?? res?.total_badges ?? 0));
      setTotalBadges(Number(res?.available_badges ?? 8));
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to load achievements.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAchievements();
  }, [loadAchievements]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Achievements &amp; Badges
          </h2>
          <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
            Unlocked {unlockedCount} of {totalBadges} placement milestones.
          </p>
        </div>
        <Button variant="secondary" size="sm" leftIcon={<RefreshCw className="h-3.5 w-3.5" />} onClick={loadAchievements}>
          Refresh
        </Button>
      </div>

      {errorMsg && <p className="text-xs text-rose-400">{errorMsg}</p>}

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={<Award className="h-6 w-6" />}
          title="No Achievements Found"
          description="Complete lessons and quizzes to unlock your first badge."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((ach) => (
            <Card key={ach.id} className={ach.is_unlocked ? '' : 'opacity-70'}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-surface-elevated)] text-xl">
                    {ach.is_unlocked ? ach.icon || '🏆' : <Lock className="h-4 w-4 text-[var(--text-muted)]" />}
                  </span>
                  <Badge variant={ach.is_unlocked ? 'success' : 'neutral'}>
                    {ach.is_unlocked ? 'Unlocked' : 'Locked'}
                  </Badge>
                </div>
                <CardTitle className="mt-3 text-base">{ach.title}</CardTitle>
                <CardDescription>{ach.description}</CardDescription>
              </CardHeader>
              {ach.is_unlocked && ach.unlocked_at && (
                <CardContent>
                  <p className="text-[11px] text-[var(--text-muted)]">Unlocked: {ach.unlocked_at}</p>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
