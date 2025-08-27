'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, HelpCircle } from 'lucide-react'
import Link from 'next/link'

export default function AskQuestionPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    categoryId: '',
    tags: '',
  })

  const categories = [
    { id: '1', name: 'JavaScript', slug: 'javascript' },
    { id: '2', name: 'React', slug: 'react' },
    { id: '3', name: 'Python', slug: 'python' },
    { id: '4', name: 'Next.js', slug: 'nextjs' },
    { id: '5', name: 'TypeScript', slug: 'typescript' },
    { id: '6', name: 'Database', slug: 'database' },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const tags = formData.tags.split(',').map(tag => tag.trim()).filter(Boolean)
      
      const response = await fetch('/api/forum/questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: formData.title,
          content: formData.content,
          categoryId: formData.categoryId,
          tags,
        }),
      })

      const result = await response.json()

      if (response.ok) {
        router.push(`/forum/question/${result.question.slug}`)
      } else {
        alert(result.error || 'Erro ao criar pergunta')
      }
    } catch (error) {
      console.error('Erro:', error)
      alert('Erro ao criar pergunta')
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="container max-w-4xl py-8">
      {/* Header */}
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/forum">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar ao Fórum
          </Link>
        </Button>
        
        <div className="flex items-center space-x-3">
          <HelpCircle className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Fazer uma Pergunta</h1>
            <p className="text-muted-foreground">
              Compartilhe sua dúvida com a comunidade
            </p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Nova Pergunta</CardTitle>
              <CardDescription>
                Preencha os campos abaixo com sua pergunta
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Título */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Título *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Descreva sua pergunta em uma linha"
                    className="w-full p-3 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                    minLength={10}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Mínimo 10 caracteres
                  </p>
                </div>

                {/* Categoria */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Categoria *
                  </label>
                  <select
                    name="categoryId"
                    value={formData.categoryId}
                    onChange={handleChange}
                    className="w-full p-3 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  >
                    <option value="">Selecione uma categoria</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Conteúdo */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Descrição *
                  </label>
                  <textarea
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    placeholder="Descreva sua pergunta em detalhes. Inclua código se necessário..."
                    rows={8}
                    className="w-full p-3 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                    minLength={20}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Mínimo 20 caracteres. Use markdown para formatação.
                  </p>
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Tags *
                  </label>
                  <input
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                    placeholder="javascript, react, hooks"
                    className="w-full p-3 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Separe as tags com vírgulas. Máximo 5 tags.
                  </p>
                </div>

                {/* Botões */}
                <div className="flex space-x-4">
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? 'Publicando...' : 'Publicar Pergunta'}
                  </Button>
                  <Button type="button" variant="outline" asChild>
                    <Link href="/forum">Cancelar</Link>
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Dicas */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">💡 Dicas para uma boa pergunta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-1">Seja específico</h4>
                <p className="text-sm text-muted-foreground">
                  Inclua detalhes sobre o que você tentou e o erro que está ocorrendo.
                </p>
              </div>
              
              <div>
                <h4 className="font-medium mb-1">Inclua código</h4>
                <p className="text-sm text-muted-foreground">
                  Use blocos de código para mostrar o que você já tentou.
                </p>
              </div>
              
              <div>
                <h4 className="font-medium mb-1">Use tags relevantes</h4>
                <p className="text-sm text-muted-foreground">
                  Tags ajudam outras pessoas a encontrar sua pergunta.
                </p>
              </div>
              
              <div>
                <h4 className="font-medium mb-1">Seja respeitoso</h4>
                <p className="text-sm text-muted-foreground">
                  Lembre-se que todos estão aqui para aprender e ajudar.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="text-lg">📖 Formatação</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p><code>`código`</code> - Código inline</p>
              <p><code>```</code> - Bloco de código</p>
              <p><code>**negrito**</code> - <strong>Negrito</strong></p>
              <p><code>*itálico*</code> - <em>Itálico</em></p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}