/**
 * Texto do currículo interativo (devaqn.site/curriculo). Vem do currículo que está em
 * devaqncurriculo.netlify.app, com os números conferidos nos repositórios em 17/12/2026.
 */
import { medicao } from '@/content/git'
import { perfil } from '@/content/perfil'

export const cabecalho = {
  nome: 'Pedro Miguel Aquino Costa Gomes',
  cargo: 'Full Stack Developer',
  area: 'APIs, Automação e IA',
  local: 'Recife, Pernambuco, Brasil',
  foto: '/curriculo-foto.jpg',
}

export const contatos = [
  { rotulo: perfil.email, href: `mailto:${perfil.email}` },
  { rotulo: perfil.telefone, href: perfil.links.whatsapp },
  { rotulo: 'github.com/devaqn', href: perfil.links.github },
  { rotulo: 'LinkedIn', href: perfil.links.linkedin },
  { rotulo: 'devaqn.site', href: 'https://devaqn.site' },
]

export const indicadores = [
  { valor: medicao.repositorios.total, rotulo: 'repositórios no GitHub', nota: 'públicos e privados' },
  { valor: medicao.populacao, rotulo: 'públicos e próprios', nota: 'sem contar forks' },
  { valor: medicao.testes.casos, rotulo: 'testes automáticos', nota: `em ${medicao.testes.repos} repositórios públicos` },
  { valor: medicao.ci.repos, rotulo: 'projetos com CI', nota: 'testes a cada mudança' },
]

export const resumo = [
  'Desenvolvedor full stack, com mais força no back-end, especializado em APIs, automação de processos e integrações com IA generativa. Construo desde bots de WhatsApp e painéis internos até plataformas SaaS multi-tenant, do protótipo à produção, incluindo o deploy e o monitoramento.',
  'Trabalho principalmente com Node.js, TypeScript e PostgreSQL/Supabase. Python entra no motor de IA (FastAPI) e em automações. Integro LLMs (Claude, GPT-4o, Gemini) em pipelines de RAG com pgvector, classificação de leads e agentes de atendimento. No mobile, uso Flutter com Firebase. Na infraestrutura, VPS Linux com Nginx, PM2, Docker e GitHub Actions.',
  'Boa parte do meu trabalho atende pequenos negócios brasileiros: barbearias, restaurantes, consultórios e tabacarias. Isso me deu experiência prática com Pix e cobrança via Asaas, checkout no Mercado Pago e Open Finance (Pluggy).',
]

export const AREAS = ['IA', 'WhatsApp', 'Web', 'Mobile', 'DevOps'] as const
export type Area = (typeof AREAS)[number]

export interface Projeto {
  id: string
  nome: string
  tipo: string
  areas: Area[]
  texto: string
  detalhes: string[]
  /** Nomes iguais aos da lista de habilidades, para o filtro por tecnologia. */
  usa: string[]
  github?: string
}

const repo = (nome: string) => `https://github.com/devaqn/${nome}`

