import { NextRequest, NextResponse } from 'next/server';
import { API_ENDPOINTS } from '@/lib/config';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Fetch by slug or ID - try slug first
    const url = `${API_ENDPOINTS.examples}/${params.id}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      // If not found by slug, try fetching all and filtering by ID
      const allResponse = await fetch(API_ENDPOINTS.examples);
      const allData = await allResponse.json();
      const example = allData.examples?.find((ex: any) => ex.id === params.id);
      
      if (example) {
        return NextResponse.json(example);
      }
      
      return NextResponse.json(
        { error: 'Example not found' },
        { status: 404 }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Proxy error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch example' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const sessionCookie = request.cookies.get('session');
    
    // Note: You'll need to create PUT/DELETE endpoints in the public site
    // For now, we'll use a proxy approach
    const response = await fetch(`${API_ENDPOINTS.examples}/${params.id}`, {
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
      { error: 'Failed to update example' },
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
    
    const response = await fetch(`${API_ENDPOINTS.examples}/${params.id}`, {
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
      { error: 'Failed to delete example' },
      { status: 500 }
    );
  }
}









