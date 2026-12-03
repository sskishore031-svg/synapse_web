import { useCallback, useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Bell,
  Bookmark,
  Camera,
  Download,
  Flame,
  Info,
  LogOut,
  Save,
  Settings,
  Target,
  Trash2,
  User as UserIcon,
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
  Input,
} from '../../components/ui';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { profileService, toolsService } from '../../services';
import { ApiError } from '../../services/apiClient';
import { resolveMediaUrl } from '../../utils/media';
import { triggerTestStudyNotification } from '../../utils/notifications';

interface ProfileFormState {
  name: string;
  email: string;
  phone: string;
  course: string;
  bio: string;
  study_goal: string;
  avatar_url: string;
}

const INITIAL_FORM: ProfileFormState = {
  name: '',
  email: '',
  phone: '',
  course: '',
  bio: '',
  study_goal: '',
  avatar_url: '',
};

export function ProfilePage() {
  const { user, logout, updateLocalUser } = useAuth();
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [form, setForm] = useState<ProfileFormState>(INITIAL_FORM);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [confirmRemovePhotoOpen, setConfirmRemovePhotoOpen] = useState(false);
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [streakLabel, setStreakLabel] = useState('1 Day Streak');
  const [errorMsg, setErrorMsg] = useState('');

  const loadProfile = useCallback(async () => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const res = await profileService.getProfile();
      const raw = res as unknown as {
        user?: Record<string, unknown>;
        profile?: Record<string, unknown>;
        data?: { user?: Record<string, unknown>; profile?: Record<string, unknown> };
      };
      const u = raw?.user || raw?.profile || raw?.data?.user || raw?.data?.profile;
      if (u) {
        const name = String(u.name ?? '');
        const email = String(u.email ?? '');
        const phone = String(u.phone ?? u.phone_number ?? '');
        const course = String(u.course ?? '');
        const bio = String(u.bio ?? '');
        const studyGoal = String(u.study_goal ?? '');
        const avatarUrl = String(u.avatar_url ?? '');
        setForm({
          name,
          email,
          phone,
          course,
          bio,
          study_goal: studyGoal || '25 min / day',
          avatar_url: avatarUrl,
        });
        setNotificationsEnabled(u.notifications_enabled !== 0 && u.notifications_enabled !== false);
        if (u.user_streak) setStreakLabel(String(u.user_streak));
        updateLocalUser({
          name,
          phone,
          avatar_url: avatarUrl || null,
        });
      }
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to load profile.');
    } finally {
      setIsLoading(false);
    }
  }, [updateLocalUser]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      showToast({ title: 'Name required', description: 'Please enter your full name.', variant: 'warning' });
      return;
    }

    setIsSaving(true);
    try {
      const res = await profileService.updateProfile({
        name: form.name.trim(),
        phone: form.phone.trim(),
        course: form.course.trim(),
        bio: form.bio.trim(),
        study_goal: form.study_goal.trim(),
      });
      const updated = res as unknown as { user?: { name?: string; phone?: string } };
      updateLocalUser({
        name: updated?.user?.name || form.name.trim(),
        phone: updated?.user?.phone || form.phone.trim(),
      });
      showToast({
        title: 'Profile updated',
        description: 'Your changes have been saved.',
        variant: 'success',
      });
    } catch (err) {
      showToast({
        title: 'Update failed',
        description: err instanceof ApiError ? err.message : 'Could not save profile.',
        variant: 'error',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handlePhotoSelected = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingPhoto(true);
    try {
      const res = await profileService.uploadProfilePhoto({
        file,
        name: form.name,
        phone: form.phone,
        bio: form.bio,
      });
      const raw = res as unknown as { avatar_url?: string; user?: { avatar_url?: string } };
      const newAvatar = raw?.avatar_url || raw?.user?.avatar_url || '';
      setForm((prev) => ({ ...prev, avatar_url: newAvatar }));
      updateLocalUser({ avatar_url: newAvatar });
      showToast({ title: 'Photo updated', description: 'Profile photo uploaded.', variant: 'success' });
    } catch (err) {
      showToast({
        title: 'Upload failed',
        description: err instanceof ApiError ? err.message : 'Unable to upload photo.',
        variant: 'error',
      });
    } finally {
      setIsUploadingPhoto(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleRemovePhoto = async () => {
    setIsUploadingPhoto(true);
    try {
      await profileService.uploadProfilePhoto({
        name: form.name,
        phone: form.phone,
        bio: form.bio,
        removePhoto: true,
      });
      setForm((prev) => ({ ...prev, avatar_url: '' }));
      updateLocalUser({ avatar_url: null });
      showToast({ title: 'Photo removed', description: 'Profile photo cleared.', variant: 'info' });
    } catch (err) {
      showToast({
        title: 'Remove failed',
        description: err instanceof ApiError ? err.message : 'Unable to remove photo.',
        variant: 'error',
      });
    } finally {
      setIsUploadingPhoto(false);
    }
  };

  const resolvedAvatar = resolveMediaUrl(form.avatar_url);
  const initials = (form.name || user?.name || 'S')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

  if (isLoading) {
    return (
      <div className="grid gap-6 lg:grid-cols-3">
        <CardSkeleton />
        <div className="lg:col-span-2">
          <CardSkeleton />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            My Profile
          </h2>
          <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
            Manage your student identity, avatar, and placement preparation goals.
          </p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<LogOut className="h-3.5 w-3.5" />}
          onClick={() => setConfirmLogoutOpen(true)}
        >
          Sign Out
        </Button>
      </div>

      {errorMsg && <p className="text-xs text-rose-400">{errorMsg}</p>}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4">
          <Card>
            <CardContent className="flex flex-col items-center pt-6 text-center">
              <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-[#FF5500]/45 bg-[var(--accent-soft)]">
                {resolvedAvatar ? (
                  <img
                    src={resolvedAvatar}
                    alt={form.name || 'Student avatar'}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-[#FF8C00]">
                    {initials || <UserIcon className="h-8 w-8" />}
                  </div>
                )}
              </div>

              <h3 className="mt-4 text-lg font-semibold text-[var(--text-primary)]">
                {form.name || 'SYNAPSE Student'}
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">{form.email}</p>
              <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                <Badge variant="accent">
                  {form.course || 'Placement Track'}
                </Badge>
                <Badge variant="amber">
                  <Flame className="h-3 w-3" /> {streakLabel}
                </Badge>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePhotoSelected}
              />

              <div className="mt-5 flex w-full flex-col gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  isLoading={isUploadingPhoto}
                  leftIcon={<Camera className="h-3.5 w-3.5" />}
                  onClick={() => fileInputRef.current?.click()}
                >
                  Change Photo
                </Button>
                {form.avatar_url && (
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={isUploadingPhoto}
                    leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                    onClick={() => setConfirmRemovePhotoOpen(true)}
                  >
                    Remove Photo
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Your Learning Space</CardTitle>
              <CardDescription>Synced with your SYNAPSE mobile workspace</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link
                to="/achievements"
                className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-sm text-[var(--text-primary)] transition hover:border-[#FF5500]/45"
              >
                <span className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-amber-400" />
                  Achievements
                </span>
                <span className="text-xs text-[var(--text-muted)]">6 milestones</span>
              </Link>

              <div className="rounded-lg border border-[var(--border-subtle)] px-3 py-2.5 space-y-2">
                <div className="flex items-center justify-between text-sm text-[var(--text-primary)]">
                  <span className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-[#FF5500]" />
                    Study Goals
                  </span>
                  <span className="text-xs font-semibold text-[#FF8C00]">
                    {form.study_goal || '25 min / day'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['15 min / day', '25 min / day', '45 min / day', '60 min / day'].map((goal) => (
                    <button
                      key={goal}
                      type="button"
                      onClick={async () => {
                        setForm((p) => ({ ...p, study_goal: goal }));
                        await toolsService.updateSettings({ study_goal: goal }).catch(() => null);
                        showToast({ title: 'Study Goal Updated', description: goal, variant: 'success' });
                      }}
                      className={`rounded-md px-2 py-1 text-[11px] font-medium transition ${
                        form.study_goal === goal
                          ? 'bg-[#FF5500] text-white'
                          : 'bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {goal.replace(' / day', '')}
                    </button>
                  ))}
                </div>
              </div>

              <Link
                to="/notes?filter=saved"
                className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-sm text-[var(--text-primary)] transition hover:border-[#FF5500]/45"
              >
                <span className="flex items-center gap-2">
                  <Bookmark className="h-4 w-4 text-[#FF8C00]" />
                  Saved Notes
                </span>
                <span className="text-xs text-[var(--text-muted)]">View</span>
              </Link>

              <Link
                to="/notes?filter=downloaded"
                className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-sm text-[var(--text-primary)] transition hover:border-[#FF5500]/45"
              >
                <span className="flex items-center gap-2">
                  <Download className="h-4 w-4 text-emerald-400" />
                  Downloaded Notes
                </span>
                <span className="text-xs text-[var(--text-muted)]">Offline</span>
              </Link>

              <div className="rounded-lg border border-[var(--border-subtle)] px-3 py-2.5 space-y-2">
                <div className="flex items-center justify-between text-sm text-[var(--text-primary)]">
                  <span className="flex items-center gap-2">
                    <Bell className="h-4 w-4 text-[#FF5500]" />
                    Notifications
                  </span>
                  <input
                    type="checkbox"
                    checked={notificationsEnabled}
                    onChange={async (e) => {
                      const next = e.target.checked;
                      setNotificationsEnabled(next);
                      await toolsService.updateSettings({ notifications_enabled: next }).catch(() => null);
                    }}
                    className="h-4 w-4 accent-[#FF5500]"
                    aria-label="Toggle notifications"
                  />
                </div>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="w-full"
                  onClick={() => triggerTestStudyNotification(form.study_goal || '25-min', showToast)}
                >
                  Send Test Notification
                </Button>
              </div>

              <Link
                to="/settings"
                className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-sm text-[var(--text-primary)] transition hover:border-[#FF5500]/45"
              >
                <span className="flex items-center gap-2">
                  <Settings className="h-4 w-4 text-emerald-400" />
                  Settings
                </span>
                <span className="text-xs text-[var(--text-muted)]">Configure</span>
              </Link>

              <button
                type="button"
                onClick={() => setAboutOpen(true)}
                className="flex w-full items-center justify-between rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-left text-sm text-[var(--text-primary)] transition hover:border-[#FF5500]/45"
              >
                <span className="flex items-center gap-2">
                  <Info className="h-4 w-4 text-[var(--text-secondary)]" />
                  About Synapse AI
                </span>
                <span className="text-xs text-[var(--text-muted)]">v1.0</span>
              </button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Personal &amp; Academic Details</CardTitle>
              <CardDescription>
                Changes sync with your Android and Web SYNAPSE account.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Full Name"
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Your full name"
                    required
                  />
                  <Input
                    label="Email Address"
                    value={form.email}
                    disabled
                    helperText="Account email cannot be changed"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="+91 9876543210"
                  />
                  <Input
                    label="Course / Degree"
                    value={form.course}
                    onChange={(e) => setForm((p) => ({ ...p, course: e.target.value }))}
                    placeholder="e.g. B.Tech Computer Science"
                  />
                </div>

                <Input
                  label="Study Goal"
                  value={form.study_goal}
                  onChange={(e) => setForm((p) => ({ ...p, study_goal: e.target.value }))}
                  placeholder="e.g. Crack product-based SDE placement"
                />

                <div className="space-y-1.5">
                  <label
                    htmlFor="profile-bio"
                    className="block text-xs font-semibold tracking-wide text-[var(--text-secondary)]"
                  >
                    Bio
                  </label>
                  <textarea
                    id="profile-bio"
                    rows={4}
                    value={form.bio}
                    onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
                    placeholder="Tell us about your learning interests and target roles..."
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none transition focus:border-[#FF5500]"
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <Button
                    type="submit"
                    isLoading={isSaving}
                    leftIcon={<Save className="h-4 w-4" />}
                  >
                    Save Changes
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      <ConfirmDialog
        open={confirmRemovePhotoOpen}
        onClose={() => setConfirmRemovePhotoOpen(false)}
        onConfirm={() => {
          setConfirmRemovePhotoOpen(false);
          handleRemovePhoto();
        }}
        title="Remove Profile Photo?"
        description="Your current profile picture will be removed and replaced with your initials."
        confirmLabel="Remove Photo"
        variant="danger"
        isLoading={isUploadingPhoto}
      />

      <ConfirmDialog
        open={confirmLogoutOpen}
        onClose={() => setConfirmLogoutOpen(false)}
        onConfirm={() => {
          setConfirmLogoutOpen(false);
          logout();
        }}
        title="Sign Out of SYNAPSE?"
        description="You can sign back in anytime using your student email and password."
        confirmLabel="Sign Out"
        variant="danger"
      />

      <Dialog
        open={aboutOpen}
        onClose={() => setAboutOpen(false)}
        title="About SYNAPSE AI"
        description="Cross-Platform Placement & Micro-Learning Companion"
      >
        <div className="space-y-3 text-sm text-[var(--text-secondary)]">
          <p>
            <strong className="text-[var(--text-primary)]">Version:</strong> SYNAPSE Web v1.0 (synced with Android)
          </p>
          <p>
            <strong className="text-[var(--text-primary)]">Architecture:</strong> React + TypeScript + Vite Web Client &amp; Kotlin Jetpack Compose Android App, unified by a PHP/MySQL backend and local Python LLM server.
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            Zero external paid AI keys—designed for fast, reliable campus placement preparation.
          </p>
        </div>
      </Dialog>
    </div>
  );
}