export const projetos: Projeto[] = [
  {
    id: 'ai-sales-os',
    nome: 'AI Sales OS',
    tipo: 'Plataforma SaaS de vendas com IA · código privado',
    areas: ['IA', 'WhatsApp', 'Web'],
    texto: 'CRM multi-tenant com pipeline Kanban, caixa de entrada de WhatsApp unificada e vendedor virtual de IA.',
    detalhes: [
      'Motor com 8 capacidades atrás de um gateway de LLM que aceita Claude e GPT-4o, com cache semântico e custo por cliente.',
      'Multi-tenancy com RLS, RBAC de 5 perfis, 2FA por TOTP e módulo de LGPD.',
      '74 testes automatizados.',
    ],
    usa: ['Next.js', 'Express', 'FastAPI', 'Python', 'PostgreSQL', 'pgvector', 'Redis', 'RabbitMQ', 'Terraform', 'Docker', 'Claude', 'GPT-4o', 'RAG'],
  },
  {
    id: 'orchestra-ai',
    nome: 'OrchestraAI',
    tipo: 'Plataforma de agentes de IA · código privado',
    areas: ['IA', 'Web'],
    texto: 'Agentes de IA montados em um editor visual e executados por um motor separado, com a resposta ao vivo.',
    detalhes: [
      'Blocos de IA, ferramentas, condições, repetições e subagentes, com aprovação humana no meio do fluxo.',
      'Claude, GPT-4o e Gemini com troca automática quando um falha; código isolado em contêiner.',
      'Cobrança por créditos com Stripe e Mercado Pago.',
    ],
    usa: ['Next.js', 'Fastify', 'FastAPI', 'Python', 'PostgreSQL', 'pgvector', 'Redis', 'RabbitMQ', 'Docker', 'Claude', 'GPT-4o', 'Gemini', 'Stripe', 'Mercado Pago'],
  },
  {
    id: 'ai-support',
    nome: 'AI Customer Support OS',
    tipo: 'Atendimento com IA · código privado',
    areas: ['IA', 'Web'],
    texto: 'Atendimento autônomo com RAG e citação de fontes, caixa de entrada em tempo real e supervisor de IA.',
    detalhes: [
      'Nota automática de qualidade por conversa, CRM integrado e cobrança com Stripe.',
      '72 testes, incluindo ponta a ponta com Playwright, carga com k6 e varredura com OWASP ZAP.',
    ],
    usa: ['Next.js', 'Fastify', 'Prisma', 'PostgreSQL', 'Redis', 'BullMQ', 'WebSocket', 'Stripe', 'Playwright', 'RAG'],
  },
  {
    id: 'bot-command-center',
    nome: 'Bot Command Center',
    tipo: 'Painel DevOps próprio · código privado',
    areas: ['DevOps', 'WhatsApp'],
    texto: 'Painel para gerenciar, monitorar e publicar bots Node.js via PM2.',
    detalhes: [
      'CPU, memória e rede em tempo real, terminal no navegador com lista de comandos permitidos.',
      'Publicação por ZIP, alerta no WhatsApp quando um bot cai e registro de auditoria.',
    ],
    usa: ['Node.js', 'WebSocket', 'PM2', 'SQLite', 'Linux / VPS'],
  },
  {
    id: 'dom-severu',
    nome: "Dom Severu's Barbearia",
    tipo: 'Aplicativo de gestão · código privado',
    areas: ['Mobile'],
    texto: 'App multiusuário para barbearias: comandas, caixa, estoque, agenda e assinaturas.',
    detalhes: [
      'Sincronização em tempo real com Firestore e funcionamento sem internet em SQLite.',
      'Mais de 400 testes automatizados, incluindo disputa de horário na agenda.',
    ],
    usa: ['Flutter', 'Dart', 'Firebase', 'SQLite', 'Mercado Pago'],
  },
  {
    id: 'dropset',
    nome: 'Dropset',
    tipo: 'Portal de academia por assinatura · código privado',
    areas: ['Web'],
    texto: 'Cada academia ganha o próprio endereço, com treino do dia, mensalidade por Pix e loja.',
    detalhes: ['Uma instalação atende várias academias, cada uma vendo só os próprios dados.', 'Pagamento conferido direto no Mercado Pago antes de dar baixa.'],
    usa: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Mercado Pago', 'Pix', 'Vitest'],
  },
  {
    id: 'granazap',
    nome: 'GranaZap',
    tipo: 'Finanças pessoais no WhatsApp · código público',
    areas: ['WhatsApp', 'IA'],
    texto: 'Conecta a conta bancária via Open Finance, classifica cada transação com IA e responde no WhatsApp.',
    detalhes: ['26 testes e CI no GitHub Actions.'],
    usa: ['TypeScript', 'Fastify', 'Baileys', 'Open Finance (Pluggy)', 'Claude', 'Vitest'],
    github: repo('Granazap'),
  },
  {
    id: 'botops',
    nome: 'BotOps',
    tipo: 'Monitoramento de bots · código público',
    areas: ['DevOps', 'WhatsApp'],
    texto: 'Acompanha os robôs de WhatsApp de vários clientes e avisa quando algum para.',
    detalhes: ['23 testes e CI no GitHub Actions.'],
    usa: ['TypeScript', 'Fastify', 'Next.js', 'Prisma', 'Baileys', 'Docker', 'Vitest'],
    github: repo('BotOps'),
  },
  {
    id: 'bookviazap',
    nome: 'BookViaZap',
    tipo: 'Agendamento embutível · código público',
    areas: ['Web', 'WhatsApp'],
    texto: 'Agendamento para colocar em qualquer site, com confirmação no WhatsApp do cliente e do negócio.',
    detalhes: ['24 testes e CI no GitHub Actions.'],
    usa: ['TypeScript', 'Fastify', 'Next.js', 'Prisma', 'Baileys', 'Docker', 'Vitest'],
    github: repo('BookViaZap'),
  },
  {
    id: 'lojapix',
    nome: 'LojaPix',
    tipo: 'Loja de delivery · código público',
    areas: ['Web'],
    texto: 'Catálogo, carrinho e pagamento por Pix, feito à mão.',
    detalhes: ['38 testes e CI no GitHub Actions.'],
    usa: ['TypeScript', 'React', 'Fastify', 'Prisma', 'Pix', 'Docker', 'Vitest'],
    github: repo('LojaPix'),
  },
  {
    id: 'br-utils',
    nome: 'BR-Utils-API e VPS-Deploy-Kit',
    tipo: 'Ferramentas para programadores · código público',
    areas: ['DevOps', 'Web'],
    texto: 'API de CPF, CNPJ, CEP e Pix Copia e Cola, e uma ferramenta que coloca um bot no ar em um servidor do zero.',
    detalhes: ['26 e 15 testes, com CI no GitHub Actions.'],
    usa: ['TypeScript', 'Fastify', 'Zod', 'Pix', 'Nginx', 'PM2', 'Linux / VPS', 'GitHub Actions', 'Vitest'],
    github: repo('BR-Utils-API'),
  },
]

