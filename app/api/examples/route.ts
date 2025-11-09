import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const take = parseInt(searchParams.get('take') || '50', 10)
    const search = searchParams.get('search') || ''

    const where = search
      ? {
          OR: [
            { title: { contains: search, mode: 'insensitive' } },
            { description: { contains: search, mode: 'insensitive' } },
          ],
        }
      : {}

    const [examples, total] = await Promise.all([
      prisma.example.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        take,
        include: { categories: { include: { category: true } } },
      }),
      prisma.example.count({ where }),
    ])

    const mapped = examples.map((ex) => ({
      ...ex,
      categories: ex.categories.map((ec) => ({ id: ec.category.id, name: ec.category.name, slug: ec.category.slug })),
    }))

    return NextResponse.json({ examples: mapped, total })
  } catch (error) {
    console.error('Examples GET error:', error)
    return NextResponse.json({ error: 'Failed to fetch examples' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, slug, description, body: content, imageUrl, monthlyRevenue, categories } = body

    const created = await prisma.example.create({
      data: {
        title,
        slug,
        description,
        body: content || '',
        imageUrl,
        monthlyRevenue: monthlyRevenue || 0,
        categories: categories && Array.isArray(categories)
          ? {
              create: categories.map((c: any) => ({
                category: { connect: { id: c.id } },
              })),
            }
          : undefined,
      },
      include: { categories: { include: { category: true } } },
    })

    return NextResponse.json(created, { status: 201 })
  } catch (error) {
    console.error('Examples POST error:', error)
    return NextResponse.json({ error: 'Failed to create example' }, { status: 500 })
  }
}







