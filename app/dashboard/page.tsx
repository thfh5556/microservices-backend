import Link from 'next/link';
import { CheckCircle2, Cpu, GitBranch, Globe2, Lock, Sparkles, Wallet } from 'lucide-react';

const metricCards = [
  {
    title: 'Monthly Revenue',
    value: '$128.4K',
    detail: '+24% from last month',
    icon: Wallet,
  },
  {
    title: 'Active Projects',
    value: '42',
    detail: '10 new this week',
    icon: Sparkles,
  },
  {
    title: 'Live Domains',
    value: '18',
    detail: 'SSL enabled',
    icon: Globe2,
  },
  {
    title: 'Git Sync',
    value: '94% up to date',
    detail: 'Auto deploy ready',
    icon: GitBranch,
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-bg text-white px-6 py-8 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-glass backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Dashboard</p>
              <h1 className="text-4xl font-semibold">Welcome back, Sierra.</h1>
              <p className="max-w-2xl text-slate-300">
                Overview your product health, team activity, and AI recommendations in one premium command center.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/workspace" className="inline-flex items-center justify-center rounded-[24px] bg-gradient-to-r from-primary to-indigo px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110">
                Open AI Workspace
              </Link>
              <button className="rounded-[24px] border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-300/20 hover:bg-white/10">
                Publish latest build
              </button>
            </div>
          </div>
        </div>

        <section className="grid gap-6 xl:grid-cols-4">
          {metricCards.map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.title} className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl transition hover:-translate-y-1">
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-900 text-cyan-300 shadow-glow">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{card.title}</p>
                <p className="mt-4 text-3xl font-semibold text-white">{card.value}</p>
                <p className="mt-3 text-sm text-slate-300">{card.detail}</p>
              </article>
            );
          })}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-[32px] border border-white/10 bg-surface/80 p-8 shadow-glass backdrop-blur-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Live Analytics</p>
                <h2 className="text-2xl font-semibold text-white">Session growth</h2>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">Real time</span>
            </div>
            <div className="h-[320px] rounded-[28px] bg-gradient-to-b from-indigo/20 to-transparent p-6">
              <div className="h-full rounded-[28px] border border-white/10 bg-bg-secondary/90" />
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">AI recommendations</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">Boost launch velocity</h3>
              <p className="mt-4 text-slate-300">Use AI generated templates, sync GitHub changes, and publish directly to your custom domain with one click.</p>
              <div className="mt-6 grid gap-3">
                <button className="rounded-2xl bg-gradient-to-r from-primary to-indigo px-4 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110">Review suggestions</button>
                <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-300/20 hover:bg-white/10">View analytics</button>
              </div>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Wallet</p>
                <Wallet className="h-5 w-5 text-cyan-300" />
              </div>
              <p className="mt-4 text-3xl font-semibold text-white">1,240 Blue Coins</p>
              <p className="mt-3 text-slate-300">Available for AI generation, previews, and premium integrations.</p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[0.6fr_1fr]">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Live projects</p>
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            </div>
            <div className="mt-6 space-y-4">
              {['Pulse SaaS', 'LaunchPad', 'Nova Commerce'].map((project) => (
                <div key={project} className="rounded-3xl bg-bg-secondary/80 p-4">
                  <p className="font-semibold text-white">{project}</p>
                  <p className="mt-2 text-sm text-slate-400">GitHub sync enabled · Custom domain ready</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Deploy status</p>
            <div className="mt-6 space-y-4">
              {['Git sync', 'Domain SSL', 'Recent builds'].map((item) => (
                <div key={item} className="rounded-3xl bg-bg-secondary/80 p-4">
                  <p className="font-semibold text-white">{item}</p>
                  <p className="mt-2 text-sm text-slate-400">Healthy and operational</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
