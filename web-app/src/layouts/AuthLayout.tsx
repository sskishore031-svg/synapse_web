import { Outlet } from 'react-router-dom';
import { BookOpen, Bot, CheckCircle2, Flame } from 'lucide-react';
import { BrandLogo } from '../components/ui';

export function AuthLayout() {
  return (
    <div className="grid min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] lg:grid-cols-2">
      <section className="hidden flex-col justify-between border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 lg:flex">
        <BrandLogo />
        <div className="max-w-md space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5500]/30 bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[#FF8C00]">
            <Flame className="h-3.5 w-3.5" /> Placement &amp; Study Companion
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Master CS concepts, timed quizzes, and interview prep in one workspace.
          </h2>
          <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-[#FF5500]" />
              Structured Learn Tracks (Python, SQL, DSA, Java, OS &amp; CN)
            </li>
            <li className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 text-[#FF5500]" />
              10-Minute Timed Quizzes &amp; Automated Mistake Vault
            </li>
            <li className="flex items-center gap-2.5">
              <Bot className="h-4 w-4 text-[#FF5500]" />
              Hybrid RAG AI Tutor &amp; Cross-Device Progress Sync
            </li>
          </ul>
        </div>
        <p className="text-xs text-[var(--text-muted)]">
          SYNAPSE AI Web · Connected to your existing PHP &amp; MySQL backend
        </p>
      </section>

      <section className="flex flex-col items-center justify-center p-6 sm:p-10">
        <div className="mb-8 lg:hidden">
          <BrandLogo />
        </div>
        <div className="w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 shadow-xl">
          <Outlet />
        </div>
      </section>
    </div>
  );
}
