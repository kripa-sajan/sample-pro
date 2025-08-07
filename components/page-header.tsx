"use client"

import { useEffect, useState } from "react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { ThemeToggle } from "@/components/theme-toggle"
import { Company } from "@/lib/types"

interface PageHeaderProps {
  title: string
  children?: React.ReactNode
}

export function PageHeader({ title, children }: PageHeaderProps) {
  const [company, setCompany] = useState<Company | null>(null)

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const response = await fetch('/api/company')
        const data = await response.json()
        if (data.success) {
          setCompany(data.data)
        }
      } catch (error) {
        console.error('Error fetching company:', error)
      }
    }

    fetchCompany()
  }, [])

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12 border-b">
      <div className="flex items-center gap-2 px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <div className="flex items-center gap-2">
          <h1 className="text-lg font-semibold">{title}</h1>
          {company && (
            <>
              <Separator orientation="vertical" className="h-4" />
              <span className="text-sm text-muted-foreground truncate max-w-xs">
                {company.company_name}
              </span>
            </>
          )}
        </div>
        {children}
      </div>
      <div className="ml-auto px-4">
        <ThemeToggle />
      </div>
    </header>
  )
}
