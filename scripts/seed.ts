import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...')

  // Criar categorias
  console.log('📂 Criando categorias...')
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'javascript' },
      update: {},
      create: {
        name: 'JavaScript',
        slug: 'javascript',
        description: 'Perguntas sobre JavaScript, ES6+, Node.js',
        icon: '🟨',
        color: '#F7DF1E',
      }
    }),
    prisma.category.upsert({
      where: { slug: 'react' },
      update: {},
      create: {
        name: 'React',
        slug: 'react',
        description: 'React.js, hooks, estado, componentes',
        icon: '⚛️',
        color: '#61DAFB',
      }
    }),
    prisma.category.upsert({
      where: { slug: 'python' },
      update: {},
      create: {
        name: 'Python',
        slug: 'python',
        description: 'Python, Django, Flask, data science',
        icon: '🐍',
        color: '#3776AB',
      }
    }),
    prisma.category.upsert({
      where: { slug: 'nextjs' },
      update: {},
      create: {
        name: 'Next.js',
        slug: 'nextjs',
        description: 'Next.js, SSR, SSG, App Router',
        icon: '▲',
        color: '#000000',
      }
    }),
    prisma.category.upsert({
      where: { slug: 'typescript' },
      update: {},
      create: {
        name: 'TypeScript',
        slug: 'typescript',
        description: 'TypeScript, tipagem, interfaces',
        icon: '🔷',
        color: '#007ACC',
      }
    }),
  ])

  // Criar tags
  console.log('🏷️ Criando tags...')
  const tags = await Promise.all([
    prisma.tag.upsert({
      where: { slug: 'javascript' },
      update: {},
      create: { name: 'javascript', slug: 'javascript', color: '#F7DF1E' }
    }),
    prisma.tag.upsert({
      where: { slug: 'react' },
      update: {},
      create: { name: 'react', slug: 'react', color: '#61DAFB' }
    }),
    prisma.tag.upsert({
      where: { slug: 'typescript' },
      update: {},
      create: { name: 'typescript', slug: 'typescript', color: '#007ACC' }
    }),
    prisma.tag.upsert({
      where: { slug: 'nextjs' },
      update: {},
      create: { name: 'nextjs', slug: 'nextjs', color: '#000000' }
    }),
    prisma.tag.upsert({
      where: { slug: 'hooks' },
      update: {},
      create: { name: 'hooks', slug: 'hooks', color: '#61DAFB' }
    }),
    prisma.tag.upsert({
      where: { slug: 'api' },
      update: {},
      create: { name: 'api', slug: 'api', color: '#0084FF' }
    }),
    prisma.tag.upsert({
      where: { slug: 'database' },
      update: {},
      create: { name: 'database', slug: 'database', color: '#336791' }
    }),
    prisma.tag.upsert({
      where: { slug: 'css' },
      update: {},
      create: { name: 'css', slug: 'css', color: '#1572B6' }
    }),
  ])

  // Criar usuários
  console.log('👥 Criando usuários...')
  const hashedPassword = await bcrypt.hash('123456', 12)

  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: 'admin@acodelab.com' },
      update: {},
      create: {
        name: 'Admin Acode Lab',
        username: 'admin',
        email: 'admin@acodelab.com',
        password: hashedPassword,
        reputation: 1000,
        level: 'MASTER',
        points: 1000,
        bio: 'Administrador da plataforma Acode Lab',
        profile: {
          create: {
            title: 'Full Stack Developer',
            company: 'Acode Lab',
            experience: 'SENIOR',
            skills: JSON.stringify(['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js']),
            interests: JSON.stringify(['Web Development', 'Open Source', 'Teaching']),
            isPublic: true,
            showEmail: false,
            showStats: true,
          }
        }
      }
    }),
    prisma.user.upsert({
      where: { email: 'joao@acodelab.com' },
      update: {},
      create: {
        name: 'João Silva',
        username: 'joaosilva',
        email: 'joao@acodelab.com',
        password: hashedPassword,
        reputation: 150,
        level: 'INTERMEDIATE',
        points: 150,
        bio: 'Desenvolvedor React apaixonado por tecnologia',
        profile: {
          create: {
            title: 'Frontend Developer',
            company: 'Tech Corp',
            experience: 'MID_LEVEL',
            skills: JSON.stringify(['React', 'JavaScript', 'CSS', 'HTML']),
            interests: JSON.stringify(['Frontend', 'UI/UX', 'Mobile']),
            isPublic: true,
            showEmail: false,
            showStats: true,
          }
        }
      }
    }),
    prisma.user.upsert({
      where: { email: 'maria@acodelab.com' },
      update: {},
      create: {
        name: 'Maria Santos',
        username: 'mariasantos',
        email: 'maria@acodelab.com',
        password: hashedPassword,
        reputation: 280,
        level: 'INTERMEDIATE',
        points: 280,
        bio: 'Backend Developer especializada em Python',
        profile: {
          create: {
            title: 'Backend Developer',
            company: 'Data Solutions',
            experience: 'MID_LEVEL',
            skills: JSON.stringify(['Python', 'Django', 'PostgreSQL', 'AWS']),
            interests: JSON.stringify(['Backend', 'Data Science', 'Cloud']),
            isPublic: true,
            showEmail: false,
            showStats: true,
          }
        }
      }
    }),
  ])

  // Criar badges
  console.log('🏆 Criando badges...')
  const badges = await Promise.all([
    prisma.badge.upsert({
      where: { name: 'Primeira Pergunta' },
      update: {},
      create: {
        name: 'Primeira Pergunta',
        description: 'Fez sua primeira pergunta na plataforma',
        icon: '❓',
        color: '#4CAF50',
        category: 'PARTICIPATION',
        criteria: 'Fazer primeira pergunta',
        points: 10,
      }
    }),
    prisma.badge.upsert({
      where: { name: 'Primeira Resposta' },
      update: {},
      create: {
        name: 'Primeira Resposta',
        description: 'Deu sua primeira resposta na plataforma',
        icon: '💬',
        color: '#2196F3',
        category: 'PARTICIPATION',
        criteria: 'Dar primeira resposta',
        points: 10,
      }
    }),
    prisma.badge.upsert({
      where: { name: 'Resposta Aceita' },
      update: {},
      create: {
        name: 'Resposta Aceita',
        description: 'Teve uma resposta aceita como melhor resposta',
        icon: '✅',
        color: '#4CAF50',
        category: 'QUALITY',
        criteria: 'Ter resposta aceita',
        points: 25,
      }
    }),
    prisma.badge.upsert({
      where: { name: 'Pergunta Popular' },
      update: {},
      create: {
        name: 'Pergunta Popular',
        description: 'Fez uma pergunta com mais de 100 visualizações',
        icon: '🔥',
        color: '#FF9800',
        category: 'QUALITY',
        criteria: 'Pergunta com 100+ visualizações',
        points: 20,
      }
    }),
  ])

  // Criar algumas perguntas de exemplo
  console.log('❓ Criando perguntas de exemplo...')
  const questions = await Promise.all([
    prisma.question.create({
      data: {
        title: 'Como usar hooks no React de forma eficiente?',
        content: `Estou começando a trabalhar com React hooks e gostaria de entender melhor as boas práticas.

Tenho algumas dúvidas específicas:

1. Quando devo usar \`useState\` vs \`useReducer\`?
2. Como otimizar componentes que fazem muitas chamadas de API?
3. Qual a melhor forma de compartilhar estado entre componentes?

Agradeço qualquer ajuda!`,
        slug: 'como-usar-hooks-react-eficiente',
        authorId: users[1].id,
        categoryId: categories[1].id, // React
        tags: {
          create: [
            { tagId: tags[1].id }, // react
            { tagId: tags[4].id }, // hooks
          ]
        }
      }
    }),
    prisma.question.create({
      data: {
        title: 'Diferença entre TypeScript e JavaScript para iniciantes',
        content: `Sou iniciante em programação e estou confuso sobre a diferença entre TypeScript e JavaScript.

Alguém pode explicar:
- Quais são as principais diferenças?
- Quando usar cada um?
- É necessário aprender JavaScript antes de TypeScript?

Obrigado!`,
        slug: 'diferenca-typescript-javascript-iniciantes',
        authorId: users[2].id,
        categoryId: categories[4].id, // TypeScript
        tags: {
          create: [
            { tagId: tags[0].id }, // javascript
            { tagId: tags[2].id }, // typescript
          ]
        }
      }
    }),
  ])

  // Criar respostas
  console.log('💬 Criando respostas...')
  await prisma.answer.create({
    data: {
      content: `Ótima pergunta! Vou tentar esclarecer essas dúvidas:

## useState vs useReducer

**useState** é ideal para estados simples:
\`\`\`javascript
const [count, setCount] = useState(0)
\`\`\`

**useReducer** é melhor para estados complexos:
\`\`\`javascript
const [state, dispatch] = useReducer(reducer, initialState)
\`\`\`

## Otimização de API calls

Use \`useEffect\` com dependências corretas:
\`\`\`javascript
useEffect(() => {
  fetchData()
}, [dependency]) // Só executa quando dependency muda
\`\`\`

## Compartilhamento de estado

- Context API para estado global
- Props para estado local
- Libraries como Zustand para casos complexos

Espero ter ajudado!`,
      authorId: users[0].id, // Admin
      questionId: questions[0].id,
    }
  })

  // Atualizar contadores
  console.log('🔢 Atualizando contadores...')
  await Promise.all([
    prisma.category.updateMany({
      data: { questionCount: { increment: 1 } }
    }),
    prisma.tag.updateMany({
      data: { usageCount: { increment: 1 } }
    }),
  ])

  console.log('✅ Seed completado com sucesso!')
  console.log('\n📊 Dados criados:')
  console.log(`- ${categories.length} categorias`)
  console.log(`- ${tags.length} tags`)
  console.log(`- ${users.length} usuários`)
  console.log(`- ${badges.length} badges`)
  console.log(`- ${questions.length} perguntas`)
  console.log('- 1 resposta')
  
  console.log('\n🔑 Credenciais de teste:')
  console.log('- admin@acodelab.com / 123456 (Admin)')
  console.log('- joao@acodelab.com / 123456 (Usuário)')
  console.log('- maria@acodelab.com / 123456 (Usuária)')
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })