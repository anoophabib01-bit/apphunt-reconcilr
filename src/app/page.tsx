'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import {
  CheckCircle2,
  ArrowRight,
  CreditCard,
  Building2,
  Sparkles,
  Shield,
  Zap,
  TrendingUp,
  ChevronRight,
  Menu,
  X,
  Play,
  Star,
} from 'lucide-react'

const features = [
  {
    icon: Sparkles,
    title: 'Auto-Matching',
    description: 'Our algorithm automatically matches deposits to payouts with configurable tolerance levels, flagging discrepancies for review.',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Zap,
    title: 'Real-Time Sync',
    description: 'Connect Stripe, Square, and PayPal for live data. Bank sync via direct integration or CSV import.',
    color: 'from-teal-500 to-cyan-500',
  },
  {
    icon: TrendingUp,
    title: 'Smart Analytics',
    description: 'Track match rates, identify trends, and understand where your discrepancies are coming from over time.',
    color: 'from-emerald-400 to-emerald-600',
  },
  {
    icon: Shield,
    title: 'Bank-Level Security',
    description: 'SOC 2 compliant. Data encrypted at rest and in transit. We never store raw bank credentials.',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: CreditCard,
    title: 'Multi-Processor',
    description: 'Connect multiple Stripe accounts, Square, PayPal, and bank accounts in one unified dashboard.',
    color: 'from-violet-500 to-purple-500',
  },
  {
    icon: Building2,
    title: 'No QuickBooks Needed',
    description: 'Run complete reconciliations without any accounting software. Export to CSV or connect directly to QuickBooks.',
    color: 'from-blue-500 to-indigo-500',
  },
]

const steps = [
  {
    num: '01',
    title: 'Connect your processors',
    description: 'Link Stripe, Square, and PayPal accounts in one click. We use OAuth — no credentials stored.',
    icon: CreditCard,
  },
  {
    num: '02',
    title: 'Import bank data',
    description: 'Sync your bank account or upload a CSV. We support all major banks and formats.',
    icon: Building2,
  },
  {
    num: '03',
    title: 'Review & reconcile',
    description: 'Our algorithm matches transactions, flags mismatches, and generates a full reconciliation report.',
    icon: CheckCircle2,
  },
]

const testimonials = [
  {
    quote: 'Reconcilr cut our monthly reconciliation from 8 hours to 20 minutes. It\'s genuinely impressive.',
    author: 'Sarah Chen',
    role: 'CFO, Acme Inc',
    stars: 5,
  },
  {
    quote: 'Finally, a tool that does what QuickBooks can\'t — reconcile across multiple payment processors with ease.',
    author: 'Marcus Johnson',
    role: 'Founder, Bloom Studio',
    stars: 5,
  },
  {
    quote: 'The auto-matching accuracy is remarkable. We went from 78% to 99% match rate in the first month.',
    author: 'Priya Patel',
    role: 'Controller, NovaTech',
    stars: 5,
  },
]

