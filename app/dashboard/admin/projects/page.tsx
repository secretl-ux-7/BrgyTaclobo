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
import { Search, Plus, Briefcase, Activity } from 'lucide-react'
import Link from 'next/link'
import type { Project } from '@/lib/types'

const sidebarItems = [
  { href: '/dashboard/admin', icon: <Activity className="w-5 h-5" />, label: 'Dashboard' },
  { href: '/dashboard/admin/projects', icon: <Briefcase className="w-5 h-5" />, label: 'Projects' },
]

const mockProjects: Project[] = [
  {
    id: '1',
    project_name: 'Community Cleanup Drive',
    project_description: 'Monthly environmental cleanup activity',
    project_type: 'Environment',
    status: 'ongoing',
    start_date: '2024-01-15',
    end_date: '2024-12-31',
    budget: 50000,
    location: 'All zones',
    beneficiaries: 250,
    created_by: 'admin',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z',
  },
  {
    id: '2',
    project_name: 'Youth Skills Training',
    project_description: 'Technical skills development for youth',
    project_type: 'Education',
    status: 'ongoing',
    start_date: '2024-02-01',
    end_date: '2024-05-31',
    budget: 150000,
    location: 'Community Center',
    beneficiaries: 75,
    created_by: 'admin',
    created_at: '2024-01-25T14:00:00Z',
    updated_at: '2024-01-25T14:00:00Z',
  },
  {
    id: '3',
    project_name: 'Road Rehabilitation',
    project_description: 'Repair of damaged barangay roads',
    project_type: 'Infrastructure',
    status: 'planning',
    start_date: '2024-04-01',
    budget: 500000,
    beneficiaries: 2000,
    created_by: 'admin',
    created_at: '2024-02-10T09:00:00Z',
    updated_at: '2024-02-10T09:00:00Z',
  },
  {
    id: '4',
    project_name: 'Health Wellness Program',
    project_description: 'Regular health check-ups and medical consultations',
    project_type: 'Health',
    status: 'completed',
    start_date: '2023-11-01',
    end_date: '2024-02-28',
    budget: 200000,
    beneficiaries: 500,
    created_by: 'admin',
    created_at: '2023-10-20T11:00:00Z',
    updated_at: '2024-02-28T16:00:00Z',
  },
]

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>(mockProjects)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('')

  const filteredProjects = projects.filter(
    (p) =>
      (p.project_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.project_description?.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filterStatus === '' || p.status === filterStatus)
  )

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'planning':
        return 'bg-blue-900/50 text-blue-200'
      case 'ongoing':
        return 'bg-green-900/50 text-green-200'
      case 'completed':
        return 'bg-slate-900/50 text-slate-300'
      case 'cancelled':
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
            <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>
            <p className="text-slate-400">Manage community development projects</p>
          </div>
          <Link href="/dashboard/admin/projects/create">
            <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
              <Plus className="w-4 h-4" />
              New Project
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Total Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{projects.length}</div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Ongoing</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-400">
                {projects.filter((p) => p.status === 'ongoing').length}
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Planning</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-400">
                {projects.filter((p) => p.status === 'planning').length}
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Total Budget</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-400">
                ₱{(projects.reduce((sum, p) => sum + (p.budget || 0), 0) / 1000000).toFixed(1)}M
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
                  placeholder="Search by project name..."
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
                  <SelectItem value="planning">Planning</SelectItem>
                  <SelectItem value="ongoing">Ongoing</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Projects Table */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white">All Projects</CardTitle>
            <CardDescription>Total: {filteredProjects.length} projects</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-800 hover:bg-slate-800/50">
                    <TableHead className="text-slate-300">Project Name</TableHead>
                    <TableHead className="text-slate-300">Type</TableHead>
                    <TableHead className="text-slate-300">Budget</TableHead>
                    <TableHead className="text-slate-300">Beneficiaries</TableHead>
                    <TableHead className="text-slate-300">Status</TableHead>
                    <TableHead className="text-slate-300">Duration</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProjects.length > 0 ? (
                    filteredProjects.map((project) => (
                      <TableRow key={project.id} className="border-slate-800 hover:bg-slate-800/30">
                        <TableCell className="text-slate-200">
                          <div>
                            <p className="font-medium">{project.project_name}</p>
                            <p className="text-xs text-slate-400 max-w-xs truncate">
                              {project.project_description}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="text-slate-300">{project.project_type}</TableCell>
                        <TableCell className="text-slate-300">
                          {project.budget ? `₱${project.budget.toLocaleString()}` : 'N/A'}
                        </TableCell>
                        <TableCell className="text-slate-300">{project.beneficiaries || 0}</TableCell>
                        <TableCell>
                          <Badge className={getStatusBadgeColor(project.status)}>
                            {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-slate-300 text-sm">
                          {project.start_date && (
                            <>
                              {new Date(project.start_date).toLocaleDateString()} -{' '}
                              {project.end_date ? new Date(project.end_date).toLocaleDateString() : 'TBD'}
                            </>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow className="border-slate-800">
                      <TableCell colSpan={6} className="text-center text-slate-400 py-8">
                        No projects found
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
