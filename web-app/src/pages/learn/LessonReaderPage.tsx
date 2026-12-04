import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  FilePlus2,
  HelpCircle,
  Lightbulb,
  ListChecks,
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
  Dialog,
  Input,
} from '../../components/ui';
import { AiMessageRenderer } from '../../components/ai/AiMessageRenderer';
import { getFallbackLesson, type LessonData } from '../../data/lessonNotes';
import { useToast } from '../../hooks/useToast';
import { learnService, notesService } from '../../services';
import { ApiError } from '../../services/apiClient';

export function LessonReaderPage() {
  const { subjectId, chapterId } = useParams<{ subjectId: string; chapterId: string }>();
  const { showToast } = useToast();

  const [lesson, setLesson] = useState<LessonData | null>(null);
  const [chapterTitle, setChapterTitle] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isCompleting, setIsCompleting] = useState(false);
  const [isSavingNote, setIsSavingNote] = useState(false);
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [customNoteTitle, setCustomNoteTitle] = useState('');
  const [noteTitleError, setNoteTitleError] = useState('');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});

  const loadLesson = useCallback(async () => {
    if (!chapterId) return;
    setIsLoading(true);
    setSelectedAnswers({});
    try {
      const isNumSub = subjectId && /^\d+$/.test(subjectId);
      const [lessonRes, chaptersRes] = await Promise.all([
        learnService.getLessonDetails({
          chapter_id: Number(chapterId),
          subject_id: isNumSub ? Number(subjectId) : undefined,
        }),
        subjectId
          ? learnService.getSubjectChapters(
              isNumSub ? { subject_id: Number(subjectId) } : { subject_slug: subjectId }
            )
          : Promise.resolve(null),
      ]);

      const remoteLesson = lessonRes?.lesson || lessonRes?.data || null;
      const fallbackLesson = getFallbackLesson(subjectId, chapterId);
      const resolvedLesson =
        remoteLesson && remoteLesson.part1 ? remoteLesson : fallbackLesson || remoteLesson;
      setLesson(resolvedLesson);
      const list = chaptersRes?.data?.chapters || chaptersRes?.chapters || [];
      const matched = Array.isArray(list)
        ? list.find((c: { id?: number; chapter_id?: number }) => String(c.chapter_id || c.id) === chapterId)
        : null;
      if (matched?.title) {
        setChapterTitle(matched.title);
      } else if (resolvedLesson?.title) {
        setChapterTitle(resolvedLesson.title);
      }
    } catch (err) {
      const fallbackLesson = getFallbackLesson(subjectId, chapterId);
      if (fallbackLesson) {
        setLesson(fallbackLesson);
        if (fallbackLesson.title) setChapterTitle(fallbackLesson.title);
      } else {
        showToast({
          title: 'Lesson load error',
          description: err instanceof ApiError ? err.message : 'Unable to load lesson.',
          variant: 'error',
        });
      }
    } finally {
      setIsLoading(false);
    }
  }, [chapterId, subjectId, showToast]);

  useEffect(() => {
    loadLesson();
  }, [loadLesson]);

  const handleBookmark = async () => {
    if (!chapterId) return;
    try {
      await learnService.toggleLessonBookmark(Number(chapterId), 1);
      setIsBookmarked((b) => !b);
      showToast({
        title: !isBookmarked ? 'Lesson bookmarked' : 'Bookmark removed',
        variant: 'success',
      });
    } catch (err) {
      showToast({
        title: 'Bookmark failed',
        description: err instanceof ApiError ? err.message : 'Try again.',
        variant: 'error',
      });
    }
  };

  const buildLessonNoteBody = () =>
    [
      lesson?.summary ? `**Summary:** ${lesson.summary}` : '',
      lesson?.part1 || '',
      lesson?.part2 ? `### ${lesson.part2_title || 'Key Takeaways'}\n${lesson.part2}` : '',
      lesson?.exam_tip ? `**Interview Tip:** ${lesson.exam_tip}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');

  const buildPlainPreview = () => {
    const raw = buildLessonNoteBody() || lesson?.summary || 'Full lesson study notes';
    return raw
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/#{1,6}\s*/g, '')
      .replace(/\*\*/g, '')
      .replace(/`/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  };

  const openSaveToNotesModal = () => {
    const defaultTitle = (chapterTitle || lesson?.title || `Lesson ${chapterId}`).trim();
    setCustomNoteTitle(defaultTitle);
    setNoteTitleError('');
    setSaveModalOpen(true);
  };

  const handleSaveToNotes = async (e: FormEvent) => {
    e.preventDefault();
    if (!chapterId) return;
    const cleanTitle = customNoteTitle.trim();
    if (!cleanTitle) {
      setNoteTitleError('Please enter a note title.');
      return;
    }

    const noteBody = buildLessonNoteBody();

    setIsSavingNote(true);
    try {
      await notesService.saveNote({
        subject_id: subjectId || lesson?.subject_id || '101',
        chapter_id: Number(chapterId),
        chapter_title: cleanTitle,
        note_content: noteBody || cleanTitle,
      });
      setSaveModalOpen(false);
      showToast({
        title: 'Saved to Notes',
        description: `"${cleanTitle}" is now in your Study Notes.`,
        variant: 'success',
      });
    } catch (err) {
      showToast({
        title: 'Save failed',
        description: err instanceof ApiError ? err.message : 'Unable to save note.',
        variant: 'error',
      });
    } finally {
      setIsSavingNote(false);
    }
  };

  const handleComplete = async () => {
    if (!chapterId) return;
    setIsCompleting(true);
    try {
      await Promise.all([
        learnService.completeLesson(Number(chapterId)),
        learnService.completeChapter(Number(chapterId), subjectId),
        learnService.recordProgress('complete_lesson', Number(chapterId), subjectId),
      ]);
      showToast({ title: 'Lesson Marked Completed!', variant: 'success' });
    } catch (err) {
      showToast({
        title: 'Update failed',
        description: err instanceof ApiError ? err.message : 'Try again.',
        variant: 'error',
      });
    } finally {
      setIsCompleting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/learn/${subjectId}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Roadmap
        </Link>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<FilePlus2 className="h-3.5 w-3.5" />}
            onClick={openSaveToNotesModal}
          >
            Save to Notes
          </Button>
          <Button
            variant={isBookmarked ? 'primary' : 'outline'}
            size="sm"
            leftIcon={<Bookmark className="h-3.5 w-3.5" />}
            onClick={handleBookmark}
          >
            {isBookmarked ? 'Bookmarked' : 'Bookmark'}
          </Button>
          <Link to={`/quiz/${subjectId}/${chapterId}`}>
            <Button variant="secondary" size="sm" leftIcon={<HelpCircle className="h-3.5 w-3.5" />}>
              Chapter Quiz
            </Button>
          </Link>
        </div>
      </div>

      {isLoading ? (
        <CardSkeleton />
      ) : (
        <Card>
          <CardHeader>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">Chapter {chapterId}</Badge>
              {lesson?.subject_name && <Badge variant="amber">{lesson.subject_name}</Badge>}
              {lesson?.estimated_minutes && (
                <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                  <Clock className="h-3.5 w-3.5" />
                  {lesson.estimated_minutes} min read
                </span>
              )}
            </div>
            <CardTitle className="mt-2 text-2xl">
              {chapterTitle || lesson?.title || `Lesson ${chapterId}`}
            </CardTitle>
            {lesson?.summary && <CardDescription className="text-sm">{lesson.summary}</CardDescription>}
          </CardHeader>

          <CardContent className="space-y-6">
            {lesson?.syllabus && lesson.syllabus.length > 0 && (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  <ListChecks className="h-3.5 w-3.5 text-[#FF5500]" />
                  Topics Covered
                </h3>
                <ul className="mt-2 grid gap-1.5 text-xs text-[var(--text-primary)] sm:grid-cols-2">
                  {lesson.syllabus.map((topic, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5500]" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-5">
              <h3 className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF8C00]">
                <BookOpen className="h-3.5 w-3.5" />
                Part 1 · {lesson?.part1_title || 'Core Concept & Explanation'}
              </h3>
              <AiMessageRenderer content={lesson?.part1 || 'Core concept summary loaded.'} />
            </div>

            {lesson?.part2 && (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-5">
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#FFAA00]">
                  Part 2 · {lesson?.part2_title || 'Key Takeaways & Cheat Sheet'}
                </h3>
                <AiMessageRenderer content={lesson.part2} />
              </div>
            )}

            {lesson?.core_formulas && lesson.core_formulas.length > 0 && (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  Core Rules &amp; Syntax Patterns
                </h3>
                <div className="mt-2 space-y-1.5">
                  {lesson.core_formulas.map((formula, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg bg-[var(--bg-surface-elevated)] px-3 py-2 font-mono text-xs text-[var(--text-primary)]"
                    >
                      {formula}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {lesson?.exam_tip && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-4">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
                  <Lightbulb className="h-3.5 w-3.5" />
                  Placement &amp; Interview Tip
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                  {lesson.exam_tip}
                </p>
              </div>
            )}

            {lesson?.practice_checks && lesson.practice_checks.length > 0 && (
              <div className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#FF5500]">
                  Quick Practice Check
                </h3>
                {lesson.practice_checks.map((q, qIdx) => {
                  const chosen = selectedAnswers[q.id];
                  const isCorrect = chosen === q.correct_option;
                  return (
                    <div
                      key={q.id}
                      className="space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-4"
                    >
                      <p className="whitespace-pre-wrap text-sm font-medium text-[var(--text-primary)]">
                        {qIdx + 1}. {q.question}
                      </p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {Object.entries(q.options || {}).map(([key, label]) => {
                          const active = chosen === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: key }))}
                              className={`rounded-lg border px-3 py-2 text-left text-xs transition ${
                                active
                                  ? isCorrect
                                    ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                                    : 'border-rose-500 bg-rose-500/15 text-rose-300'
                                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[#FF5500]/50'
                              }`}
                            >
                              <span className="font-bold">{key}.</span> {label}
                            </button>
                          );
                        })}
                      </div>
                      {chosen && (
                        <p className={`text-xs ${isCorrect ? 'text-emerald-400' : 'text-amber-400'}`}>
                          {isCorrect ? 'Correct! ' : `Correct answer: ${q.correct_option}. `}
                          {q.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            <div className="flex flex-wrap justify-end gap-3 border-t border-[var(--border-subtle)] pt-4">
              <Link to={`/quiz/${subjectId}/${chapterId}`}>
                <Button variant="secondary" leftIcon={<HelpCircle className="h-4 w-4" />}>
                  Take Chapter Quiz
                </Button>
              </Link>
              <Button
                isLoading={isCompleting}
                leftIcon={<CheckCircle2 className="h-4 w-4" />}
                onClick={handleComplete}
              >
                Mark Lesson Completed
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Dialog
        open={saveModalOpen}
        onClose={() => setSaveModalOpen(false)}
        title="Save Lesson to Notes"
        description="Customize the note title before saving to your Study Notes."
      >
        <form onSubmit={handleSaveToNotes} className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="amber">{lesson?.subject_name || `Subject ${subjectId}`}</Badge>
            <Badge variant="neutral">Chapter {chapterId}</Badge>
          </div>

          <Input
            label="Note Title"
            value={customNoteTitle}
            onChange={(e) => {
              setCustomNoteTitle(e.target.value);
              if (noteTitleError) setNoteTitleError('');
            }}
            placeholder="Enter a custom note title..."
            error={noteTitleError}
            required
          />

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Note Content Preview
            </p>
            <p className="mt-1 line-clamp-3 overflow-hidden text-xs leading-relaxed text-[var(--text-secondary)]">
              {buildPlainPreview()}
            </p>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <Button type="button" variant="ghost" onClick={() => setSaveModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isSavingNote} leftIcon={<FilePlus2 className="h-4 w-4" />}>
              Save Note
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
