import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET - Listar tags populares
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const limit = parseInt(searchParams.get('limit') || '20')
    const search = searchParams.get('search')

    const where: any = {}
    
    if (search) {
      where.name = {
        contains: search,
        mode: 'insensitive'
      }
    }

    const tags = await prisma.tag.findMany({
      where,
      orderBy: {
        usageCount: 'desc'
      },
      take: limit,
      include: {
        _count: {
          select: {
            questions: true
          }
        }
      }
    })

    return NextResponse.json(tags)

  } catch (error) {
    console.error('Erro ao buscar tags:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}