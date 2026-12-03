import { NavLink, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, LogOut, X } from 'lucide-react';
import { BrandLogo } from '../ui';
import { SIDEBAR_NAV_GROUPS } from './navConfig';
import { useAuth } from '../../hooks/useAuth';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    if (mobileOpen) onCloseMobile();
    navigate('/login', { replace: true });
  };

  const navContent = (isMobileDrawer: boolean) => (
    <div className="flex h-full flex-col justify-between bg-[var(--bg-surface)]">
      <div>
        <div className="flex h-16 items-center justify-between border-b border-[var(--border-subtle)] px-4">
          <BrandLogo collapsed={!isMobileDrawer && collapsed} />
          {isMobileDrawer ? (
            <button
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)]"
            >
              <X className="h-5 w-5" />
            </button>
          ) : (
            <button
              onClick={onToggleCollapse}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="hidden rounded-lg p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)] lg:inline-flex"
            >
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          )}
        </div>

        <nav className="space-y-5 px-3 py-4 overflow-y-auto max-h-[calc(100vh-8rem)]">
          {SIDEBAR_NAV_GROUPS.map((group) => (
            <div key={group.title}>
              {(isMobileDrawer || !collapsed) && (
                <p className="mb-1.5 px-2.5 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  {group.title}
                </p>
              )}
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        onClick={() => {
                          if (isMobileDrawer) onCloseMobile();
                        }}
                        title={!isMobileDrawer && collapsed ? item.label : undefined}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                            isActive
                              ? 'bg-[var(--accent-soft)] text-[#FF5500] font-semibold'
                              : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)]'
                          } ${!isMobileDrawer && collapsed ? 'justify-center px-2' : ''}`
                        }
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        {(isMobileDrawer || !collapsed) && (
                          <span className="flex-1 truncate">{item.label}</span>
                        )}
                        {(isMobileDrawer || !collapsed) && item.badge && (
                          <span className="rounded-md bg-[#FF5500]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#FF8C00]">
                            {item.badge}
                          </span>
                        )}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-[var(--border-subtle)] p-3">
        {(isMobileDrawer || !collapsed) ? (
          <div className="flex items-center justify-between gap-2 rounded-xl bg-[var(--bg-surface-elevated)] px-3 py-2.5">
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                {user?.name || 'Student'}
              </p>
              <p className="truncate text-[11px] text-[var(--text-muted)]">
                {user?.email || 'Not signed in'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Sign Out"
              aria-label="Sign Out"
              className="rounded-lg p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-surface)] hover:text-rose-400"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleLogout}
            title="Sign Out"
            aria-label="Sign Out"
            className="flex w-full items-center justify-center rounded-xl p-2 text-[var(--text-muted)] hover:bg-[var(--bg-surface-elevated)] hover:text-rose-400"
          >
            <LogOut className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={`hidden md:block shrink-0 border-r border-[var(--border-subtle)] transition-all duration-200 ${
          collapsed ? 'w-[74px]' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen">{navContent(false)}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={onCloseMobile} />
          <div className="relative z-10 h-full w-72 border-r border-[var(--border-subtle)] shadow-2xl">
            {navContent(true)}
          </div>
        </div>
      )}
    </>
  );
}
