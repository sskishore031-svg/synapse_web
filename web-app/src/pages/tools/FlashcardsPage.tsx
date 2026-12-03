import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Flag, Layers, RotateCw } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardSkeleton,
  EmptyState,
} from '../../components/ui';
import { useToast } from '../../hooks/useToast';
import { toolsService } from '../../services';
import { ApiError } from '../../services/apiClient';

interface FlashcardItem {
  id: number;
  subject: string;
  front: string;
  back: string;
}

export function FlashcardsPage() {
  const { showToast } = useToast();
  const [cards, setCards] = useState<FlashcardItem[]>([]);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const loadCards = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await toolsService.getFlashcards();
      setCards(Array.isArray(res?.cards) ? res.cards : []);
      setIdx(0);
      setFlipped(false);
    } catch (err) {
      showToast({
        title: 'Could not load flashcards',
        description: err instanceof ApiError ? err.message : 'Try again.',
        variant: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadCards();
  }, [loadCards]);

  const handleMarkDifficult = async () => {
    const current = cards[idx];
    if (!current) return;
    try {
      await toolsService.markFlashcardDifficult(current.id);
      showToast({ title: 'Marked as Difficult', description: 'Added for extra review.', variant: 'warning' });
    } catch (err) {
      showToast({
        title: 'Update failed',
        description: err instanceof ApiError ? err.message : 'Try again.',
        variant: 'error',
      });
    }
  };

  const current = cards[idx];

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Flashcards
          </h2>
          <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
            Click a card to flip between question and answer.
          </p>
        </div>
        {cards.length > 0 && (
          <Badge variant="accent">
            Card {idx + 1} / {cards.length}
          </Badge>
        )}
      </div>

      {isLoading ? (
        <CardSkeleton />
      ) : !current ? (
        <EmptyState
          icon={<Layers className="h-6 w-6" />}
          title="No Flashcards Available"
          description="Check back after completing a lesson."
        />
      ) : (
        <Card className="overflow-hidden">
          <CardContent className="p-6 sm:p-8">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="flex min-h-[220px] w-full flex-col items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-6 text-center transition-colors hover:border-[#FF5500]/50"
            >
              <Badge variant={flipped ? 'success' : 'amber'}>
                {flipped ? 'Answer' : current.subject}
              </Badge>
              <p className="mt-4 text-lg font-bold text-[var(--text-primary)]">
                {flipped ? current.back : current.front}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <RotateCw className="h-3.5 w-3.5" /> Click to flip
              </span>
            </button>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<ChevronLeft className="h-4 w-4" />}
                disabled={idx === 0}
                onClick={() => {
                  setIdx((i) => Math.max(0, i - 1));
                  setFlipped(false);
                }}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Flag className="h-3.5 w-3.5 text-[#FFAA00]" />}
                onClick={handleMarkDifficult}
              >
                Mark Difficult
              </Button>
              <Button
                variant="secondary"
                size="sm"
                rightIcon={<ChevronRight className="h-4 w-4" />}
                disabled={idx >= cards.length - 1}
                onClick={() => {
                  setIdx((i) => Math.min(cards.length - 1, i + 1));
                  setFlipped(false);
                }}
              >
                Next
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
