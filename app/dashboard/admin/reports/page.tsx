'use client'

import React from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import { Download, TrendingUp, Activity, FileText } from 'lucide-react'
import Link from 'next/link'

const sidebarItems = [
  { href: '/dashboard/admin', icon: <Activity className="w-5 h-5" />, label: 'Dashboard' },
  { href: '/dashboard/admin/reports', icon: <TrendingUp className="w-5 h-5" />, label: 'Reports & Analytics' },
]

const monthlyResidents = [
  { month: 'Jan', registrations: 45, total: 2350 },
  { month: 'Feb', registrations: 52, total: 2402 },
  { month: 'Mar', registrations: 38, total: 2440 },
  { month: 'Apr', registrations: 61, total: 2501 },
  { month: 'May', registrations: 55, total: 2556 },
  { month: 'Jun', registrations: 67, total: 2623 },
]

const certificateTypes = [
  { name: 'Barangay Clearance', value: 245, fill: '#3b82f6' },
  { name: 'Residency', value: 189, fill: '#10b981' },
  { name: 'Indigency', value: 156, fill: '#f59e0b' },
  { name: 'Other', value: 98, fill: '#8b5cf6' },
]

const incidentTrend = [
  { week: 'Week 1', incidents: 12, resolved: 8 },
  { week: 'Week 2', incidents: 15, resolved: 10 },
  { week: 'Week 3', incidents: 10, resolved: 9 },
  { week: 'Week 4', incidents: 18, resolved: 12 },
]

export default function ReportsPage() {
  return (
    <DashboardLayout sidebarItems={sidebarItems} role="admin">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Reports & Analytics</h1>
          <p className="text-slate-400">Comprehensive system analytics and performance reports</p>
        </div>

        {/* Export Buttons */}
        <div className="flex gap-3 flex-wrap">
          <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
            <Download className="w-4 h-4" />
            Export as PDF
          </Button>
          <Button className="bg-slate-800 hover:bg-slate-700 text-slate-100 gap-2">
            <Download className="w-4 h-4" />
            Export as Excel
          </Button>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Total Residents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-400">2,623</div>
              <p className="text-xs text-green-400 mt-2">↑ 2.6% from last month</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Certificates Issued</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-400">688</div>
              <p className="text-xs text-green-400 mt-2">↑ 5.2% from last month</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Incidents Reported</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-400">55</div>
              <p className="text-xs text-red-400 mt-2">↑ 8.3% from last month</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Active Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-400">12</div>
              <p className="text-xs text-green-400 mt-2">On schedule</p>
            </CardContent>
          </Card>
        </div>

        {/* Resident Growth Chart */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white">Resident Growth Trend</CardTitle>
            <CardDescription>Monthly new registrations and total population</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyResidents}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#ffffff' }}
                />
                <Legend />
                <Line type="monotone" dataKey="registrations" stroke="#3b82f6" name="New Registrations" strokeWidth={2} />
                <Line type="monotone" dataKey="total" stroke="#10b981" name="Total Population" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Certificate Distribution */}
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Certificate Distribution</CardTitle>
              <CardDescription>By certificate type</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={certificateTypes}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {certificateTypes.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Incident Tracking */}
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Incident Resolution Trend</CardTitle>
              <CardDescription>Weekly incidents and resolution rate</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={incidentTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#ffffff' }}
                  />
                  <Legend />
                  <Bar dataKey="incidents" fill="#f59e0b" name="Total Incidents" />
                  <Bar dataKey="resolved" fill="#10b981" name="Resolved" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Summary Statistics */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white">System Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="text-slate-400 text-sm mb-2">Households</p>
                <p className="text-2xl font-bold text-white">523</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-2">Avg Household Size</p>
                <p className="text-2xl font-bold text-white">5.0</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-2">Certificate Approval Rate</p>
                <p className="text-2xl font-bold text-green-400">94.2%</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-2">Incident Resolution Rate</p>
                <p className="text-2xl font-bold text-green-400">89.1%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Quality */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white">Data Quality & Compliance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-slate-300">Data Completeness</span>
                <span className="font-semibold text-slate-200">97.8%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '97.8%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-slate-300">System Uptime</span>
                <span className="font-semibold text-slate-200">99.9%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '99.9%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-slate-300">Audit Log Completeness</span>
                <span className="font-semibold text-slate-200">100%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
