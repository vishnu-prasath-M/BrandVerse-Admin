import { NextRequest, NextResponse } from 'next/server';
import { API_ENDPOINTS } from '@/lib/config';

export async function POST(request: NextRequest) {
  try {
    const sessionCookie = request.cookies.get('session');
    
    const response = await fetch(API_ENDPOINTS.auth.signout, {
      method: 'POST',
      headers: {
        ...(sessionCookie && { Cookie: `session=${sessionCookie.value}` }),
      },
    });

    const adminResponse = NextResponse.json({ success: true });
    adminResponse.cookies.delete('session');
    
    return adminResponse;
  } catch (error) {
    console.error('Proxy error:', error);
    const adminResponse = NextResponse.json({ success: true });
    adminResponse.cookies.delete('session');
    return adminResponse;
  }
}









