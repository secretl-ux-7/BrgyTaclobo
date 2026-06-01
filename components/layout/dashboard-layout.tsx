'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { UserProfile } from '@/lib/types/database'
import { logout } from '@/app/actions/auth'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  LayoutDashboard,
  Users,
  Home,
  FileText,
  AlertCircle,
  Briefcase,
  Megaphone,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react'

interface DashboardLayoutProps {
  children: React.ReactNode
  userProfile: UserProfile | null
}

export default function DashboardLayout({ children, userProfile }: DashboardLayoutProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
      if (window.innerWidth < 768) {
        setSidebarOpen(false)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const isActive = (path: string) => pathname === path

  const menuItems = [
    {
      label: 'Dashboard',
      icon: LayoutDashboard,
      href: '/dashboard',
      adminOnly: false,
    },
    {
      label: 'Residents',
      icon: Users,
      href: '/dashboard/residents',
      adminOnly: false,
    },
    {
      label: 'Households',
      icon: Home,
      href: '/dashboard/households',
      adminOnly: false,
    },
    {
      label: 'Certificates',
      icon: FileText,
      href: '/dashboard/certificates',
      adminOnly: false,
    },
    {
      label: 'Incidents',
      icon: AlertCircle,
      href: '/dashboard/incidents',
      adminOnly: false,
    },
    {
      label: 'Projects',
      icon: Briefcase,
      href: '/dashboard/projects',
      adminOnly: false,
    },
    {
      label: 'Announcements',
      icon: Megaphone,
      href: '/dashboard/announcements',
      adminOnly: false,
    },
    ...(userProfile?.role === 'admin'
      ? [
          {
            label: 'Admin Settings',
            icon: Settings,
            href: '/dashboard/admin',
            adminOnly: true,
          },
        ]
      : []),
  ]

  const handleLogout = async () => {
    await logout()
  }

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Mobile menu button */}
      <div className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between border-b border-border bg-card px-4 py-3 md:hidden">
        <h1 className="text-lg font-bold text-primary">BDR System</h1>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="rounded-lg p-2 hover:bg-secondary/10"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 bottom-0 z-30 w-64 border-r border-border bg-sidebar text-sidebar-foreground transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:relative md:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="hidden md:flex items-center gap-3 border-b border-sidebar-border px-6 py-4">
            <div className="w-10 h-10 rounded-lg bg-sidebar-primary text-sidebar-primary-foreground flex items-center justify-center font-bold text-lg">
              B
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">BDR</h1>
              <p className="text-xs text-sidebar-foreground/70">Data Repository</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto px-3 py-4 mt-12 md:mt-0">
            {menuItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => isMobile && setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                      : 'hover:bg-sidebar-accent/20 text-sidebar-foreground'
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>

          {/* User profile section */}
          <div className="border-t border-sidebar-border px-4 py-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-full justify-between text-sidebar-foreground hover:bg-sidebar-accent/20"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-sidebar-primary flex items-center justify-center text-xs font-bold text-sidebar-primary-foreground">
                      {userProfile?.first_name?.[0]?.toUpperCase()}{userProfile?.last_name?.[0]?.toUpperCase()}
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-medium leading-tight">
                        {userProfile?.first_name} {userProfile?.last_name}
                      </p>
                      <p className="text-xs capitalize text-sidebar-foreground/70">{userProfile?.role}</p>
                    </div>
                  </div>
                  <ChevronDown size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/profile">Profile Settings</Link>
                </DropdownMenuItem>
                {userProfile?.role === 'admin' && (
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/admin">Admin Panel</Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                  <LogOut size={16} className="mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden mt-12 md:mt-0">
        {/* Top bar */}
        <div className="hidden md:flex items-center justify-between border-b border-border bg-card px-6 py-4">
          <h2 className="text-2xl font-bold text-foreground">Barangay Data Repository</h2>
          <div className="text-sm text-muted-foreground">
            Welcome, {userProfile?.first_name}!
          </div>
        </div>

        {/* Content area */}
        <div className="flex-1 overflow-auto">
          <div className="h-full">{children}</div>
        </div>
      </main>

      {/* Mobile backdrop */}
      {sidebarOpen && isMobile && (
        <div
          className="fixed inset-0 z-20 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
