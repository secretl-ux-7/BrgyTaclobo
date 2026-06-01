import React from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import { Users, Home, FileText, AlertTriangle, Briefcase, Megaphone, TrendingUp, Activity } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const sidebarItems = [
  { href: '/dashboard/admin', icon: <Activity className="w-5 h-5" />, label: 'Dashboard' },
  { href: '/dashboard/admin/residents', icon: <Users className="w-5 h-5" />, label: 'Residents' },
  { href: '/dashboard/admin/households', icon: <Home className="w-5 h-5" />, label: 'Households' },
  { href: '/dashboard/admin/certificates', icon: <FileText className="w-5 h-5" />, label: 'Certificates', badge: '5' },
  { href: '/dashboard/admin/incidents', icon: <AlertTriangle className="w-5 h-5" />, label: 'Incidents' },
  { href: '/dashboard/admin/blotter', icon: <AlertTriangle className="w-5 h-5" />, label: 'Blotter Records' },
  { href: '/dashboard/admin/projects', icon: <Briefcase className="w-5 h-5" />, label: 'Projects' },
  { href: '/dashboard/admin/announcements', icon: <Megaphone className="w-5 h-5" />, label: 'Announcements' },
  { href: '/dashboard/admin/reports', icon: <TrendingUp className="w-5 h-5" />, label: 'Reports & Analytics' },
]

const residentStats = [
  { name: 'Jan', value: 2400 },
  { name: 'Feb', value: 3210 },
  { name: 'Mar', value: 2000 },
  { name: 'Apr', value: 2780 },
  { name: 'May', value: 1890 },
  { name: 'Jun', value: 2390 },
]

const categoryData = [
  { name: 'Male', value: 45, color: '#3b82f6' },
  { name: 'Female', value: 48, color: '#ef4444' },
  { name: 'Other', value: 7, color: '#8b5cf6' },
]

export default function AdminDashboard() {
  return (
    <DashboardLayout sidebarItems={sidebarItems} role="admin">
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-slate-400">Welcome back! Here&apos;s your community overview.</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Total Residents</CardTitle>
              <Users className="w-5 h-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">2,847</div>
              <p className="text-xs text-slate-400 mt-2">+12% from last month</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Households</CardTitle>
              <Home className="w-5 h-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">523</div>
              <p className="text-xs text-slate-400 mt-2">+3% from last month</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Pending Certificates</CardTitle>
              <FileText className="w-5 h-5 text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">24</div>
              <p className="text-xs text-slate-400 mt-2">5 needs approval</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Active Projects</CardTitle>
              <Briefcase className="w-5 h-5 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">8</div>
              <p className="text-xs text-slate-400 mt-2">3 nearing completion</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Resident Growth */}
          <Card className="lg:col-span-2 bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Resident Growth</CardTitle>
              <CardDescription>Monthly new registrations</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={residentStats}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#ffffff' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#3b82f6"
                    dot={{ fill: '#3b82f6' }}
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Gender Distribution */}
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Gender Distribution</CardTitle>
              <CardDescription>Community breakdown</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Recent Registrations</CardTitle>
              <CardDescription>Latest new residents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: 'Maria Santos', date: 'Today', status: 'Verified' },
                  { name: 'Juan dela Cruz', date: 'Yesterday', status: 'Pending' },
                  { name: 'Rosa Garcia', date: '2 days ago', status: 'Verified' },
                ].map((resident, idx) => (
                  <div key={idx} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-white">{resident.name}</p>
                      <p className="text-xs text-slate-400">{resident.date}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      resident.status === 'Verified'
                        ? 'bg-green-900/50 text-green-300'
                        : 'bg-yellow-900/50 text-yellow-300'
                    }`}>
                      {resident.status}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Pending Tasks</CardTitle>
              <CardDescription>Action items requiring attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { task: 'Approve 5 certificate requests', priority: 'high' },
                  { task: 'Review incident report #2847', priority: 'high' },
                  { task: 'Publish community announcement', priority: 'medium' },
                  { task: 'Generate quarterly report', priority: 'medium' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 pb-3 border-b border-slate-800 last:border-0">
                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                      item.priority === 'high' ? 'bg-red-500' : 'bg-yellow-500'
                    }`} />
                    <p className="text-sm text-slate-200">{item.task}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-3 flex-wrap">
          <Link href="/dashboard/admin/residents/add">
            <Button className="bg-blue-600 hover:bg-blue-700">Add New Resident</Button>
          </Link>
          <Link href="/dashboard/admin/announcements/create">
            <Button className="bg-slate-800 hover:bg-slate-700 text-slate-100">Create Announcement</Button>
          </Link>
          <Link href="/dashboard/admin/reports">
            <Button className="bg-slate-800 hover:bg-slate-700 text-slate-100">View Reports</Button>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  )
}
