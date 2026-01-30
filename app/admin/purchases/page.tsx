'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  CheckCircleIcon, 
  XCircleIcon,
  ClockIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'
import toast from 'react-hot-toast'

interface Purchase {
  id: string
  user: { name: string; email: string }
  planName: string
  investmentAmount: number
  profitAmount: number
  pointsAmount: number
  roi: number
  paymentMethod: string
  transactionId: string
  paymentProof: string
  status: string
  adminNote: string
  createdAt: string
  approvedAt?: string
  rejectedAt?: string
}

export default function AdminPurchases() {
  const router = useRouter()
  const [purchases, setPurchases] = useState<Purchase[]>([])
  const [summary, setSummary] = useState({ pending: 0, approved: 0, rejected: 0, totalAmount: 0 })
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [selectedPurchase, setSelectedPurchase] = useState<Purchase | null>(null)
  const [actionNote, setActionNote] = useState('')
  const [actionLoading, setActionLoading] = useState(false)

  useEffect(() => {
    checkAuth()
    fetchPurchases()
    // Auto-refresh every 10 seconds
    const interval = setInterval(fetchPurchases, 10000)
    return () => clearInterval(interval)
  }, [])

  const checkAuth = () => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      router.push('/admin/login')
      return
    }
    const user = JSON.parse(userData)
    if (user.role !== 'admin') {
      router.push('/auth/login')
    }
  }

  const fetchPurchases = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/admin/purchases', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (!response.ok) throw new Error('Failed to fetch')

      const data = await response.json()
      setPurchases(data.purchases)
      setSummary(data.summary)
    } catch (error) {
      console.error('Fetch error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = async (purchaseId: string) => {
    setActionLoading(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/admin/purchases/approve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ purchaseId, adminNote: actionNote })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.error)

      toast.success('Purchase approved and mining started!')
      setSelectedPurchase(null)
      setActionNote('')
      fetchPurchases()
    } catch (error: any) {
      toast.error(error.message || 'Approval failed')
    } finally {
      setActionLoading(false)
    }
  }

  const handleReject = async (purchaseId: string) => {
    setActionLoading(true)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/admin/purchases/reject', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ purchaseId, adminNote: actionNote || 'Payment verification failed' })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.error)

      toast.success('Purchase rejected')
      setSelectedPurchase(null)
      setActionNote('')
      fetchPurchases()
    } catch (error: any) {
      toast.error(error.message || 'Rejection failed')
    } finally {
      setActionLoading(false)
    }
  }

  const filteredPurchases = purchases.filter(p => {
    if (filter === 'all') return true
    return p.status === filter
  })

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800'
    }
    return badges[status as keyof typeof badges] || 'bg-gray-100 text-gray-800'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 shadow-lg border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/admin/dashboard" className="inline-flex items-center text-gray-400 hover:text-white mb-4">
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-white">Purchase Requests</h1>
          <p className="text-gray-400 mt-1">Review and approve user purchase requests</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-2 sm:gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-yellow-600 rounded-lg sm:rounded-xl p-2 sm:p-6 text-white"
          >
            <ClockIcon className="h-4 w-4 sm:h-8 sm:w-8 mb-1 sm:mb-2 mx-auto sm:mx-0" />
            <div className="text-lg sm:text-3xl font-bold text-center sm:text-left">{summary.pending}</div>
            <div className="text-yellow-100 text-xs sm:text-base text-center sm:text-left">Pending</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-green-600 rounded-lg sm:rounded-xl p-2 sm:p-6 text-white"
          >
            <CheckCircleIcon className="h-4 w-4 sm:h-8 sm:w-8 mb-1 sm:mb-2 mx-auto sm:mx-0" />
            <div className="text-lg sm:text-3xl font-bold text-center sm:text-left">{summary.approved}</div>
            <div className="text-green-100 text-xs sm:text-base text-center sm:text-left">Approved</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-red-600 rounded-lg sm:rounded-xl p-2 sm:p-6 text-white"
          >
            <XCircleIcon className="h-4 w-4 sm:h-8 sm:w-8 mb-1 sm:mb-2 mx-auto sm:mx-0" />
            <div className="text-lg sm:text-3xl font-bold text-center sm:text-left">{summary.rejected}</div>
            <div className="text-red-100 text-xs sm:text-base text-center sm:text-left">Rejected</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-blue-600 rounded-lg sm:rounded-xl p-2 sm:p-6 text-white"
          >
            <div className="text-xs sm:text-sm mb-1 sm:mb-2 text-center sm:text-left">Total</div>
            <div className="text-lg sm:text-3xl font-bold text-center sm:text-left">${summary.totalAmount}</div>
          </motion.div>
        </div>

        {/* Filter Tabs */}
        <div className="bg-gray-800 rounded-lg p-2 mb-6 flex gap-2">
          {['all', 'pending', 'approved', 'rejected'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg font-medium capitalize transition-colors ${
                filter === f
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Purchases List */}
        <div className="space-y-4">
          {filteredPurchases.map((purchase, index) => (
            <motion.div
              key={purchase.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-gray-800 rounded-xl p-6 border border-gray-700"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{purchase.planName}</h3>
                  <p className="text-gray-400">{purchase.user.name} ({purchase.user.email})</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(purchase.status)}`}>
                  {purchase.status}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-gray-400 text-sm">Investment</p>
                  <p className="text-white font-bold">${purchase.investmentAmount}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Profit</p>
                  <p className="text-green-400 font-bold">${purchase.profitAmount}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Points</p>
                  <p className="text-yellow-400 font-bold">{purchase.pointsAmount}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-gray-400 text-sm">Payment Method</p>
                  <p className="text-white capitalize">{purchase.paymentMethod.replace('_', ' ')}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Transaction ID</p>
                  <p className="text-white font-mono">{purchase.transactionId}</p>
                </div>
              </div>

              {purchase.paymentProof && (
                <div className="mb-4">
                  <p className="text-gray-400 text-sm mb-1">Payment Proof</p>
                  <p className="text-white text-sm bg-gray-700 p-2 rounded">{purchase.paymentProof}</p>
                </div>
              )}

              <div className="text-gray-400 text-sm mb-4">
                Submitted: {new Date(purchase.createdAt).toLocaleString()}
              </div>

              {purchase.status === 'pending' && (
                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedPurchase(purchase)}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium transition-colors"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => {
                      setSelectedPurchase(purchase)
                      setActionNote('Payment verification failed')
                    }}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-medium transition-colors"
                  >
                    Reject
                  </button>
                </div>
              )}

              {purchase.adminNote && (
                <div className="mt-4 bg-gray-700 p-3 rounded-lg">
                  <p className="text-gray-400 text-sm">Admin Note:</p>
                  <p className="text-white">{purchase.adminNote}</p>
                </div>
              )}
            </motion.div>
          ))}

          {filteredPurchases.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No {filter !== 'all' ? filter : ''} purchases found</p>
            </div>
          )}
        </div>
      </div>

      {/* Action Modal */}
      {selectedPurchase && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gray-800 rounded-xl p-6 max-w-md w-full"
          >
            <h3 className="text-xl font-bold text-white mb-4">
              {actionNote.includes('failed') ? 'Reject' : 'Approve'} Purchase
            </h3>
            <p className="text-gray-300 mb-4">
              {selectedPurchase.user.name} - ${selectedPurchase.investmentAmount}
            </p>
            <textarea
              value={actionNote}
              onChange={(e) => setActionNote(e.target.value)}
              placeholder="Add a note (optional)"
              className="w-full bg-gray-700 text-white p-3 rounded-lg mb-4"
              rows={3}
            />
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setSelectedPurchase(null)
                  setActionNote('')
                }}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-lg"
                disabled={actionLoading}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (actionNote.includes('failed')) {
                    handleReject(selectedPurchase.id)
                  } else {
                    handleApprove(selectedPurchase.id)
                  }
                }}
                className={`flex-1 ${
                  actionNote.includes('failed')
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-green-600 hover:bg-green-700'
                } text-white py-2 rounded-lg`}
                disabled={actionLoading}
              >
                {actionLoading ? 'Processing...' : 'Confirm'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
