'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { CheckCircle2, ArrowRight, Sparkles, Zap, Building2, HelpCircle } from 'lucide-react'
import { PageTransition } from '@/components/animations'

const plans = [
  {
    name: 'Starter',
    price: 19,
    period: '/month',
    description: 'For freelancers and solo operators getting started.',
    icon: Zap,
    features: [
      '1 payment processor',
      '500 transactions / month',
      'CSV bank import',
      'Basic matching',
      'Email support',
    ],
    cta: 'Start Free Trial',
    href: '/signup',
    featured: false,
  },
  {
    name: 'Pro',
    price: 49,
    period: '/month',
    description: 'For growing businesses with multiple payment streams.',
    icon: Sparkles,
    features: [
      '3 payment processors',
      '5,000 transactions / month',
      'Direct bank sync',
      'Advanced matching & rules',
      'Discrepancy alerts',
      'Priority support',
    ],
    cta: 'Start Free Trial',
    href: '/signup',
    featured: true,
  },
  {
    name: 'Business',
    price: 199,
    period: '/month',
    description: 'For teams that need full reconciliation power.',
    icon: Building2,
    features: [
      'Unlimited processors',
      'Unlimited transactions',
      'Multi-user access',
      'API access',
      'Custom integrations',
      'Dedicated support',
      'SLA guarantee',
    ],
    cta: 'Contact Sales',
    href: '#',
    featured: false,
  },
]

export default function PricingPage() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-white dark:bg-slate-900 hero-bg">
        {/* Header */}
        <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            >
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-sm font-medium mb-6">
                <Sparkles size={14} />
                Simple, transparent pricing
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                Choose your <span className="text-gradient">plan</span>
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Start reconciling in minutes. All plans include a 14-day free trial — no credit card required.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="grid md:grid-cols-3 gap-6 items-start"
            >
              {plans.map((plan, i) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                  whileHover={{ y: -4 }}
                  className={`relative rounded-3xl p-7 sm:p-8 transition-all duration-300 ${
                    plan.featured
                      ? 'bg-gradient-to-b from-emerald-600 to-teal-600 text-white shadow-2xl shadow-emerald-500/25 ring-1 ring-emerald-400/50'
                      : 'glass-card'
                  }`}
                >
                  {plan.featured && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-amber-500/30">
                      Most Popular
                    </div>
                  )}

                  <div className="flex items-center gap-3 mb-5">
                    <div className={`p-2.5 rounded-xl ${plan.featured ? 'bg-white/15' : 'bg-gradient-to-br from-emerald-500 to-teal-500'} shadow-lg`}>
                      <plan.icon className={plan.featured ? 'text-white' : 'text-white'} size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">{plan.name}</h3>
                      <p className={`text-sm ${plan.featured ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'}`}>
                        {plan.description}
                      </p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <span className="text-5xl font-bold">${plan.price}</span>
                    <span className={`text-lg ${plan.featured ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'}`}>
                      {plan.period}
                    </span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-300" />
                        <span className={`text-sm ${plan.featured ? 'text-emerald-50' : 'text-slate-600 dark:text-slate-300'}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={plan.href}
                    className={`block w-full py-3.5 rounded-2xl text-center font-semibold transition-all duration-200 ${
                      plan.featured
                        ? 'bg-white text-emerald-700 hover:bg-emerald-50 shadow-lg'
                        : 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white hover:shadow-lg hover:shadow-emerald-500/30'
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight size={16} className="inline ml-1.5" />
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            {/* FAQ */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-24 max-w-3xl mx-auto"
            >
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-10">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {[
                  {
                    q: 'Do I need a QuickBooks account?',
                    a: 'No. Reconcilr works independently of QuickBooks. You just need to connect your payment processors and bank account.',
                  },
                  {
                    q: 'Which payment processors are supported?',
                    a: 'We currently support Stripe, Square, and PayPal. More are being added regularly.',
                  },
                  {
                    q: 'Is my financial data secure?',
                    a: 'Absolutely. All data is encrypted at rest and in transit. We use bank-level security and never share your data.',
                  },
                  {
                    q: 'Can I cancel anytime?',
                    a: 'Yes. Cancel your subscription anytime from your account settings — no questions asked.',
                  },
                ].map((faq, i) => (
                  <div
                    key={i}
                    className="glass-card rounded-2xl p-6"
                  >
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                      <HelpCircle size={16} className="text-emerald-600" />
                      {faq.q}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>

              {/* Social Proof */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mt-12 max-w-2xl mx-auto rounded-3xl glass-card p-8 text-center"
              >
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-6">
                  Trusted by 1,200+ businesses
                </p>
                <div className="flex flex-wrap items-center justify-center gap-6 opacity-40 dark:opacity-60">
                  {['Stripe', 'Shopify', 'Notion', 'Linear'].map((brand) => (
                    <span key={brand} className="text-lg font-bold text-slate-900 dark:text-white">{brand}</span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}

