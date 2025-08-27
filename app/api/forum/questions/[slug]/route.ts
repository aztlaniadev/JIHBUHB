import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getCurrentUser } from '@/lib/auth'

interface Params {
  params: {
    slug: string
  }
}

// GET - Buscar pergunta específica
export async function GET(req: NextRequest, { params }: Params) {
  try {
    const { slug } = params

    const question = await prisma.question.findUnique({
      where: { slug },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            username: true,
            avatar: true,
            reputation: true,
            level: true,
            createdAt: true,
          }
        },
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
            color: true,
            icon: true,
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
        answers: {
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
            votes: {
              select: {
                type: true,
                userId: true,
              }
            },
            comments: {
              include: {
                author: {
                  select: {
                    id: true,
                    name: true,
                    username: true,
                    avatar: true,
                  }
                }
              },
              orderBy: {
                createdAt: 'asc'
              }
            },
            _count: {
              select: {
                votes: true,
                comments: true,
              }
            }
          },
          orderBy: [
            { isAccepted: 'desc' }, // Respostas aceitas primeiro
            { createdAt: 'asc' }     // Depois por data
          ]
        },
        votes: {
          select: {
            type: true,
            userId: true,
          }
        },
        comments: {
          include: {
            author: {
              select: {
                id: true,
                name: true,
                username: true,
                avatar: true,
              }
            }
          },
          orderBy: {
            createdAt: 'asc'
          }
        },
        acceptedAnswer: {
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
    })

    if (!question) {
      return NextResponse.json(
        { error: 'Pergunta não encontrada' },
        { status: 404 }
      )
    }

    // Incrementar visualizações
    await prisma.question.update({
      where: { slug },
      data: { views: { increment: 1 } }
    })

    // Calcular score da pergunta
    const questionScore = question.votes.reduce((acc, vote) => {
      return acc + (vote.type === 'UP' ? 1 : -1)
    }, 0)

    // Calcular scores das respostas
    const answersWithScore = question.answers.map(answer => {
      const score = answer.votes.reduce((acc, vote) => {
        return acc + (vote.type === 'UP' ? 1 : -1)
      }, 0)

      return {
        ...answer,
        score,
      }
    })

    const result = {
      ...question,
      score: questionScore,
      answers: answersWithScore,
    }

    return NextResponse.json(result)

  } catch (error) {
    console.error('Erro ao buscar pergunta:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

// PUT - Atualizar pergunta
export async function PUT(req: NextRequest, { params }: Params) {
  try {
    const user = await getCurrentUser(req)
    
    if (!user) {
      return NextResponse.json(
        { error: 'Não autorizado' },
        { status: 401 }
      )
    }

    const { slug } = params
    const body = await req.json()
    const { title, content } = body

    const question = await prisma.question.findUnique({
      where: { slug },
      select: { authorId: true }
    })

    if (!question) {
      return NextResponse.json(
        { error: 'Pergunta não encontrada' },
        { status: 404 }
      )
    }

    if (question.authorId !== user.id) {
      return NextResponse.json(
        { error: 'Sem permissão para editar esta pergunta' },
        { status: 403 }
      )
    }

    const updatedQuestion = await prisma.question.update({
      where: { slug },
      data: {
        title,
        content,
        updatedAt: new Date(),
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            username: true,
            avatar: true,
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

    return NextResponse.json({
      message: 'Pergunta atualizada com sucesso',
      question: updatedQuestion
    })

  } catch (error) {
    console.error('Erro ao atualizar pergunta:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

// DELETE - Deletar pergunta
export async function DELETE(req: NextRequest, { params }: Params) {
  try {
    const user = await getCurrentUser(req)
    
    if (!user) {
      return NextResponse.json(
        { error: 'Não autorizado' },
        { status: 401 }
      )
    }

    const { slug } = params

    const question = await prisma.question.findUnique({
      where: { slug },
      select: { 
        id: true,
        authorId: true,
        categoryId: true,
      }
    })

    if (!question) {
      return NextResponse.json(
        { error: 'Pergunta não encontrada' },
        { status: 404 }
      )
    }

    if (question.authorId !== user.id) {
      return NextResponse.json(
        { error: 'Sem permissão para deletar esta pergunta' },
        { status: 403 }
      )
    }

    // Deletar pergunta (cascade irá deletar respostas, comentários, etc.)
    await prisma.question.delete({
      where: { slug }
    })

    // Atualizar contador da categoria
    await prisma.category.update({
      where: { id: question.categoryId },
      data: { questionCount: { decrement: 1 } }
    })

    return NextResponse.json({
      message: 'Pergunta deletada com sucesso'
    })

  } catch (error) {
    console.error('Erro ao deletar pergunta:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}