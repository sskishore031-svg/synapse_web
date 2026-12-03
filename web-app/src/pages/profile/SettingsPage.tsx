import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Bell, Globe, Moon, RefreshCw, Save, Sun, Volume2 } from 'lucide-react';
import { triggerTestStudyNotification } from '../../utils/notifications';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
} from '../../components/ui';
import { useTheme } from '../../store/ThemeContext';
import { useToast } from '../../hooks/useToast';
import { profileService, toolsService } from '../../services';
import { ApiError } from '../../services/apiClient';

export function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { showToast } = useToast();

  const [studyGoal, setStudyGoal] = useState('25 min / day');
  const [preferredLanguage, setPreferredLanguage] = useState('English');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(() => localStorage.getItem('synapse_sound_enabled') !== 'false');
  const [reminderTime, setReminderTime] = useState(() => localStorage.getItem('synapse_reminder_time') || '19:00');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncSummary, setSyncSummary] = useState<string | null>(null);

  const loadSettings = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await profileService.getProfile();
      const raw = res as unknown as {
        user?: Record<string, unknown>;
        profile?: Record<string, unknown>;
        data?: { user?: Record<string, unknown>; profile?: Record<string, unknown> };
      };
      const u = raw?.user || raw?.profile || raw?.data?.user || raw?.data?.profile;
      if (u) {
        setStudyGoal(String(u.study_goal ?? ''));
        setPreferredLanguage(String(u.preferred_language ?? 'English'));
        setNotificationsEnabled(u.notifications_enabled !== 0 && u.notifications_enabled !== false);
      }
    } catch {
      // keep defaults if profile fetch fails
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await toolsService.updateSettings({
        study_goal: studyGoal.trim(),
        preferred_language: preferredLanguage,
        notifications_enabled: notificationsEnabled,
      });
      showToast({
        title: 'Settings saved',
        description: 'Your preferences have been updated.',
        variant: 'success',
      });
    } catch (err) {
      showToast({
        title: 'Save failed',
        description: err instanceof ApiError ? err.message : 'Unable to save settings.',
        variant: 'error',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleSyncNow = async () => {
    setIsSyncing(true);
    try {
      const res = await toolsService.pullProgress();
      const completedCount = Array.isArray(res?.completed_chapters)
        ? res.completed_chapters.length
        : Number(res?.chapters_completed ?? 0);
      const quizCount = Array.isArray(res?.quiz_records)
        ? res.quiz_records.length
        : Number(res?.quizzes_taken ?? 0);
      setSyncSummary(`Synced ${completedCount} completed chapters and ${quizCount} quiz records.`);
      showToast({
        title: 'Cross-device sync complete',
        description: 'Latest progress pulled from SYNAPSE cloud.',
        variant: 'success',
      });
    } catch (err) {
      showToast({
        title: 'Sync failed',
        description: err instanceof ApiError ? err.message : 'Unable to sync progress.',
        variant: 'error',
      });
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          Settings
        </h2>
        <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
          Customize appearance, study preferences, notifications, and cross-device sync.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>Choose your preferred interface theme.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button
              variant={theme === 'dark' ? 'primary' : 'secondary'}
              leftIcon={<Moon className="h-4 w-4" />}
              onClick={() => setTheme('dark')}
            >
              Dark Mode
            </Button>
            <Button
              variant={theme === 'light' ? 'primary' : 'secondary'}
              leftIcon={<Sun className="h-4 w-4" />}
              onClick={() => setTheme('light')}
            >
              Light Mode
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cross-Device Sync</CardTitle>
            <CardDescription>
              Pull your latest Android &amp; Web chapter completions and quiz history.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              variant="secondary"
              isLoading={isSyncing}
              leftIcon={<RefreshCw className="h-4 w-4" />}
              onClick={handleSyncNow}
            >
              Sync Progress Now
            </Button>
            {syncSummary && (
              <p className="text-xs text-emerald-400">{syncSummary}</p>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Study &amp; Notification Preferences</CardTitle>
          <CardDescription>
            {isLoading ? 'Loading saved preferences...' : 'Synced with your SYNAPSE PHP backend.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveSettings} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Study Goal"
                value={studyGoal}
                onChange={(e) => setStudyGoal(e.target.value)}
                placeholder="e.g. Master DSA & SQL before campus placements"
              />
              <div className="space-y-1.5">
                <label
                  htmlFor="preferred-language"
                  className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[var(--text-secondary)]"
                >
                  <Globe className="h-3.5 w-3.5" />
                  Preferred Language
                </label>
                  <select
                  id="preferred-language"
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[#FF5500]"
                >
                  <option value="English">English</option>
                  <option value="Hindi">Hindi</option>
                  <option value="Tamil">Tamil</option>
                  <option value="Telugu">Telugu</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
              <div className="flex items-center gap-3">
                <Bell className="h-4 w-4 text-[#FF5500]" />
                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    Study Reminders &amp; Notifications
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Receive streak alerts, quiz reminders, and milestone updates.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => triggerTestStudyNotification(studyGoal || '25-min', showToast)}
                >
                  Test Notification
                </Button>
                <input
                  type="checkbox"
                  checked={notificationsEnabled}
                  onChange={(e) => setNotificationsEnabled(e.target.checked)}
                  className="h-4 w-4 accent-[#FF5500]"
                  aria-label="Enable study notifications"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <Volume2 className="h-4 w-4 text-[#FF5500]" />
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">Sound &amp; TTS Voice</p>
                    <p className="text-xs text-[var(--text-secondary)]">Audio feedback for quizzes &amp; tutor</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={soundEnabled}
                  onChange={(e) => {
                    setSoundEnabled(e.target.checked);
                    localStorage.setItem('synapse_sound_enabled', String(e.target.checked));
                  }}
                  className="h-4 w-4 accent-[#FF5500]"
                  aria-label="Toggle sound effects"
                />
              </div>
              <Input
                label="Daily Reminder Time"
                type="time"
                value={reminderTime}
                onChange={(e) => {
                  setReminderTime(e.target.value);
                  localStorage.setItem('synapse_reminder_time', e.target.value);
                }}
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <Badge variant="neutral">SYNAPSE Web v1.0</Badge>
                <Badge variant="success">Python LLM Connected</Badge>
              </div>
              <Button
                type="submit"
                isLoading={isSaving}
                leftIcon={<Save className="h-4 w-4" />}
              >
                Save Preferences
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
