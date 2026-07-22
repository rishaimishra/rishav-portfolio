export type Project = {
  slug: string
  title: string
  description: string
  techStack: string[]
  image?: string
  liveUrl?: string
  githubUrl?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    slug: 'contractops-ai',
    title: 'ContractOps AI',
    description: 'An AI-driven contract management platform featuring automated workflows and secure document processing. Developed on Vercel AI Cloud, implementing AI Gateway for model switching and using the AI SDK for intelligent features.',
    techStack: ['Next.js', 'Vercel AI SDK', 'TypeScript', 'OpenAI'],
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1000',
    featured: true,
  },
  {
    slug: 'gst-etax-project',
    title: 'GST / e-Tax System',
    description: 'An e-tax and invoicing system for goods and services featuring automated compliance and reporting tools. Designed and implemented scalable backend services; integrated third-party APIs for secure data exchange and verification.',
    techStack: ['Node.js', 'Next.js', 'MySQL', 'REST APIs'],
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1000',
    featured: true,
  },
  {
    slug: 'acc-epms-system',
    title: 'ACC-EPMS Enterprise',
    description: 'Enterprise-grade Performance Management System (EPMS) designed to handle multiple departments. Includes modules for tracking objectives, key results (OKRs), and KPIs with automated calculation logic. Developed master data management, RBAC, and automated report generation.',
    techStack: ['Laravel', 'React.js', 'MySQL', 'Analytics'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000',
    featured: true,
  },
  {
    slug: 'trackify-app',
    title: 'Trackify Shopify App',
    description: 'High-performance tracking plugin for Facebook (Meta), TikTok, and Snapchat pixels. Includes Server-Side Tracking (CAPI). Optimized database queries for high-volume order processing (100k+ variants).',
    techStack: ['Laravel', 'Vue.js', 'Shopify API', 'Meta CAPI'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1000',
    featured: true,
  },
  {
    slug: 'jobdaddy-portal',
    title: 'JobDaddy Portal',
    description: 'Comprehensive job board and recruitment management system for matching candidates with employers. Features resume database parsing using the OpenAI API. Built scalable full-stack architecture and recruiter/seeker dashboards.',
    techStack: ['PHP', 'Laravel', 'React.js', 'MySQL', 'OpenAI'],
    featured: false,
  },
  {
    slug: 'pedif-saas-landing',
    title: 'Pedif SaaS Landing Site',
    description: 'SaaS information website with integrated blog management and service details. Developed both frontend and backend; integrated third-party systems like Ghost blogger via API.',
    techStack: ['Next.js', 'Laravel', 'REST APIs'],
    featured: false,
  },
  {
    slug: 'meeemsl-dev-portal',
    title: 'Meeemsl Development Portal',
    description: 'A customized development and testing environment for enterprise applications. Involved system configuration, deployment management, and integration of core business modules.',
    techStack: ['PHP', 'Laravel', 'JavaScript', 'MySQL'],
    featured: false,
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured)
}
