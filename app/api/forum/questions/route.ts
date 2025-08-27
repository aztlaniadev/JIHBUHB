import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getCurrentUser } from '@/lib/auth'
import { generateSlug } from '@/lib/utils'

const createQuestionSchema = z.object({
  title: z.string().min(10, 'Título deve ter pelo menos 10 caracteres'),
  content: z.string().min(20, 'Conteúdo deve ter pelo menos 20 caracteres'),
  categoryId: z.string().cuid('ID da categoria inválido'),
  tags: z.array(z.string()).min(1, 'Pelo menos uma tag é obrigatória').max(5, 'Máximo 5 tags'),
})

// GET - Listar perguntas
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const category = searchParams.get('category')
    const tag = searchParams.get('tag')
    const search = searchParams.get('search')
    const sort = searchParams.get('sort') || 'recent'

    const skip = (page - 1) * limit

    // Construir filtros
    const where: any = {}
    
    if (category) {
      where.categoryId = category
    }
    
    if (tag) {
      where.tags = {
        some: {
          tag: {
            slug: tag
          }
        }
      }
    }
    
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } }
      ]
    }

    // Definir ordenação
    let orderBy: any = { createdAt: 'desc' }
    
    switch (sort) {
      case 'votes':
        orderBy = { votes: { _count: 'desc' } }
        break
      case 'answers':
        orderBy = { answers: { _count: 'desc' } }
        break
      case 'views':
        orderBy = { views: 'desc' }
        break
      case 'recent':
      default:
        orderBy = { createdAt: 'desc' }
        break
    }

    const [questions, total] = await Promise.all([
      prisma.question.findMany({
        where,
        orderBy,
        skip,
        take: limit,
        include: {
          author: {
            select: {
              id: true,
              name: true,
              username: true,
              avatar: true,
              reputation: true,
              level: true,
            }
          },
          category: {
            select: {
              id: true,
              name: true,
              slug: true,
              color: true,
            }
          },
          tags: {
            include: {
              tag: {
                select: {
                  id: true,
                  name: true,
                  slug: true,
                  color: true,
                }
              }
            }
          },
          votes: {
            select: {
              type: true,
            }
          },
          answers: {
            select: {
              id: true,
            }
          },
          _count: {
            select: {
              answers: true,
              votes: true,
              comments: true,
            }
          }
        }
      }),
      prisma.question.count({ where })
    ])

    // Calcular score de votação para cada pergunta
    const questionsWithScore = questions.map(question => {
      const score = question.votes.reduce((acc, vote) => {
        return acc + (vote.type === 'UP' ? 1 : -1)
      }, 0)

      return {
        ...question,
        score,
        votes: undefined, // Remover votos detalhados da resposta
      }
    })

    return NextResponse.json({
      questions: questionsWithScore,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      }
    })

  } catch (error) {
    console.error('Erro ao buscar perguntas:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

// POST - Criar pergunta
export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser(req)
    
    if (!user) {
      return NextResponse.json(
        { error: 'Não autorizado' },
        { status: 401 }
      )
    }

    const body = await req.json()
    const { title, content, categoryId, tags } = createQuestionSchema.parse(body)

    // Verificar se a categoria existe
    const category = await prisma.category.findUnique({
      where: { id: categoryId }
    })

    if (!category) {
      return NextResponse.json(
        { error: 'Categoria não encontrada' },
        { status: 404 }
      )
    }

    // Gerar slug único
    let slug = generateSlug(title)
    let slugExists = await prisma.question.findUnique({ where: { slug } })
    let counter = 1
    
    while (slugExists) {
      slug = `${generateSlug(title)}-${counter}`
      slugExists = await prisma.question.findUnique({ where: { slug } })
      counter++
    }

    // Processar tags
    const tagRecords = await Promise.all(
      tags.map(async (tagName) => {
        const tagSlug = generateSlug(tagName)
        
        // Criar tag se não existir
        const tag = await prisma.tag.upsert({
          where: { slug: tagSlug },
          create: {
            name: tagName,
            slug: tagSlug,
            usageCount: 1,
          },
          update: {
            usageCount: { increment: 1 }
          }
        })
        
        return tag
      })
    )

    // Criar pergunta
    const question = await prisma.question.create({
      data: {
        title,
        content,
        slug,
        authorId: user.id,
        categoryId,
        tags: {
          create: tagRecords.map(tag => ({
            tagId: tag.id
          }))
        }
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            username: true,
            avatar: true,
            reputation: true,
            level: true,
          }
        },
        category: true,
        tags: {
          include: {
            tag: true
          }
        }
      }
    })

    // Atualizar contadores
    await Promise.all([
      prisma.category.update({
        where: { id: categoryId },
        data: { questionCount: { increment: 1 } }
      }),
      prisma.user.update({
        where: { id: user.id },
        data: { points: { increment: 5 } } // 5 pontos por pergunta
      })
    ])

    return NextResponse.json({
      message: 'Pergunta criada com sucesso',
      question
    }, { status: 201 })

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Dados inválidos', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Erro ao criar pergunta:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}