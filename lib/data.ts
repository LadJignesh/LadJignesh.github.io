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
  tagline: 'Find websites and GitHub repositories by what you remember about them',
  href: 'https://remlinks.vercel.app/',
  caseStudy: {
    problem: 'I kept saving useful links in different places. When I needed one again, I often remembered what the tool did but couldn’t recall its name, URL, or where I’d bookmarked it.',
    implementation: 'I built a free directory that combines keyword search and embeddings to return links directly. Anyone can submit a link or report an issue. Automated checks screen submissions, and an owner dashboard handles the links and reports that need review.',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'pgvector', 'Vercel'],
  },
} satisfies Project

export const projects: Project[] = [
  remlinks,
  {
    id: 'daymark',
    name: 'Daymark',
    tagline: 'An offline macOS dashboard for goals, routines, spending, and content planning',
    caseStudy: {
      problem: 'Goals, daily routines, spending, and draft posts often live in separate tools. I wanted one place to choose what mattered today and see what I’d done at the end of the week.',
      implementation: 'I built a desktop app for setting a daily focus, checking off habits, tracking goals and spending, and planning posts. A weekly review brings those records together with a written reflection. SQLite keeps the data on the Mac, and an optional local bridge lets an assistant read and update selected records.',
      tech: ['Electron', 'React', 'TypeScript', 'SQLite'],
    },
  },
]
