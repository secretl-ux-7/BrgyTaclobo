'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Page() {
  const router = useRouter()

  useEffect(() => {
    router.push('/auth/login')
  }, [router])

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg mb-4">
          <span className="text-white font-bold text-xl">B</span>
        </div>
        <p className="text-slate-300">Loading Barangay Data Repository...</p>
      </div>
    </main>
  )
}
