import { Link, useLocation } from 'react-router-dom';
import { Bell, Bot, Menu, Moon, Sun, User } from 'lucide-react';
import { useTheme } from '../../store/ThemeContext';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../ui';

interface TopNavbarProps {
  onOpenMobileMenu: () => void;
}

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Design System',
  '/design-system': 'Design System',
  '/home': 'Dashboard',
  '/learn': 'Learn & Subjects',
  '/quiz': 'Quiz Hub',
  '/mistake-vault': 'Mistake Vault',
  '/notes': 'Study Notes',
  '/ai-tutor': 'SYNAPSE AI Tutor',
  '/flashcards': 'Flashcards',
  '/brainmap': 'BrainMap',
  '/analytics': 'Progress Analytics',
  '/achievements': 'Achievements',
  '/notifications': 'Notifications',
  '/profile': 'Profile',
  '/settings': 'Settings',
};

export function TopNavbar({ onOpenMobileMenu }: TopNavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const { pathname } = useLocation();
  const pageTitle = ROUTE_TITLES[pathname] || 'SYNAPSE AI';

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 px-4 backdrop-blur-md sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-base font-bold tracking-tight text-[var(--text-primary)] sm:text-lg">
            {pageTitle}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Link to="/ai-tutor" className="hidden sm:inline-flex">
          <Button variant="secondary" size="sm" leftIcon={<Bot className="h-3.5 w-3.5 text-[#FF5500]" />}>
            Ask AI Tutor
          </Button>
        </Link>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4 text-[#FFAA00]" /> : <Moon className="h-4 w-4" />}
        </button>

        <Link
          to="/notifications"
          aria-label="Notifications"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          <Bell className="h-4 w-4" />
        </Link>

        <Link
          to="/profile"
          aria-label="User profile"
          className="inline-flex h-9 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
        >
          <span className="flex h-6 w-6 items-center justify-center overflow-hidden rounded-lg bg-[var(--accent-soft)] text-[#FF5500]">
            {user?.avatar_url ? (
              <img
                src={user.avatar_url}
                alt={user.name}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            ) : (
              <User className="h-3.5 w-3.5" />
            )}
          </span>
          <span className="hidden max-w-[110px] truncate sm:inline">{user?.name || 'Student'}</span>
        </Link>
      </div>
    </header>
  );
}
