interface Project {
  id: string
  name: string
  tagline: string
  href?: string
  caseStudy?: {
    problem: string
    implementation: string
    tech: string[]
  }
}

export const remlinks = {
  id: 'remlinks',
  name: 'Remlinks',
  tagline: 'A searchable directory for websites and public GitHub repositories',
  href: 'https://remlinks.vercel.app/',
  caseStudy: {
    problem: 'You remember what a tool did or what it looked like, but you can’t recall its name or URL.',
    implementation: 'I built a directory that combines keyword search with semantic matching. People can submit links or report issues without an account, and new listings pass through automated checks or review before publication.',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'pgvector', 'Vercel'],
  },
} satisfies Project

export const projects: Project[] = [
  remlinks,
  { id: 'daybreak', name: 'Daybreak', tagline: 'Local macOS application' },
]

export const skills = [
  {
    category: 'AI product systems',
    summary: 'Grounded, useful AI experiences with deliberate privacy and control boundaries.',
    items: ['RAG', 'OpenAI API', 'Local AI', 'Vector search', 'Evaluation', 'Guardrails'],
  },
  {
    category: 'Automation & operations',
    summary: 'Connected workflows that remove repeat work without hiding important decisions.',
    items: ['n8n', 'Workflow design', 'Webhooks', 'Celery', 'Redis', 'Integrations'],
  },
  {
    category: 'Product engineering',
    summary: 'End-to-end web platforms shaped around real users, data, and business rules.',
    items: ['Java', 'Spring Boot', 'Python', 'Django', 'React', 'Next.js', 'TypeScript', 'PostgreSQL', 'Supabase'],
  },
  {
    category: 'Mobile & delivery',
    summary: 'Native experiences and dependable delivery infrastructure from build to operation.',
    items: ['SwiftUI', 'CloudKit', 'Docker', 'Railway', 'Vercel', 'GitHub Actions'],
  },
]
