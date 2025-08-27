import { Suspense } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MessageSquare, Users, TrendingUp, Plus } from 'lucide-react'

async function getForumStats() {
  try {
    // Em produção, essas chamadas seriam para APIs reais
    return {
      totalQuestions: 1247,
      totalUsers: 892,
      questionsToday: 23,
      answersToday: 67,
    }
  } catch {
    return {
      totalQuestions: 0,
      totalUsers: 0,
      questionsToday: 0,
      answersToday: 0,
    }
  }
}

async function getCategories() {
  try {
    // Em produção, buscar do banco de dados
    return [
      {
        id: '1',
        name: 'JavaScript',
        slug: 'javascript',
        description: 'Perguntas sobre JavaScript, ES6+, Node.js',
        icon: '🟨',
        color: '#F7DF1E',
        questionCount: 342,
      },
      {
        id: '2',
        name: 'React',
        slug: 'react',
        description: 'React.js, hooks, estado, componentes',
        icon: '⚛️',
        color: '#61DAFB',
        questionCount: 289,
      },
      {
        id: '3',
        name: 'Python',
        slug: 'python',
        description: 'Python, Django, Flask, data science',
        icon: '🐍',
        color: '#3776AB',
        questionCount: 234,
      },
      {
        id: '4',
        name: 'Next.js',
        slug: 'nextjs',
        description: 'Next.js, SSR, SSG, App Router',
        icon: '▲',
        color: '#000000',
        questionCount: 156,
      },
      {
        id: '5',
        name: 'TypeScript',
        slug: 'typescript',
        description: 'TypeScript, tipagem, interfaces',
        icon: '🔷',
        color: '#007ACC',
        questionCount: 198,
      },
      {
        id: '6',
        name: 'Database',
        slug: 'database',
        description: 'SQL, NoSQL, PostgreSQL, MongoDB',
        icon: '🗄️',
        color: '#336791',
        questionCount: 89,
      },
    ]
  } catch {
    return []
  }
}

async function getRecentQuestions() {
  try {
    // Em produção, buscar do banco de dados
    return [
      {
        id: '1',
        title: 'Como usar hooks no React de forma eficiente?',
        slug: 'como-usar-hooks-react-eficiente',
        author: {
          name: 'João Silva',
          username: 'joaosilva',
          reputation: 150,
        },
        category: {
          name: 'React',
          color: '#61DAFB',
        },
        tags: ['react', 'hooks'],
        views: 234,
        answers: 3,
        votes: 12,
        createdAt: new Date('2024-01-15T10:30:00Z'),
      },
      {
        id: '2',
        title: 'Diferença entre TypeScript e JavaScript para iniciantes',
        slug: 'diferenca-typescript-javascript-iniciantes',
        author: {
          name: 'Maria Santos',
          username: 'mariasantos',
          reputation: 280,
        },
        category: {
          name: 'TypeScript',
          color: '#007ACC',
        },
        tags: ['typescript', 'javascript'],
        views: 156,
        answers: 1,
        votes: 8,
        createdAt: new Date('2024-01-15T09:15:00Z'),
      },
    ]
  } catch {
    return []
  }
}

function StatsCard({ title, value, icon: Icon, description }: {
  title: string
  value: number
  icon: any
  description: string
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value.toLocaleString()}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  )
}

function CategoryCard({ category }: { category: any }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-center space-x-3">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-lg"
            style={{ backgroundColor: category.color }}
          >
            {category.icon}
          </div>
          <div>
            <CardTitle className="text-lg">
              <Link 
                href={`/forum/category/${category.slug}`}
                className="hover:underline"
              >
                {category.name}
              </Link>
            </CardTitle>
            <CardDescription>{category.description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          {category.questionCount} perguntas
        </p>
      </CardContent>
    </Card>
  )
}

function QuestionCard({ question }: { question: any }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle className="text-lg">
          <Link 
            href={`/forum/question/${question.slug}`}
            className="hover:underline"
          >
            {question.title}
          </Link>
        </CardTitle>
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <span>por {question.author.name}</span>
          <span>•</span>
          <span 
            className="px-2 py-1 rounded-full text-white text-xs"
            style={{ backgroundColor: question.category.color }}
          >
            {question.category.name}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>{question.views} visualizações</span>
            <span>{question.answers} respostas</span>
            <span>{question.votes} votos</span>
          </div>
          <div className="flex space-x-2">
            {question.tags.map((tag: string) => (
              <span 
                key={tag}
                className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default async function ForumPage() {
  const [stats, categories, recentQuestions] = await Promise.all([
    getForumStats(),
    getCategories(),
    getRecentQuestions(),
  ])

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Fórum Q&A</h1>
          <p className="text-muted-foreground">
            Compartilhe conhecimento e tire suas dúvidas com a comunidade
          </p>
        </div>
        <Button asChild>
          <Link href="/forum/ask">
            <Plus className="mr-2 h-4 w-4" />
            Fazer Pergunta
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <StatsCard
          title="Total de Perguntas"
          value={stats.totalQuestions}
          icon={MessageSquare}
          description="Na plataforma"
        />
        <StatsCard
          title="Desenvolvedores"
          value={stats.totalUsers}
          icon={Users}
          description="Membros ativos"
        />
        <StatsCard
          title="Perguntas Hoje"
          value={stats.questionsToday}
          icon={TrendingUp}
          description="Nas últimas 24h"
        />
        <StatsCard
          title="Respostas Hoje"
          value={stats.answersToday}
          icon={MessageSquare}
          description="Nas últimas 24h"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Categories */}
        <div className="lg:col-span-1">
          <h2 className="text-xl font-semibold mb-4">Categorias</h2>
          <div className="space-y-4">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>

        {/* Recent Questions */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Perguntas Recentes</h2>
            <Button variant="outline" asChild>
              <Link href="/forum/questions">Ver Todas</Link>
            </Button>
          </div>
          
          <Suspense fallback={<div>Carregando perguntas...</div>}>
            <div className="space-y-4">
              {recentQuestions.map((question) => (
                <QuestionCard key={question.id} question={question} />
              ))}
              
              {recentQuestions.length === 0 && (
                <Card>
                  <CardContent className="py-8 text-center">
                    <p className="text-muted-foreground">
                      Nenhuma pergunta encontrada. Seja o primeiro a perguntar!
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </Suspense>
        </div>
      </div>
    </div>
  )
}