import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Page } from '@/lib/types';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const pages = db.read<Page[]>('pages.json', []);
    const page = pages.find(p => p.id === params.id);

    if (!page) {
      return NextResponse.json(
        { error: 'Page not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(page);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch page' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const data = await request.json();
    const pages = db.read<Page[]>('pages.json', []);
    const index = pages.findIndex(p => p.id === params.id);

    if (index === -1) {
      return NextResponse.json(
        { error: 'Page not found' },
        { status: 404 }
      );
    }

    pages[index] = {
      ...pages[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    db.write('pages.json', pages);

    return NextResponse.json(pages[index]);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update page' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const pages = db.read<Page[]>('pages.json', []);
    const filtered = pages.filter(p => p.id !== params.id);

    if (filtered.length === pages.length) {
      return NextResponse.json(
        { error: 'Page not found' },
        { status: 404 }
      );
    }

    db.write('pages.json', filtered);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete page' },
      { status: 500 }
    );
  }
}










