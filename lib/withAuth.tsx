'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

interface User {
  _id: string
  email: string
  name: string
  role: 'user' | 'admin'
  balance: number
  totalEarnings: number
}

export function withAuth(Component: any, requireAdmin = false) {
  return function ProtectedRoute(props: any) {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(true)
    const [user, setUser] = useState<User | null>(null)

    useEffect(() => {
      const token = localStorage.getItem('token')
      const userData = localStorage.getItem('user')

      if (!token || !userData) {
        router.push(requireAdmin ? '/admin/login' : '/auth/login')
        return
      }

      try {
        const parsedUser = JSON.parse(userData)
        
        if (requireAdmin && parsedUser.role !== 'admin') {
          router.push('/auth/login')
          return
        }

        setUser(parsedUser)
        setIsLoading(false)
      } catch (error) {
        router.push(requireAdmin ? '/admin/login' : '/auth/login')
      }
    }, [router])

    if (isLoading) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        </div>
      )
    }

    return <Component {...props} user={user} />
  }
}
