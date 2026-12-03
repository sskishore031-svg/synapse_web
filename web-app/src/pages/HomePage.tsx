import { Sparkles, CheckCircle2, Server } from 'lucide-react';
import { MainLayout } from '../layouts/MainLayout';

export function HomePage() {
  const apiUrl =
    import.meta.env.VITE_API_BASE_URL || 'http://localhost/Synapse_backend';

  return (
    <MainLayout>
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 py-12 text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600/20 text-indigo-400 ring-1 ring-indigo-500/40">
          <Sparkles className="h-8 w-8" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          SYNAPSE AI Web
        </h1>
        <p className="mt-3 text-base text-slate-400">
          React + Vite + TypeScript + Tailwind CSS project setup is ready.
        </p>

        <div className="mt-8 grid w-full gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-left">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
            <div>
              <p className="text-sm font-medium text-white">Frontend Stack</p>
              <p className="text-xs text-slate-400">
                Router, Axios, Tailwind, Lucide
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-left">
            <Server className="h-5 w-5 shrink-0 text-indigo-400" />
            <div>
              <p className="text-sm font-medium text-white">PHP Backend URL</p>
              <p className="truncate text-xs text-slate-400">{apiUrl}</p>
            </div>
          </div>
        </div>
      </main>
    </MainLayout>
  );
}
