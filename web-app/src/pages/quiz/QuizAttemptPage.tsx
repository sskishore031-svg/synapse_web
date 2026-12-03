import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, RotateCcw, XCircle } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../components/ui';
import { useToast } from '../../hooks/useToast';
import { learnService, quizService, toolsService } from '../../services';
import { ApiError } from '../../services/apiClient';
import { getQuestionsForSubject, type McqQuestion } from '../../data/quizQuestionBank';

const MISTAKE_VAULT_KEY = 'synapse_web_mistake_vault';

export function saveMistakesToVault(mistakes: McqQuestion[]) {
  if (mistakes.length === 0) return;
  try {
    const raw = localStorage.getItem(MISTAKE_VAULT_KEY);
    const existing = raw ? (JSON.parse(raw) as McqQuestion[]) : [];
    const byId = new Map<string, McqQuestion>();
    [...existing, ...mistakes].forEach((m) => byId.set(m.id, m));
    localStorage.setItem(MISTAKE_VAULT_KEY, JSON.stringify(Array.from(byId.values())));
  } catch {
    // ignore storage errors
  }
}

export function QuizAttemptPage() {
  const { subjectId = 'MIXED', chapterId = '1' } = useParams<{
    subjectId: string;
    chapterId: string;
  }>();
  const { showToast } = useToast();

  const questions = useMemo(() => {
    if (subjectId === 'MISTAKE_VAULT') {
      try {
        const raw = localStorage.getItem(MISTAKE_VAULT_KEY);
        const parsed = raw ? (JSON.parse(raw) as McqQuestion[]) : [];
        if (parsed.length > 0) return parsed;
      } catch {
        // fallback below
      }
    }
    return getQuestionsForSubject(subjectId);
  }, [subjectId]);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = useCallback(async () => {
    if (isSubmitted || isSubmitting) return;
    setIsSubmitting(true);

    let score = 0;
    const mistakes: McqQuestion[] = [];
    questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correct) {
        score += 1;
      } else {
        mistakes.push(q);
      }
    });

    saveMistakesToVault(mistakes);

    try {
      await quizService.submitQuiz(Number(chapterId) || 1, {
        subject_id: subjectId,
        chapter_id: Number(chapterId) || 1,
        score,
        total_questions: questions.length,
        answers: selectedAnswers,
      });
      await toolsService.pushProgress({
        quiz_attempts: [
          {
            subject_id: subjectId,
            chapter_id: chapterId,
            score,
            total_questions: questions.length,
            completed_at: Date.now(),
          },
        ],
      });
      if (chapterId && /^\d+$/.test(chapterId)) {
        await learnService.recordProgress('complete_quiz', Number(chapterId), subjectId).catch(() => null);
      }
      showToast({
        title: `Quiz Submitted: ${score} / ${questions.length}`,
        description: mistakes.length > 0 ? `${mistakes.length} missed item(s) saved to Mistake Vault.` : 'Perfect score!',
        variant: 'success',
      });
    } catch (err) {
      showToast({
        title: 'Score recorded locally',
        description: err instanceof ApiError ? err.message : 'Backend sync failed.',
        variant: 'warning',
      });
    } finally {
      setIsSubmitted(true);
      setIsSubmitting(false);
    }
  }, [isSubmitted, isSubmitting, questions, selectedAnswers, chapterId, subjectId, showToast]);

  useEffect(() => {
    if (isSubmitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isSubmitted, handleSubmit]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const currentQ = questions[currentIdx];

  if (isSubmitted) {
    const score = questions.filter((q) => selectedAnswers[q.id] === q.correct).length;
    const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <Card>
          <CardHeader>
            <Badge variant={pct >= 70 ? 'success' : 'warning'}>Quiz Completed</Badge>
            <CardTitle className="mt-2 text-2xl">
              Your Score: {score} / {questions.length} ({pct}%)
            </CardTitle>
            <CardDescription>
              Review every answer and explanation below. Missed questions are saved in your Mistake Vault.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2.5">
            <Link to="/quiz">
              <Button variant="secondary" size="sm">
                Back to Quiz Hub
              </Button>
            </Link>
            <Link to="/mistake-vault">
              <Button variant="outline" size="sm" leftIcon={<RotateCcw className="h-3.5 w-3.5" />}>
                Open Mistake Vault
              </Button>
            </Link>
          </CardContent>
        </Card>

        <div className="space-y-3">
          {questions.map((q, idx) => {
            const chosen = selectedAnswers[q.id];
            const isCorrect = chosen === q.correct;
            return (
              <Card key={q.id} className="p-5 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    {idx + 1}. {q.question}
                  </p>
                  {isCorrect ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                  ) : (
                    <XCircle className="h-5 w-5 shrink-0 text-rose-400" />
                  )}
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Your answer:{' '}
                  <span className={isCorrect ? 'font-semibold text-emerald-400' : 'font-semibold text-rose-400'}>
                    {chosen ? `${chosen}. ${q.options[chosen]}` : 'Not answered'}
                  </span>
                </p>
                {!isCorrect && (
                  <p className="text-xs text-emerald-400">
                    Correct answer: <span className="font-semibold">{q.correct}. {q.options[q.correct]}</span>
                  </p>
                )}
                <p className="rounded-lg bg-[var(--bg-surface-elevated)] p-2.5 text-xs text-[var(--text-secondary)]">
                  {q.explanation}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/quiz"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Exit Quiz
        </Link>
        <Badge variant={secondsLeft <= 60 ? 'danger' : 'amber'} className="px-3 py-1 text-xs tabular-nums">
          <Clock className="h-3.5 w-3.5" /> {mm}:{ss}
        </Badge>
      </div>

      {currentQ && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge variant="neutral">
                Question {currentIdx + 1} of {questions.length}
              </Badge>
              <span className="text-xs font-semibold text-[#FF8C00]">{currentQ.subjectName}</span>
            </div>
            <CardTitle className="mt-3 text-lg">{currentQ.question}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
              const selected = selectedAnswers[currentQ.id] === optKey;
              return (
                <button
                  key={optKey}
                  type="button"
                  onClick={() =>
                    setSelectedAnswers((prev) => ({ ...prev, [currentQ.id]: optKey }))
                  }
                  className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left text-sm transition-colors ${
                    selected
                      ? 'border-[#FF5500] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      selected ? 'bg-[#FF5500] text-white' : 'bg-[var(--bg-surface)] text-[var(--text-muted)]'
                    }`}
                  >
                    {optKey}
                  </span>
                  <span>{currentQ.options[optKey]}</span>
                </button>
              );
            })}

            <div className="flex items-center justify-between pt-4 border-t border-[var(--border-subtle)]">
              <Button
                variant="secondary"
                size="sm"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              >
                Previous
              </Button>
              {currentIdx < questions.length - 1 ? (
                <Button size="sm" onClick={() => setCurrentIdx((i) => i + 1)}>
                  Next Question
                </Button>
              ) : (
                <Button size="sm" isLoading={isSubmitting} onClick={handleSubmit}>
                  Submit Quiz
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
