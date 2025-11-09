import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // Test database connection
    await prisma.$connect()
    
    // Test queries
    const [examplesCount, usersCount] = await Promise.all([
      prisma.example.count(),
      prisma.user.count(),
    ])

    return NextResponse.json({
      connected: true,
      examplesCount,
      usersCount,
      message: 'Database connection successful',
    })
  } catch (error: any) {
    return NextResponse.json({
      connected: false,
      error: error?.message,
      code: error?.code,
      meta: error?.meta,
    }, { status: 500 })
  }
}

