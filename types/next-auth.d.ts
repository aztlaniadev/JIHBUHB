import { UserLevel } from '@prisma/client'
import NextAuth from 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      email: string
      name: string
      username: string
      avatar?: string
      reputation: number
      level: UserLevel
    }
  }

  interface User {
    username: string
    reputation: number
    level: UserLevel
    avatar?: string
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    username: string
    reputation: number
    level: UserLevel
    avatar?: string
  }
}