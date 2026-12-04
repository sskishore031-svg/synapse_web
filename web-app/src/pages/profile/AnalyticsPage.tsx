import { useCallback, useEffect, useState } from 'react';
import { BarChart3, Clock, Flame, Printer, RefreshCw, Target } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardSkeleton,
  StatCard,
} from '../../components/ui';
import { learnService, toolsService } from '../../services';
import { ApiError } from '../../services/apiClient';
import type { AnalyticsData } from '../../types/api';

const FILTERS = [
  { key: 'this_week', label: 'This Week' },
  { key: 'this_month', label: 'This Month' },
  { key: 'all_time', label: 'All Time' },
];

export function AnalyticsPage() {
  const [timeFilter, setTimeFilter] = useState('this_week');
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const loadAnalytics = useCallback(async () => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const [res, unifiedRes] = await Promise.all([
        toolsService.getAnalytics(timeFilter),
        learnService.getUnifiedProgress().catch(() => null),
      ]);
      const aData = ((res?.data || res) || {}) as AnalyticsData;
      const weeklyMins = Array.isArray(unifiedRes?.weekly_minutes)
        ? (unifiedRes.weekly_minutes as number[]).map((n) => Number(n || 0))
        : null;
      if (weeklyMins) {
        const remoteSum = (aData.chartMinutes || []).reduce((acc, v) => acc + Number(v || 0), 0);
        const unifiedSum = weeklyMins.reduce((acc, v) => acc + v, 0);
        if (unifiedSum > remoteSum) {
          aData.chartMinutes = weeklyMins;
          const hrs = Math.floor(unifiedSum / 60);
          const mins = unifiedSum % 60;
          aData.formattedStudyTime = hrs > 0 ? `${hrs}h ${mins}m` : `${unifiedSum}m`;
          aData.averageDailyTime = `${Math.round(unifiedSum / 7)}m`;
          const fullDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
          const maxVal = Math.max(...weeklyMins);
          const maxIdx = weeklyMins.indexOf(maxVal);
          if (maxVal > 0 && maxIdx >= 0) {
            aData.mostProductiveDay = fullDays[maxIdx];
          }
        }
      }
      setData(aData);
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to load analytics.');
    } finally {
      setIsLoading(false);
    }
  }, [timeFilter]);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  const chartDays = data?.chartDays ?? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const chartMinutes = data?.chartMinutes ?? [0, 0, 0, 0, 0, 0, 0];
  const maxMin = Math.max(...chartMinutes, 10);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Progress Analytics &amp; Reports
          </h2>
          <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
            Study consistency, streaks, and exportable progress summary.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm" leftIcon={<RefreshCw className="h-3.5 w-3.5" />} onClick={loadAnalytics}>
            Refresh
          </Button>
          <Button variant="outline" size="sm" leftIcon={<Printer className="h-3.5 w-3.5" />} onClick={() => window.print()}>
            Export / Print PDF Report
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setTimeFilter(f.key)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              timeFilter === f.key
                ? 'bg-[#FF5500] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {errorMsg && <p className="text-xs text-rose-400">{errorMsg}</p>}

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Total Study Time" value={data?.formattedStudyTime || '0m'} icon={<Clock className="h-5 w-5" />} />
            <StatCard label="Daily Average" value={data?.averageDailyTime || '0m'} icon={<BarChart3 className="h-5 w-5" />} />
            <StatCard label="Current / Best Streak" value={`${data?.currentStreak ?? 0} / ${data?.bestStreak ?? 0}d`} icon={<Flame className="h-5 w-5" />} />
            <StatCard label="Weekly Consistency" value={data?.weeklyConsistency || '0%'} hint={`Goals: ${data?.completedDailyGoals || '0 / 7'}`} icon={<Target className="h-5 w-5" />} />
          </div>

          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle>Study Minutes Breakdown</CardTitle>
                <CardDescription>Most productive day: {data?.mostProductiveDay || 'None'}</CardDescription>
              </div>
              <Badge variant="accent">{timeFilter.replace('_', ' ')}</Badge>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-3 pt-2">
                {chartDays.map((day, idx) => {
                  const mins = chartMinutes[idx] ?? 0;
                  const heightPct = mins > 0 ? Math.max(12, Math.round((mins / maxMin) * 100)) : 6;
                  return (
                    <div key={day} className="flex flex-col items-center gap-2">
                      <span className="text-xs text-[var(--text-muted)]">{mins}m</span>
                      <div className="flex h-36 w-full max-w-[44px] items-end rounded-xl bg-[var(--bg-surface-elevated)] p-1.5">
                        <div
                          className={`w-full rounded-lg transition-all ${
                            mins > 0 ? 'bg-[#FF5500]' : 'bg-[var(--border-subtle)]'
                          }`}
                          style={{ height: `${heightPct}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-[var(--text-secondary)]">{day}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
