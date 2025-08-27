import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  MessageSquare, 
  Users, 
  Briefcase, 
  Trophy, 
  Code, 
  Heart,
  Star,
  TrendingUp,
  Shield,
  Zap
} from 'lucide-react'

export function FeaturesSection() {
  const mainFeatures = [
    {
      icon: MessageSquare,
      title: 'Fórum Q&A',
      description: 'Sistema completo de perguntas e respostas com votação, reputação e gamificação.',
      features: ['Votação inteligente', 'Sistema de badges', 'Reputação baseada em qualidade', 'Categorização avançada'],
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Users,
      title: 'Rede Social',
      description: 'Conecte-se com desenvolvedores, compartilhe projetos e construa sua rede profissional.',
      features: ['Perfis profissionais', 'Feed personalizado', 'Grupos e comunidades', 'Portfolio integrado'],
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: Briefcase,
      title: 'Marketplace',
      description: 'Encontre projetos freelancer ou ofereça seus serviços com segurança e praticidade.',
      features: ['Projetos verificados', 'Pagamento seguro', 'Sistema de avaliações', 'Matching inteligente'],
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ]

  const additionalFeatures = [
    {
      icon: Trophy,
      title: 'Gamificação',
      description: 'Sistema de níveis, badges e recompensas para motivar a participação.',
    },
    {
      icon: Code,
      title: 'Sintaxe Highlight',
      description: 'Editor de código avançado com destaque de sintaxe para múltiplas linguagens.',
    },
    {
      icon: Shield,
      title: 'Segurança',
      description: 'Proteção avançada contra spam, bot e atividades maliciosas.',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Interface rápida e responsiva otimizada para a melhor experiência.',
    },
    {
      icon: Heart,
      title: 'Comunidade',
      description: 'Ambiente acolhedor e inclusivo para desenvolvedores de todos os níveis.',
    },
    {
      icon: TrendingUp,
      title: 'Analytics',
      description: 'Métricas detalhadas sobre participação e crescimento profissional.',
    },
  ]

  const stats = [
    { value: '99.9%', label: 'Uptime', sublabel: 'Disponibilidade garantida' },
    { value: '<100ms', label: 'Resposta', sublabel: 'Tempo de carregamento' },
    { value: '24/7', label: 'Suporte', sublabel: 'Atendimento contínuo' },
    { value: '5★', label: 'Avaliação', sublabel: 'Satisfação dos usuários' },
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-secondary/20">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Tudo que você precisa em uma plataforma
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Combinamos as melhores ferramentas para acelerar sua carreira como desenvolvedor
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {mainFeatures.map((feature) => {
            const Icon = feature.icon
            return (
              <Card key={feature.title} className="border-2 hover:shadow-lg transition-all duration-300 group">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {feature.features.map((item) => (
                      <li key={item} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    Explorar {feature.title}
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Additional Features */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-center mb-12">Recursos Avançados</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalFeatures.map((feature) => {
              const Icon = feature.icon
              return (
                <div key={feature.title} className="flex items-start space-x-4 p-6 rounded-lg hover:bg-accent/50 transition-colors">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Stats */}
        <div className="bg-card rounded-2xl p-8 border">
          <h3 className="text-2xl font-bold text-center mb-8">Performance e Confiabilidade</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="font-semibold text-sm">{stat.label}</div>
                <div className="text-xs text-muted-foreground">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold mb-4">Pronto para começar?</h3>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Junte-se a milhares de desenvolvedores que já estão construindo o futuro da tecnologia
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="font-semibold">
              Criar Conta Gratuita
            </Button>
            <Button size="lg" variant="outline">
              Ver Demonstração
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}