"use client"

import { useEffect, useState } from "react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { ThemeToggle } from "@/components/theme-toggle"
import { DashboardStats } from "@/components/dashboard/dashboard-stats"
import { AttendanceChart } from "@/components/dashboard/attendance-chart"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { getAttendanceStats, getWeeklyTrends, getEmployees } from "@/lib/mock-api"
import { AttendanceStats, WeeklyTrend, Employee, Company } from "@/types"
import { Skeleton } from "@/components/ui/skeleton"

export default function Dashboard() {
  const [stats, setStats] = useState<AttendanceStats | null>(null)
  const [weeklyTrends, setWeeklyTrends] = useState<WeeklyTrend[]>([])
  const [employees, setEmployees] = useState<Employee[]>([])
  const [company, setCompany] = useState<Company | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsData, trendsData, employeesData, companyResponse] = await Promise.all([
          getAttendanceStats(),
          getWeeklyTrends(),
          getEmployees(),
          fetch('/api/company').then(res => res.json())
        ])
        
        setStats(statsData)
        setWeeklyTrends(trendsData)
        setEmployees(employeesData.data)
        if (companyResponse.success) {
          setCompany(companyResponse.data)
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12 border-b">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <div className="flex items-center gap-2">
              <Skeleton className="h-6 w-48" />
            </div>
          </div>
          <div className="ml-auto px-4">
            <ThemeToggle />
          </div>
        </header>
        <div className="flex-1 space-y-4 p-4 pt-0">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Skeleton className="h-80 col-span-4" />
            <Skeleton className="h-80 col-span-3" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12 border-b">
        <div className="flex items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-lg font-semibold truncate">
            {company?.company_name || "Dashboard"}
          </h1>
        </div>
        <div className="ml-auto px-4">
          <ThemeToggle />
        </div>
      </header>
      <div className="flex-1 space-y-4 p-4 pt-0">
        {stats && <DashboardStats stats={stats} />}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <div className="col-span-4">
            <AttendanceChart data={weeklyTrends} />
          </div>
          <div className="col-span-3">
            <RecentActivity employees={employees} />
          </div>
        </div>
      </div>
    </div>
  )
}
