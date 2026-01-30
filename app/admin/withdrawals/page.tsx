'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  ArrowRightOnRectangleIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  BanknotesIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'
import toast from 'react-hot-toast'

interface Withdrawal {
  id: string
  userName: string
  userEmail: string
  amount: number
  amountPKR: number
  accountTitle: string
  accountNumber: string
  bankName: string
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
  processedAt?: string
  adminNote?: string
}

export default function AdminWithdrawals() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([])
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all')
  const [processing, setProcessing] = useState<string | null>(null)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      router.push('/admin/login')
      return
    }

    const parsedUser = JSON.parse(userData)
    if (parsedUser.role !== 'admin') {
      router.push('/auth/login')
      return
    }

    setUser(parsedUser)
    setLoading(false)
    fetchWithdrawals()
  }, [router])

  const fetchWithdrawals = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/admin/withdrawals', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setWithdrawals(data.withdrawals)
      } else {
        toast.error('Failed to fetch withdrawals')
      }
    } catch (error) {
      console.error('Fetch error:', error)
      toast.error('Error loading withdrawals')
    }
  }

  const handleApprove = async (withdrawalId: string) => {
    if (!confirm('Are you sure you want to approve this withdrawal?')) return

    setProcessing(withdrawalId)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/admin/withdrawals/approve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ withdrawalId })
      })

      if (response.ok) {
        toast.success('Withdrawal approved successfully')
        fetchWithdrawals()
      } else {
        const data = await response.json()
        toast.error(data.error || 'Failed to approve withdrawal')
      }
    } catch (error) {
      console.error('Approve error:', error)
      toast.error('Error approving withdrawal')
    } finally {
      setProcessing(null)
    }
  }

  const handleReject = async (withdrawalId: string) => {
    const reason = prompt('Enter rejection reason:')
    if (!reason) return

    setProcessing(withdrawalId)
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/admin/withdrawals/reject', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ withdrawalId, reason })
      })

      if (response.ok) {
        toast.success('Withdrawal rejected')
        fetchWithdrawals()
      } else {
        const data = await response.json()
        toast.error(data.error || 'Failed to reject withdrawal')
      }
    } catch (error) {
      console.error('Reject error:', error)
      toast.error('Error rejecting withdrawal')
    } finally {
      setProcessing(null)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/admin/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  const filteredWithdrawals = withdrawals.filter(w => 
    filter === 'all' ? true : w.status === filter
  )

  const stats = {
    total: withdrawals.length,
    pending: withdrawals.filter(w => w.status === 'pending').length,
    approved: withdrawals.filter(w => w.status === 'approved').length,
    rejected: withdrawals.filter(w => w.status === 'rejected').length,
    totalAmount: withdrawals
      .filter(w => w.status === 'approved')
      .reduce((sum, w) => sum + w.amount, 0)
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 shadow-lg border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/admin/dashboard" className="inline-flex items-center text-gray-400 hover:text-white mb-4">
            <ArrowRightOnRectangleIcon className="h-5 w-5 mr-2 rotate-180" />
            Back to Dashboard
          </Link>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-white">Withdrawal Management</h1>
              <p className="text-xs sm:text-sm text-gray-400">Review and process withdrawal requests</p>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4 w-full sm:w-auto overflow-x-auto">
              <Link href="/admin/purchases" className="text-gray-300 hover:text-white px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap">
                Purchases
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1 sm:space-x-2 bg-red-600 hover:bg-red-700 text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
              >
                <ArrowRightOnRectangleIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800 rounded-lg p-3 sm:p-4 border border-gray-700"
          >
            <p className="text-xs sm:text-sm text-gray-400">Total Requests</p>
            <p className="text-xl sm:text-2xl font-bold text-white">{stats.total}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-yellow-900 rounded-lg p-3 sm:p-4 border border-yellow-700"
          >
            <p className="text-xs sm:text-sm text-yellow-300">Pending</p>
            <p className="text-xl sm:text-2xl font-bold text-yellow-100">{stats.pending}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-green-900 rounded-lg p-3 sm:p-4 border border-green-700"
          >
            <p className="text-xs sm:text-sm text-green-300">Approved</p>
            <p className="text-xl sm:text-2xl font-bold text-green-100">{stats.approved}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-red-900 rounded-lg p-3 sm:p-4 border border-red-700"
          >
            <p className="text-xs sm:text-sm text-red-300">Rejected</p>
            <p className="text-xl sm:text-2xl font-bold text-red-100">{stats.rejected}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-blue-900 rounded-lg p-3 sm:p-4 border border-blue-700 col-span-2 sm:col-span-1"
          >
            <p className="text-xs sm:text-sm text-blue-300">Total Paid</p>
            <p className="text-xl sm:text-2xl font-bold text-blue-100">${stats.totalAmount.toFixed(2)}</p>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="bg-gray-800 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6 border border-gray-700 overflow-x-auto">
          <div className="flex space-x-2 min-w-max">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-colors text-xs sm:text-sm whitespace-nowrap ${
                filter === 'all' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              All ({stats.total})
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-colors text-xs sm:text-sm whitespace-nowrap ${
                filter === 'pending' 
                  ? 'bg-yellow-600 text-white' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Pending ({stats.pending})
            </button>
            <button
              onClick={() => setFilter('approved')}
              className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-colors text-xs sm:text-sm whitespace-nowrap ${
                filter === 'approved' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Approved ({stats.approved})
            </button>
            <button
              onClick={() => setFilter('rejected')}
              className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-colors text-xs sm:text-sm whitespace-nowrap ${
                filter === 'rejected' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Rejected ({stats.rejected})
            </button>
          </div>
        </div>

        {/* Withdrawals List */}
        <div className="space-y-3 sm:space-y-4">
          {filteredWithdrawals.length === 0 ? (
            <div className="bg-gray-800 rounded-lg p-6 sm:p-8 text-center border border-gray-700">
              <BanknotesIcon className="h-10 w-10 sm:h-12 sm:w-12 text-gray-600 mx-auto mb-4" />
              <p className="text-sm sm:text-base text-gray-400">No withdrawal requests found</p>
            </div>
          ) : (
            filteredWithdrawals.map((withdrawal, index) => (
              <motion.div
                key={withdrawal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-gray-800 rounded-lg p-4 sm:p-6 border border-gray-700"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start gap-3 mb-4">
                  <div className="flex-1">
                    <h3 className="text-base sm:text-lg font-bold text-white">{withdrawal.userName}</h3>
                    <p className="text-xs sm:text-sm text-gray-400 break-all">{withdrawal.userEmail}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Requested: {new Date(withdrawal.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap ${
                    withdrawal.status === 'pending' ? 'bg-yellow-900 text-yellow-200' :
                    withdrawal.status === 'approved' ? 'bg-green-900 text-green-200' :
                    'bg-red-900 text-red-200'
                  }`}>
                    {withdrawal.status === 'pending' && <ClockIcon className="h-3 w-3 sm:h-4 sm:w-4 inline mr-1" />}
                    {withdrawal.status === 'approved' && <CheckCircleIcon className="h-3 w-3 sm:h-4 sm:w-4 inline mr-1" />}
                    {withdrawal.status === 'rejected' && <XCircleIcon className="h-3 w-3 sm:h-4 sm:w-4 inline mr-1" />}
                    {withdrawal.status.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-400">Amount (USD)</p>
                    <p className="text-base sm:text-lg font-bold text-green-400">${withdrawal.amount.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Amount (PKR)</p>
                    <p className="text-base sm:text-lg font-bold text-green-400">₨{withdrawal.amountPKR.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Account Title</p>
                    <p className="text-xs sm:text-sm font-medium text-white break-words">{withdrawal.accountTitle}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Bank</p>
                    <p className="text-xs sm:text-sm font-medium text-white break-words">{withdrawal.bankName}</p>
                  </div>
                </div>

                <div className="bg-gray-900 rounded-lg p-3 mb-4">
                  <p className="text-xs text-gray-400 mb-1">Account Number</p>
                  <p className="text-xs sm:text-sm font-mono text-white break-all">{withdrawal.accountNumber}</p>
                </div>

                {withdrawal.adminNote && (
                  <div className="bg-gray-900 rounded-lg p-3 mb-4">
                    <p className="text-xs text-gray-400 mb-1">Admin Note</p>
                    <p className="text-xs sm:text-sm text-gray-300">{withdrawal.adminNote}</p>
                  </div>
                )}

                {withdrawal.status === 'pending' && (
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                    <button
                      onClick={() => handleApprove(withdrawal.id)}
                      disabled={processing === withdrawal.id}
                      className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white px-3 sm:px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center text-sm"
                    >
                      <CheckCircleIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                      {processing === withdrawal.id ? 'Processing...' : 'Approve'}
                    </button>
                    <button
                      onClick={() => handleReject(withdrawal.id)}
                      disabled={processing === withdrawal.id}
                      className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white px-3 sm:px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center text-sm"
                    >
                      <XCircleIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                      {processing === withdrawal.id ? 'Processing...' : 'Reject'}
                    </button>
                  </div>
                )}

                {withdrawal.processedAt && (
                  <p className="text-xs text-gray-500 mt-3">
                    Processed: {new Date(withdrawal.processedAt).toLocaleString()}
                  </p>
                )}
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
