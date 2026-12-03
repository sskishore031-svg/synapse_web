import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Bot,
  Check,
  Copy,
  History,
  MessageSquarePlus,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { Badge, Button, Card, ConfirmDialog, Input } from '../../components/ui';
import { AiMessageRenderer } from '../../components/ai/AiMessageRenderer';
import { useAuth } from '../../hooks/useAuth';
import { aiTutorService } from '../../services';
import { ApiError } from '../../services/apiClient';
import type { AiChatTurn, AiTutorSource } from '../../types/api';

interface ChatMessageItem {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  subject?: string | null;
  topic?: string | null;
  tutorName?: string;
  confidence?: number;
  sources?: AiTutorSource[];
  isError?: boolean;
  retryPrompt?: string;
  suggestQuiz?: boolean;
  createdAt?: string;
}

interface ChatSessionRecord {
  id: string;
  title: string;
  updatedAt: string;
  messages: ChatMessageItem[];
}

const SUGGESTED_PROMPTS = [
  'What can you do?',
  'Explain polymorphism in Python',
  'Give me 5 SQL interview questions',
  'Explain Binary Search with time complexity',
  'Solve 25% of 480 + 18 * 4',
  'Give timed quiz',
];

function getSessionsKey(userId?: number) {
  return `synapse_web_ai_sessions_${userId || 'guest'}`;
}

