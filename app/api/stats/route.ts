import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// Cache stats for 30 seconds to improve performance
let cachedStats: any = null
let cacheTimestamp = 0
const CACHE_DURATION = 30000 // 30 seconds

export async function GET() {
  try {
    // Return cached data if still valid
    const now = Date.now()
    if (cachedStats && (now - cacheTimestamp) < CACHE_DURATION) {
      return NextResponse.json(cachedStats)
    }

    // Fetch counts directly from database - optimized parallel queries
    const [examplesCount, categoriesCount, subscriptionsCount, usersCount, recentExamples, recentSubscriptions, recentUsers] = await Promise.all([
      prisma.example.count(),
      prisma.category.count(),
      prisma.subscription.count(),
      prisma.user.count(),
      // Fetch recent items in parallel with counts
      prisma.example.findMany({ 
        orderBy: { createdAt: 'desc' }, 
        take: 5,
        select: {
          id: true,
          title: true,
          description: true,
          createdAt: true,
        }
      }),
      prisma.subscription.findMany({ 
        orderBy: { createdAt: 'desc' }, 
        take: 5,
        select: {
          id: true,
          email: true,
          createdAt: true,
        }
      }),
      prisma.user.findMany({ 
        orderBy: { createdAt: 'desc' }, 
        take: 5, 
        select: { 
          id: true, 
          email: true, 
          name: true, 
          createdAt: true 
        } 
      }),
    ])

    const result = {
      totals: {
        examples: examplesCount,
        categories: categoriesCount,
        subscriptions: subscriptionsCount,
        users: usersCount,
      },
      recent: {
        examples: recentExamples,
        subscriptions: recentSubscriptions,
        users: recentUsers,
      },
    }

    // Cache the result
    cachedStats = result
    cacheTimestamp = now

    return NextResponse.json(result)
  } catch (error: any) {
    console.error('Stats API error:', error)
    console.error('Error details:', {
      message: error?.message,
      code: error?.code,
      meta: error?.meta,
    })
    
    // Return cached data if available, otherwise return zeros
    if (cachedStats) {
      return NextResponse.json(cachedStats)
    }
    
    return NextResponse.json({
      totals: {
        examples: 0,
        categories: 0,
        subscriptions: 0,
        users: 0,
      },
      recent: {
        examples: [],
        subscriptions: [],
        users: [],
      },
      error: error?.message || 'Database connection issue',
    })
  }
}






