import { redirect } from 'next/navigation'
import { getCurrentUser, getUserProfile } from '@/app/actions/auth'
import DashboardLayout from '@/components/layout/dashboard-layout'
import AdminDashboard from '@/components/dashboard/admin-dashboard'
import StaffDashboard from '@/components/dashboard/staff-dashboard'

export default async function DashboardPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/auth/login')
  }

  const profile = await getUserProfile()

  if (!profile) {
    redirect('/auth/login')
  }

  return (
    <DashboardLayout userProfile={profile}>
      {profile.role === 'admin' ? (
        <AdminDashboard userProfile={profile} />
      ) : (
        <StaffDashboard userProfile={profile} />
      )}
    </DashboardLayout>
  )
}
