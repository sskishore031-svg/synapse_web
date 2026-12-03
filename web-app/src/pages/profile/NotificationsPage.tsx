import { useCallback, useEffect, useMemo, useState } from 'react';
import { Bell, CheckCheck, CircleDot, RefreshCw } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardSkeleton,
  EmptyState,
} from '../../components/ui';
import { toolsService } from '../../services';
import { ApiError } from '../../services/apiClient';
import { useToast } from '../../hooks/useToast';
import { triggerTestStudyNotification } from '../../utils/notifications';

interface NotificationItem {
  id: number;
  title: string;
  message: string;
  type: string;
  is_read: boolean | number;
  created_at?: string;
}

const READ_STORAGE_KEY = 'synapse_web_read_notifications';

function loadLocalReadIds(): number[] {
  try {
    const raw = localStorage.getItem(READ_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(Number) : [];
  } catch {
    return [];
  }
}

export function NotificationsPage() {
  const { showToast } = useToast();
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [localReadIds, setLocalReadIds] = useState<number[]>(loadLocalReadIds);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const loadNotifications = useCallback(async () => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const res = await toolsService.getNotifications();
      const list = Array.isArray(res?.notifications) ? res.notifications : [];
      setItems(list);
    } catch (err) {
      setErrorMsg(err instanceof ApiError ? err.message : 'Unable to load notifications.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const isItemRead = useCallback(
    (item: NotificationItem) => Boolean(item.is_read) || localReadIds.includes(item.id),
    [localReadIds]
  );

  const unreadCount = useMemo(
    () => items.filter((item) => !isItemRead(item)).length,
    [items, isItemRead]
  );

  const visibleItems = useMemo(() => {
    if (filter === 'unread') {
      return items.filter((item) => !isItemRead(item));
    }
    return items;
  }, [items, filter, isItemRead]);

  const markAsRead = (id: number) => {
    setLocalReadIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const markAllRead = () => {
    const allIds = items.map((item) => item.id);
    setLocalReadIds(allIds);
    localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(allIds));
  };

  const getTypeVariant = (type?: string): 'accent' | 'success' | 'warning' | 'neutral' => {
    const normalized = (type || '').toLowerCase();
    if (normalized.includes('achievement') || normalized.includes('success')) return 'success';
    if (normalized.includes('alert') || normalized.includes('remind')) return 'warning';
    if (normalized.includes('quiz') || normalized.includes('study')) return 'accent';
    return 'neutral';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Notifications
          </h2>
          <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
            {unreadCount} unread update{unreadCount === 1 ? '' : 's'} from your SYNAPSE study activity.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Bell className="h-3.5 w-3.5" />}
            onClick={() => triggerTestStudyNotification('25-min', showToast)}
          >
            Send Test Notification
          </Button>
          {unreadCount > 0 && (
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<CheckCheck className="h-3.5 w-3.5" />}
              onClick={markAllRead}
            >
              Mark all read
            </Button>
          )}
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
            onClick={loadNotifications}
          >
            Refresh
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
            filter === 'all'
              ? 'bg-[#FF5500] text-white shadow-sm'
              : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
          }`}
        >
          All ({items.length})
        </button>
        <button
          type="button"
          onClick={() => setFilter('unread')}
          className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
            filter === 'unread'
              ? 'bg-[#FF5500] text-white shadow-sm'
              : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
          }`}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {errorMsg && <p className="text-xs text-rose-400">{errorMsg}</p>}

      {isLoading ? (
        <div className="space-y-3">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : visibleItems.length === 0 ? (
        <EmptyState
          icon={<Bell className="h-6 w-6" />}
          title={filter === 'unread' ? 'All caught up!' : 'No notifications yet'}
          description={
            filter === 'unread'
              ? 'You have no unread notifications right now.'
              : 'Quiz reminders, achievements, and study updates will appear here.'
          }
        />
      ) : (
        <div className="space-y-3">
          {visibleItems.map((item) => {
            const read = isItemRead(item);
            return (
              <Card
                key={item.id}
                interactive
                className={read ? 'opacity-80' : 'border-[#FF5500]/40 bg-[var(--accent-soft)]'}
              >
                <CardHeader className="pb-2">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {!read && <CircleDot className="h-3.5 w-3.5 shrink-0 text-[#FF5500]" />}
                      <CardTitle className="text-base">{item.title}</CardTitle>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.type && <Badge variant={getTypeVariant(item.type)}>{item.type}</Badge>}
                      {!read && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => markAsRead(item.id)}
                        >
                          Mark read
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-1.5">
                  <p className="text-sm text-[var(--text-secondary)]">{item.message}</p>
                  {item.created_at && (
                    <p className="text-xs text-[var(--text-muted)]">{item.created_at}</p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
