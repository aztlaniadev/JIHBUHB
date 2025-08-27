import Link from 'next/link'
import { Github, Linkedin, Twitter, Mail } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    product: [
      { name: 'Fórum Q&A', href: '/forum' },
      { name: 'Rede Social', href: '/social' },
      { name: 'Marketplace', href: '/marketplace' },
      { name: 'API', href: '/api-docs' },
    ],
    community: [
      { name: 'Desenvolvedores', href: '/developers' },
      { name: 'Eventos', href: '/events' },
      { name: 'Blog', href: '/blog' },
      { name: 'Newsletter', href: '/newsletter' },
    ],
    support: [
      { name: 'Central de Ajuda', href: '/help' },
      { name: 'Contato', href: '/contact' },
      { name: 'Status', href: '/status' },
      { name: 'Feedback', href: '/feedback' },
    ],
    legal: [
      { name: 'Privacidade', href: '/privacy' },
      { name: 'Termos', href: '/terms' },
      { name: 'Cookies', href: '/cookies' },
      { name: 'LGPD', href: '/lgpd' },
    ],
  }

  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com/acodelab', icon: Github },
    { name: 'LinkedIn', href: 'https://linkedin.com/company/acodelab', icon: Linkedin },
    { name: 'Twitter', href: 'https://twitter.com/acodelab', icon: Twitter },
    { name: 'Email', href: 'mailto:contato@acodelab.com', icon: Mail },
  ]

  const stats = [
    { label: 'Desenvolvedores', value: '50k+' },
    { label: 'Perguntas', value: '100k+' },
    { label: 'Projetos', value: '5k+' },
    { label: 'Respostas', value: '300k+' },
  ]

  return (
    <footer className="border-t bg-background">
      {/* Stats Section */}
      <div className="border-b">
        <div className="container py-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container py-12">
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <span className="text-sm font-bold">AC</span>
              </div>
              <span className="font-bold">Acode Lab</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Conectando desenvolvedores através de fórum Q&A, rede social e marketplace freelancer.
            </p>
            
            {/* Social Links */}
            <div className="mt-6 flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon className="h-5 w-5" />
                    <span className="sr-only">{social.name}</span>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Footer Links */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:col-span-4">
            <div>
              <h3 className="text-sm font-semibold">Produto</h3>
              <ul className="mt-4 space-y-2">
                {footerLinks.product.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold">Comunidade</h3>
              <ul className="mt-4 space-y-2">
                {footerLinks.community.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold">Suporte</h3>
              <ul className="mt-4 space-y-2">
                {footerLinks.support.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold">Legal</h3>
              <ul className="mt-4 space-y-2">
                {footerLinks.legal.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Acode Lab. Todos os direitos reservados.
            </p>
            <p className="text-sm text-muted-foreground">
              Feito com ❤️ por desenvolvedores, para desenvolvedores.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}