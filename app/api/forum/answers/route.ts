import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getCurrentUser } from '@/lib/auth'

const createAnswerSchema = z.object({
  content: z.string().min(20, 'Resposta deve ter pelo menos 20 caracteres'),
  questionId: z.string().cuid('ID da pergunta inválido'),
})

// POST - Criar resposta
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
    const { content, questionId } = createAnswerSchema.parse(body)

    // Verificar se a pergunta existe
    const question = await prisma.question.findUnique({
      where: { id: questionId },
      select: { id: true, authorId: true }
    })

    if (!question) {
      return NextResponse.json(
        { error: 'Pergunta não encontrada' },
        { status: 404 }
      )
    }

    // Criar resposta
    const answer = await prisma.answer.create({
      data: {
        content,
        authorId: user.id,
        questionId,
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
        }
      }
    })

    // Dar pontos ao usuário
    await prisma.user.update({
      where: { id: user.id },
      data: { points: { increment: 10 } } // 10 pontos por resposta
    })

    return NextResponse.json({
      message: 'Resposta criada com sucesso',
      answer
    }, { status: 201 })

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Dados inválidos', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Erro ao criar resposta:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}