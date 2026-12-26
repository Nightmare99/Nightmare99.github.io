import type {
  Profile,
  Experience,
  Project,
  SkillCategory,
  Education,
  Achievement,
  WritingPost,
  Contact,
} from '@/types/portfolio'

/**
 * Bundled fallbacks mirrored directly from live Firestore (`vishal-portfolio-9f7f9`).
 * In production, live Firestore values supersede these automatically via `usePortfolioData`.
 */
export const fallbackProfile: Profile = {
  name: 'Vishal Kumar',
  title: 'Engineer - Full Stack × Applied AI',
  description:
    'Building scalable, distributed cloud-native systems and AI-powered applications',
  resumeUrl:
    'https://drive.google.com/file/d/1uXj03xqjQAajLhA58u7y-WDl8kbwm2J4/view?usp=sharing',
  taglineLead: 'Full Stack ×',
  taglineAccent: 'Applied AI',
  manifesto:
    'I engineer software that holds up at real scale — from real-time ML inference and sensor visualization to terminal coding agents and multi-agent fraud platforms.',
  manifestoHighlights: ['real', 'scale', 'real-time', 'multi-agent'],
  manifestoSub:
    'Full-stack execution across Python, TypeScript, Java, Rust, and cloud-native infrastructure.',
  manifestoCloser: 'Engineered to ship, measured in outcomes.',
  heroMetrics: [
    { value: '2B+', label: 'Annual claims on Prudence' },
    { value: '1,000+', label: 'Internal users on RAP' },
    { value: '5+ yrs', label: 'Distributed & AI systems' },
  ],
  sectionCopy: {
    experienceDescription:
      'Five+ years shipping real-time ML inference pipelines, enterprise search engines, and multi-agent AI platforms.',
    projectsDescription:
      'Personal AI developer tools and production cloud platforms built across HBK, Walmart Global Tech, and NielsenIQ.',
    skillsDescription:
      'Production languages, agent frameworks, and cloud infrastructure I ship with daily.',
    awardsDescription:
      'Org-wide engineering honors and back-to-back hackathon wins.',
  },
}

export const fallbackExperiences: Experience[] = [
  {
    title: 'Senior Software Engineer',
    company: 'HBK - Hottinger Brüel & Kjær',
    location: 'Remote',
    period: 'Nov 2025 - Present',
    achievements: [
      'Serve as a primary engineering point of contact for customer and technical stakeholders, translating complex asset-monitoring requirements into scalable product capabilities and owning delivery from requirements through implementation, validation, and handover.',
      'Built and integrated MLOps and real-time ML inference workflows using MLRun, Nuclio, and NATS, enabling event-driven model execution and reusable APIs for model serving, workflow orchestration, and sensor-data processing.',
      'Designed and developed XtrapolateV3, a reusable self-service visualization framework supporting real-time and historical sensor data',
      'Apply LLM/AI-assisted software engineering across the SDLC, building reusable context-engineering and agentic workflows for codebase research, implementation, testing, debugging, Kubernetes/GitOps troubleshooting, documentation, and technical investigation.',
    ],
    order: 1,
  },
  {
    title: 'Software Engineer 3',
    company: 'Walmart Global Tech',
    location: 'Chennai, IND',
    period: 'Feb 2025 – Nov 2025',
    achievements: [
      'Developed a full-stack web application Prudence to detect insurance claim frauds using AI Agents (Pydantic AI), improving detection speed by 60%',
      'Built a web-based report generation tool RAP to create insightful dashboards with AI chatbot support, used by 1000+ internal users',
      'Wrote Functional and E2E tests using Playwright, achieving 75% overall test coverage',
    ],
    order: 2,
  },
  {
    title: 'Mid-level Software Engineer',
    company: 'NielsenIQ',
    location: 'Chennai, IND',
    period: 'Jan 2021 – Jan 2025',
    achievements: [
      'Minerva Engine – Developed a multi-AI capable web framework (REST API) to integrate GenAI experiences with OGRDS search apps using Java and FastAPI (Python)',
      'OmniSearch – Built a full-stack internal search platform using Angular + Spring Boot, improving operations performance by 75%',
      'Led redesign of RD Cross Coding UI using Angular, MongoDB, and Java',
      'Authored JUnit tests to help achieve 75% coverage in legacy systems',
      'Resolved log4j vulnerabilities, ensuring 100% compliance with updated security standards',
      'Migrated internal DB from Couchbase → MongoDB, cutting cloud costs by 10%',
    ],
    order: 3,
  },
]

