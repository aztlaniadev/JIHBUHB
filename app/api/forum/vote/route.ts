import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getCurrentUser } from '@/lib/auth'

const voteSchema = z.object({
  type: z.enum(['UP', 'DOWN']),
  targetType: z.enum(['question', 'answer', 'comment']),
  targetId: z.string().cuid('ID do alvo inválido'),
})

// POST - Votar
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
    const { type, targetType, targetId } = voteSchema.parse(body)

    // Verificar se o alvo existe
    let target: any = null
    let targetField = ''
    
    switch (targetType) {
      case 'question':
        target = await prisma.question.findUnique({
          where: { id: targetId },
          select: { id: true, authorId: true }
        })
        targetField = 'questionId'
        break
      case 'answer':
        target = await prisma.answer.findUnique({
          where: { id: targetId },
          select: { id: true, authorId: true }
        })
        targetField = 'answerId'
        break
      case 'comment':
        target = await prisma.comment.findUnique({
          where: { id: targetId },
          select: { id: true, authorId: true }
        })
        targetField = 'commentId'
        break
    }

    if (!target) {
      return NextResponse.json(
        { error: `${targetType} não encontrado` },
        { status: 404 }
      )
    }

    // Não permitir votar no próprio conteúdo
    if (target.authorId === user.id) {
      return NextResponse.json(
        { error: 'Não é possível votar no próprio conteúdo' },
        { status: 400 }
      )
    }

    // Verificar se já votou
    const existingVote = await prisma.vote.findFirst({
      where: {
        userId: user.id,
        [targetField]: targetId,
      }
    })

    let vote
    let message = ''
    let reputationChange = 0

    if (existingVote) {
      if (existingVote.type === type) {
        // Remover voto (toggle)
        await prisma.vote.delete({
          where: { id: existingVote.id }
        })
        message = 'Voto removido'
        reputationChange = -(type === 'UP' ? 1 : -1)
      } else {
        // Alterar tipo do voto
        vote = await prisma.vote.update({
          where: { id: existingVote.id },
          data: { type }
        })
        message = 'Voto alterado'
        reputationChange = type === 'UP' ? 2 : -2 // Mudança de DOWN para UP ou vice-versa
      }
    } else {
      // Criar novo voto
      vote = await prisma.vote.create({
        data: {
          type,
          userId: user.id,
          [targetField]: targetId,
        }
      })
      message = 'Voto registrado'
      reputationChange = type === 'UP' ? 1 : -1
    }

    // Atualizar reputação do autor do conteúdo
    if (reputationChange !== 0) {
      await prisma.user.update({
        where: { id: target.authorId },
        data: { 
          reputation: { increment: reputationChange },
          points: { increment: reputationChange } 
        }
      })
    }

    // Buscar contagem total de votos para retornar
    const voteCount = await prisma.vote.groupBy({
      by: ['type'],
      where: { [targetField]: targetId },
      _count: { type: true }
    })

    const upvotes = voteCount.find(v => v.type === 'UP')?._count.type || 0
    const downvotes = voteCount.find(v => v.type === 'DOWN')?._count.type || 0
    const score = upvotes - downvotes

    return NextResponse.json({
      message,
      vote,
      score,
      upvotes,
      downvotes,
    })

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Dados inválidos', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Erro ao registrar voto:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}