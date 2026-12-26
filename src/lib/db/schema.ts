export interface Reconciliation {
  id: string
  user_id: string
  name: string
  status: 'draft' | 'processing' | 'completed' | 'error'
  created_at: string
  updated_at: string
}

export interface Transaction {
  id: string
  reconciliation_id: string
  date: string
  processor: 'stripe' | 'square' | 'paypal' | 'other'
  processor_amount: number
  bank_amount: number | null
  status: 'matched' | 'unmatched' | 'partial'
  notes: string | null
  created_at: string
}

export interface ReconciliationWithTransactions extends Reconciliation {
  transactions: Transaction[]
}