function RevealSection({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      >
        {children}
      </motion.div>
    </div>
  )
}

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 nav-blur bg-white/70 dark:bg-slate-900/70 border-b border-slate-200/60 dark:border-slate-700/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-md shadow-emerald-500/25">
                <CheckCircle2 className="text-white" size={22} />
              </div>
              <span className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                Reconcil<span className="text-gradient">r</span>
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              <a href="#features" className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-all">Features</a>
              <a href="#how-it-works" className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-all">How it Works</a>
              <Link href="/pricing" className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-all">Pricing</Link>
            </div>

            <div className="hidden md:flex items-center gap-3">
              <Link href="/login" className="px-4 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">Sign In</Link>
              <Link href="/signup" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-emerald-600 to-teal-500 shadow-sm shadow-emerald-500/25 hover:shadow-md hover:shadow-emerald-500/30 transition-all">
                Get Started <ChevronRight size={16} />
              </Link>
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="md:hidden overflow-hidden border-t border-slate-200 dark:border-slate-700"
          >
            <div className="px-4 py-4 space-y-1 bg-white/90 dark:bg-slate-900/90 nav-blur">
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100">Features</a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100">How it Works</a>
              <Link href="/pricing" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100">Pricing</Link>
              <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-2">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-sm font-medium text-center border border-slate-200">Sign In</Link>
                <Link href="/signup" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-sm font-medium text-center text-white bg-gradient-to-r from-emerald-600 to-teal-500">Get Started</Link>
              </div>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 hero-bg" />
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-emerald-200/20 dark:bg-emerald-500/10 blur-3xl" />
        <div className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full bg-teal-200/15 dark:bg-teal-500/10 blur-3xl" />

        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-sm font-medium mb-8">
              <Sparkles size={14} />
              Now in public beta
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-6 leading-[1.1] tracking-tight"
          >
            Payment reconciliation,
            <br />
            <span className="text-gradient">finally effortless</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Connect your payment processors, import your bank data, and let our algorithm
            match transactions automatically. No QuickBooks required.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/signup"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-500 shadow-xl shadow-emerald-500/25 hover:shadow-2xl hover:shadow-emerald-500/30 transition-all"
            >
              Start Free Trial
              <ArrowRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <button className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
              <Play size={18} className="text-emerald-600" />
              Watch Demo
            </button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-sm text-slate-500 dark:text-slate-400"
          >
            Free 14-day trial · No credit card required · Setup in 2 minutes
          </motion.p>

          {/* Hero demo */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="mt-16 max-w-3xl mx-auto"
          >
            <div className="bg-slate-900 dark:bg-slate-950 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-slate-900/20 border border-slate-700/50">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="bg-slate-800/80 rounded-2xl p-6 border border-slate-700/50">
                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                  <div className="flex-1 w-full bg-slate-700/50 rounded-xl p-4 border border-slate-600/50">
                    <div className="flex items-center gap-2 mb-2">
                      <CreditCard size={16} className="text-indigo-400" />
                      <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Stripe Payout</span>
                    </div>
                    <div className="text-2xl font-bold text-white">$5,240.00</div>
                    <div className="text-xs text-slate-500 mt-1">Dec 24, 2026</div>
                  </div>

                  <motion.div
                    animate={{ x: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-emerald-400"
                  >
                    <ArrowRight size={28} />
                  </motion.div>

                  <div className="flex-1 w-full bg-slate-700/50 rounded-xl p-4 border border-slate-600/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Building2 size={16} className="text-emerald-400" />
                      <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Bank Deposit</span>
                    </div>
                    <div className="text-2xl font-bold text-white">$5,240.00</div>
                    <div className="text-xs text-slate-500 mt-1">Dec 24, 2026</div>
                  </div>
                </div>

                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.5, delay: 1.5 }}
                  className="mt-6 pt-5 border-t border-slate-700/50 flex items-center justify-center gap-2"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 1.8 }}
                  >
                    <CheckCircle2 className="text-emerald-400" size={24} />
                  </motion.div>
                  <span className="text-emerald-400 font-bold text-sm uppercase tracking-wider">Perfect Match</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-slate-500 dark:text-slate-400 mb-8 uppercase tracking-wider font-medium">
            Trusted by finance teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 opacity-40 dark:opacity-60">
            {['Stripe', 'Shopify', 'Notion', 'Linear', 'Vercel', 'Figma'].map((brand, i) => (
              <motion.span
                key={brand}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
              >
                {brand}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <RevealSection className="text-center mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
              Features
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Everything you need to reconcile
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              From auto-matching to discrepancy alerts, Reconcilr handles the entire reconciliation workflow.
            </p>
          </RevealSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <RevealSection key={feature.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="glass-card rounded-2xl p-6 h-full"
                >
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${feature.color} shadow-lg shadow-emerald-500/10 w-fit mb-5`}>
                    <feature.icon className="text-white" size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{feature.description}</p>
                </motion.div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <RevealSection className="text-center mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
              How it Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Three steps to reconciliation
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
              Set up your first reconciliation in under 5 minutes.
            </p>
          </RevealSection>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <RevealSection key={step.num} delay={i * 0.15}>
                <div className="relative">
                  <div className="text-7xl font-black text-emerald-100 dark:text-emerald-900/50 absolute -top-3 -left-2 select-none">
                    {step.num}
                  </div>
                  <div className="relative pt-10">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/15 w-fit mb-5">
                      <step.icon className="text-white" size={22} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{step.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <RevealSection>
            <div className="glass-card rounded-3xl p-10 sm:p-14">
              <div className="grid sm:grid-cols-3 gap-8 text-center">
                {[
                  { value: '1,200+', label: 'Businesses' },
                  { value: '$2.4B', label: 'Reconciled' },
                  { value: '99.2%', label: 'Match Rate' },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                  >
                    <div className="text-4xl sm:text-5xl font-bold text-gradient mb-2">{stat.value}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider font-medium">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <RevealSection className="text-center mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Loved by finance teams
            </h2>
          </RevealSection>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <RevealSection key={t.author} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-6 h-full flex flex-col">
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.stars }).map((_, j) => (
                      <Star key={j} size={16} className="text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed flex-1 mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">{t.author}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-500 rounded-3xl p-10 sm:p-16 relative overflow-hidden shadow-2xl shadow-emerald-500/20">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white blur-3xl" />
                <div className="absolute -bottom-20 -left-20 w-48 h-48 rounded-full bg-teal-200 blur-3xl" />
              </div>
              <div className="relative">
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Ready to stop manual reconciliation?
                </h2>
                <p className="text-emerald-100 text-lg mb-8 max-w-lg mx-auto">
                  Join 1,200+ businesses that have automated their payment reconciliation.
                </p>
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-base font-semibold text-emerald-700 bg-white hover:bg-emerald-50 transition-all shadow-lg hover:shadow-xl"
                >
                  Start Free Trial
                  <ArrowRight size={18} />
                </Link>
                <p className="mt-4 text-sm text-emerald-200/80">14-day free trial · No credit card required</p>
              </div>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500">
              <CheckCircle2 className="text-white" size={18} />
            </div>
            <span className="text-lg font-bold text-slate-900 dark:text-white">
              Reconcil<span className="text-gradient">r</span>
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © 2026 Reconcilr. Built for SMBs who hate manual reconciliation.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-sm text-slate-500 hover:text-emerald-600 transition-colors">Privacy</Link>
            <Link href="/terms" className="text-sm text-slate-500 hover:text-emerald-600 transition-colors">Terms</Link>
            <Link href="/pricing" className="text-sm text-slate-500 hover:text-emerald-600 transition-colors">Pricing</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

