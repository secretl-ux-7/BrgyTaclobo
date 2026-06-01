'use client'

import React, { useEffect, useState } from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Search, Plus, Edit2, Trash2, Activity, FileText } from 'lucide-react'
import Link from 'next/link'
import type { Resident } from '@/lib/types'

const sidebarItems = [
  { href: '/dashboard/admin', icon: <Activity className="w-5 h-5" />, label: 'Dashboard' },
  { href: '/dashboard/admin/residents', icon: <FileText className="w-5 h-5" />, label: 'Residents' },
]

// Mock data for demonstration
const mockResidents: Resident[] = [
  {
    id: '1',
    first_name: 'Maria',
    last_name: 'Santos',
    middle_name: 'Jose',
    date_of_birth: '1985-05-15',
    gender: 'Female',
    civil_status: 'Married',
    occupation: 'Teacher',
    contact_number: '09171234567',
    email: 'maria.santos@email.com',
    house_number: '123',
    street: 'Main Street',
    zone: 'Zone 1',
    barangay_name: 'Barangay San Juan',
    is_pwd: false,
    created_by: 'admin',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    first_name: 'Juan',
    last_name: 'Dela Cruz',
    middle_name: 'Garcia',
    date_of_birth: '1990-03-20',
    gender: 'Male',
    civil_status: 'Single',
    occupation: 'Engineer',
    contact_number: '09172345678',
    email: 'juan.delacruz@email.com',
    house_number: '124',
    street: 'Main Street',
    zone: 'Zone 1',
    barangay_name: 'Barangay San Juan',
    is_pwd: false,
    created_by: 'admin',
    created_at: '2024-01-20T11:30:00Z',
    updated_at: '2024-01-20T11:30:00Z',
  },
  {
    id: '3',
    first_name: 'Rosa',
    last_name: 'Garcia',
    middle_name: 'Rodriguez',
    date_of_birth: '1982-07-10',
    gender: 'Female',
    civil_status: 'Widowed',
    occupation: 'Retired',
    contact_number: '09173456789',
    email: 'rosa.garcia@email.com',
    house_number: '125',
    street: 'Secondary Street',
    zone: 'Zone 2',
    barangay_name: 'Barangay San Juan',
    is_pwd: true,
    created_by: 'admin',
    created_at: '2024-02-01T14:00:00Z',
    updated_at: '2024-02-01T14:00:00Z',
  },
]

export default function ResidentsPage() {
  const [residents, setResidents] = useState<Resident[]>(mockResidents)
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const filteredResidents = residents.filter(
    (r) =>
      r.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.email?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this resident?')) {
      setResidents(residents.filter((r) => r.id !== id))
    }
  }

  return (
    <DashboardLayout sidebarItems={sidebarItems} role="admin">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Residents</h1>
            <p className="text-slate-400">Manage community resident records</p>
          </div>
          <Link href="/dashboard/admin/residents/add">
            <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
              <Plus className="w-4 h-4" />
              Add Resident
            </Button>
          </Link>
        </div>

        {/* Search Card */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
              <Input
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>
          </CardContent>
        </Card>

        {/* Residents Table */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white">All Residents</CardTitle>
            <CardDescription>Total: {filteredResidents.length} residents</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-800 hover:bg-slate-800/50">
                    <TableHead className="text-slate-300">Name</TableHead>
                    <TableHead className="text-slate-300">Contact</TableHead>
                    <TableHead className="text-slate-300">Gender</TableHead>
                    <TableHead className="text-slate-300">Civil Status</TableHead>
                    <TableHead className="text-slate-300">PWD</TableHead>
                    <TableHead className="text-slate-300">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredResidents.length > 0 ? (
                    filteredResidents.map((resident) => (
                      <TableRow key={resident.id} className="border-slate-800 hover:bg-slate-800/30">
                        <TableCell className="text-slate-200">
                          <div>
                            <p className="font-medium">{`${resident.first_name} ${resident.last_name}`}</p>
                            <p className="text-xs text-slate-400">{resident.house_number} {resident.street}</p>
                          </div>
                        </TableCell>
                        <TableCell className="text-slate-300">
                          <div>
                            <p className="text-sm">{resident.contact_number}</p>
                            <p className="text-xs text-slate-400">{resident.email}</p>
                          </div>
                        </TableCell>
                        <TableCell className="text-slate-300">{resident.gender}</TableCell>
                        <TableCell className="text-slate-300">
                          <Badge variant="outline" className="border-slate-600 text-slate-300">
                            {resident.civil_status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-slate-300">
                          {resident.is_pwd ? (
                            <Badge className="bg-amber-900/50 text-amber-200 border-amber-700">Yes</Badge>
                          ) : (
                            <span className="text-slate-500">No</span>
                          )}
                        </TableCell>
                        <TableCell className="text-slate-300">
                          <div className="flex gap-2">
                            <Link href={`/dashboard/admin/residents/${resident.id}/edit`}>
                              <Button size="sm" variant="outline" className="border-slate-700 hover:bg-slate-800">
                                <Edit2 className="w-4 h-4" />
                              </Button>
                            </Link>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-red-900/50 hover:bg-red-900/20 hover:text-red-400"
                              onClick={() => handleDelete(resident.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow className="border-slate-800">
                      <TableCell colSpan={6} className="text-center text-slate-400 py-8">
                        No residents found matching your search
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