export const fallbackProjects: Project[] = [
  {
    title: 'Clanker',
    description: 'nightmare99.github.io/clanker/',
    url: 'https://nightmare99.github.io/clanker/',
    metrics: [
      { value: 'MCP + TUI', label: 'Memory, skills & sandboxing' },
      { value: 'CLI + Web', label: 'Textual TUI & Vue config UI' },
    ],
    tech: ['LangChain', 'Python', 'JavaScript', 'Textual', 'Vue', 'FastAPI', 'SQLite'],
    highlights: [
      'Personal LLM-powered coding agent that lives in the terminal.',
      'Features include - long-term memory, stored workflows, code sandboxing, agent skills, MCP, and much more.',
      'Includes a Web config UI for easy setup with either API Keys or OAuth using your favorite LLM subscription service.',
    ],
    icon: 'bot',
    order: 0,
  },
  {
    title: 'RAP (Reporting Agentic Platform)',
    description: 'Walmart Global Tech',
    metrics: [
      { value: '20%', label: 'BI license cost saved' },
      { value: '40%', label: 'Less manual reporting' },
    ],
    tech: ['FastAPI', 'FastMCP', 'PydanticAI', 'React.js', 'AlloyDB', 'Google BigQuery'],
    highlights: [
      'Built a micro-frontend report generation tool like Tableau/PowerBI, cutting license costs by 20%',
      'Added AI chatbot to query data conversationally, reducing manual reporting time by 40%',
    ],
    icon: 'Zap',
    order: 1,
  },
  {
    title: 'Prudence',
    description: 'Walmart Global Tech',
    metrics: [
      { value: '2B+', label: 'Annual claims handled' },
      { value: '72%', label: 'Investigator efficiency' },
    ],
    tech: ['Spring Boot', 'React.js', 'Azure SQL Server', 'Google BigQuery'],
    highlights: [
      'AI-powered insurance claims management tool handling 2B+ cases annually',
      'Implemented multi-agent fraud detection pipeline, improving investigator efficiency by 72%',
    ],
    icon: 'Database',
    order: 2,
  },
]

export const fallbackSkillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    icon: 'Code',
    skills: ['Java', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Python', 'Node.js', 'REST APIs', 'Rust'],
    order: 1,
  },
  {
    title: 'Frameworks',
    icon: 'Layers',
    skills: [
      'Angular',
      'React',
      'J2EE',
      'Jest',
      'Spring',
      'Spring Boot',
      'JPA',
      'Hibernate',
      'JUnit',
      'FastAPI',
      'Pydantic AI',
      'FastMCP',
      'LangChain',
      'Textual',
      'Vue',
      'ArgoCD',
    ],
    order: 2,
  },
  {
    title: 'Databases',
    icon: 'Database',
    skills: ['MongoDB', 'Oracle', 'SQLite', 'Azure SQL Server', 'AlloyDB', 'BigQuery'],
    order: 3,
  },
  {
    title: 'Cloud & DevOps',
    icon: 'Cloud',
    skills: ['Microsoft Azure', 'Google Cloud Platform (GCP)', 'Docker', 'Kubernetes', 'CI/CD Pipelines'],
    order: 4,
  },
  {
    title: 'Tools',
    icon: 'Wrench',
    skills: [
      'Git',
      'Jira',
      'Jenkins',
      'Microservices',
      'Vibe Coding',
      'Windsurf',
      'Cursor',
      'Claude Code',
      'Codex',
      'GitHub Copilot',
    ],
    order: 5,
  },
]

export const fallbackEducation: Education[] = [
  {
    degree: 'Master of Technology',
    field: 'Software Engineering',
    institution: 'BITS Pilani, IND',
    period: 'July 2022 – May 2024',
    cgpa: '8.40',
    order: 1,
  },
  {
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering',
    institution: 'Vellore Institute of Technology, IND',
    period: 'July 2017 – May 2021',
    cgpa: '9.13',
    order: 2,
  },
]

export const fallbackAchievements: Achievement[] = [
  {
    icon: 'Trophy',
    title: 'Bravo Award',
    description: 'Org-wide recognition for outstanding work',
    organization: 'Walmart Global Tech',
    date: "Aug '25",
    color: 'from-blue-600 to-pink-600',
    order: 1,
  },
  {
    icon: 'Rocket',
    title: 'Disruptor Award',
    description: 'Recognition for exemplary innovation',
    organization: 'Walmart Global Tech',
    date: "Mar '25",
    color: 'from-blue-600 to-pink-600',
    order: 2,
  },
  {
    icon: 'Award',
    title: 'HackFest 2024 Winner',
    description: 'Organization-wide hackathon',
    organization: 'NielsenIQ',
    date: "Apr '24",
    color: 'from-blue-600 to-pink-600',
    order: 3,
  },
  {
    icon: 'Zap',
    title: 'HackFest 2023 Winner',
    description: 'Organization-wide hackathon',
    organization: 'NielsenIQ',
    date: "Oct '23",
    color: 'from-blue-600 to-pink-600',
    order: 4,
  },
]

export const fallbackWritingPosts: WritingPost[] = [
  {
    slug: 'process-vs-execution',
    category: 'Engineering',
    title: "Process vs execution: why it's time to shed the agile bloat",
    url: 'https://nightmare99.github.io/blog/process-vs-execution',
    order: 1,
  },
  {
    slug: 'time-and-money',
    category: 'Perspective',
    title: 'Time, money, and the asymmetric trade-off: a thought experiment',
    url: 'https://nightmare99.github.io/blog/time-and-money',
    order: 2,
  },
]

export const fallbackContact: Contact = {
  contactInfo: [
    {
      icon: 'Mail',
      label: 'Email',
      value: 'vishal.s.kumar99@gmail.com',
      href: 'mailto:vishal.s.kumar99@gmail.com',
    },
    {
      icon: 'Phone',
      label: 'Phone',
      value: '+91 9840476167',
      href: 'tel:+919840476167',
    },
    {
      icon: 'MapPin',
      label: 'Location',
      value: 'Chennai, India',
      href: null,
    },
  ],
  socialLinks: [
    {
      icon: 'Github',
      label: 'GitHub',
      href: 'https://github.com/nightmare99',
    },
    {
      icon: 'Linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/mnq-/',
    },
  ],
}
