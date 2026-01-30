'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeftIcon, CheckCircleIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import toast from 'react-hot-toast'
import miningPlansData from '@/data/miningPlans.json'

export default function PurchasePage() {
  const router = useRouter()
  const params = useParams()
  const planId = parseInt(params.planId as string)
  const amount = parseInt(params.amount as string)

  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    paymentMethod: 'jazzcash',
    transactionId: ''
  })

  const plan = miningPlansData.plans.find(p => p.id === planId)
  const investment = plan?.investments.find((inv: any) => inv.amount === amount)
  
  // Calculate PKR amount (1 USD = 290 PKR)
  const pkrAmount = amount * 290

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('token')
    if (!token) {
      router.push('/auth/login')
    }
  }, [router])

  if (!plan || !investment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Invalid Plan</h1>
          <Link href="/mining" className="text-primary-600 hover:text-primary-700">
            Back to Mining Plans
          </Link>
        </div>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/purchase/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          planId,
          investmentAmount: amount,
          ...formData,
          paymentProof: '' // Send via WhatsApp instead
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Purchase failed')
      }

      toast.success('Purchase request submitted! Waiting for admin approval.')
      router.push('/dashboard')
    } catch (error: any) {
      toast.error(error.message || 'Purchase failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <Link href="/mining" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6">
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Back to Mining Plans
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          {/* Plan Summary */}
          <div className="bg-gradient-to-r from-primary-50 to-purple-50 rounded-xl p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{plan.name}</h2>
                <p className="text-gray-600">{plan.description}</p>
              </div>
              <span className="text-4xl">{plan.icon}</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
              <div className="bg-white rounded-lg p-3">
                <p className="text-sm text-gray-600">Investment (USD)</p>
                <p className="text-lg font-bold text-gray-900">${investment.amount}</p>
              </div>
              <div className="bg-white rounded-lg p-3">
                <p className="text-sm text-gray-600">Amount (PKR)</p>
                <p className="text-lg font-bold text-green-600">Rs {pkrAmount.toLocaleString()}</p>
              </div>
              <div className="bg-white rounded-lg p-3">
                <p className="text-sm text-gray-600">Profit</p>
                <p className="text-lg font-bold text-green-600">${investment.profit}</p>
              </div>
            </div>
            <div className="mt-4 bg-white rounded-lg p-3 border-2 border-green-500">
              <p className="text-sm text-gray-600 mb-1">💰 Total Amount to Send</p>
              <p className="text-3xl font-bold text-green-600">Rs {pkrAmount.toLocaleString()}</p>
              <p className="text-xs text-gray-500 mt-1">Exchange Rate: $1 = Rs 290</p>
            </div>
          </div>

          {/* Payment Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* WhatsApp Section */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-green-500 rounded-full p-3">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">📸 Send Payment Proof via WhatsApp</h3>
                  <p className="text-sm text-gray-600">Send screenshot of your payment to confirm</p>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-4 border-2 border-green-300">
                <p className="text-sm text-gray-600 mb-2">WhatsApp Number:</p>
                <a 
                  href="https://wa.me/971568241484" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-lg font-bold transition-colors"
                >
                  <span className="text-lg">+971 56 824 1484</span>
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </a>
                <p className="text-xs text-gray-500 mt-2 text-center">
                  Click to open WhatsApp and send your payment screenshot
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Payment Method
              </label>
              <select
                value={formData.paymentMethod}
                onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                required
              >
                <option value="jazzcash">Jazzcash</option>
                <option value="easypaisa">Easypaisa</option>
                <option value="sadapay">Sadapay</option>
                <option value="nayapay">Naya pay</option>
              </select>

              {/* Account Details Based on Selected Payment Method */}
              {formData.paymentMethod === 'jazzcash' && (
                <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">💳 Send Payment To:</p>
                  <div className="bg-white rounded-lg p-3 border-2 border-blue-300">
                    <p className="text-sm text-gray-600">Account Name:</p>
                    <p className="font-bold text-blue-600 text-lg">Hassan ali</p>
                    <p className="text-sm text-gray-600 mt-2">Account Number:</p>
                    <p className="font-mono text-xl font-bold text-gray-900">03075718411</p>
                  </div>
                  <div className="mt-3 bg-green-100 border border-green-300 rounded-lg p-3">
                    <p className="text-sm text-gray-700">Amount to Send:</p>
                    <p className="text-2xl font-bold text-green-600">Rs {pkrAmount.toLocaleString()}</p>
                  </div>
                </div>
              )}

              {formData.paymentMethod === 'easypaisa' && (
                <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">💳 Send Payment To:</p>
                  <div className="bg-white rounded-lg p-3 border-2 border-blue-300">
                    <p className="text-sm text-gray-600">Account Name:</p>
                    <p className="font-bold text-blue-600 text-lg">Sajid javed</p>
                    <p className="text-sm text-gray-600 mt-2">Account Number:</p>
                    <p className="font-mono text-xl font-bold text-gray-900">03439174518</p>
                  </div>
                  <div className="mt-3 bg-green-100 border border-green-300 rounded-lg p-3">
                    <p className="text-sm text-gray-700">Amount to Send:</p>
                    <p className="text-2xl font-bold text-green-600">Rs {pkrAmount.toLocaleString()}</p>
                  </div>
                </div>
              )}

              {formData.paymentMethod === 'sadapay' && (
                <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">💳 Send Payment To:</p>
                  <div className="bg-white rounded-lg p-3 border-2 border-blue-300">
                    <p className="text-sm text-gray-600">Account Name:</p>
                    <p className="font-bold text-blue-600 text-lg">Sajid javed</p>
                    <p className="text-sm text-gray-600 mt-2">Account Number:</p>
                    <p className="font-mono text-xl font-bold text-gray-900">03266941499</p>
                  </div>
                  <div className="mt-3 bg-green-100 border border-green-300 rounded-lg p-3">
                    <p className="text-sm text-gray-700">Amount to Send:</p>
                    <p className="text-2xl font-bold text-green-600">Rs {pkrAmount.toLocaleString()}</p>
                  </div>
                </div>
              )}

              {formData.paymentMethod === 'nayapay' && (
                <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">💳 Send Payment To:</p>
                  <div className="bg-white rounded-lg p-3 border-2 border-blue-300">
                    <p className="text-sm text-gray-600">Account Name:</p>
                    <p className="font-bold text-blue-600 text-lg">Sajid javed</p>
                    <p className="text-sm text-gray-600 mt-2">Account Number:</p>
                    <p className="font-mono text-xl font-bold text-gray-900">03439174518</p>
                  </div>
                  <div className="mt-3 bg-green-100 border border-green-300 rounded-lg p-3">
                    <p className="text-sm text-gray-700">Amount to Send:</p>
                    <p className="text-2xl font-bold text-green-600">Rs {pkrAmount.toLocaleString()}</p>
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Transaction ID / Reference Number
              </label>
              <input
                type="text"
                value={formData.transactionId}
                onChange={(e) => setFormData({ ...formData, transactionId: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Enter transaction ID"
                required
              />
            </div>

            {/* Important Notice */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex">
                <CheckCircleIcon className="h-5 w-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
                <div className="text-sm text-yellow-800">
                  <p className="font-medium mb-1">Important:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Send payment screenshot via WhatsApp to +971 56 824 1484</li>
                    <li>Your purchase will be reviewed by admin</li>
                    <li>Mining starts after approval (usually within 24 hours)</li>
                    <li>Make sure transaction ID is correct</li>
                    <li>Keep your payment receipt safe</li>
                  </ul>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white py-4 rounded-lg font-bold text-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Submitting...' : 'Submit Purchase Request'}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
