"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartConfig, ChartContainer, ChartTooltip } from "@/components/ui/chart"
import { WeeklyTrend } from "@/lib/types"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

interface AttendanceChartProps {
  data: WeeklyTrend[]
}

const chartConfig = {
  present: {
    label: "Present",
    color: "hsl(217, 91%, 60%)", // Blue color for present
  },
  absent: {
    label: "Absent", 
    color: "hsl(45, 93%, 58%)", // Yellow color for absent
  },
} satisfies ChartConfig

export function AttendanceChart({ data }: AttendanceChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Attendance Trends</CardTitle>
        <CardDescription>
          Employee attendance patterns over the past week
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <XAxis
              dataKey="day"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              fontSize={12}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={12}
            />
            <ChartTooltip
              cursor={{ fill: 'rgba(0, 0, 0, 0.1)' }}
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="rounded-lg border bg-background p-2 shadow-md">
                      <div className="grid grid-cols-1 gap-2">
                        <div className="flex flex-col">
                          <span className="text-[0.70rem] uppercase text-muted-foreground">
                            {label}
                          </span>
                          {payload.map((entry, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <div
                                className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
                                style={{ backgroundColor: entry.color }}
                              />
                              <span className="text-sm font-medium">
                                {entry.dataKey}: {entry.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                }
                return null
              }}
            />
            <Bar 
              dataKey="present" 
              fill="var(--color-present)" 
              radius={[4, 4, 0, 0]}
              stroke="var(--color-present)"
              strokeWidth={1}
            />
            <Bar 
              dataKey="absent" 
              fill="var(--color-absent)" 
              radius={[4, 4, 0, 0]}
              stroke="var(--color-absent)"
              strokeWidth={1}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
