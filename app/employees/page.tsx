"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { getEmployees } from "@/lib/mock-api"
import { Employee } from "@/lib/types"
import { Plus, Search, Edit, Trash2, X } from 'lucide-react'
import Link from "next/link"

export default function EmployeesPage() {
  const searchParams = useSearchParams()
  const filter = searchParams.get('filter')
  
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const data = await getEmployees()
        setEmployees(data.data)
      } catch (error) {
        console.error('Error fetching employees:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEmployees()
  }, [])

  const getFilteredEmployees = () => {
    let filtered = employees

    // Apply filter based on query parameter
    switch (filter) {
      case 'present':
        filtered = employees.filter(emp => emp.check_in !== null)
        break
      case 'wfh':
        filtered = employees.filter(emp => emp.is_wfh)
        break
      case 'below-avg':
        filtered = employees.filter(emp => emp.is_below_avg_hours)
        break
      case 'active':
        filtered = employees.filter(emp => emp.is_active)
        break
      case 'inactive':
        filtered = employees.filter(emp => !emp.is_active)
        break
      default:
        filtered = employees
    }

    // Apply search term filter
    if (searchTerm) {
      filtered = filtered.filter(employee =>
        `${employee.first_name} ${employee.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (employee.role && employee.role.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    return filtered
  }

  const getFilterTitle = () => {
    switch (filter) {
      case 'present':
        return 'Present Today'
      case 'wfh':
        return 'Work From Home'
      case 'below-avg':
        return 'Below Average Hours'
      case 'active':
        return 'Active Employees'
      case 'inactive':
        return 'Inactive Employees'
      default:
        return 'All Employees'
    }
  }

  const filteredEmployees = getFilteredEmployees()

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <PageHeader title="Employees">
        {filter && (
          <div className="flex items-center gap-2 ml-4">
            <Badge variant="secondary" className="flex items-center gap-1">
              {getFilterTitle()}
              <Button
                variant="ghost"
                size="sm"
                className="h-4 w-4 p-0 hover:bg-transparent"
                asChild
              >
                <Link href="/employees">
                  <X className="h-3 w-3" />
                </Link>
              </Button>
            </Badge>
          </div>
        )}
      </PageHeader>
      
      <div className="flex-1 space-y-4 p-4 pt-0">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>
                  {getFilterTitle()} ({filteredEmployees.length})
                </CardTitle>
                <CardDescription>
                  {filter 
                    ? `Showing employees filtered by: ${getFilterTitle().toLowerCase()}`
                    : "Manage your organization's employees"
                  }
                </CardDescription>
              </div>
              <Button asChild>
                <Link href="/employees/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Employee
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search employees..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
              {filter && (
                <Button variant="outline" asChild>
                  <Link href="/employees">
                    <X className="mr-2 h-4 w-4" />
                    Clear Filter
                  </Link>
                </Button>
              )}
            </div>
            
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Working Hours</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                      <TableRow key={i}>
                        <TableCell colSpan={6} className="text-center">
                          Loading...
                        </TableCell>
                      </TableRow>
                    ))
                  ) : filteredEmployees.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center">
                        {filter ? `No employees found for filter: ${getFilterTitle()}` : "No employees found"}
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredEmployees.map((employee) => (
                      <TableRow key={employee.id}>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <Avatar>
                              <AvatarImage src={employee.prof_img || undefined} />
                              <AvatarFallback>
                                {employee.first_name[0]}{employee.last_name[0]}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">
                                {employee.first_name} {employee.last_name}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {employee.email}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">
                            {employee.role || 'Employee'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{employee.mobile}</div>
                            <div className="text-muted-foreground">
                              {employee.gender_display}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col space-y-1">
                            <Badge variant={employee.is_active ? "default" : "destructive"}>
                              {employee.is_active ? "Active" : "Inactive"}
                            </Badge>
                            {employee.is_wfh && (
                              <Badge variant="outline">WFH</Badge>
                            )}
                            {employee.check_in && (
                              <Badge variant="outline" className="text-green-600">
                                Present
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{employee.avg_working_hour}h avg</div>
                            {employee.is_below_avg_hours && (
                              <div className="text-red-500 text-xs">Below average</div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button variant="ghost" size="sm" asChild>
                              <Link href={`/employees/${employee.id}/edit`}>
                                <Edit className="h-4 w-4" />
                              </Link>
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
