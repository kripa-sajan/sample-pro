"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { ArrowLeft, Save } from 'lucide-react'
import Link from "next/link"
import { getEmployee } from "@/lib/mock-api"
import { Employee } from "@/lib/types"
import { PageHeader } from "@/components/page-header"

export default function EditEmployeePage() {
  const params = useParams()
  const router = useRouter()
  const [employee, setEmployee] = useState<Employee | null>(null)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    mobile: "",
    role: "",
    gender: "",
    is_active: true,
    is_wfh: false,
    is_whatsapp: true,
    is_sms: true,
  })

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const employeeData = await getEmployee(Number(params.id))
        if (employeeData) {
          setEmployee(employeeData)
          setFormData({
            first_name: employeeData.first_name,
            last_name: employeeData.last_name,
            email: employeeData.email,
            mobile: employeeData.mobile,
            role: employeeData.role || "",
            gender: employeeData.gender,
            is_active: employeeData.is_active,
            is_wfh: employeeData.is_wfh,
            is_whatsapp: employeeData.is_whatsapp,
            is_sms: employeeData.is_sms,
          })
        }
      } catch (error) {
        console.error('Error fetching employee:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEmployee()
  }, [params.id])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Updating employee:", formData)
    router.push("/employees")
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  if (loading) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="flex items-center justify-center h-64">
          Loading...
        </div>
      </div>
    )
  }

  if (!employee) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="flex items-center justify-center h-64">
          Employee not found
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <PageHeader title="Edit Employee">
        <Button variant="ghost" size="sm" asChild className="ml-4">
          <Link href="/employees">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Employees
          </Link>
        </Button>
      </PageHeader>
      
      <div className="flex-1 space-y-4 p-4 pt-0">
        <Card>
          <CardHeader>
            <CardTitle>Edit Employee</CardTitle>
            <CardDescription>
              Update employee information for {employee.first_name} {employee.last_name}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="first_name">First Name</Label>
                  <Input
                    id="first_name"
                    value={formData.first_name}
                    onChange={(e) => handleInputChange("first_name", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last_name">Last Name</Label>
                  <Input
                    id="last_name"
                    value={formData.last_name}
                    onChange={(e) => handleInputChange("last_name", e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mobile">Mobile</Label>
                  <Input
                    id="mobile"
                    value={formData.mobile}
                    onChange={(e) => handleInputChange("mobile", e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => handleInputChange("role", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Admin">Admin</SelectItem>
                      <SelectItem value="Manager">Manager</SelectItem>
                      <SelectItem value="Developer">Developer</SelectItem>
                      <SelectItem value="Designer">Designer</SelectItem>
                      <SelectItem value="HR">HR</SelectItem>
                      <SelectItem value="Tester">Tester</SelectItem>
                      <SelectItem value="Consultant">Consultant</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="M">Male</SelectItem>
                      <SelectItem value="F">Female</SelectItem>
                      <SelectItem value="O">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="is_active">Active Employee</Label>
                    <div className="text-sm text-muted-foreground">
                      Employee can access the system
                    </div>
                  </div>
                  <Switch
                    id="is_active"
                    checked={formData.is_active}
                    onCheckedChange={(checked) => handleInputChange("is_active", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="is_wfh">Work From Home</Label>
                    <div className="text-sm text-muted-foreground">
                      Employee works remotely
                    </div>
                  </div>
                  <Switch
                    id="is_wfh"
                    checked={formData.is_wfh}
                    onCheckedChange={(checked) => handleInputChange("is_wfh", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="is_whatsapp">WhatsApp Notifications</Label>
                    <div className="text-sm text-muted-foreground">
                      Send notifications via WhatsApp
                    </div>
                  </div>
                  <Switch
                    id="is_whatsapp"
                    checked={formData.is_whatsapp}
                    onCheckedChange={(checked) => handleInputChange("is_whatsapp", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="is_sms">SMS Notifications</Label>
                    <div className="text-sm text-muted-foreground">
                      Send notifications via SMS
                    </div>
                  </div>
                  <Switch
                    id="is_sms"
                    checked={formData.is_sms}
                    onCheckedChange={(checked) => handleInputChange("is_sms", checked)}
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" asChild>
                  <Link href="/employees">Cancel</Link>
                </Button>
                <Button type="submit">
                  <Save className="mr-2 h-4 w-4" />
                  Update Employee
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
