import { NextAuthOptions, getServerSession } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { UserLevel } from '@prisma/client'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        try {
          const user = await prisma.user.findUnique({
            where: { email: credentials.email }
          })

          if (!user || !user.password) {
            return null
          }

          const isValidPassword = await bcrypt.compare(
            credentials.password,
            user.password
          )

          if (!isValidPassword) {
            return null
          }

          // Atualizar última atividade
          await prisma.user.update({
            where: { id: user.id },
            data: { lastActive: new Date() }
          })

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            username: user.username,
            avatar: user.avatar || undefined,
            reputation: user.reputation,
            level: user.level,
          }
        } catch (error) {
          console.error('Erro na autenticação:', error)
          return null
        }
      }
    })
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 dias
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.username = user.username
        token.reputation = user.reputation
        token.level = user.level
        token.avatar = user.avatar
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub!
        session.user.username = token.username as string
        session.user.reputation = token.reputation as number
        session.user.level = token.level as UserLevel
        session.user.avatar = token.avatar as string
      }
      return session
    }
  },
  pages: {
    signIn: '/auth/signin',
    error: '/auth/error',
  },
  secret: process.env.NEXTAUTH_SECRET,
}

// Helper para verificar se o usuário está autenticado
export async function getCurrentUser(req: any) {
  try {
    const session = await getServerSession(authOptions)
    return session?.user || null
  } catch {
    return null
  }
}

// Helper para hash de senha
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

// Helper para verificar senha
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

// Helper para calcular reputação
export function calculateReputation(votes: { type: 'UP' | 'DOWN' }[]): number {
  return votes.reduce((total, vote) => {
    return total + (vote.type === 'UP' ? 1 : -1)
  }, 0)
}

// Helper para determinar nível baseado na reputação
export function getUserLevel(reputation: number): UserLevel {
  if (reputation >= 5000) return 'MASTER'
  if (reputation >= 1500) return 'EXPERT'
  if (reputation >= 500) return 'ADVANCED'
  if (reputation >= 100) return 'INTERMEDIATE'
  return 'BEGINNER'
}