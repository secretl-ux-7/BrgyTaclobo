'use client'

import React, { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, Plus, Megaphone, Activity, Trash2 } from 'lucide-react'
import Link from 'next/link'
import type { Announcement } from '@/lib/types'

const sidebarItems = [
  { href: '/dashboard/admin', icon: <Activity className="w-5 h-5" />, label: 'Dashboard' },
  { href: '/dashboard/admin/announcements', icon: <Megaphone className="w-5 h-5" />, label: 'Announcements' },
]

const mockAnnouncements: Announcement[] = [
  {
    id: '1',
    title: 'Barangay Health and Wellness Program',
    content: 'Free health check-ups and medical consultations will be held every Saturday. All residents are welcome to participate.',
    announcement_type: 'Health',
    priority: 'high',
    published: true,
    published_date: '2024-03-01T08:00:00Z',
    expires_at: '2024-04-01T23:59:59Z',
    created_by: 'admin',
    created_at: '2024-02-28T15:00:00Z',
    updated_at: '2024-02-28T15:00:00Z',
  },
  {
    id: '2',
    title: 'Road Maintenance Alert',
    content: 'Main Street will undergo maintenance from March 5-7. Residents are advised to use alternate routes during this period.',
    announcement_type: 'Infrastructure',
    priority: 'normal',
    published: true,
    published_date: '2024-02-25T10:00:00Z',
    created_by: 'staff',
    created_at: '2024-02-25T09:00:00Z',
    updated_at: '2024-02-25T09:00:00Z',
  },
  {
    id: '3',
    title: 'Community Cleanup Drive',
    content: 'Join us for our monthly cleanup drive on March 10. Meet at the Community Center at 7:00 AM. Bring gloves and bags.',
    announcement_type: 'Environment',
    priority: 'normal',
    published: true,
    published_date: '2024-02-20T14:00:00Z',
    created_by: 'admin',
    created_at: '2024-02-20T13:00:00Z',
    updated_at: '2024-02-20T13:00:00Z',
  },
  {
    id: '4',
    title: 'Emergency Response Training',
    content: 'Residents interested in emergency response training are invited to sign up at the Barangay Hall.',
    announcement_type: 'Emergency',
    priority: 'high',
    published: false,
    created_by: 'admin',
    created_at: '2024-03-01T10:00:00Z',
    updated_at: '2024-03-01T10:00:00Z',
  },
]

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>(mockAnnouncements)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredAnnouncements = announcements.filter(
    (a) =>
      a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.content.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const publishedCount = announcements.filter((a) => a.published).length

  const getPriorityBadgeColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-900/50 text-red-200'
      case 'normal':
        return 'bg-yellow-900/50 text-yellow-200'
      case 'low':
        return 'bg-green-900/50 text-green-200'
      case 'urgent':
        return 'bg-red-900/70 text-red-100'
      default:
        return 'bg-slate-700'
    }
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this announcement?')) {
      setAnnouncements(announcements.filter((a) => a.id !== id))
    }
  }

  return (
    <DashboardLayout sidebarItems={sidebarItems} role="admin">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Announcements</h1>
            <p className="text-slate-400">Community announcements and notifications</p>
          </div>
          <Link href="/dashboard/admin/announcements/create">
            <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
              <Plus className="w-4 h-4" />
              Create Announcement
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Total Announcements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{announcements.length}</div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Published</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-400">{publishedCount}</div>
            </CardContent>
          </Card>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-200">Draft</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-400">
                {announcements.filter((a) => !a.published).length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
              <Input
                placeholder="Search announcements..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-800 border-slate-700 text-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Announcements List */}
        <div className="space-y-4">
          {filteredAnnouncements.length > 0 ? (
            filteredAnnouncements.map((announcement) => (
              <Card key={announcement.id} className="bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-colors">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-white">{announcement.title}</h3>
                        {!announcement.published && (
                          <Badge className="bg-slate-700 text-slate-200">Draft</Badge>
                        )}
                        <Badge className={getPriorityBadgeColor(announcement.priority)}>
                          {announcement.priority.charAt(0).toUpperCase() + announcement.priority.slice(1)}
                        </Badge>
                        {announcement.announcement_type && (
                          <Badge className="bg-blue-900/50 text-blue-200">
                            {announcement.announcement_type}
                          </Badge>
                        )}
                      </div>
                      <p className="text-slate-300 mb-3">{announcement.content}</p>
                      <div className="flex items-center gap-4 text-sm text-slate-400">
                        <span>
                          Published:{' '}
                          {announcement.published_date
                            ? new Date(announcement.published_date).toLocaleDateString()
                            : 'Not published'}
                        </span>
                        {announcement.expires_at && (
                          <span>
                            Expires: {new Date(announcement.expires_at).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-red-900/50 hover:bg-red-900/20 hover:text-red-400"
                      onClick={() => handleDelete(announcement.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="bg-slate-900/50 border-slate-800">
              <CardContent className="py-12 text-center">
                <p className="text-slate-400">No announcements found matching your search</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
