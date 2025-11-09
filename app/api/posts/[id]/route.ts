import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Post } from '@/lib/types';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const posts = db.read<Post[]>('posts.json', []);
    const post = posts.find(p => p.id === params.id);

    if (!post) {
      return NextResponse.json(
        { error: 'Post not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(post);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch post' },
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
    const posts = db.read<Post[]>('posts.json', []);
    const index = posts.findIndex(p => p.id === params.id);

    if (index === -1) {
      return NextResponse.json(
        { error: 'Post not found' },
        { status: 404 }
      );
    }

    posts[index] = {
      ...posts[index],
      ...data,
      publishedAt: data.status === 'published' && !posts[index].publishedAt
        ? new Date().toISOString()
        : posts[index].publishedAt,
      updatedAt: new Date().toISOString(),
    };

    db.write('posts.json', posts);

    return NextResponse.json(posts[index]);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update post' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const posts = db.read<Post[]>('posts.json', []);
    const filtered = posts.filter(p => p.id !== params.id);

    if (filtered.length === posts.length) {
      return NextResponse.json(
        { error: 'Post not found' },
        { status: 404 }
      );
    }

    db.write('posts.json', filtered);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete post' },
      { status: 500 }
    );
  }
}










