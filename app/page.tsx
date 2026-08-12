'use client';

import Link from 'next/link';
import { ArrowRight, Bolt, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const featureCards = [
  {
    title: 'AI Workspace',
    description: 'Code, preview, and ship with AI-assisted workflows and live previews.',
    icon: Bolt,
  },
  {
    title: 'Intelligent Dashboard',
    description: 'Track revenue, usage, and team performance in one feed.',
    icon: TrendingUp,
  },
  {
    title: 'Secure Publishing',
    description: 'Connect domains, verify DNS, and publish with SSL in one click.',
    icon: ShieldCheck,
  },
];

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-8 lg:px-10">
        <header className="flex flex-col gap-6 rounded-[32px] border border-white/10 bg-white/5 px-6 py-6 shadow-glass backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-primary to-indigo text-white shadow-glow">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">NovaAI</p>
              <p className="text-base font-semibold text-white">AI App & Website Builder</p>
            </div>
          </div>
          <nav className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
            <Link className="transition hover:text-white" href="#features">Features</Link>
            <Link className="transition hover:text-white" href="/dashboard">Dashboard</Link>
            <Link className="transition hover:text-white" href="/workspace">Workspace</Link>
            <Link className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 transition hover:border-sky-300/30 hover:text-white" href="#">Sign in</Link>
          </nav>
        </header>

        <section className="grid gap-12 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100 backdrop-blur-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
              AI-first platform for builders, teams, and agencies.
            </div>
            <div className="max-w-3xl space-y-6">
              <h1 className="text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
                Build modern AI apps and websites with precision, speed, and confidence.
              </h1>
              <p className="text-xl leading-8 text-slate-300 sm:text-2xl">
                Premium SaaS experience for the United States market. Create, manage, and publish enterprise-grade digital products with beautiful workflows and AI automation.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-3 rounded-[24px] bg-gradient-to-r from-primary to-indigo px-7 py-4 text-base font-semibold text-white shadow-glow transition hover:brightness-110"
              >
                Explore dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/workspace"
                className="rounded-[24px] border border-white/10 bg-white/5 px-7 py-4 text-base font-medium text-slate-200 transition hover:border-slate-300/20 hover:bg-white/10"
              >
                Open workspace
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {['AI workflows', 'Custom domains', 'GitHub sync'].map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-slate-300 backdrop-blur-xl">
                  <p className="font-semibold text-white">{item}</p>
                  <p className="mt-2 text-slate-400">Enterprise pack with premium tools.</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative overflow-hidden rounded-[32px] border border-white/10 bg-surface/80 p-6 shadow-glass backdrop-blur-xl"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500" />
            <div className="mb-6 flex items-center justify-between text-sm text-slate-300">
              <span>Workspace preview</span>
              <span className="rounded-full bg-white/5 px-3 py-1 text-slate-200">Live</span>
            </div>
            <div className="space-y-5">
              <div className="rounded-3xl bg-bg-secondary/80 p-5 ring-1 ring-white/10">
                <div className="mb-4 flex items-center justify-between text-slate-300">
                  <span className="font-medium text-slate-100">Prompt editor</span>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-400">AI</span>
                </div>
                <p className="text-sm leading-6 text-slate-300">
                  Generate responsive landing pages, product dashboards, and app shells with one intelligent prompt.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-3xl bg-bg/90 p-5 ring-1 ring-white/10">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Subscription</p>
                  <p className="mt-4 text-3xl font-semibold text-white">Growth</p>
                  <p className="mt-2 text-slate-400">Team plan with unlimited collaborators.</p>
                </div>
                <div className="rounded-3xl bg-gradient-to-br from-primary/95 to-indigo/90 p-5 shadow-glow">
                  <p className="text-sm uppercase tracking-[0.2em] text-sky-100">Blue Coin Wallet</p>
                  <p className="mt-4 text-3xl font-semibold text-white">1,240</p>
                  <p className="mt-2 text-slate-200">Credits available for AI generation and previews.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="features" className="grid gap-8 pt-16 lg:grid-cols-3">
          {featureCards.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.title}
                whileHover={{ y: -8 }}
                className="group rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-glass backdrop-blur-xl transition"
              >
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-white/5 text-cyan-300 shadow-glow">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-semibold text-white">{feature.title}</h2>
                <p className="mt-4 text-slate-300">{feature.description}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sky-300 transition group-hover:text-white">
                  Explore
                  <ArrowRight className="h-4 w-4" />
                </div>
              </motion.article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
