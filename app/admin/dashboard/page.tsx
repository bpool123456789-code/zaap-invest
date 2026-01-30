'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  UsersIcon, 
  CurrencyDollarIcon, 
  ChartBarIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'

export default function AdminDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeMining: 0,
    totalInvested: 0,
    totalEarnings: 0,
    pendingPurchases: 0,
    pendingWithdrawals: 0,
    totalWithdrawn: 0,
  })

  useEffect(() => {
    // Check if user is logged in and is admin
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
    fetchStats()

    // Auto-refresh stats every 10 seconds
    const interval = setInterval(fetchStats, 10000)
    return () => clearInterval(interval)
  }, [router])

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/admin/stats', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setStats(data.stats)
      }
    } catch (error) {
      console.error('Fetch stats error:', error)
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
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <div className="text-white text-xl">Loading...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <div className="bg-gray-800/80 backdrop-blur-md shadow-lg border-b border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 sm:h-16 gap-3 sm:gap-0">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent drop-shadow-lg">
                Zaap Admin
              </h1>
              <p className="text-xs sm:text-sm text-gray-400">Welcome back, {user?.name}</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all shadow-lg hover:shadow-xl"
            >
              <ArrowRightOnRectangleIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Stats Grid */}
        <div className="flex flex-col gap-4 sm:gap-6 mb-6 sm:mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-blue-900/50 to-blue-800/30 backdrop-blur-sm rounded-xl shadow-xl p-4 sm:p-6 border border-blue-700/50 relative overflow-hidden hover:shadow-2xl transition-all"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute top-2 right-2">
              <span className="text-xs bg-gradient-to-r from-blue-600 to-blue-500 text-white px-2 py-1 rounded-full animate-pulse shadow-lg">
                LIVE
              </span>
            </div>
            <div className="flex items-center relative z-10">
              <div className="bg-gradient-to-br from-blue-600 to-blue-500 p-2 sm:p-3 rounded-lg shadow-lg">
                <UsersIcon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-xs sm:text-sm font-medium text-blue-300">Total Users</p>
                <p className="text-xl sm:text-2xl font-bold text-white">{stats.totalUsers}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-gradient-to-br from-green-900/50 to-emerald-800/30 backdrop-blur-sm rounded-xl shadow-xl p-4 sm:p-6 border border-green-700/50 relative overflow-hidden hover:shadow-2xl transition-all"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute top-2 right-2">
              <span className="text-xs bg-gradient-to-r from-green-600 to-emerald-500 text-white px-2 py-1 rounded-full animate-pulse shadow-lg">
                LIVE
              </span>
            </div>
            <div className="flex items-center relative z-10">
              <div className="bg-gradient-to-br from-green-600 to-emerald-500 p-2 sm:p-3 rounded-lg shadow-lg">
                <ChartBarIcon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-xs sm:text-sm font-medium text-green-300">Active Mining</p>
                <p className="text-xl sm:text-2xl font-bold text-white">{stats.activeMining}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 backdrop-blur-sm rounded-xl shadow-xl p-4 sm:p-6 border border-purple-700/50 relative overflow-hidden hover:shadow-2xl transition-all"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute top-2 right-2">
              <span className="text-xs bg-gradient-to-r from-purple-600 to-purple-500 text-white px-2 py-1 rounded-full animate-pulse shadow-lg">
                LIVE
              </span>
            </div>
            <div className="flex items-center relative z-10">
              <div className="bg-gradient-to-br from-purple-600 to-purple-500 p-2 sm:p-3 rounded-lg shadow-lg">
                <CurrencyDollarIcon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-xs sm:text-sm font-medium text-purple-300">Total Invested</p>
                <p className="text-xl sm:text-2xl font-bold text-white">${stats.totalInvested.toLocaleString()}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-gradient-to-br from-yellow-900/50 to-orange-800/30 backdrop-blur-sm rounded-xl shadow-xl p-4 sm:p-6 border border-yellow-700/50 relative overflow-hidden hover:shadow-2xl transition-all"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute top-2 right-2">
              <span className="text-xs bg-gradient-to-r from-yellow-600 to-orange-500 text-white px-2 py-1 rounded-full animate-pulse shadow-lg">
                LIVE
              </span>
            </div>
            <div className="flex items-center relative z-10">
              <div className="bg-gradient-to-br from-yellow-600 to-orange-500 p-2 sm:p-3 rounded-lg shadow-lg">
                <CurrencyDollarIcon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-xs sm:text-sm font-medium text-yellow-300">Total Earnings</p>
                <p className="text-xl sm:text-2xl font-bold text-white">${stats.totalEarnings.toLocaleString()}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Pending Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-xl p-4 sm:p-6 border border-gray-700/50 mb-6 sm:mb-8"
        >
          <h2 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">⚡ Pending Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <div className="bg-gradient-to-br from-yellow-900/70 to-yellow-800/50 border border-yellow-700/50 rounded-lg p-3 sm:p-4 hover:shadow-lg transition-all">
              <p className="text-xs sm:text-sm text-yellow-300 mb-1">Pending Purchases</p>
              <p className="text-2xl sm:text-3xl font-bold text-yellow-100">{stats.pendingPurchases}</p>
            </div>
            <div className="bg-gradient-to-br from-orange-900/70 to-orange-800/50 border border-orange-700/50 rounded-lg p-3 sm:p-4 hover:shadow-lg transition-all">
              <p className="text-xs sm:text-sm text-orange-300 mb-1">Pending Withdrawals</p>
              <p className="text-2xl sm:text-3xl font-bold text-orange-100">{stats.pendingWithdrawals}</p>
            </div>
            <div className="bg-gradient-to-br from-blue-900/70 to-blue-800/50 border border-blue-700/50 rounded-lg p-3 sm:p-4 hover:shadow-lg transition-all">
              <p className="text-xs sm:text-sm text-blue-300 mb-1">Total Withdrawn</p>
              <p className="text-2xl sm:text-3xl font-bold text-blue-100">${stats.totalWithdrawn.toLocaleString()}</p>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-xl p-4 sm:p-6 border border-gray-700/50"
        >
          <h2 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">🚀 Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <Link 
              href="/admin/purchases" 
              className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white px-4 sm:px-6 py-3 sm:py-4 rounded-lg font-medium transition-all text-center relative text-sm sm:text-base shadow-lg hover:shadow-xl"
            >
              Manage Purchases
              {stats.pendingPurchases > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-600 to-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-lg animate-bounce">
                  {stats.pendingPurchases}
                </span>
              )}
            </Link>
            <Link 
              href="/admin/withdrawals" 
              className="bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-700 hover:to-emerald-600 text-white px-4 sm:px-6 py-3 sm:py-4 rounded-lg font-medium transition-all text-center relative text-sm sm:text-base shadow-lg hover:shadow-xl"
            >
              Manage Withdrawals
              {stats.pendingWithdrawals > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-600 to-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-lg animate-bounce">
                  {stats.pendingWithdrawals}
                </span>
              )}
            </Link>
            <button className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white px-4 sm:px-6 py-3 sm:py-4 rounded-lg font-medium transition-all text-sm sm:text-base shadow-lg hover:shadow-xl">
              Manage Plans
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