export const habilidades: { grupo: string; itens: string[] }[] = [
  {
    grupo: 'Back-end e dados',
    itens: ['Node.js', 'TypeScript', 'JavaScript', 'Express', 'Fastify', 'Zod', 'pino', 'Python', 'FastAPI', 'C# / .NET', 'Java', 'PostgreSQL', 'Supabase', 'pgvector', 'Firebase', 'Redis', 'SQLite', 'Prisma', 'REST', 'WebSocket', 'BullMQ', 'RabbitMQ'],
  },
  {
    grupo: 'Front-end e mobile',
    itens: ['React', 'Next.js', 'Flutter', 'Dart', 'Tailwind CSS', 'shadcn/ui', 'Zustand', 'TanStack Query', 'Vite', 'React Router', 'React Hook Form', 'GSAP', 'HTML5', 'CSS3'],
  },
  {
    grupo: 'IA e integrações',
    itens: ['Claude', 'GPT-4o', 'Gemini', 'RAG', 'Baileys', 'WhatsApp API', 'Mercado Pago', 'Asaas', 'Open Finance (Pluggy)', 'Pix', 'Stripe', 'Selenium', 'Resend', 'Twilio'],
  },
  {
    grupo: 'DevOps e arquitetura',
    itens: ['Linux / VPS', 'Nginx', 'PM2', 'Docker', 'GitHub Actions', 'Terraform', 'Vercel', 'Netlify', 'Railway', 'Multi-tenancy (RLS)', 'RBAC / JWT', 'LGPD', 'Vitest', 'Playwright', 'Helmet', 'Rate limiting', 'OWASP ZAP', 'Git', 'Scrum'],
  },
  { grupo: 'Ambientes', itens: ['Windows', 'Ubuntu Server', 'Kali Linux', 'VS Code', 'Android Studio', 'Bash', 'PowerShell'] },
]

export const experiencia = [
  {
    cargo: 'Desenvolvedor Full Stack (freelancer)',
    onde: 'Trabalho autônomo · projetos para clientes e produtos próprios',
    texto: 'Plataformas SaaS multi-tenant com IA, pipelines de RAG com pgvector, CRMs, e-commerces com Mercado Pago, cobrança por Pix com Asaas, apps Flutter com Firebase, bots de WhatsApp e painel DevOps. Site institucional da Integra Psicanálise. Deploy em VPS Linux, Vercel e Netlify.',
  },
  {
    cargo: 'Técnico de Informática',
    onde: 'Faculdade Unopar Anhanguera e empresa de fotografia',
    texto: 'Manutenção preventiva e corretiva de hardware, automação do cadastro de clientes em ERP com Python e Selenium (Conta Azul), configuração de sistemas e suporte técnico.',
  },
  {
    cargo: 'Freelancer em serviços de TI',
    onde: 'Atendimento particular',
    texto: 'Configuração de servidores Linux e redes, manutenção de hardware, otimização de desempenho e recuperação de dados.',
  },
]

export const formacao = [
  { onde: 'UNIFBV', curso: 'Bacharelado em Análise e Desenvolvimento de Sistemas', quando: '5º período, em andamento' },
  { onde: 'SENAI PE', curso: 'Técnico em Análise e Desenvolvimento de Sistemas', quando: 'jun 2024 a dez 2025 · base em C#/.NET e Java' },
]

export const certificacoes = ['Profissionalizante Back-End', 'TEC em Desenvolvimento de Sistemas', 'Técnico em Desenvolvimento de Sistemas (SENAI PE, Areias)']

export const idiomas = ['Português: nativo', 'Inglês: leitura técnica']
