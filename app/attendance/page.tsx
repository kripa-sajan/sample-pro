"use client"

import { useEffect, useState } from "react"
import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { getPunchHistory } from "@/lib/mock-api"
import { Clock, Calendar } from 'lucide-react'

interface PunchRecord {
  id: number
  name: string
  checkIn: string | null
  checkOut: string | null
  workingHours: number
}

export default function AttendancePage() {
  const [punchHistory, setPunchHistory] = useState<PunchRecord[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPunchHistory = async () => {
      try {
        const data = await getPunchHistory()
        setPunchHistory(data)
      } catch (error) {
        console.error('Error fetching punch history:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPunchHistory()
  }, [])

  const formatTime = (timeString: string | null) => {
    if (!timeString) return '-'
    return new Date(timeString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatDate = (timeString: string | null) => {
    if (!timeString) return '-'
    return new Date(timeString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <PageHeader title="Attendance" />
      
      <div className="flex-1 space-y-4 p-4 pt-0">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Check-ins</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{punchHistory.length}</div>
              <p className="text-xs text-muted-foreground">
                Employees checked in today
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">On Time</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {punchHistory.filter(p => p.checkIn && new Date(p.checkIn).getHours() <= 9).length}
              </div>
              <p className="text-xs text-muted-foreground">
                Before 9:00 AM
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Late Arrivals</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {punchHistory.filter(p => p.checkIn && new Date(p.checkIn).getHours() > 9).length}
              </div>
              <p className="text-xs text-muted-foreground">
                After 9:00 AM
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Still Working</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {punchHistory.filter(p => p.checkIn && !p.checkOut).length}
              </div>
              <p className="text-xs text-muted-foreground">
                Not checked out yet
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Today's Punch Records</CardTitle>
            <CardDescription>
              Employee check-in and check-out times for today
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Check In</TableHead>
                    <TableHead>Check Out</TableHead>
                    <TableHead>Working Hours</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center">
                        Loading...
                      </TableCell>
                    </TableRow>
                  ) : punchHistory.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center">
                        No punch records found for today
                      </TableCell>
                    </TableRow>
                  ) : (
                    punchHistory.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell className="font-medium">
                          {record.name}
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            <span>{formatTime(record.checkIn)}</span>
                            <span className="text-xs text-muted-foreground">
                              {formatDate(record.checkIn)}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            <span>{formatTime(record.checkOut)}</span>
                            <span className="text-xs text-muted-foreground">
                              {formatDate(record.checkOut)}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          {record.workingHours}h
                        </TableCell>
                        <TableCell>
                          {record.checkOut ? (
                            <Badge variant="secondary">Completed</Badge>
                          ) : (
                            <Badge variant="default">Working</Badge>
                          )}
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
