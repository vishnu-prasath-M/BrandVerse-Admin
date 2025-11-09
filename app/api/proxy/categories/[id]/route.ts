import { NextRequest, NextResponse } from 'next/server';
import { API_ENDPOINTS } from '@/lib/config';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const sessionCookie = request.cookies.get('session');
    
    // Note: You'll need to create PUT endpoint in public site for categories
    const response = await fetch(`${API_ENDPOINTS.categories}/${params.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(sessionCookie && { Cookie: `session=${sessionCookie.value}` }),
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(data, { status: response.status });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Proxy error:', error);
    return NextResponse.json(
      { error: 'Failed to update category' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const sessionCookie = request.cookies.get('session');
    
    // Note: You'll need to create DELETE endpoint in public site for categories
    const response = await fetch(`${API_ENDPOINTS.categories}/${params.id}`, {
      method: 'DELETE',
      headers: {
        ...(sessionCookie && { Cookie: `session=${sessionCookie.value}` }),
      },
    });

    if (!response.ok) {
      const data = await response.json();
      return NextResponse.json(data, { status: response.status });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Proxy error:', error);
    return NextResponse.json(
      { error: 'Failed to delete category' },
      { status: 500 }
    );
  }
}









