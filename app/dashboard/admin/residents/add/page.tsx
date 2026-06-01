'use client'

import React, { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { ResidentForm } from '@/components/resident-form'
import { useRouter } from 'next/navigation'
import { Activity, FileText } from 'lucide-react'
import type { Resident } from '@/lib/types'

const sidebarItems = [
  { href: '/dashboard/admin', icon: <Activity className="w-5 h-5" />, label: 'Dashboard' },
  { href: '/dashboard/admin/residents', icon: <FileText className="w-5 h-5" />, label: 'Residents' },
]

export default function AddResidentPage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (data: Partial<Resident>) => {
    setIsLoading(true)
    try {
      // Here you would normally call the API to create the resident
      // For now, we'll just simulate success
      await new Promise((resolve) => setTimeout(resolve, 1000))
      console.log('Creating resident:', data)
      router.push('/dashboard/admin/residents')
    } catch (error) {
      console.error('Error creating resident:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <DashboardLayout sidebarItems={sidebarItems} role="admin">
      <ResidentForm onSubmit={handleSubmit} isLoading={isLoading} />
    </DashboardLayout>
  )
}
