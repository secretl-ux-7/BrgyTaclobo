'use client'

import React, { useState } from 'react'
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
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import type { Resident } from '@/lib/types'

interface ResidentFormProps {
  initialData?: Resident
  isEditing?: boolean
  onSubmit: (data: Partial<Resident>) => void
  isLoading?: boolean
}

export function ResidentForm({
  initialData,
  isEditing = false,
  onSubmit,
  isLoading = false,
}: ResidentFormProps) {
  const [formData, setFormData] = useState<Partial<Resident>>({
    first_name: initialData?.first_name || '',
    last_name: initialData?.last_name || '',
    middle_name: initialData?.middle_name || '',
    date_of_birth: initialData?.date_of_birth || '',
    gender: initialData?.gender || '',
    civil_status: initialData?.civil_status || '',
    occupation: initialData?.occupation || '',
    educational_attainment: initialData?.educational_attainment || '',
    religion: initialData?.religion || '',
    contact_number: initialData?.contact_number || '',
    email: initialData?.email || '',
    house_number: initialData?.house_number || '',
    street: initialData?.street || '',
    zone: initialData?.zone || '',
    barangay_name: initialData?.barangay_name || '',
    city: initialData?.city || '',
    province: initialData?.province || '',
    postal_code: initialData?.postal_code || '',
    voter_id: initialData?.voter_id || '',
    ssn: initialData?.ssn || '',
    voter_status: initialData?.voter_status || '',
    is_pwd: initialData?.is_pwd || false,
  })

  const handleChange = (field: string, value: unknown) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/dashboard/admin/residents">
          <Button variant="outline" size="icon" className="border-slate-700 hover:bg-slate-800">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-white">
            {isEditing ? 'Edit Resident' : 'Add New Resident'}
          </h1>
          <p className="text-slate-400">
            {isEditing ? 'Update resident information' : 'Register a new community member'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Information */}
        <Card className="bg-slate-900/50 border-slate-800 md:col-span-2">
          <CardHeader>
            <CardTitle className="text-white">Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label className="text-slate-300 mb-2 block">First Name</Label>
                <Input
                  value={formData.first_name || ''}
                  onChange={(e) => handleChange('first_name', e.target.value)}
                  required
                  className="bg-slate-800 border-slate-700 text-white"
                  placeholder="First name"
                />
              </div>
              <div>
                <Label className="text-slate-300 mb-2 block">Middle Name</Label>
                <Input
                  value={formData.middle_name || ''}
                  onChange={(e) => handleChange('middle_name', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                  placeholder="Middle name"
                />
              </div>
              <div>
                <Label className="text-slate-300 mb-2 block">Last Name</Label>
                <Input
                  value={formData.last_name || ''}
                  onChange={(e) => handleChange('last_name', e.target.value)}
                  required
                  className="bg-slate-800 border-slate-700 text-white"
                  placeholder="Last name"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-slate-300 mb-2 block">Date of Birth</Label>
                <Input
                  type="date"
                  value={formData.date_of_birth || ''}
                  onChange={(e) => handleChange('date_of_birth', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>
              <div>
                <Label className="text-slate-300 mb-2 block">Gender</Label>
                <Select value={formData.gender || ''} onValueChange={(v) => handleChange('gender', v)}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-slate-300 mb-2 block">Civil Status</Label>
                <Select value={formData.civil_status || ''} onValueChange={(v) => handleChange('civil_status', v)}>
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700">
                    <SelectItem value="Single">Single</SelectItem>
                    <SelectItem value="Married">Married</SelectItem>
                    <SelectItem value="Divorced">Divorced</SelectItem>
                    <SelectItem value="Widowed">Widowed</SelectItem>
                    <SelectItem value="Separated">Separated</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-slate-300 mb-2 block">Religion</Label>
                <Input
                  value={formData.religion || ''}
                  onChange={(e) => handleChange('religion', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                  placeholder="Religion"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-slate-300 mb-2 block">Occupation</Label>
                <Input
                  value={formData.occupation || ''}
                  onChange={(e) => handleChange('occupation', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                  placeholder="Occupation"
                />
              </div>
              <div>
                <Label className="text-slate-300 mb-2 block">Educational Attainment</Label>
                <Input
                  value={formData.educational_attainment || ''}
                  onChange={(e) => handleChange('educational_attainment', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                  placeholder="Educational attainment"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="bg-slate-900/50 border-slate-800 md:col-span-2">
          <CardHeader>
            <CardTitle className="text-white">Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-slate-300 mb-2 block">Contact Number</Label>
                <Input
                  value={formData.contact_number || ''}
                  onChange={(e) => handleChange('contact_number', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                  placeholder="+63..."
                />
              </div>
              <div>
                <Label className="text-slate-300 mb-2 block">Email</Label>
                <Input
                  type="email"
                  value={formData.email || ''}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                  placeholder="email@example.com"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Address Information */}
        <Card className="bg-slate-900/50 border-slate-800 md:col-span-2">
          <CardHeader>
            <CardTitle className="text-white">Address Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-slate-300 mb-2 block">House Number</Label>
                <Input
                  value={formData.house_number || ''}
                  onChange={(e) => handleChange('house_number', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                  placeholder="House number"
                />
              </div>
              <div>
                <Label className="text-slate-300 mb-2 block">Street</Label>
                <Input
                  value={formData.street || ''}
                  onChange={(e) => handleChange('street', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                  placeholder="Street name"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label className="text-slate-300 mb-2 block">Zone</Label>
                <Input
                  value={formData.zone || ''}
                  onChange={(e) => handleChange('zone', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                  placeholder="Zone"
                />
              </div>
              <div>
                <Label className="text-slate-300 mb-2 block">City</Label>
                <Input
                  value={formData.city || ''}
                  onChange={(e) => handleChange('city', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                  placeholder="City"
                />
              </div>
              <div>
                <Label className="text-slate-300 mb-2 block">Province</Label>
                <Input
                  value={formData.province || ''}
                  onChange={(e) => handleChange('province', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                  placeholder="Province"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-slate-300 mb-2 block">Postal Code</Label>
                <Input
                  value={formData.postal_code || ''}
                  onChange={(e) => handleChange('postal_code', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                  placeholder="Postal code"
                />
              </div>
              <div>
                <Label className="text-slate-300 mb-2 block">Barangay Name</Label>
                <Input
                  value={formData.barangay_name || ''}
                  onChange={(e) => handleChange('barangay_name', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                  placeholder="Barangay name"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Identification & Special Status */}
        <Card className="bg-slate-900/50 border-slate-800 md:col-span-2">
          <CardHeader>
            <CardTitle className="text-white">Identification & Special Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-slate-300 mb-2 block">Voter ID</Label>
                <Input
                  value={formData.voter_id || ''}
                  onChange={(e) => handleChange('voter_id', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                  placeholder="Voter ID"
                />
              </div>
              <div>
                <Label className="text-slate-300 mb-2 block">SSN</Label>
                <Input
                  value={formData.ssn || ''}
                  onChange={(e) => handleChange('ssn', e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white"
                  placeholder="Social Security Number"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Checkbox
                id="is_pwd"
                checked={formData.is_pwd || false}
                onCheckedChange={(checked) => handleChange('is_pwd', checked)}
                className="border-slate-600"
              />
              <label htmlFor="is_pwd" className="text-slate-300 cursor-pointer">
                Person with Disability (PWD)
              </label>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Form Actions */}
      <div className="flex gap-3 justify-end">
        <Link href="/dashboard/admin/residents">
          <Button variant="outline" className="border-slate-700 hover:bg-slate-800">
            Cancel
          </Button>
        </Link>
        <Button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700"
          disabled={isLoading}
        >
          {isLoading ? 'Saving...' : isEditing ? 'Update Resident' : 'Add Resident'}
        </Button>
      </div>
    </form>
  )
}
