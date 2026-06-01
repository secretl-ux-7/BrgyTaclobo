'use client'

import React, { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Search, Plus, Check, X, FileText, Activity } from 'lucide-react'
import Link from 'next/link'
import type { Certificate } from '@/lib/types'

const sidebarItems = [
  { href: '/dashboard/admin', icon: <Activity className="w-5 h-5" />, label: 'Dashboard' },
  { href: '/dashboard/admin/certificates', icon: <FileText className="w-5 h-5" />, label: 'Certificates' },
]

const mockCertificates: Certificate[] = [
  {
    id: '1',
    certificate_type: 'Barangay Clearance',
    resident_id: '1',
    purpose: 'Employment',
    amount: 200,
    status: 'pending',
    issued_by: 'admin',
    created_at: '2024-03-01T10:00:00Z',
    updated_at: '2024-03-01T10:00:00Z',
  },
  {
    id: '2',
    certificate_type: 'Residency',
    resident_id: '2',
    purpose: 'Travel',
    amount: 100,
    status: 'approved',
    issued_date: '2024-02-28T10:00:00Z',
    issued_by: 'staff',
    created_at: '2024-02-27T10:00:00Z',
    updated_at: '2024-02-28T10:00:00Z',
  },
  {
    id: '3',
    certificate_type: 'Indigency',
    resident_id: '3',
    purpose: 'Scholarship',
    amount: 150,
    status: 'pending',
    issued_by: 'admin',
    created_at: '2024-03-02T14:00:00Z',
    updated_at: '2024-03-02T14:00:00Z',
  },
]

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<Certificate[]>(mockCertificates)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('')

  const filteredCertificates = certificates.filter(
    (c) =>
      c.certificate_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.purpose?.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filterStatus === '' || c.status === filterStatus)
  )

  const handleApprove = (id: string) => {
    setCertificates(
      certificates.map((c) =>
        c.id === id ? { ...c, status: 'approved', issued_date: new Date().toISOString() } : c
      )
    )
  }

  const handleReject = (id: string) => {
    setCertificates(certificates.map((c) => (c.id === id ? { ...c, status: 'rejected' } : c)))
  }

  const pendingCount = certificates.filter((c) => c.status === 'pending').length

  return (
    <DashboardLayout sidebarItems={sidebarItems} role="admin">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Certificates</h1>
            <p className="text-slate-400">Manage barangay certificate requests</p>
          </div>
          <Link href="/dashboard/admin/certificates/create">
            <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
              <Plus className="w-4 h-4" />
              Issue Certificate
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Total Issued</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {certificates.filter((c) => c.status === 'approved').length}
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Pending Review</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-400">{pendingCount}</div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Rejected</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-400">
                {certificates.filter((c) => c.status === 'rejected').length}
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
                  placeholder="Search by type or purpose..."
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
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Certificates Table */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white">Certificate Requests</CardTitle>
            <CardDescription>Total: {filteredCertificates.length} requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-800 hover:bg-slate-800/50">
                    <TableHead className="text-slate-300">Type</TableHead>
                    <TableHead className="text-slate-300">Purpose</TableHead>
                    <TableHead className="text-slate-300">Amount</TableHead>
                    <TableHead className="text-slate-300">Status</TableHead>
                    <TableHead className="text-slate-300">Date Requested</TableHead>
                    <TableHead className="text-slate-300">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCertificates.length > 0 ? (
                    filteredCertificates.map((cert) => (
                      <TableRow key={cert.id} className="border-slate-800 hover:bg-slate-800/30">
                        <TableCell className="text-slate-200 font-medium">{cert.certificate_type}</TableCell>
                        <TableCell className="text-slate-300">{cert.purpose || '-'}</TableCell>
                        <TableCell className="text-slate-300">
                          {cert.amount ? `₱${cert.amount}` : '-'}
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={
                              cert.status === 'pending'
                                ? 'bg-yellow-900/50 text-yellow-200'
                                : cert.status === 'approved'
                                  ? 'bg-green-900/50 text-green-200'
                                  : 'bg-red-900/50 text-red-200'
                            }
                          >
                            {cert.status.charAt(0).toUpperCase() + cert.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-slate-300">
                          {new Date(cert.created_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            {cert.status === 'pending' && (
                              <>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="border-green-700 hover:bg-green-900/20 hover:text-green-400"
                                  onClick={() => handleApprove(cert.id)}
                                >
                                  <Check className="w-4 h-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="border-red-700 hover:bg-red-900/20 hover:text-red-400"
                                  onClick={() => handleReject(cert.id)}
                                >
                                  <X className="w-4 h-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow className="border-slate-800">
                      <TableCell colSpan={6} className="text-center text-slate-400 py-8">
                        No certificates found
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
