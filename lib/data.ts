export interface Project {
  id: string
  name: string
  tagline: string
  description: string
  tech: string[]
  category: 'AI' | 'Automation' | 'Mobile' | 'Platform' | 'Tool'
  icon: string
  featured: boolean
  status: 'Live' | 'In Progress' | 'Beta'
  proof: string
  href?: string
}

export const projects: Project[] = [
  {
    id: 'flowops',
    name: 'FlowOps.ai',
    tagline: 'Intelligent Automation for Growing Businesses',
    description:
      'Flagship agency platform combining an Irish consultancy website, lead generation, client portal, RBAC operations workspace, and reusable automation delivery library.',
    tech: ['React', 'Supabase', 'n8n', 'Automation', 'Vite'],
    category: 'Automation',
    icon: '⚡',
    featured: true,
    status: 'Live',
    proof: 'Full business journey: acquisition, delivery, operations, and client access.',
    href: 'https://flowops.ai',
  },
  {
    id: 'jarvis',
    name: 'J.A.R.V.I.S',
    tagline: 'Private Local AI Operator for macOS',
    description:
      'Electron-based local assistant with voice, memory, project intelligence, guarded webpage reading, file Q&A, private finance tools, and controlled automation missions.',
    tech: ['Electron', 'TypeScript', 'React', 'Local AI', 'SQLite'],
    category: 'AI',
    icon: '◉',
    featured: true,
    status: 'In Progress',
    proof: 'Local-first AI with explicit permissions, private data, and controlled actions.',
  },
  {
    id: 'hr-platform',
    name: 'HR Platform',
    tagline: 'Multi-tenant Enterprise HR Management',
    description:
      'Ireland-focused Django HR system covering recruitment, onboarding, leave, payroll, time records, performance, documents, and employment-compliance workflows.',
    tech: ['Django', 'Next.js', 'PostgreSQL', 'Celery', 'REST API'],
    category: 'Platform',
    icon: '👥',
    featured: true,
    status: 'Beta',
    proof: 'Complex multi-tenant workflows shaped into one coherent operational product.',
  },
  {
    id: 'europe-roadbook',
    name: 'Europe Roadbook',
    tagline: 'An Interactive 56-Day Journey Planner',
    description:
      'A research-led, map-driven eight-week route from Amsterdam to Rome with daily pacing, scenic drive chapters, food notes, hotel collaboration planning, and seasonal alternatives.',
    tech: ['Next.js', 'TypeScript', 'Interactive SVG', 'UX Research', 'GitHub Pages'],
    category: 'Platform',
    icon: '◌',
    featured: false,
    status: 'Live',
    proof: 'Complex multi-country planning turned into a clear, explorable travel roadbook.',
    href: 'https://ladjignesh.github.io/europe-roadbook/',
  },
  {
    id: 'travel-buddy',
    name: 'TravelBuddy',
    tagline: 'iPhone-First AI Travel Companion',
    description:
      'iOS travel companion with a secure document wallet, itinerary management, trip-readiness scoring, biometric entry gating, and CloudKit sync. Swift-native.',
    tech: ['Swift', 'SwiftUI', 'CloudKit', 'Vision', 'LocalAuthentication'],
    category: 'Mobile',
    icon: '✈️',
    featured: false,
    status: 'In Progress',
    proof: 'A focused native experience built around security and trip readiness.',
  },
  {
    id: 'daily-tracker',
    name: 'Chore Champions',
    tagline: 'Shared Household Routines and Wellness',
    description:
      'Gamified household coordination for routines, chores, groceries, shared expenses, hydration, activity, and family progress.',
    tech: ['Next.js', 'TypeScript', 'MongoDB', 'React', 'PWA'],
    category: 'Platform',
    icon: '✓',
    featured: false,
    status: 'In Progress',
    proof: 'Shared household complexity reduced to calm, repeatable routines.',
  },
  {
    id: 'openclaw',
    name: 'OpenClaw Operations',
    tagline: 'Cost-Aware Agent Infrastructure',
    description:
      'Operationally hardened agent deployment with smart model routing, usage and cost controls, health monitoring, rate limiting, redaction, backups, and recovery tooling.',
    tech: ['Node.js', 'Railway', 'Docker', 'AI Routing', 'Observability'],
    category: 'AI',
    icon: '↗',
    featured: false,
    status: 'Beta',
    proof: 'Agent infrastructure designed for cost visibility and operational recovery.',
  },
  {
    id: 'appointment-booking',
    name: 'Appointment Booking',
    tagline: 'Payment-Aware Consultation Scheduling',
    description:
      'Full-stack booking foundation with availability, reminders, video meetings, Razorpay order verification, and expiring pending reservations.',
    tech: ['React', 'Express', 'MongoDB', 'Razorpay', 'Jitsi'],
    category: 'Platform',
    icon: '◇',
    featured: false,
    status: 'Beta',
    proof: 'A reliable booking flow that accounts for payments and reservation expiry.',
  },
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
    items: ['React', 'Next.js', 'TypeScript', 'Django', 'PostgreSQL', 'Supabase'],
  },
  {
    category: 'Mobile & delivery',
    summary: 'Native experiences and dependable delivery infrastructure from build to operation.',
    items: ['SwiftUI', 'CloudKit', 'Docker', 'Railway', 'Vercel', 'GitHub Actions'],
  },
]
