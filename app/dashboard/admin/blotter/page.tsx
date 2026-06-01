'use client'

import React, { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Search, Plus, FileText, Activity } from 'lucide-react'
import Link from 'next/link'
import type { BlotterRecord } from '@/lib/types'

const sidebarItems = [
  { href: '/dashboard/admin', icon: <Activity className="w-5 h-5" />, label: 'Dashboard' },
  { href: '/dashboard/admin/blotter', icon: <FileText className="w-5 h-5" />, label: 'Blotter Records' },
]

const mockBlotterRecords: BlotterRecord[] = [
  {
    id: '1',
    complaint_number: 'BLT-2024-001',
    complainant_name: 'Maria Santos',
    respondent_name: 'Juan Dela Cruz',
    complaint_description: 'Noise complaint - loud music at night',
    complaint_date: '2024-03-01T22:00:00Z',
    barangay_action: 'Verbal warning issued',
    status: 'settled',
    action_date: '2024-03-02T10:00:00Z',
    action_by: 'admin',
    created_at: '2024-03-01T22:30:00Z',
    updated_at: '2024-03-02T10:00:00Z',
  },
  {
    id: '2',
    complaint_number: 'BLT-2024-002',
    complainant_name: 'Rosa Garcia',
    respondent_name: 'Pedro Rodriguez',
    complaint_description: 'Boundary dispute between properties',
    complaint_date: '2024-02-28T14:00:00Z',
    status: 'mediated',
    action_date: '2024-02-29T16:00:00Z',
    action_by: 'staff',
    created_at: '2024-02-28T14:30:00Z',
    updated_at: '2024-02-29T16:00:00Z',
  },
  {
    id: '3',
    complaint_number: 'BLT-2024-003',
    complainant_name: 'Miguel Santos',
    respondent_name: 'Anna Lopez',
    complaint_description: 'Alleged theft of personal items',
    complaint_date: '2024-02-26T09:00:00Z',
    status: 'escalated',
    created_at: '2024-02-26T09:30:00Z',
    updated_at: '2024-02-26T09:30:00Z',
  },
]

export default function BlotterPage() {
  const [records, setRecords] = useState<BlotterRecord[]>(mockBlotterRecords)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('')

  const filteredRecords = records.filter(
    (r) =>
      (r.complaint_number.includes(searchTerm) ||
        r.complainant_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.respondent_name.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filterStatus === '' || r.status === filterStatus)
  )

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'filed':
        return 'bg-blue-900/50 text-blue-200'
      case 'mediated':
        return 'bg-yellow-900/50 text-yellow-200'
      case 'settled':
        return 'bg-green-900/50 text-green-200'
      case 'escalated':
        return 'bg-red-900/50 text-red-200'
      default:
        return 'bg-slate-700'
    }
  }

  return (
    <DashboardLayout sidebarItems={sidebarItems} role="admin">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Blotter Records</h1>
            <p className="text-slate-400">Community complaints and mediation records</p>
          </div>
          <Link href="/dashboard/admin/blotter/create">
            <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
              <Plus className="w-4 h-4" />
              File Complaint
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Total Filed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{records.length}</div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Settled</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-400">
                {records.filter((r) => r.status === 'settled').length}
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Mediated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-400">
                {records.filter((r) => r.status === 'mediated').length}
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Escalated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-400">
                {records.filter((r) => r.status === 'escalated').length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardContent className="pt-6 space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                <Input
                  placeholder="Search by complaint number or names..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-slate-800 border-slate-700 text-white"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="md:w-40 bg-slate-800 border-slate-700 text-white">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="">All Status</SelectItem>
                  <SelectItem value="filed">Filed</SelectItem>
                  <SelectItem value="mediated">Mediated</SelectItem>
                  <SelectItem value="settled">Settled</SelectItem>
                  <SelectItem value="escalated">Escalated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Blotter Records Table */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white">All Records</CardTitle>
            <CardDescription>Total: {filteredRecords.length} records</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-800 hover:bg-slate-800/50">
                    <TableHead className="text-slate-300">Complaint #</TableHead>
                    <TableHead className="text-slate-300">Complainant</TableHead>
                    <TableHead className="text-slate-300">Respondent</TableHead>
                    <TableHead className="text-slate-300">Description</TableHead>
                    <TableHead className="text-slate-300">Status</TableHead>
                    <TableHead className="text-slate-300">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRecords.length > 0 ? (
                    filteredRecords.map((record) => (
                      <TableRow key={record.id} className="border-slate-800 hover:bg-slate-800/30">
                        <TableCell className="text-slate-200 font-medium">{record.complaint_number}</TableCell>
                        <TableCell className="text-slate-300">{record.complainant_name}</TableCell>
                        <TableCell className="text-slate-300">{record.respondent_name}</TableCell>
                        <TableCell className="text-slate-300">
                          <p className="max-w-xs truncate">{record.complaint_description}</p>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusBadgeColor(record.status)}>
                            {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-slate-300">
                          {new Date(record.complaint_date).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow className="border-slate-800">
                      <TableCell colSpan={6} className="text-center text-slate-400 py-8">
                        No blotter records found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
