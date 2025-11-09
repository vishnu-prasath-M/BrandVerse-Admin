import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Analytics } from '@/lib/types';

export async function GET() {
  try {
    const analytics = db.read<Analytics>('analytics.json', {
      totalVisitors: 0,
      totalPageViews: 0,
      totalUsers: 0,
      totalPages: 0,
      totalPosts: 0,
      monthlyData: [],
    });

    // Update with current counts
    const pages = db.read('pages.json', []);
    const posts = db.read('posts.json', []);
    const users = db.read('users.json', []);

    analytics.totalPages = pages.length;
    analytics.totalPosts = posts.length;
    analytics.totalUsers = users.length;

    return NextResponse.json(analytics);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch analytics' },
      { status: 500 }
    );
  }
}










