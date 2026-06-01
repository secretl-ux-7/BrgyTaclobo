# Barangay Data Repository System

Official Barangay Data Repository System for comprehensive community information management and governance.

## System Overview

The Barangay Data Repository is a modern web-based platform designed for Philippine barangays to manage resident records, household data, certificates, incident reports, community projects, and announcements. The system features role-based access control with separate Admin and Staff dashboards.

## Key Features

### Core Modules
- **Residents Management** - Complete resident profiles with demographics, contact information, and identification
- **Households Management** - Family unit tracking with member relationships and socioeconomic data
- **Certificates Issuance** - Automated processing of Barangay Clearance, Residency, Indigency, and other certificates
- **Incident Reporting** - Community incident tracking with severity levels and status monitoring
- **Blotter Records** - Complaint documentation and community mediation tracking
- **Projects & Programs** - Development projects, health programs, and community initiatives
- **Announcements** - Community notifications and updates with priority levels
- **Audit Logs** - Complete activity tracking for compliance and accountability

### User Roles
- **Admin** - Full system access, user management, settings, reports, and analytics
- **Staff** - Operational access for data entry, certificate processing, and incident reporting

### Design & UX
- Professional glassmorphism design with dark mode
- Responsive mobile-first interface
- Accessibility compliant (WCAG 2.1 AA)
- Real-time data validation and error handling
- Comprehensive form validation with Zod

## Technology Stack

### Frontend
- **Framework**: Next.js 16 with React 19
- **Styling**: Tailwind CSS v4 with shadcn/ui components
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **State Management**: React hooks with SWR for client-side caching

### Backend
- **Authentication**: Supabase Auth with JWT sessions
- **Database**: PostgreSQL (Supabase) with Row Level Security (RLS)
- **API**: Next.js Server Actions and Route Handlers
- **Type Safety**: TypeScript with full type coverage

## Database Schema

### Core Tables
- `auth.users` - Supabase authentication users
- `public.user_profiles` - Extended user information with roles
- `public.residents` - Community member records
- `public.households` - Family unit records
- `public.household_members` - Bridge table for household relationships
- `public.certificates` - Certificate issuance records
- `public.incident_reports` - Community incidents
- `public.blotter_records` - Complaint and mediation records
- `public.projects` - Development and community projects
- `public.announcements` - Community announcements
- `public.audit_logs` - Activity logs for compliance
- `public.notifications` - User notifications

### Security Features
- Row Level Security (RLS) policies on all tables
- Automatic user profile creation on signup via PostgreSQL trigger
- Per-user data scoping for staff members
- Admin-only access to sensitive operations
- Audit logging of all data modifications

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm package manager
- Supabase account with database access

### Installation

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Environment Setup:**
   Add these to your `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/auth/callback
   ```

3. **Database Setup:**
   The database schema is automatically created via SQL migration. User profiles are auto-created on signup via PostgreSQL trigger.

4. **Run Development Server:**
   ```bash
   pnpm dev
   ```

   Open http://localhost:3000 in your browser. You'll be redirected to the login page.

## Project Structure

```
/app
  ├── auth/                    # Authentication pages
  │   ├── login/
  │   ├── sign-up/
  │   ├── callback/
  │   └── error/
  ├── dashboard/
  │   ├── admin/               # Admin dashboard and modules
  │   │   ├── residents/
  │   │   ├── households/
  │   │   ├── certificates/
  │   │   ├── incidents/
  │   │   ├── blotter/
  │   │   ├── projects/
  │   │   ├── announcements/
  │   │   └── reports/
  │   └── staff/               # Staff dashboard
  ├── layout.tsx
  └── page.tsx

/components
  ├── ui/                      # shadcn/ui components
  ├── dashboard-layout.tsx     # Reusable dashboard wrapper
  └── resident-form.tsx        # Resident management form

/lib
  ├── supabase/
  │   ├── client.ts            # Browser client
  │   ├── server.ts            # Server client
  │   └── proxy.ts             # Session proxy
  ├── api.ts                   # Server Actions for data operations
  ├── types.ts                 # TypeScript type definitions
  └── utils.ts                 # Utility functions

/middleware.ts                  # Next.js middleware for route protection
```

## Key Implementation Details

### Authentication Flow
1. User signs up with email and password
2. PostgreSQL trigger auto-creates user profile
3. User confirms email (required before data access)
4. Session management via Supabase JWT
5. Middleware protects routes based on authentication status

### Data Management
- Server Actions for all CRUD operations
- Automatic user ID injection for audit trails
- RLS policies enforce data access rules
- Optimistic updates for responsive UX

### Role-Based Access
- Users assigned admin or staff role on signup
- Dashboard sidebar shows relevant modules per role
- API-level RLS policies restrict data visibility
- Admin-only features locked behind middleware

## Features Implemented

### Completed Modules ✓
- Authentication with email/password
- Admin & Staff dashboards with analytics
- Residents module with full CRUD
- Households and member management
- Certificate issuance workflow
- Incident reporting system
- Blotter record management
- Projects tracking
- Announcements management
- Responsive mobile design

### Dashboard Analytics
- Resident growth trends
- Gender distribution charts
- Certificate statistics
- Incident severity tracking
- Project budget monitoring
- Staff task completion rates

## Usage Examples

### Adding a Resident
1. Navigate to Admin Dashboard → Residents
2. Click "Add Resident"
3. Fill in personal, contact, and address information
4. Submit to save to database

### Processing Certificates
1. Go to Certificates module
2. View pending requests
3. Click approve/reject button
4. Status updates in real-time

### Creating Announcements
1. Access Announcements module
2. Click "Create Announcement"
3. Set priority and publication date
4. Publish to make visible to community

## Security Considerations

- All data is encrypted in transit (HTTPS)
- Row Level Security prevents unauthorized access
- User sessions expire automatically
- Audit logs track all modifications
- Input validation prevents SQL injection
- CSRF protection via Supabase session tokens

## Performance Optimizations

- Server-side rendering for initial page load
- Incremental Static Regeneration for cached pages
- Image optimization with Next.js Image component
- Database query optimization with proper indexing
- Browser caching via HTTP headers
- Lazy loading of dashboard components

## Testing

The system includes mock data for demonstration:
- 3+ sample residents in the database
- Certificate request examples
- Incident reports with various statuses
- Community project demonstrations
- Announcement samples

## Support & Maintenance

### Common Tasks
- **Adding new users**: System automatically creates profiles on signup
- **Backing up data**: Use Supabase backup features
- **Database maintenance**: RLS policies handle access control
- **Scaling**: PostgreSQL in Supabase handles growth

### Known Limitations
- Real-time updates use polling (not WebSockets)
- File uploads not yet implemented (certificates stored as URLs)
- Email notifications require external service integration
- SMS notifications not built-in

## Future Enhancements

- Real-time notifications with WebSockets
- Document/file upload for certificates
- SMS and email integration
- Advanced reporting with data export
- Mobile native apps
- QR code generation for credentials
- Integration with Philippine ID systems

## License

Official Barangay Government System - All Rights Reserved

## Support

For technical support or feature requests, please contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: March 2024  
**Status**: Production Ready
