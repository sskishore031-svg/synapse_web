import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw, Trash2 } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ConfirmDialog,
  EmptyState,
} from '../../components/ui';
import { useToast } from '../../hooks/useToast';
import type { McqQuestion } from '../../data/quizQuestionBank';

const MISTAKE_VAULT_KEY = 'synapse_web_mistake_vault';

export function MistakeVaultPage() {
  const { showToast } = useToast();
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const [mistakes, setMistakes] = useState<McqQuestion[]>(() => {
    try {
      const raw = localStorage.getItem(MISTAKE_VAULT_KEY);
      return raw ? (JSON.parse(raw) as McqQuestion[]) : [];
    } catch {
      return [];
    }
  });

  const handleRemove = (id: string) => {
    const next = mistakes.filter((m) => m.id !== id);
    setMistakes(next);
    localStorage.setItem(MISTAKE_VAULT_KEY, JSON.stringify(next));
    showToast({ title: 'Question removed from Mistake Vault', variant: 'info' });
  };

  const handleClearAll = () => {
    setMistakes([]);
    localStorage.removeItem(MISTAKE_VAULT_KEY);
    setConfirmClearOpen(false);
    showToast({ title: 'Mistake Vault cleared', variant: 'info' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Mistake Vault
          </h2>
          <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
            Review missed quiz questions and retest yourself until mastered.
          </p>
        </div>
        {mistakes.length > 0 && (
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setConfirmClearOpen(true)}>
              Clear Vault
            </Button>
            <Link to="/quiz/MISTAKE_VAULT/1">
              <Button size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                Retest All ({mistakes.length})
              </Button>
            </Link>
          </div>
        )}
      </div>

      {mistakes.length === 0 ? (
        <EmptyState
          icon={<RotateCcw className="h-6 w-6" />}
          title="Your Mistake Vault is Empty"
          description="Any questions you miss during timed quizzes will appear here for targeted revision."
          action={
            <Link to="/quiz">
              <Button size="sm">Take a Quiz</Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {mistakes.map((m) => (
            <Card key={m.id}>
              <CardHeader className="flex-row items-start justify-between space-y-0">
                <div>
                  <Badge variant="danger">{m.subjectName}</Badge>
                  <CardTitle className="mt-2 text-base">{m.question}</CardTitle>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemove(m.id)}
                  aria-label="Remove from vault"
                  className="rounded-lg p-1.5 text-[var(--text-muted)] hover:text-rose-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-emerald-400 font-medium">
                  Correct Answer: {m.correct}. {m.options[m.correct]}
                </CardDescription>
                <p className="mt-1.5 text-xs text-[var(--text-secondary)]">{m.explanation}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={confirmClearOpen}
        onClose={() => setConfirmClearOpen(false)}
        onConfirm={handleClearAll}
        title="Clear Mistake Vault?"
        description="All saved missed questions will be removed from your local revision queue."
        confirmLabel="Clear Vault"
        variant="danger"
      />
    </div>
  );
}
