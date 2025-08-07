"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AttendanceStats } from "@/lib/types"
import { Building2, Clock, Home, Users } from 'lucide-react'
import { useRouter } from "next/navigation"

interface DashboardStatsProps {
  stats: AttendanceStats
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  const router = useRouter()

  const handleCardClick = (filter: string) => {
    router.push(`/employees?filter=${filter}`)
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card 
        className="cursor-pointer hover:shadow-md transition-shadow"
        onClick={() => handleCardClick('all')}
      >
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalEmployees}</div>
          <p className="text-xs text-muted-foreground">
            Active employees in system
          </p>
        </CardContent>
      </Card>
      
      <Card 
        className="cursor-pointer hover:shadow-md transition-shadow"
        onClick={() => handleCardClick('present')}
      >
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Present Today</CardTitle>
          <Building2 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.presentToday}</div>
          <p className="text-xs text-muted-foreground">
            {Math.round((stats.presentToday / stats.totalEmployees) * 100)}% attendance rate
          </p>
        </CardContent>
      </Card>
      
      <Card 
        className="cursor-pointer hover:shadow-md transition-shadow"
        onClick={() => handleCardClick('wfh')}
      >
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Work From Home</CardTitle>
          <Home className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.workFromHome}</div>
          <p className="text-xs text-muted-foreground">
            Remote workers today
          </p>
        </CardContent>
      </Card>
      
      <Card 
        className="cursor-pointer hover:shadow-md transition-shadow"
        onClick={() => handleCardClick('below-avg')}
      >
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg Working Hours</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.avgWorkingHours}h</div>
          <p className="text-xs text-muted-foreground">
            Average per employee
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
