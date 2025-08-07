"use client"

import { useEffect, useState } from "react"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Company, CompanyResponse } from "@/lib/types"
import { Building2, MapPin, Clock, Gauge, Shield, Calendar } from 'lucide-react'

export default function ProfilePage() {
  const [company, setCompany] = useState<Company | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const response = await fetch('/api/company')
        const data: CompanyResponse = await response.json()
        
        if (data.success) {
          setCompany(data.data)
        } else {
          setError('Failed to fetch company data')
        }
      } catch (err) {
        setError('Error fetching company data')
        console.error('Error:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchCompany()
  }, [])

  const getPunchModeLabel = (mode: string) => {
    switch (mode) {
      case 'S': return 'Standard'
      case 'B': return 'Biometric'
      case 'G': return 'GPS'
      default: return mode
    }
  }

  const getIntervalLabel = (interval: string) => {
    switch (interval) {
      case 'D': return 'Daily'
      case 'W': return 'Weekly'
      case 'M': return 'Monthly'
      default: return interval
    }
  }

  if (loading) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <PageHeader title="Company Profile" />
        <div className="flex-1 space-y-4 p-4 pt-0">
          <Skeleton className="h-64 w-full" />
          <div className="grid gap-4 md:grid-cols-2">
            <Skeleton className="h-48" />
            <Skeleton className="h-48" />
          </div>
        </div>
      </div>
    )
  }

  if (error || !company) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <PageHeader title="Company Profile" />
        <div className="flex-1 flex items-center justify-center">
          <Card className="w-full max-w-md">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-muted-foreground">{error || 'Company data not found'}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <PageHeader title="Company Profile" />
      
      <div className="flex-1 space-y-6 p-4 pt-0">
        {/* Main Company Info Card */}
        <Card>
          <CardHeader>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                  {company.company_img ? (
                    <img 
                      src={company.company_img || "/placeholder.svg"} 
                      alt={company.company_name}
                      className="w-16 h-16 rounded-lg object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        target.nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                  ) : null}
                  <Building2 className={`h-8 w-8 text-muted-foreground ${company.company_img ? 'hidden' : ''}`} />
                </div>
              </div>
              <div className="flex-1">
                <CardTitle className="text-xl">{company.company_name}</CardTitle>
                <CardDescription className="mt-2">
                  Company ID: {company.id}
                </CardDescription>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant={company.is_admin ? "default" : "secondary"}>
                    {company.is_admin ? "Admin Access" : "Standard Access"}
                  </Badge>
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Location & Settings Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* Location Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Location Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Coordinates</label>
                <p className="text-sm">
                  {company.latitude.toFixed(6)}, {company.longitude.toFixed(6)}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Perimeter (km)</label>
                <p className="text-sm">{company.perimeter}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Travel Speed Threshold</label>
                <p className="text-sm">{company.travel_speed_threshold} km/h</p>
              </div>
            </CardContent>
          </Card>

          {/* Work Configuration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Work Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-muted-foreground">Daily Working Hours</label>
                <p className="text-sm">{company.daily_working_hours} hours</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Work Summary Interval</label>
                <p className="text-sm">{getIntervalLabel(company.work_summary_interval)}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Punch Mode</label>
                <p className="text-sm">{getPunchModeLabel(company.punch_mode)}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* System Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gauge className="h-5 w-5" />
              System Information
            </CardTitle>
            <CardDescription>
              Current system configuration and access levels
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Access Level</p>
                  <p className="text-sm text-muted-foreground">
                    {company.is_admin ? "Administrator" : "Standard User"}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Reporting</p>
                  <p className="text-sm text-muted-foreground">
                    {getIntervalLabel(company.work_summary_interval)} Summary
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Building2 className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Company ID</p>
                  <p className="text-sm text-muted-foreground">#{company.id}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
