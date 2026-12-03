import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Sparkles } from 'lucide-react';
import { Button } from '../../components/ui';
import { profileService } from '../../services/profileService';
import { useToast } from '../../hooks/useToast';
import { ApiError } from '../../services/apiClient';

const INTEREST_OPTIONS = [
  'Python & Coding Logic',
  'SQL & Database Management',
  'AI & Modern Tech',
  'Aptitude & Interview Prep',
  'Data Structures & Algorithms',
  'Java & OOPs',
  'OS & Computer Networks',
  'Android Development',
];

const STUDY_GOALS = ['15 min / day', '25 min / day', '45 min / day', '60 min / day'];

export function ProfileSetupPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'Python & Coding Logic',
    'SQL & Database Management',
  ]);
  const [studyGoal, setStudyGoal] = useState('25 min / day');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleInterest = (item: string) => {
    setSelectedInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (selectedInterests.length === 0) {
      showToast({
        title: 'Pick at least one topic',
        description: 'Select one or more study tracks to personalize your dashboard.',
        variant: 'warning',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await profileService.completeProfileSetup({
        selected_interests: selectedInterests,
        study_goal: studyGoal,
      });
      showToast({
        title: 'Preferences Saved',
        description: 'Welcome to your personalized SYNAPSE workspace!',
        variant: 'success',
      });
      navigate('/home', { replace: true });
    } catch (err) {
      showToast({
        title: 'Setup Error',
        description: err instanceof ApiError ? err.message : 'Could not save preferences.',
        variant: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-5">
      <div>
        <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[#FF8C00]">
          <Sparkles className="h-3.5 w-3.5" /> Make It Yours
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          Personalize Your Tracks
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Choose your focus subjects and daily study goal.
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-[var(--text-secondary)]">Focus Subjects</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {INTEREST_OPTIONS.map((item) => {
            const active = selectedInterests.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleInterest(item)}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#FF5500] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <span className="truncate">{item}</span>
                {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#FF5500]" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-[var(--text-secondary)]">Daily Study Goal</p>
        <div className="grid grid-cols-2 gap-2">
          {STUDY_GOALS.map((goal) => (
            <button
              key={goal}
              type="button"
              onClick={() => setStudyGoal(goal)}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                studyGoal === goal
                  ? 'border-[#FF5500] bg-[var(--accent-soft)] text-[#FF5500]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)]'
              }`}
            >
              {goal}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2.5 pt-1">
        <Button
          type="button"
          variant="ghost"
          className="flex-1"
          onClick={() => navigate('/home', { replace: true })}
        >
          Skip for now
        </Button>
        <Button type="submit" className="flex-1" isLoading={isSubmitting}>
          Continue
        </Button>
      </div>
    </form>
  );
}
