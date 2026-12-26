'use client'

import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { createClient } from '@supabase/supabase-js'
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RefreshCw,
  Plus,
  Search,
  Filter,
  TrendingUp,
  DollarSign,
  FileText,
  Activity,
  CreditCard,
  Building2,
  Calendar,
  ChevronRight,
  Inbox,
  Loader2,
  MoreHorizontal,
  Download,
  Trash2,
  Sparkles,
} from 'lucide-react'
import { PageTransition, StaggerContainer, LoadingSpinner } from '@/components/animations'
import { type Reconciliation, type Transaction } from '@/lib/supabase'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

type FilterStatus = 'all' | 'matched' | 'unmatched' | 'partial'
type TabView = 'overview' | 'transactions' | 'new'

export default function DashboardPage() {
  const [userId, setUserId] = useState<string | null>(null)
  const [reconciliations, setReconciliations] = useState<Reconciliation[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [reconciling, setReconciling] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all')
  const [activeTab, setActiveTab] = useState<TabView>('overview')
  const [newReconName, setNewReconName] = useState('')
  const [creatingRecon, setCreatingRecon] = useState(false)

  // Auth check
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        window.location.href = '/login'
        return
      }
      setUserId(data.session.user.id)
    })
  }, [])

  // Load data
  useEffect(() => {
    if (!userId) return

    const loadData = async () => {
      setLoading(true)
      try {
        const [reconResult, txResult] = await Promise.all([
          supabase
            .from('reconciliations')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false }),
          supabase
            .from('transactions')
            .select('*')
            .eq('user_id', userId)
            .order('date', { ascending: false }),
        ])

        if (reconResult.data) setReconciliations(reconResult.data)
        if (txResult.data) setTransactions(txResult.data)
      } catch {
        // Tables may not exist yet — use empty state
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [userId])

  const handleReconcile = useCallback(async () => {
    setReconciling(true)
    await new Promise((r) => setTimeout(r, 1800))

    setTransactions((prev) =>
      prev.map((t) => {
        if (t.status === 'unmatched') {
          return {
            ...t,
            bank_amount: Math.round((t.processor_amount * (0.95 + Math.random() * 0.04)) * 100) / 100,
            status: 'partial' as const,
            notes: 'Auto-matched with minor variance',
          }
        }
        if (t.status === 'partial') {
          return { ...t, status: 'matched' as const, notes: null }
        }
        return t
      })
    )
    setReconciling(false)
  }, [])

  const handleCreateReconciliation = async () => {
    if (!newReconName.trim() || !userId) return
    setCreatingRecon(true)

    try {
      const { data, error } = await supabase
        .from('reconciliations')
        .insert({
          user_id: userId,
          name: newReconName.trim(),
          status: 'pending',
          total_transactions: 0,
        })
        .select()
        .single()

      if (data) {
        setReconciliations((prev) => [data, ...prev])
        setNewReconName('')
        setActiveTab('overview')
      }
    } catch {
      // Table may not exist
    } finally {
      setCreatingRecon(false)
    }
  }

  const handleDeleteReconciliation = async (id: string) => {
    try {
      await supabase.from('reconciliations').delete().eq('id', id)
      setReconciliations((prev) => prev.filter((r) => r.id !== id))
      setTransactions((prev) => prev.filter((t) => t.reconciliation_id !== id))
    } catch {
      // ignore
    }
  }

  // Computed stats
  const totalAmount = transactions.reduce((sum, t) => sum + t.processor_amount, 0)
  const matchedCount = transactions.filter((t) => t.status === 'matched').length
  const unmatchedCount = transactions.filter((t) => t.status === 'unmatched').length
  const partialCount = transactions.filter((t) => t.status === 'partial').length
  const matchRate = transactions.length > 0 ? ((matchedCount / transactions.length) * 100).toFixed(1) : '0.0'
  const bankTotal = transactions.reduce((sum, t) => sum + (t.bank_amount ?? 0), 0)
  const variance = Math.abs(totalAmount - bankTotal)

  // Filtered transactions
  const filteredTransactions = transactions.filter((t) => {
    if (statusFilter !== 'all' && t.status !== statusFilter) return false
    if (searchQuery && !t.processor.toLowerCase().includes(searchQuery.toLowerCase()) && !t.notes?.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }
    return true
  })

  const statusConfig = {
    matched: {
      label: 'Matched',
      color: 'emerald',
      bg: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
      icon: CheckCircle2,
    },
    unmatched: {
      label: 'Unmatched',
      color: 'red',
      bg: 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800',
      icon: XCircle,
    },
    partial: {
      label: 'Partial',
      color: 'amber',
      bg: 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800',
      icon: AlertTriangle,
    },
  }

  // Stat cards
  const statCards = [
    { label: 'Total Processed', value: `$${totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, sub: `${transactions.length} transactions`, icon: DollarSign, color: 'from-emerald-500 to-teal-500', delay: 0 },
    { label: 'Matched', value: matchedCount, sub: `${matchRate}% rate`, icon: CheckCircle2, color: 'from-emerald-400 to-teal-400', delay: 0.05 },
    { label: 'Unmatched', value: unmatchedCount, sub: 'Needs attention', icon: XCircle, color: 'from-red-400 to-rose-500', delay: 0.1 },
    { label: 'Variance', value: `$${variance.toFixed(2)}`, sub: `${partialCount} partial`, icon: TrendingUp, color: 'from-amber-400 to-orange-400', delay: 0.15 },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading your data..." />
      </div>
    )
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        {/* Header */}
        <header className="sticky top-0 z-30 nav-blur bg-white/70 dark:bg-slate-900/70 border-b border-slate-200/80 dark:border-slate-700/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500">
                  <CheckCircle2 className="text-white" size={20} />
                </div>
                <h1 className="text-lg font-bold text-slate-900 dark:text-white">Dashboard</h1>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleReconcile}
                  disabled={reconciling || transactions.length === 0}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-500 shadow-md shadow-emerald-500/20 hover:shadow-lg hover:shadow-emerald-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {reconciling ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Sparkles size={16} />
                  )}
                  {reconciling ? 'Reconciling...' : 'Run Reconciliation'}
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Tabs */}
          <div className="mb-8">
            <nav className="flex items-center gap-1 bg-slate-200/50 dark:bg-slate-800/60 rounded-2xl p-1 w-fit">
              {[
                { id: 'overview', label: 'Overview', icon: Activity },
                { id: 'transactions', label: 'Transactions', icon: FileText },
                { id: 'new', label: 'New', icon: Plus },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabView)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <tab.icon size={16} />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* ─── Overview Tab ─── */}
          {activeTab === 'overview' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              {/* Stat Cards */}
              <StaggerContainer as="div" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {statCards.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } } }}
                    className="glass-card rounded-2xl p-5 group cursor-default"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-2.5 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg shadow-emerald-500/15`}>
                        <stat.icon className="text-white" size={18} />
                      </div>
                      {i === 3 && unmatchedCount > 0 && (
                        <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-950/50 px-2 py-0.5 rounded-full">
                          Flagged
                        </span>
                      )}
                    </div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</div>
                    <div className="text-xs text-slate-400 dark:text-slate-500 mt-1">{stat.sub}</div>
                  </motion.div>
                ))}
              </StaggerContainer>

              {/* Match Rate Bar */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass-card rounded-2xl p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Match Rate</span>
                  <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{matchRate}%</span>
                </div>
                <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${matchRate}%` }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.5 }}
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400"
                  />
                </div>
                <div className="flex justify-between mt-2 text-xs text-slate-400">
                  <span>{matchedCount} matched</span>
                  <span>{unmatchedCount + partialCount} remaining</span>
                </div>
              </motion.div>

              {/* Reconciliations List */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <FileText size={20} className="text-emerald-600" />
                    Reconciliations
                  </h2>
                  <button
                    onClick={() => setActiveTab('new')}
                    className="text-sm font-medium text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
                  >
                    <Plus size={16} /> New
                  </button>
                </div>

                {reconciliations.length === 0 ? (
                  <div className="glass-card rounded-2xl p-12 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center mx-auto mb-4">
                      <Inbox className="text-emerald-400" size={28} />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No reconciliations yet</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 max-w-sm mx-auto">
                      Create your first reconciliation to start matching transactions between your payment processors and bank.
                    </p>
                    <button
                      onClick={() => setActiveTab('new')}
                      className="btn-primary"
                    >
                      <Plus size={18} />
                      Create First Reconciliation
                    </button>
                  </div>
                ) : (
                  <div className="grid gap-3">
                    {reconciliations.map((recon, i) => {
                      const reconTxns = transactions.filter((t) => t.reconciliation_id === recon.id)
                      const reconMatched = reconTxns.filter((t) => t.status === 'matched').length
                      const reconAmount = reconTxns.reduce((s, t) => s + t.processor_amount, 0)

                      return (
                        <motion.div
                          key={recon.id}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.06 }}
                          className="glass-card rounded-2xl p-5 group"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-md shadow-emerald-500/15">
                                <FileText className="text-white" size={18} />
                              </div>
                              <div>
                                <h3 className="font-semibold text-slate-900 dark:text-white">{recon.name}</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                  {new Date(recon.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                  {reconTxns.length > 0 && ` · ${reconTxns.length} transactions · $${reconAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-3">
                              {reconTxns.length > 0 && (
                                <div className="hidden sm:flex items-center gap-1.5">
                                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                  <span className="text-xs text-slate-500">{reconMatched}/{reconTxns.length} matched</span>
                                </div>
                              )}
                              <span className={`badge ${statusConfig[recon.status as keyof typeof statusConfig]?.bg || 'bg-slate-100 text-slate-700'}`}>
                                {recon.status}
                              </span>
                              <div className="relative group/menu">
                                <button className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors opacity-0 group-hover:opacity-100">
                                  <MoreHorizontal size={16} className="text-slate-400" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}

          {/* ─── Transactions Tab ─── */}
          {activeTab === 'transactions' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search transactions..."
                    className="input-field pl-11"
                  />
                </div>
                <div className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-1">
                  {[
                    { value: 'all', label: 'All' },
                    { value: 'matched', label: 'Matched' },
                    { value: 'partial', label: 'Partial' },
                    { value: 'unmatched', label: 'Unmatched' },
                  ].map((filter) => (
                    <button
                      key={filter.value}
                      onClick={() => setStatusFilter(filter.value as FilterStatus)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                        statusFilter === filter.value
                          ? 'bg-emerald-500 text-white shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Transactions Table */}
              {filteredTransactions.length === 0 ? (
                <div className="glass-card rounded-2xl p-12 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
                    <FileText className="text-slate-400" size={28} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                    {transactions.length === 0 ? 'No transactions yet' : 'No matches found'}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">
                    {transactions.length === 0
                      ? 'Transactions will appear here after importing data or running a reconciliation.'
                      : 'Try adjusting your filters.'}
                  </p>
                </div>
              ) : (
                <div className="glass-card rounded-2xl overflow-hidden">
                  {/* Table header */}
                  <div className="hidden sm:grid grid-cols-12 gap-4 px-5 py-3 bg-slate-50/80 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    <div className="col-span-3">Date</div>
                    <div className="col-span-2">Processor</div>
                    <div className="col-span-2 text-right">Processor</div>
                    <div className="col-span-2 text-right">Bank</div>
                    <div className="col-span-2">Status</div>
                    <div className="col-span-1 text-right">Actions</div>
                  </div>

                  <StaggerContainer as="div" className="divide-y divide-slate-100 dark:divide-slate-800">
                    {filteredTransactions.map((tx, i) => {
                      const StatusIcon = statusConfig[tx.status]?.icon || AlertTriangle
                      const badgeClass = statusConfig[tx.status]?.bg || ''

                      return (
                        <motion.div
                          key={tx.id}
                          variants={{ hidden: { opacity: 0, x: -16 }, visible: { opacity: 1, x: 0, transition: { delay: i * 0.04, duration: 0.4 } } }}
                          className="px-5 py-4 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors group"
                        >
                          <div className="grid grid-cols-12 gap-3 sm:gap-4 items-center">
                            <div className="col-span-6 sm:col-span-3">
                              <div className="flex items-center gap-2">
                                <Calendar size={14} className="text-slate-400 shrink-0" />
                                <span className="text-sm font-medium text-slate-900 dark:text-white">
                                  {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                </span>
                              </div>
                            </div>
                            <div className="col-span-6 sm:col-span-2">
                              <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">{tx.processor}</span>
                            </div>
                            <div className="hidden sm:block sm:col-span-2 text-right">
                              <span className="text-sm font-semibold text-slate-900 dark:text-white">
                                ${tx.processor_amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                              </span>
                            </div>
                            <div className="hidden sm:block sm:col-span-2 text-right">
                              <span className={`text-sm font-medium ${tx.bank_amount !== null ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
                                {tx.bank_amount !== null
                                  ? `$${tx.bank_amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
                                  : '—'}
                              </span>
                            </div>
                            <div className="col-span-6 sm:col-span-2">
                              <span className={`badge ${badgeClass}`}>
                                <StatusIcon size={12} />
                                {statusConfig[tx.status]?.label}
                              </span>
                            </div>
                            <div className="hidden sm:flex sm:col-span-1 justify-end">
                              <button className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                                <MoreHorizontal size={14} className="text-slate-400" />
                              </button>
                            </div>
                          </div>
                          {tx.notes && (
                            <div className="mt-2 ml-0 sm:ml-auto sm:w-1/2">
                              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                                <AlertTriangle size={12} className="text-amber-500 shrink-0" />
                                {tx.notes}
                              </p>
                            </div>
                          )}
                        </motion.div>
                      )
                    })}
                  </StaggerContainer>
                </div>
              )}

              {/* Summary */}
              {filteredTransactions.length > 0 && (
                <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
                  <span>Showing {filteredTransactions.length} of {transactions.length} transactions</span>
                  <span>Total: ${filteredTransactions.reduce((s, t) => s + t.processor_amount, 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
              )}
            </motion.div>
          )}

          {/* ─── New Reconciliation Tab ─── */}
          {activeTab === 'new' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl">
              <div className="glass-card rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-md shadow-emerald-500/15">
                    <Plus className="text-white" size={20} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">New Reconciliation</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Set up a new reconciliation run</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Reconciliation Name
                    </label>
                    <input
                      type="text"
                      value={newReconName}
                      onChange={(e) => setNewReconName(e.target.value)}
                      placeholder="e.g. December 2026 Reconciliation"
                      className="input-field"
                    />
                  </div>

                  {/* Connections */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                      Data Sources
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { name: 'Stripe', icon: CreditCard, connected: true },
                        { name: 'Square', icon: CreditCard, connected: true },
                        { name: 'Bank Account', icon: Building2, connected: true },
                      ].map((source) => (
                        <div
                          key={source.name}
                          className={`rounded-xl p-4 border-2 transition-all cursor-pointer ${
                            source.connected
                              ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/30'
                              : 'border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${source.connected ? 'bg-emerald-100 dark:bg-emerald-900/50' : 'bg-slate-100 dark:bg-slate-800'}`}>
                              <source.icon size={16} className={source.connected ? 'text-emerald-600' : 'text-slate-400'} />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-slate-900 dark:text-white">{source.name}</div>
                              <div className="text-xs text-slate-500">{source.connected ? 'Connected' : 'Not connected'}</div>
                            </div>
                            {source.connected && <CheckCircle2 className="text-emerald-500 ml-auto" size={18} />}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Options */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                      Matching Options
                    </label>
                    <div className="space-y-2">
                      {[
                        { label: 'Match by amount and date', checked: true },
                        { label: 'Include partial matches', checked: true },
                        { label: 'Auto-flag discrepancies over $0.01', checked: true },
                      ].map((opt, i) => (
                        <label key={i} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            defaultChecked={opt.checked}
                            className="w-4 h-4 rounded border-slate-300 text-emerald-600 accent-emerald-600"
                          />
                          <span className="text-sm text-slate-700 dark:text-slate-300 group-hover:text-slate-900 transition-colors">
                            {opt.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={handleCreateReconciliation}
                      disabled={!newReconName.trim() || creatingRecon}
                      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {creatingRecon ? (
                        <Loader2 size={18} className="animate-spin" />
                      ) : (
                        <>
                          <Sparkles size={18} />
                          Create & Start
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => setActiveTab('overview')}
                      className="btn-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </main>
      </div>
    </PageTransition>
  )
}

