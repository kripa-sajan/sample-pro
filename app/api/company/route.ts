import { NextResponse } from 'next/server'

const company = {
  id: 2,
  company_name: "St. Joseph's Institute of Hotel Management & Catering Technology",
  company_img: "/media/company_images/photo_2025-04-16_10-18-10.jpg",
  latitude: 9.726569021994479,
  longitude: 76.72923869808753,
  perimeter: 3.5,
  travel_speed_threshold: 10,
  daily_working_hours: 8,
  work_summary_interval: "M",
  punch_mode: "S",
  is_admin: false
}

export async function GET() {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300))
    
    return NextResponse.json({
      success: true,
      data: company
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch company data' },
      { status: 500 }
    )
  }
}
