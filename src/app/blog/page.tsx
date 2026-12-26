'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Calendar, ArrowRight, Sparkles } from 'lucide-react'

const posts = [
  {
    title: 'How to reconcile Stripe and PayPal in one dashboard',
    excerpt: 'A step-by-step guide to consolidating your payment processors and eliminating reconciliation headaches.',
    date: 'Dec 15, 2025',
    readTime: '5 min read',
    tag: 'Guides',
  },
  {
    title: 'The hidden costs of manual payment reconciliation',
    excerpt: 'Finance teams waste 15+ hours per month on manual reconciliation. Here\'s what that actually costs your business.',
    date: 'Dec 8, 2025',
    readTime: '4 min read',
    tag: 'Finance',
  },
  {
    title: 'SOC 2 compliance for payment reconciliation tools',
    excerpt: 'What SOC 2 means for your financial data and why it matters when choosing a reconciliation platform.',
    date: 'Nov 22, 2025',
    readTime: '6 min read',
    tag: 'Security',
  },
  {
    title: 'Reconcilr is now in public beta — here\'s what\'s new',
    excerpt: 'We added direct bank sync, improved matching accuracy to 99.2%, and launched our new API.',
    date: 'Nov 10, 2025',
    readTime: '3 min read',
    tag: 'Changelog',
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Header */}
      <section className="pt-24 sm:pt-32 pb-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-full text-sm text-emerald-700 dark:text-emerald-400 mb-6">
              <Sparkles size={14} />
              Blog & Updates
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-4 sm:mb-6 leading-[1.1]">
              The latest from <span className="text-gradient">Reconcilr</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Finance tips, product updates, and stories from the team building the future of payment reconciliation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Posts */}
      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {posts.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 group cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1 rounded-full">
                    {post.tag}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Calendar size={12} />
                    {post.date}
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  Read more <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
