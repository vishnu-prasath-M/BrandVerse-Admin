import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Page } from '@/lib/types';

export async function GET() {
  try {
    const pages = db.read<Page[]>('pages.json', []);
    return NextResponse.json(pages);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch pages' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const pages = db.read<Page[]>('pages.json', []);
    
    const newPage: Page = {
      id: Date.now().toString(),
      title: data.title,
      slug: data.slug,
      content: data.content || '',
      status: data.status || 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    pages.push(newPage);
    db.write('pages.json', pages);

    return NextResponse.json(newPage, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create page' },
      { status: 500 }
    );
  }
}










