'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  CheckCircle2,
  Mail,
  Lock,
  ArrowRight,
  Globe,
  Loader2,
  AlertCircle,
  Eye,
  EyeOff,
} from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) router.push('/dashboard')
    })
  }, [router])

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (error) throw error
      router.push('/dashboard')
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  const handleOAuthLogin = async (provider: 'google') => {
    await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.15 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] as [number, number, number, number] } },
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] as [number, number, number, number] }}
        className="hidden lg:flex flex-1 flex-col justify-between emerald-gradient p-10 relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute bottom-32 right-20 w-96 h-96 rounded-full bg-teal-300/30 blur-3xl" />
        </div>

        <div className="relative">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-white/20 backdrop-blur-sm">
              <CheckCircle2 className="text-white" size={28} />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">Reconcilr</span>
          </Link>
        </div>

        <div className="relative space-y-6">
          <h2 className="text-3xl font-bold text-white leading-tight">
            Payment reconciliation, <br />
            finally effortless.
          </h2>
          <p className="text-emerald-100 text-lg max-w-md leading-relaxed">
            Connect your payment processors, import your bank data, and let our algorithm match transactions in seconds.
          </p>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 max-w-sm border border-white/20 shadow-xl shadow-black/10">
            <div className="flex items-center justify-between mb-3">
              <span className="text-emerald-100 text-sm font-medium">Recent Match</span>
              <CheckCircle2 className="text-emerald-300" size={18} />
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-white/10 rounded-xl p-3 border border-white/10">
                <div className="text-xs text-emerald-200 mb-1">Stripe</div>
                <div className="text-white font-semibold text-lg">$5,240.00</div>
              </div>
              <ArrowRight className="text-emerald-300" size={20} />
              <div className="flex-1 bg-white/10 rounded-xl p-3 border border-white/10">
                <div className="text-xs text-emerald-200 mb-1">Bank</div>
                <div className="text-white font-semibold text-lg">$5,240.00</div>
              </div>
            </div>
            <div className="mt-3 text-center">
              <span className="text-xs font-semibold text-emerald-300 bg-emerald-400/20 px-3 py-1 rounded-full">
                PERFECT MATCH
              </span>
            </div>
          </div>
        </div>

        <div className="relative text-emerald-200/70 text-sm">
          © 2026 Reconcilr. Trusted by 1,200+ businesses.
        </div>
      </motion.div>

      {/* Right Panel */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] as [number, number, number, number] }}
        className="flex-1 flex items-center justify-center p-6 sm:p-10 lg:p-16 hero-bg"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-sm"
        >
          <motion.div variants={itemVariants} className="lg:hidden flex items-center gap-2 mb-8">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500">
              <CheckCircle2 className="text-white" size={22} />
            </div>
            <span className="text-xl font-bold text-slate-900 dark:text-white">Reconcilr</span>
          </motion.div>

          <motion.div variants={itemVariants} className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              Welcome back
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              Sign in to your account to continue
            </p>
          </motion.div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 flex items-center gap-2 px-4 py-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm"
            >
              <AlertCircle size={18} />
              {error}
            </motion.div>
          )}

          <motion.form
            variants={containerVariants}
            onSubmit={handleEmailLogin}
            className="space-y-4"
          >
            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@company.com"
                  className="input-field pl-11"
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="input-field pl-11 pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-emerald-600 accent-emerald-600" />
                <span className="text-sm text-slate-600 dark:text-slate-400">Remember me</span>
              </label>
              <Link href="#" className="text-sm text-emerald-600 hover:text-emerald-700 font-medium">
                Forgot password?
              </Link>
            </motion.div>

            <motion.div variants={itemVariants}>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  'Sign In'
                )}
              </button>
            </motion.div>
          </motion.form>

          {/* Divider */}
          <motion.div variants={itemVariants} className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">or</span>
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
          </motion.div>

          {/* OAuth */}
          <motion.div variants={itemVariants} className="space-y-3">
            <button
              onClick={() => handleOAuthLogin('google')}
              className="btn-secondary w-full"
            >
              <Globe size={18} />
              Continue with Google
            </button>
          </motion.div>

          {/* Sign up link */}
          <motion.p variants={itemVariants} className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="text-emerald-600 hover:text-emerald-700 font-semibold transition-colors">
              Create one
            </Link>
          </motion.p>
        </motion.div>
      </motion.div>
    </div>
  )
}

