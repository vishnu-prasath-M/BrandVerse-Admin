import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const example = await prisma.example.findFirst({
      where: { OR: [{ id: params.id }, { slug: params.id }] },
      include: { categories: { include: { category: true } } },
    })

    if (!example) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    const mapped = {
      ...example,
      categories: example.categories.map((ec) => ({ id: ec.category.id, name: ec.category.name, slug: ec.category.slug })),
    }

    return NextResponse.json(mapped)
  } catch (error) {
    console.error('Example GET error:', error)
    return NextResponse.json({ error: 'Failed to fetch example' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { title, slug, description, body: content, imageUrl, monthlyRevenue, categories } = body

    // Update example core fields
    const updated = await prisma.example.update({
      where: { id: params.id },
      data: {
        title,
        slug,
        description,
        body: content,
        imageUrl,
        monthlyRevenue,
      },
      include: { categories: true },
    })

    // If categories provided, reset and connect
    if (Array.isArray(categories)) {
      await prisma.exampleCategory.deleteMany({ where: { exampleId: params.id } })
      await prisma.exampleCategory.createMany({
        data: categories.map((c: any) => ({ exampleId: params.id, categoryId: c.id })),
        skipDuplicates: true,
      })
    }

    const result = await prisma.example.findUnique({
      where: { id: params.id },
      include: { categories: { include: { category: true } } },
    })

    return NextResponse.json(result)
  } catch (error) {
    console.error('Example PUT error:', error)
    return NextResponse.json({ error: 'Failed to update example' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.example.delete({ where: { id: params.id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Example DELETE error:', error)
    return NextResponse.json({ error: 'Failed to delete example' }, { status: 500 })
  }
}







