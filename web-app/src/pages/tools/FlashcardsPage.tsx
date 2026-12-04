import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Flag, Layers, RotateCw } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardSkeleton,
  EmptyState,
} from '../../components/ui';
import {
  FLASHCARD_DECK,
  FLASHCARD_SUBJECTS,
  type FlashcardItem,
} from '../../data/flashcardDeck';
import { useToast } from '../../hooks/useToast';
import { toolsService } from '../../services';
import { ApiError } from '../../services/apiClient';

const DIFFICULT_STORAGE_KEY = 'synapse_web_difficult_flashcards';

function loadDifficultIds(): number[] {
  try {
    const raw = localStorage.getItem(DIFFICULT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(Number) : [];
  } catch {
    return [];
  }
}

export function FlashcardsPage() {
  const { showToast } = useToast();
  const [cards, setCards] = useState<FlashcardItem[]>(FLASHCARD_DECK);
  const [selectedSubject, setSelectedSubject] = useState<string>('All Subjects');
  const [difficultOnly, setDifficultOnly] = useState(false);
  const [difficultIds, setDifficultIds] = useState<number[]>(loadDifficultIds);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const loadCards = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await toolsService.getFlashcards();
      const remote: FlashcardItem[] = Array.isArray(res?.cards) ? res.cards : [];
      const seenFronts = new Set(FLASHCARD_DECK.map((c) => c.front.trim().toLowerCase()));
      const extras = remote.filter(
        (c) => c?.front && !seenFronts.has(c.front.trim().toLowerCase())
      );
      setCards([...FLASHCARD_DECK, ...extras]);
    } catch {
      setCards(FLASHCARD_DECK);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCards();
  }, [loadCards]);

  const filteredCards = useMemo(() => {
    return cards.filter((c) => {
      const subjectMatch =
        selectedSubject === 'All Subjects' ||
        c.subject.toLowerCase() === selectedSubject.toLowerCase();
      const diffMatch = !difficultOnly || difficultIds.includes(c.id);
      return subjectMatch && diffMatch;
    });
  }, [cards, selectedSubject, difficultOnly, difficultIds]);

  const safeIdx = filteredCards.length > 0 ? Math.min(idx, filteredCards.length - 1) : 0;
  const current = filteredCards[safeIdx];

  const handleSelectSubject = (subj: string) => {
    setSelectedSubject(subj);
    setIdx(0);
    setFlipped(false);
  };

  const handleToggleDifficultOnly = () => {
    setDifficultOnly((prev) => !prev);
    setIdx(0);
    setFlipped(false);
  };

  const handleMarkDifficult = async () => {
    if (!current) return;
    const already = difficultIds.includes(current.id);
    const nextIds = already
      ? difficultIds.filter((id) => id !== current.id)
      : [...difficultIds, current.id];
    setDifficultIds(nextIds);
    localStorage.setItem(DIFFICULT_STORAGE_KEY, JSON.stringify(nextIds));

    if (!already) {
      try {
        await toolsService.markFlashcardDifficult(current.id);
      } catch (err) {
        if (err instanceof ApiError) {
          // keep local mark even if backend ignores custom ID
        }
      }
      showToast({
        title: 'Marked as Difficult',
        description: 'Added to your Difficult Only review filter.',
        variant: 'warning',
      });
    } else {
      showToast({ title: 'Removed Difficult Flag', variant: 'info' });
    }
  };

  const prev = () => {
    if (filteredCards.length === 0) return;
    setFlipped(false);
    setIdx((i) => (i > 0 ? i - 1 : filteredCards.length - 1));
  };

  const next = () => {
    if (filteredCards.length === 0) return;
    setFlipped(false);
    setIdx((i) => (i + 1 < filteredCards.length ? i + 1 : 0));
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Active Recall Flashcards
          </h2>
          <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
            Click a card to flip between concept and answer.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleDifficultOnly}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              difficultOnly
                ? 'border-amber-500/50 bg-amber-500/15 text-amber-400'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            Difficult Only ({difficultIds.length})
          </button>
          <Badge variant="neutral">
            {filteredCards.length > 0 ? `Card ${safeIdx + 1} / ${filteredCards.length}` : '0 Cards'}
          </Badge>
        </div>
      </div>

      {/* Subject Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {FLASHCARD_SUBJECTS.map((subj) => {
          const active = selectedSubject === subj;
          return (
            <button
              key={subj}
              type="button"
              onClick={() => handleSelectSubject(subj)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                active
                  ? 'bg-[#FF5500] text-white shadow-sm'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              {subj}
            </button>
          );
        })}
      </div>

      {isLoading ? (
        <CardSkeleton />
      ) : !current ? (
        <EmptyState
          icon={<Layers className="h-6 w-6" />}
          title={difficultOnly ? 'No Difficult Cards Yet' : 'No Flashcards Found'}
          description={
            difficultOnly
              ? 'Flag cards with "Mark Difficult" while studying to review them here.'
              : 'Select another subject filter to continue studying.'
          }
          action={
            difficultOnly ? (
              <Button size="sm" onClick={handleToggleDifficultOnly}>
                Show All Cards
              </Button>
            ) : undefined
          }
        />
      ) : (
        <>
          <Card
            interactive
            onClick={() => setFlipped((f) => !f)}
            className="min-h-[270px] cursor-pointer select-none"
          >
            <CardContent className="flex min-h-[270px] flex-col items-center justify-center p-8 text-center">
              <div className="flex items-center gap-2">
                <Badge variant={flipped ? 'success' : 'accent'}>
                  {current.subject} · {flipped ? 'Answer' : 'Question'}
                </Badge>
                {difficultIds.includes(current.id) && (
                  <Badge variant="warning">Difficult</Badge>
                )}
              </div>
              <p className="mt-5 max-w-xl whitespace-pre-wrap text-base font-semibold leading-relaxed text-[var(--text-primary)] sm:text-lg">
                {flipped ? current.back : current.front}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <RotateCw className="h-3.5 w-3.5" /> Click card to flip
              </span>
            </CardContent>
          </Card>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button variant="secondary" leftIcon={<ChevronLeft className="h-4 w-4" />} onClick={prev}>
              Previous
            </Button>
            <Button
              variant={difficultIds.includes(current.id) ? 'primary' : 'outline'}
              leftIcon={<Flag className="h-4 w-4" />}
              onClick={handleMarkDifficult}
            >
              {difficultIds.includes(current.id) ? 'Difficult' : 'Mark Difficult'}
            </Button>
            <Button variant="secondary" rightIcon={<ChevronRight className="h-4 w-4" />} onClick={next}>
              Next
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