function loadSessions(userId?: number): ChatSessionRecord[] {
  try {
    const raw = localStorage.getItem(getSessionsKey(userId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveSessions(userId: number | undefined, sessions: ChatSessionRecord[]) {
  try {
    localStorage.setItem(getSessionsKey(userId), JSON.stringify(sessions.slice(0, 20)));
  } catch {
    // storage quota fallback
  }
}

function createEmptySession(): ChatSessionRecord {
  return {
    id: `sess-${Date.now()}`,
    title: 'New Conversation',
    updatedAt: new Date().toISOString(),
    messages: [],
  };
}

export function AiTutorPage() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState<ChatSessionRecord[]>(() => {
    const existing = loadSessions(user?.id);
    return existing.length > 0 ? existing : [createEmptySession()];
  });
  const [activeSessionId, setActiveSessionId] = useState<string>(() => {
    const existing = loadSessions(user?.id);
    return existing[0]?.id || `sess-${Date.now()}`;
  });

  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [engineStatus, setEngineStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [engineLabel, setEngineLabel] = useState('Checking AI Engine...');
  const [showHistoryDrawer, setShowHistoryDrawer] = useState(false);
  const [deleteSessionTarget, setDeleteSessionTarget] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Preferences supported directly by auth/ai_tutor.php
  const [includeFormulas, setIncludeFormulas] = useState(true);
  const [includeExamples, setIncludeExamples] = useState(true);
  const [useEmojis, setUseEmojis] = useState(false);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === activeSessionId) || sessions[0],
    [sessions, activeSessionId]
  );
  const messages = activeSession?.messages || [];

  // Re-load sessions if user switches account
  useEffect(() => {
    const loaded = loadSessions(user?.id);
    if (loaded.length > 0) {
      setSessions(loaded);
      setActiveSessionId(loaded[0].id);
    } else {
      const fresh = createEmptySession();
      setSessions([fresh]);
      setActiveSessionId(fresh.id);
    }
  }, [user?.id]);

  // Persist sessions per user
  useEffect(() => {
    saveSessions(user?.id, sessions);
  }, [sessions, user?.id]);

  // Verify backend AI status & check server history endpoint on mount
  const checkEngine = useCallback(async () => {
    setEngineStatus('checking');
    try {
      const [statusRes] = await Promise.all([
        aiTutorService.checkStatus(),
        aiTutorService.getHistory().catch(() => null),
      ]);
      setEngineStatus('online');
      setEngineLabel(statusRes?.message || 'SYNAPSE Hybrid SLM + Semantic RAG Active');
    } catch {
      setEngineStatus('offline');
      setEngineLabel('AI Backend Unreachable');
    }
  }, []);

  useEffect(() => {
    checkEngine();
  }, [checkEngine]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, isSending]);

  const updateActiveMessages = useCallback(
    (updater: (prev: ChatMessageItem[]) => ChatMessageItem[], titleHint?: string) => {
      setSessions((prev) =>
        prev.map((sess) => {
          if (sess.id !== (activeSession?.id || activeSessionId)) return sess;
          const nextMessages = updater(sess.messages);
          const firstUserText =
            sess.title === 'New Conversation' && titleHint
              ? titleHint.slice(0, 42) + (titleHint.length > 42 ? '…' : '')
              : sess.title;
          return {
            ...sess,
            title: firstUserText,
            updatedAt: new Date().toISOString(),
            messages: nextMessages,
          };
        })
      );
    },
    [activeSession?.id, activeSessionId]
  );

  const executeQuery = async (cleanPrompt: string, replaceErrorMessageId?: string) => {
    // Intercept timed quiz launches locally for instant response
    if (/^\s*(?:start|give|launch|take|open)\s+(?:a\s+)?(?:10[\s-]*min(?:ute)?\s+)?(?:timed\s+)?quiz\s*[!?.]*$/i.test(cleanPrompt)) {
      const quizMsg: ChatMessageItem = {
        id: replaceErrorMessageId || `a-${Date.now()}`,
        role: 'assistant',
        text: 'Your **10-Minute Timed Placement Quiz** is ready! Click below to launch it immediately.',
        subject: 'Timed Quiz',
        topic: 'Quick Launch',
        tutorName: 'SYNAPSE AI',
        suggestQuiz: true,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      updateActiveMessages((prev) =>
        replaceErrorMessageId
          ? prev.map((m) => (m.id === replaceErrorMessageId ? quizMsg : m))
          : [...prev, quizMsg]
      );
      return;
    }

    setIsSending(true);
    try {
      const historyTurns: AiChatTurn[] = messages
        .filter((m) => !m.isError)
        .slice(-8)
        .map((m) => ({ role: m.role, content: m.text }));

      const res = await aiTutorService.askQuestion({
        question: cleanPrompt,
        history: historyTurns,
        preferred_name: user?.name,
        include_formulas: includeFormulas,
        include_examples: includeExamples,
        use_emojis: useEmojis,
      });

      const replyText =
        res.reply ||
        res.data?.reply ||
        res.data?.answer ||
        [res.data?.paragraph1, res.data?.paragraph2].filter(Boolean).join('\n\n') ||
        'I could not generate a response right now.';

      const quizRequested = /\b(quiz|timed quiz|mock test|practice test)\b/i.test(cleanPrompt);

      const aiMsg: ChatMessageItem = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: replyText,
        subject: res.data?.matched_subject,
        topic: res.data?.matched_topic,
        tutorName: res.data?.tutor_name || 'SYNAPSE AI',
        confidence: res.data?.confidence_score,
        sources: res.sources || res.data?.sources || [],
        suggestQuiz: quizRequested,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setEngineStatus('online');
      updateActiveMessages((prev) =>
        replaceErrorMessageId
          ? prev.map((m) => (m.id === replaceErrorMessageId ? aiMsg : m))
          : [...prev, aiMsg]
      );
    } catch (err) {
      const errText =
        err instanceof ApiError
          ? err.message
          : 'Unable to reach AI Tutor backend. Verify XAMPP and the Python RAG server are running.';
      const errMsg: ChatMessageItem = {
        id: replaceErrorMessageId || `err-${Date.now()}`,
        role: 'assistant',
        text: errText,
        isError: true,
        retryPrompt: cleanPrompt,
      };
      updateActiveMessages((prev) =>
        replaceErrorMessageId
          ? prev.map((m) => (m.id === replaceErrorMessageId ? errMsg : m))
          : [...prev, errMsg]
      );
    } finally {
      setIsSending(false);
    }
  };

  const sendPrompt = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean || isSending) return;

    const userMsg: ChatMessageItem = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: clean,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    updateActiveMessages((prev) => [...prev, userMsg], clean);
    setInput('');
    await executeQuery(clean);
  };

  const handleRetry = async (errorMsgId: string, retryPrompt?: string) => {
    if (!retryPrompt || isSending) return;
    await executeQuery(retryPrompt, errorMsgId);
  };

  const handleNewChat = () => {
    const fresh = createEmptySession();
    setSessions((prev) => [fresh, ...prev]);
    setActiveSessionId(fresh.id);
    setShowHistoryDrawer(false);
  };

  const handleDeleteSession = (id: string) => {
    setSessions((prev) => {
      const remaining = prev.filter((s) => s.id !== id);
      if (remaining.length === 0) {
        const fresh = createEmptySession();
        setActiveSessionId(fresh.id);
        return [fresh];
      }
      if (id === activeSession?.id) {
        setActiveSessionId(remaining[0].id);
      }
      return remaining;
    });
  };

  const handleCopyMessage = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendPrompt(input);
  };

  return (
    <div className="relative mx-auto flex h-[calc(100vh-10.5rem)] max-w-6xl gap-4">
      {showHistoryDrawer && (
        <div
          className="fixed inset-0 z-40 bg-black/55 backdrop-blur-xs lg:hidden"
          onClick={() => setShowHistoryDrawer(false)}
        />
      )}

      {/* Conversation History Panel */}
      <Card
        className={`${
          showHistoryDrawer
            ? 'fixed inset-y-4 left-4 z-50 flex w-72 shadow-2xl lg:static lg:inset-auto lg:w-64 lg:shadow-none'
            : 'hidden lg:flex lg:w-64'
        } shrink-0 flex-col overflow-hidden`}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-3.5 py-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
            <History className="h-3.5 w-3.5 text-[#FF5500]" />
            Chat History
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleNewChat}
              leftIcon={<MessageSquarePlus className="h-3.5 w-3.5" />}
            >
              New
            </Button>
            <button
              type="button"
              onClick={() => setShowHistoryDrawer(false)}
              aria-label="Close history"
              className="rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-1.5 overflow-y-auto p-2.5">
          {sessions.map((sess) => {
            const isActive = sess.id === activeSession?.id;
            return (
              <div
                key={sess.id}
                className={`group flex items-center justify-between rounded-xl px-3 py-2 text-xs transition ${
                  isActive
                    ? 'bg-[var(--accent-soft)] font-semibold text-[#FF8C00]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveSessionId(sess.id);
                    setShowHistoryDrawer(false);
                  }}
                  className="flex-1 truncate text-left"
                >
                  {sess.title}
                </button>
                <button
                  type="button"
                  aria-label="Delete conversation"
                  onClick={() => setDeleteSessionTarget(sess.id)}
                  className="ml-1.5 rounded p-1 text-[var(--text-muted)] opacity-70 transition hover:text-rose-400 group-hover:opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Main Chat Workspace */}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              className="lg:hidden"
              onClick={() => setShowHistoryDrawer((v) => !v)}
              leftIcon={<History className="h-3.5 w-3.5" />}
            >
              History
            </Button>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
                  SYNAPSE AI Tutor
                </h2>
                <Badge
                  variant={
                    engineStatus === 'online'
                      ? 'success'
                      : engineStatus === 'offline'
                        ? 'danger'
                        : 'neutral'
                  }
                >
                  {engineStatus === 'online'
                    ? 'Python LLM Online'
                    : engineStatus === 'offline'
                      ? 'Offline'
                      : 'Connecting...'}
                </Badge>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">{engineLabel}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIncludeFormulas((v) => !v)}
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                includeFormulas
                  ? 'border-[#FF5500]/40 bg-[var(--accent-soft)] text-[#FF8C00]'
                  : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
              }`}
            >
              Formulas: {includeFormulas ? 'On' : 'Off'}
            </button>
            <button
              type="button"
              onClick={() => setIncludeExamples((v) => !v)}
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                includeExamples
                  ? 'border-[#FF5500]/40 bg-[var(--accent-soft)] text-[#FF8C00]'
                  : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
              }`}
            >
              Examples: {includeExamples ? 'On' : 'Off'}
            </button>
            <button
              type="button"
              onClick={() => setUseEmojis((v) => !v)}
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                useEmojis
                  ? 'border-[#FF5500]/40 bg-[var(--accent-soft)] text-[#FF8C00]'
                  : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
              }`}
            >
              Emojis: {useEmojis ? 'On' : 'Off'}
            </button>
            <Link to="/quiz">
              <Button variant="outline" size="sm">
                10-Min Quiz
              </Button>
            </Link>
          </div>
        </div>

        <Card className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
            {messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[#FF5500]">
                  <Sparkles className="h-6 w-6" />
                </div>
                <p className="text-base font-bold text-[var(--text-primary)]">
                  Ask any CS, coding, SQL, math, or placement question
                </p>
                <p className="mt-1 max-w-md text-xs text-[var(--text-secondary)]">
                  Powered by your local Python LLM server and SYNAPSE AI backend.
                </p>
                <div className="mt-5 flex max-w-xl flex-wrap justify-center gap-2">
                  {SUGGESTED_PROMPTS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => sendPrompt(p)}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[#FF5500]"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div
                      className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                        msg.isError
                          ? 'bg-rose-500/15 text-rose-400'
                          : 'bg-[var(--accent-soft)] text-[#FF5500]'
                      }`}
                    >
                      {msg.isError ? <AlertCircle className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                      msg.role === 'user'
                        ? 'bg-[#FF5500] text-white'
                        : msg.isError
                          ? 'border border-rose-500/40 bg-rose-500/10 text-[var(--text-primary)]'
                          : 'border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)]'
                    }`}
                  >
                    {msg.role === 'assistant' && !msg.isError && (
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {msg.subject && <Badge variant="amber">{msg.subject}</Badge>}
                          {msg.topic && <Badge variant="neutral">{msg.topic}</Badge>}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopyMessage(msg.id, msg.text)}
                          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
                          title="Copy response"
                        >
                          {copiedId === msg.id ? (
                            <Check className="h-3 w-3 text-emerald-400" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                        </button>
                      </div>
                    )}

                    {msg.role === 'user' ? (
                      <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                    ) : (
                      <AiMessageRenderer content={msg.text} />
                    )}

                    {msg.isError && msg.retryPrompt && (
                      <div className="mt-2.5 flex items-center gap-2">
                        <Button
                          variant="secondary"
                          size="sm"
                          disabled={isSending}
                          leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                          onClick={() => handleRetry(msg.id, msg.retryPrompt)}
                        >
                          Retry Query
                        </Button>
                      </div>
                    )}

                    {msg.suggestQuiz && !msg.isError && (
                      <div className="mt-3">
                        <Link to="/quiz/MIXED/1">
                          <Button variant="primary" size="sm">
                            Start 10-Min Timed Quiz
                          </Button>
                        </Link>
                      </div>
                    )}
                  </div>

                  {msg.role === 'user' && (
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)]">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              ))
            )}

            {isSending && (
              <div className="flex gap-3">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[#FF5500]">
                  <Bot className="h-4 w-4 animate-pulse" />
                </div>
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-4 py-3 text-xs text-[var(--text-secondary)]">
                  Retrieving from knowledge base &amp; generating response...
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 sm:p-4"
          >
            <Input
              placeholder="Ask SYNAPSE AI anything (Python, Java, SQL, DSA, Math, Interview Prep)..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isSending}
            />
            <Button type="submit" isLoading={isSending} aria-label="Send message">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </Card>
      </div>

      <ConfirmDialog
        open={Boolean(deleteSessionTarget)}
        onClose={() => setDeleteSessionTarget(null)}
        onConfirm={() => {
          if (deleteSessionTarget) {
            handleDeleteSession(deleteSessionTarget);
            setDeleteSessionTarget(null);
          }
        }}
        title="Delete Conversation?"
        description="This chat thread and its messages will be permanently removed from your browser history."
        confirmLabel="Delete"
        variant="danger"
      />
    </div>
  );
}
