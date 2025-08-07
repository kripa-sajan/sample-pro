"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Employee } from "@/lib/types"
import { useRouter } from "next/navigation"

interface RecentActivityProps {
  employees: Employee[]
}

export function RecentActivity({ employees }: RecentActivityProps) {
  const router = useRouter()
  
  const recentCheckIns = employees
    .filter(emp => emp.check_in !== null)
    .sort((a, b) => new Date(b.check_in!).getTime() - new Date(a.check_in!).getTime())
    .slice(0, 5)

  const handleEmployeeClick = (employeeId: number) => {
    router.push(`/employees/${employeeId}/edit`)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Check-ins</CardTitle>
        <CardDescription>
          Latest employee check-ins today
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {recentCheckIns.map((employee) => (
            <div 
              key={employee.id} 
              className="flex items-center cursor-pointer hover:bg-muted/50 p-2 rounded-md transition-colors"
              onClick={() => handleEmployeeClick(employee.id)}
            >
              <Avatar className="h-9 w-9">
                <AvatarImage src={employee.prof_img || undefined} alt="Avatar" />
                <AvatarFallback>
                  {employee.first_name[0]}{employee.last_name[0]}
                </AvatarFallback>
              </Avatar>
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none">
                  {employee.first_name} {employee.last_name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {employee.role || 'Employee'}
                </p>
              </div>
              <div className="ml-auto font-medium">
                {new Date(employee.check_in!).toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
