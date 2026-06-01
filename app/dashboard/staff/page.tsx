import React from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { Users, FileText, AlertTriangle, Activity, CheckCircle2, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const sidebarItems = [
  { href: '/dashboard/staff', icon: <Activity className="w-5 h-5" />, label: 'Dashboard' },
  { href: '/dashboard/staff/residents', icon: <Users className="w-5 h-5" />, label: 'Residents' },
  { href: '/dashboard/staff/certificates', icon: <FileText className="w-5 h-5" />, label: 'Certificates', badge: '3' },
  { href: '/dashboard/staff/incidents', icon: <AlertTriangle className="w-5 h-5" />, label: 'Incidents' },
]

const taskData = [
  { month: 'Week 1', completed: 12, pending: 5 },
  { month: 'Week 2', completed: 15, pending: 4 },
  { month: 'Week 3', completed: 18, pending: 6 },
  { month: 'Week 4', completed: 14, pending: 3 },
]

export default function StaffDashboard() {
  return (
    <DashboardLayout sidebarItems={sidebarItems} role="staff">
      <div className="space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Staff Dashboard</h1>
          <p className="text-slate-400">Your tasks and responsibilities at a glance.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">My Tasks Today</CardTitle>
              <Activity className="w-5 h-5 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">8</div>
              <p className="text-xs text-slate-400 mt-2">3 completed today</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Pending Certificates</CardTitle>
              <Clock className="w-5 h-5 text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">3</div>
              <p className="text-xs text-slate-400 mt-2">Awaiting approval</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Completed This Month</CardTitle>
              <CheckCircle2 className="w-5 h-5 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">47</div>
              <p className="text-xs text-slate-400 mt-2">Tasks completed</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Task Progress */}
          <Card className="lg:col-span-2 bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Weekly Task Progress</CardTitle>
              <CardDescription>Completed vs Pending tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={taskData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#ffffff' }}
                  />
                  <Bar dataKey="completed" fill="#10b981" />
                  <Bar dataKey="pending" fill="#f59e0b" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Priorities */}
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Priority Tasks</CardTitle>
              <CardDescription>High priority items</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { title: 'Process certificates', time: 'Due today' },
                { title: 'Update resident records', time: 'Due tomorrow' },
                { title: 'File incident report', time: 'Due tomorrow' },
              ].map((task, idx) => (
                <div key={idx} className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                  <p className="text-sm font-medium text-white">{task.title}</p>
                  <p className="text-xs text-slate-400 mt-1">{task.time}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Recent Activities */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white">Recent Activities</CardTitle>
            <CardDescription>Your recent actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: 'Created new resident profile', date: '2 hours ago', status: 'completed' },
                { action: 'Approved barangay clearance', date: '4 hours ago', status: 'completed' },
                { action: 'Filed incident report #2847', date: '6 hours ago', status: 'completed' },
                { action: 'Updated household information', date: '1 day ago', status: 'completed' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 py-3 border-b border-slate-800 last:border-0">
                  <div className="w-2 h-2 rounded-full mt-2 bg-blue-500 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-200">{item.action}</p>
                    <p className="text-xs text-slate-400 mt-1">{item.date}</p>
                  </div>
                  <span className="px-2 py-1 text-xs bg-green-900/50 text-green-300 rounded-full whitespace-nowrap">
                    Success
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="flex gap-3 flex-wrap">
          <Link href="/dashboard/staff/residents/add">
            <Button className="bg-blue-600 hover:bg-blue-700">Add Resident</Button>
          </Link>
          <Link href="/dashboard/staff/certificates/create">
            <Button className="bg-slate-800 hover:bg-slate-700 text-slate-100">Create Certificate</Button>
          </Link>
          <Link href="/dashboard/staff/incidents/create">
            <Button className="bg-slate-800 hover:bg-slate-700 text-slate-100">Report Incident</Button>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  )
}
