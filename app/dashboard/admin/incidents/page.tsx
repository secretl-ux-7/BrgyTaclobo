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
import { Search, Plus, AlertTriangle, Activity } from 'lucide-react'
import Link from 'next/link'
import type { IncidentReport } from '@/lib/types'

const sidebarItems = [
  { href: '/dashboard/admin', icon: <Activity className="w-5 h-5" />, label: 'Dashboard' },
  { href: '/dashboard/admin/incidents', icon: <AlertTriangle className="w-5 h-5" />, label: 'Incidents' },
]

const mockIncidents: IncidentReport[] = [
  {
    id: '1',
    title: 'Traffic Accident',
    description: 'Two vehicle collision at Main Street',
    incident_date: '2024-03-01T14:30:00Z',
    location: 'Main Street intersection',
    incident_type: 'Traffic',
    status: 'investigating',
    severity: 'high',
    reported_by: 'staff',
    created_at: '2024-03-01T15:00:00Z',
    updated_at: '2024-03-01T15:00:00Z',
  },
  {
    id: '2',
    title: 'Lost Child Report',
    description: 'Child reported missing from community center',
    incident_date: '2024-02-28T10:00:00Z',
    location: 'Community Center',
    incident_type: 'Missing Person',
    status: 'resolved',
    severity: 'high',
    reported_by: 'staff',
    created_at: '2024-02-28T10:30:00Z',
    updated_at: '2024-02-28T16:00:00Z',
  },
  {
    id: '3',
    title: 'Street Light Out',
    description: 'Street light not working on Secondary Street',
    incident_date: '2024-02-27T18:00:00Z',
    location: 'Secondary Street',
    incident_type: 'Infrastructure',
    status: 'reported',
    severity: 'low',
    reported_by: 'staff',
    created_at: '2024-02-27T18:30:00Z',
    updated_at: '2024-02-27T18:30:00Z',
  },
]

export default function IncidentsPage() {
  const [incidents, setIncidents] = useState<IncidentReport[]>(mockIncidents)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('')

  const filteredIncidents = incidents.filter(
    (i) =>
      (i.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        i.location?.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filterStatus === '' || i.status === filterStatus)
  )

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'reported':
        return 'bg-blue-900/50 text-blue-200'
      case 'investigating':
        return 'bg-yellow-900/50 text-yellow-200'
      case 'resolved':
        return 'bg-green-900/50 text-green-200'
      case 'closed':
        return 'bg-slate-900/50 text-slate-300'
      default:
        return 'bg-slate-700'
    }
  }

  const getSeverityBadgeColor = (severity: string | undefined) => {
    switch (severity) {
      case 'high':
        return 'bg-red-900/50 text-red-200'
      case 'medium':
        return 'bg-yellow-900/50 text-yellow-200'
      case 'low':
        return 'bg-green-900/50 text-green-200'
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
            <h1 className="text-3xl font-bold text-white mb-2">Incident Reports</h1>
            <p className="text-slate-400">Monitor and manage community incidents</p>
          </div>
          <Link href="/dashboard/admin/incidents/create">
            <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
              <Plus className="w-4 h-4" />
              Report Incident
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Total Incidents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{incidents.length}</div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Reported</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-400">
                {incidents.filter((i) => i.status === 'reported').length}
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Investigating</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-400">
                {incidents.filter((i) => i.status === 'investigating').length}
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Resolved</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-400">
                {incidents.filter((i) => i.status === 'resolved').length}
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
                  placeholder="Search by title or location..."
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
                  <SelectItem value="reported">Reported</SelectItem>
                  <SelectItem value="investigating">Investigating</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Incidents Table */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white">All Incidents</CardTitle>
            <CardDescription>Total: {filteredIncidents.length} incidents</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-800 hover:bg-slate-800/50">
                    <TableHead className="text-slate-300">Title</TableHead>
                    <TableHead className="text-slate-300">Location</TableHead>
                    <TableHead className="text-slate-300">Type</TableHead>
                    <TableHead className="text-slate-300">Severity</TableHead>
                    <TableHead className="text-slate-300">Status</TableHead>
                    <TableHead className="text-slate-300">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredIncidents.length > 0 ? (
                    filteredIncidents.map((incident) => (
                      <TableRow key={incident.id} className="border-slate-800 hover:bg-slate-800/30">
                        <TableCell className="text-slate-200">
                          <div>
                            <p className="font-medium">{incident.title}</p>
                            <p className="text-xs text-slate-400 max-w-xs truncate">
                              {incident.description}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="text-slate-300">{incident.location}</TableCell>
                        <TableCell className="text-slate-300">{incident.incident_type}</TableCell>
                        <TableCell>
                          {incident.severity && (
                            <Badge className={getSeverityBadgeColor(incident.severity)}>
                              {incident.severity.charAt(0).toUpperCase() + incident.severity.slice(1)}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusBadgeColor(incident.status)}>
                            {incident.status.charAt(0).toUpperCase() + incident.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-slate-300">
                          {new Date(incident.incident_date).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow className="border-slate-800">
                      <TableCell colSpan={6} className="text-center text-slate-400 py-8">
                        No incidents found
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
