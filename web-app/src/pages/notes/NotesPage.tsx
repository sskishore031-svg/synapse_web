import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  Download,
  Edit3,
  FileText,
  Plus,
  Search,
  Trash2,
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
  EmptyState,
  Input,
  Textarea,
} from '../../components/ui';
import { AiMessageRenderer } from '../../components/ai/AiMessageRenderer';
import { useToast } from '../../hooks/useToast';
import { useDebounce } from '../../hooks/useDebounce';
import { notesService } from '../../services';
import { ApiError } from '../../services/apiClient';

type NoteFilter = 'all' | 'subject' | 'common' | 'saved' | 'downloaded';

interface BackendNote {
  id: number;
  subject_id?: string | number;
  subject_name?: string;
  title?: string;
  chapter_title?: string;
  content?: string;
  note_content?: string;
  is_saved?: boolean | number;
  is_downloaded?: boolean | number;
  created_at?: string;
}

const FILTER_TABS: { key: NoteFilter; label: string }[] = [
  { key: 'all', label: 'All Notes' },
  { key: 'subject', label: 'Subject' },
  { key: 'common', label: 'Common' },
  { key: 'saved', label: 'Saved' },
  { key: 'downloaded', label: 'Downloaded' },
];

export function NotesPage() {
  const { showToast } = useToast();
  const [searchParams] = useSearchParams();
  const initialFilter = (searchParams.get('filter') as NoteFilter) || 'all';

  const [notes, setNotes] = useState<BackendNote[]>([]);
  const [filter, setFilter] = useState<NoteFilter>(
    ['all', 'subject', 'common', 'saved', 'downloaded'].includes(initialFilter) ? initialFilter : 'all'
  );
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 300);
  const [isLoading, setIsLoading] = useState(true);

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<BackendNote | null>(null);
  const [formTitle, setFormTitle] = useState('');
  const [formSubjectId, setFormSubjectId] = useState('101');
  const [formContent, setFormContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const [deleteTargetId, setDeleteTargetId] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [viewingNote, setViewingNote] = useState<BackendNote | null>(null);

  const loadNotes = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await notesService.getNotesList({
        type: filter,
        search: debouncedSearch.trim() || undefined,
      });
      setNotes(Array.isArray(res?.notes) ? res.notes : []);
    } catch (err) {
      showToast({
        title: 'Could not load notes',
        description: err instanceof ApiError ? err.message : 'Try again.',
        variant: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  }, [filter, debouncedSearch, showToast]);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const openCreateModal = () => {
    setEditingNote(null);
    setFormTitle('');
    setFormSubjectId('101');
    setFormContent('');
    setEditorOpen(true);
  };

  const openEditModal = (note: BackendNote) => {
    setEditingNote(note);
    setFormTitle(note.title || note.chapter_title || '');
    setFormSubjectId(String(note.subject_id || '101'));
    setFormContent(note.content || note.note_content || '');
    setEditorOpen(true);
  };

  const handleSaveNote = async (e: FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formContent.trim()) {
      showToast({ title: 'Title and content are required', variant: 'warning' });
      return;
    }

    setIsSaving(true);
    try {
      if (editingNote) {
        await notesService.updateNote({
          note_id: editingNote.id,
          chapter_title: formTitle.trim(),
          note_content: formContent.trim(),
        });
        showToast({ title: 'Note Updated', variant: 'success' });
      } else {
        await notesService.createNote({
          subject_id: formSubjectId,
          chapter_title: formTitle.trim(),
          note_content: formContent.trim(),
        });
        showToast({ title: 'Note Created', variant: 'success' });
      }
      setEditorOpen(false);
      await loadNotes();
    } catch (err) {
      showToast({
        title: 'Save failed',
        description: err instanceof ApiError ? err.message : 'Could not save note.',
        variant: 'error',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteNote = async () => {
    if (!deleteTargetId) return;
    setIsDeleting(true);
    try {
      await notesService.deleteNote(deleteTargetId);
      setNotes((prev) => prev.filter((n) => n.id !== deleteTargetId));
      setDeleteTargetId(null);
      showToast({ title: 'Note Deleted', variant: 'info' });
    } catch (err) {
      showToast({
        title: 'Delete failed',
        description: err instanceof ApiError ? err.message : 'Try again.',
        variant: 'error',
      });
    } finally {
      setIsDeleting(false);
    }
  };

  const handleToggleSave = async (note: BackendNote) => {
    try {
      await notesService.toggleSave(note.id);
      setNotes((prev) =>
        prev.map((n) => (n.id === note.id ? { ...n, is_saved: !Boolean(n.is_saved) } : n))
      );
    } catch (err) {
      showToast({
        title: 'Update failed',
        description: err instanceof ApiError ? err.message : 'Try again.',
        variant: 'error',
      });
    }
  };

  const handleDownloadNote = async (note: BackendNote) => {
    const title = note.title || note.chapter_title || `note_${note.id}`;
    const content = note.content || note.note_content || '';
    const blob = new Blob([`${title}\n\n${content}`], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/[^a-z0-9_-]+/gi, '_')}.md`;
    a.click();
    URL.revokeObjectURL(url);

    try {
      await notesService.toggleDownload(note.id);
      setNotes((prev) =>
        prev.map((n) => (n.id === note.id ? { ...n, is_downloaded: true } : n))
      );
    } catch {
      // local file already downloaded
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Study Notes
          </h2>
          <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
            Create, edit, bookmark, and export Markdown study notes synced with MySQL.
          </p>
        </div>
        <Button size="sm" leftIcon={<Plus className="h-4 w-4" />} onClick={openCreateModal}>
          New Note
        </Button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                filter === tab.key
                  ? 'bg-[#FF5500] text-white'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="w-full md:w-72">
          <Input
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            leftIcon={<Search className="h-4 w-4" />}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : notes.length === 0 ? (
        <EmptyState
          icon={<FileText className="h-6 w-6" />}
          title="No Notes Found"
          description="Create your first study note or adjust your search/filter."
          action={
            <Button size="sm" leftIcon={<Plus className="h-4 w-4" />} onClick={openCreateModal}>
              Create Note
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) => {
            const title = note.title || note.chapter_title || 'Untitled Note';
            const body = note.content || note.note_content || '';
            const saved = Boolean(note.is_saved);
            return (
              <Card
                key={note.id}
                interactive
                onClick={() => setViewingNote(note)}
                className="flex cursor-pointer flex-col justify-between"
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <Badge variant="accent">{note.subject_name || `Subject ${note.subject_id || 'General'}`}</Badge>
                    <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => handleToggleSave(note)}
                        aria-label="Toggle bookmark"
                        className={`rounded-lg p-1.5 ${
                          saved ? 'text-[#FFAA00]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <Bookmark className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadNote(note)}
                        aria-label="Download note"
                        className="rounded-lg p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setViewingNote(note)}
                    className="mt-2 block w-full cursor-pointer text-left"
                  >
                    <CardTitle className="line-clamp-1 hover:text-[#FF8C00]">{title}</CardTitle>
                    <CardDescription className="mt-1 line-clamp-2">
                      {body
                        .replace(/```[\s\S]*?```/g, ' ')
                        .replace(/#{1,6}\s*/g, '')
                        .replace(/\*\*/g, '')
                        .replace(/`/g, '')
                        .replace(/\s+/g, ' ')
                        .trim()}
                    </CardDescription>
                  </button>
                </CardHeader>
                <CardContent
                  className="flex items-center justify-end gap-2 border-t border-[var(--border-subtle)] pt-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Button
                    variant="ghost"
                    size="sm"
                    leftIcon={<Edit3 className="h-3.5 w-3.5" />}
                    onClick={() => openEditModal(note)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-rose-400 hover:text-rose-300"
                    leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                    onClick={() => setDeleteTargetId(note.id)}
                  >
                    Delete
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <Dialog
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        title={editingNote ? 'Edit Study Note' : 'Create Study Note'}
        maxWidth="lg"
      >
        <form onSubmit={handleSaveNote} className="space-y-4">
          <Input
            label="Note Title"
            placeholder="e.g., Python Decorators & Generators"
            value={formTitle}
            onChange={(e) => setFormTitle(e.target.value)}
          />
          {!editingNote && (
            <Input
              label="Subject ID"
              placeholder="e.g., 101 (Python), 102 (SQL), 103 (AI), 104 (Aptitude)"
              value={formSubjectId}
              onChange={(e) => setFormSubjectId(e.target.value)}
            />
          )}
          <Textarea
            label="Note Content (Markdown supported)"
            rows={6}
            placeholder="Write key definitions, formulas, or code snippets..."
            value={formContent}
            onChange={(e) => setFormContent(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setEditorOpen(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              isLoading={isSaving}
              disabled={!formTitle.trim() || !formContent.trim()}
            >
              {editingNote ? 'Update Note' : 'Save Note'}
            </Button>
          </div>
        </form>
      </Dialog>

      <ConfirmDialog
        open={deleteTargetId !== null}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={handleDeleteNote}
        title="Delete Note?"
        description="This note will be permanently removed from your account."
        confirmLabel="Delete"
        variant="danger"
        isLoading={isDeleting}
      />

      {viewingNote &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            onClick={() => setViewingNote(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="animate-modal-pop w-full max-w-2xl rounded-2xl border border-[#FF5500]/30 bg-[var(--bg-surface)]/95 p-6 shadow-[0_25px_70px_-15px_rgba(249,115,22,0.28)] backdrop-blur-xl"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent">
                      {viewingNote.subject_name || `Subject ${viewingNote.subject_id || 'General'}`}
                    </Badge>
                    {viewingNote.created_at && (
                      <span className="text-xs text-[var(--text-muted)]">{viewingNote.created_at}</span>
                    )}
                  </div>
                  <h2 className="text-lg font-bold text-[var(--text-primary)]">
                    {viewingNote.title || viewingNote.chapter_title || 'Study Note'}
                  </h2>
                </div>
              </div>

              <div className="mt-4 max-h-[60vh] overflow-y-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-4">
                <AiMessageRenderer content={viewingNote.content || viewingNote.note_content || ''} />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-end gap-2 border-t border-[var(--border-subtle)] pt-4">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  leftIcon={<Download className="h-3.5 w-3.5" />}
                  onClick={() => handleDownloadNote(viewingNote)}
                >
                  Download .md
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  leftIcon={<Edit3 className="h-3.5 w-3.5" />}
                  onClick={() => {
                    const n = viewingNote;
                    setViewingNote(null);
                    openEditModal(n);
                  }}
                >
                  Edit
                </Button>
                <Button type="button" size="sm" onClick={() => setViewingNote(null)}>
                  Close
                </Button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
