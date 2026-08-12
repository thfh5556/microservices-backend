import Link from 'next/link';
import { Code, FileText, Layers, MessageSquare, Terminal, Zap } from 'lucide-react';

const sidebarItems = ['Project files', 'Console', 'Versions', 'Diagnostics'];

export default function WorkspacePage() {
  return (
    <main className="min-h-screen bg-bg text-white px-6 py-8 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-glass backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">AI Workspace</p>
              <h1 className="text-4xl font-semibold">Your creative studio for AI-powered development.</h1>
              <p className="mt-3 max-w-2xl text-slate-300">
                A premium environment for writing prompts, editing code, previewing sites, and troubleshooting with intelligent assistance.
              </p>
            </div>
            <Link href="/dashboard" className="inline-flex items-center justify-center rounded-[24px] border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-300/20 hover:bg-white/10">
              Back to dashboard
            </Link>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.28fr_0.72fr]">
          <aside className="rounded-[32px] border border-white/10 bg-surface/85 p-6 shadow-glass backdrop-blur-xl">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Explorer</p>
              <Zap className="h-5 w-5 text-cyan-300" />
            </div>
            <div className="space-y-3">
              {sidebarItems.map((item) => (
                <button key={item} className="w-full rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-slate-200 transition hover:bg-white/10">
                  {item}
                </button>
              ))}
            </div>
          </aside>

          <div className="space-y-6">
            <section className="rounded-[32px] border border-white/10 bg-surface/80 p-6 shadow-glass backdrop-blur-xl">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Prompt editor</p>
                  <h2 className="text-2xl font-semibold text-white">Write your next AI-driven page.</h2>
                </div>
                <div className="inline-flex items-center gap-2 rounded-2xl bg-white/5 px-4 py-2 text-sm text-slate-200">
                  <Code className="h-4 w-4" />
                  Monaco Editor
                </div>
              </div>
              <div className="rounded-[28px] bg-bg-secondary/90 p-5 text-sm text-slate-300 ring-1 ring-white/10">
                <p className="text-slate-200">Generate an enterprise landing page using a premium glassmorphism theme optimized for US startups.</p>
              </div>
            </section>

            <section className="grid gap-6 xl:grid-cols-[0.6fr_0.4fr]">
              <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl">
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Live preview</p>
                  <div className="inline-flex items-center gap-2 rounded-2xl bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-200">
                    <FileText className="h-3.5 w-3.5" /> Preview
                  </div>
                </div>
                <div className="h-[320px] rounded-[28px] bg-bg-secondary/90 p-6 text-slate-300">
                  <p className="text-sm">Preview renders here with responsive UI and live updates.</p>
                </div>
              </div>

              <div className="rounded-[32px] border border-white/10 bg-surface/80 p-6 shadow-glass backdrop-blur-xl">
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Console</p>
                  <Terminal className="h-5 w-5 text-cyan-300" />
                </div>
                <div className="rounded-[28px] bg-bg-secondary/90 p-5 text-sm text-slate-300">
                  <p className="text-slate-200">No errors detected. Your latest build is ready for review.</p>
                </div>
              </div>
            </section>

            <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Version history</p>
                  <h2 className="text-2xl font-semibold text-white">Recent commits</h2>
                </div>
                <Layers className="h-5 w-5 text-cyan-300" />
              </div>
              <ul className="space-y-3 text-sm text-slate-300">
                {['Added premium dashboard layout', 'Synced workspace editor', 'Deployed live analytics'].map((entry) => (
                  <li key={entry} className="rounded-3xl bg-bg-secondary/80 p-4">{entry}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
