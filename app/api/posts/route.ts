import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { Post } from '@/lib/types';

export async function GET() {
  try {
    const posts = db.read<Post[]>('posts.json', []);
    return NextResponse.json(posts);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch posts' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const posts = db.read<Post[]>('posts.json', []);
    
    const newPost: Post = {
      id: Date.now().toString(),
      title: data.title,
      slug: data.slug,
      excerpt: data.excerpt || '',
      content: data.content || '',
      featuredImage: data.featuredImage || '',
      author: data.author || '',
      status: data.status || 'draft',
      publishedAt: data.status === 'published' ? new Date().toISOString() : undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      tags: data.tags || [],
    };

    posts.push(newPost);
    db.write('posts.json', posts);

    return NextResponse.json(newPost, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create post' },
      { status: 500 }
    );
  }
}










