import type { EducationId, ExperienceId, RoleId } from '../facts.ts';
import { locations, technologies as tech } from '../facts.ts';
import type {
  EducationCopy,
  ExperienceCopy,
  PortfolioContent,
  SelectedWork,
  SkillGroup,
} from '../schema';

export const en = {
  metadata: {
    title: 'Guillaume Becker | Senior Software Engineer & Engineering Leader',
    description:
      'Senior software engineer and engineering leader based in Seoul, with experience in full-stack development, software architecture, product engineering, and applied AI.',
  },
  hero: {
    discipline: 'Software Engineering · Full-Stack · Applied AI',
    heading: 'Senior Software Engineer & Engineering Leader',
    introduction:
      "I'm a software engineer based in Seoul with 11+ years of experience building software products, designing application architectures, and leading engineering teams. I combine hands-on full-stack development with technical leadership, product engineering, and a growing focus on applied AI.",
    action: 'Explore my work',
  },
  sections: {
    about: { title: 'About me', navigationLabel: 'About' },
    work: { title: 'Selected work', navigationLabel: 'Work' },
    experience: { title: 'Experience', navigationLabel: 'Experience' },
    skills: { title: 'Skills and expertise', navigationLabel: 'Skills' },
    education: { title: 'Education & certification', navigationLabel: 'Education' },
    contact: { title: 'Get in touch', navigationLabel: 'Contact' },
  },
  about: [
    "My background spans industrial SaaS, IoT, EdTech, and fintech. I've worked across frontend and backend development, software architecture, product delivery, and engineering leadership.",
    'I enjoy building software products end-to-end, from defining technical requirements and designing system architectures to implementation, testing, and deployment. My recent independent projects include full-stack platforms built with TypeScript and Python, backend APIs, databases, and AI-powered integrations.',
    'I place particular importance on maintainability, reliability, security, and aligning engineering decisions with product needs.',
  ],
  contact:
    "If you'd like to discuss software engineering, product development, applied AI, or engineering leadership, you can reach out through LinkedIn.",
  links: { linkedin: 'LinkedIn', github: 'GitHub' },
  experienceDetails: { show: 'View details', hide: 'Hide details' },
} as const;

export const selectedWork = [
  {
    id: 'modernization',
    employerId: 'glassdome',
    title: 'Modernizing a frontend without pausing delivery',
    context: 'Frontend architecture',
    summary:
      'Led the migration of a legacy React application toward a modular Next.js frontend platform. The migration was designed to let old and new pages coexist, so the team could improve the architecture while continuing product development.',
  },
  {
    id: 'exchangeScalability',
    employerId: 'korbit',
    title: 'Evolving a cryptocurrency exchange during rapid growth',
    context: 'Full-stack engineering & scalability',
    summary:
      "Designed and implemented a stop order system in collaboration with the company's trader, using Ruby on Rails and asynchronous background jobs to handle retries, concurrent execution, and duplicate order prevention. Contributed to the migration of the exchange web application from Heroku to AWS as part of a broader effort to separate web and API services during a period of rapid market growth.",
  },
  {
    id: 'practices',
    employerId: 'glassdome',
    title: 'Making engineering practices part of everyday work',
    context: 'Developer experience & team leadership',
    summary:
      'Led work to make engineering standards easier to follow through clear documentation, code reviews, testing foundations, and automated checks. The goal was to help teams make consistent decisions without slowing down day-to-day delivery.',
  },
] as const satisfies readonly (SelectedWork & { employerId: ExperienceId })[];

export const roleTitles = {
  glassdomeHead: 'Head of Client Software Engineering',
  glassdomeLead: 'Senior Software Engineer / Frontend Lead',
  gofluentLead: 'Lead Frontend Software Engineer',
  awairLead: 'Lead Frontend Software Engineer',
  plutusdsLead: 'Frontend Lead / Product Manager / Software Engineer',
  korbitEngineer: 'Software Engineer',
  earlierEngineer: 'Software engineering internships / part-time roles',
} as const satisfies Record<RoleId, string>;

export const experienceCopy = {
  glassdome: {
    summary:
      'Led frontend engineering and worked with backend, Product, Design, and QA teams to modernize the platform while delivering new features. Helped design shared authentication and API foundations, established frontend engineering standards, and contributed to applied AI research, proofs of concept, security, and compliance.',
    details: [
      'Led a frontend team that numbered up to seven engineers when I joined, with mentoring, technical direction, hiring involvement and delivery coordination.',
      'Contributed to the development and delivery of both Product Carbon Footprint (PCF) and Continuous Improvement (CI) solutions, supporting carbon management and manufacturing operations.',
      'Assessed legacy frontend applications and drove a phased migration toward a modular React/Next.js workspace alongside ongoing product delivery.',
      'Helped establish shared foundations for customer and admin manufacturing applications, including reusable domain modules and authentication/API infrastructure.',
      'Helped make the software platform portable across deployment models, supporting both cloud-hosted SaaS and on-premises deployments at customer sites.',
      'Improved architecture documentation, development standards, review practices, testing foundations and CI/CD automation in collaboration with Product, Design, QA and backend teams.',
      'Established frontend governance through ADRs, coding standards, onboarding frameworks, review processes, release practices and architecture guidelines adopted across the engineering organization.',
      'Explored Applied AI opportunities through technical research and proof-of-concepts, including AI-assisted development workflows and automation for manufacturing sustainability applications.',
      'Led and supported security and compliance initiatives across SOC2/ISO 27001/TISAX frameworks.',
    ],
  },
  gofluent: {
    summary:
      'Worked across internal web and mobile applications, frontend architecture recommendations, and improvements to delivery and deployment workflows.',
    details: [],
  },
  awair: {
    summary:
      'Led the frontend team, built shared platform foundations, and supported application modernization, release automation, and cross-functional product delivery.',
    details: [
      'Led the frontend team through coaching, engineering standards and coordination across teams.',
      'Designed shared frontend workspace and monorepo foundations across products.',
      'Helped modernize customer-facing applications toward Next.js and improve release and preview workflows.',
    ],
  },
  plutusds: {
    summary:
      'Managed products and led frontend engineering for cryptocurrency exchange and DeFi applications. Helped build customer-facing applications and shared frontend infrastructure, and supported releases and operational tooling.',
    details: [
      'Combined product management and frontend leadership for cryptocurrency exchange and DeFi products.',
      'Helped deliver customer interfaces and reusable frontend foundations, and supported release processes and operational tooling.',
    ],
  },
  korbit: {
    summary:
      'Developed and maintained cryptocurrency trading and financial services across frontend, backend, and cloud infrastructure. Contributed to trading functionality, application modernization, external financial service integrations, scalability initiatives, and production operations.',
    details: [
      "Designed and implemented a stop order system in collaboration with the company's trader, using Ruby on Rails and delayed_job for asynchronous order processing, with mechanisms to handle retries, concurrent execution, and duplicate order prevention.",
      'Contributed to integrating additional cryptocurrencies into the exchange platform.',
      'Developed both frontend and backend functionality for remittance workflows integrating external financial services with exchange accounts.',
      'Introduced React into an existing Rails application previously relying on jQuery.',
      'Contributed to migrating the exchange web application from Heroku to AWS, alongside a broader architectural effort to separate web and API services.',
      'Participated in on-call rotations, production incident resolution, and infrastructure monitoring using PagerDuty and Papertrail.',
      'Participated in hot wallet operations, supporting customer withdrawals through multi-signature transaction controls.',
      'Worked with GraphQL and contributed to internal administration tools.',
    ],
  },
  earlier: {
    summary:
      'Worked on web and backend projects at Webedia and Yoopies while completing my degree.',
    details: [],
  },
} as const satisfies Record<ExperienceId, ExperienceCopy>;

export const skillGroups = [
  {
    id: 'backend',
    title: 'Full-Stack & Backend Engineering',
    items: [
      tech.typescript,
      tech.javascript,
      tech.node,
      tech.nest,
      tech.python,
      tech.fastapi,
      tech.rails,
      'REST APIs',
      tech.graphql,
      tech.openapi,
      tech.sql,
      tech.postgres,
      tech.drizzle,
      tech.zod,
      'Authentication & authorization',
      'API design & validation',
      'Asynchronous processing',
      'Background jobs',
    ],
  },
  {
    id: 'ai',
    title: 'Applied AI & Integrations',
    note: 'Practical experience gained through professional research, proofs of concept, and independent full-stack projects.',
    items: [
      'LLM integration',
      tech.openai,
      `Model Context Protocol (${tech.mcp})`,
      'Structured LLM outputs',
      'Data retrieval & processing',
      'Human-in-the-loop workflows',
      'AI-assisted engineering',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    items: [
      tech.react,
      tech.next,
      'State management',
      tech.tanstack,
      tech.tailwind,
      'Design systems',
      'Data visualization',
      'Accessibility',
      'Frontend architecture',
      'Internationalization',
      tech.storybook,
    ],
  },
  {
    id: 'leadership',
    title: 'Architecture & Leadership',
    items: [
      'Software architecture',
      'System design',
      'Application scalability',
      'Service separation',
      'Engineering management',
      'Team leadership',
      'Technical strategy',
      'Product engineering',
      'Mentoring',
      'Monorepos',
      'Engineering governance',
    ],
  },
  {
    id: 'quality',
    title: 'Engineering Quality & Delivery',
    items: [
      tech.cicd,
      tech.actions,
      tech.playwright,
      tech.jest,
      tech.vitest,
      tech.pytest,
      'Integration testing',
      'Code reviews',
      'Release processes',
      'Production operations',
      'Incident management',
      'Security & compliance',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Observability',
    items: [
      tech.aws,
      tech.heroku,
      tech.docker,
      tech.railway,
      tech.cloudflare,
      tech.vercel,
      tech.sentry,
      tech.posthog,
      tech.openTelemetry,
      tech.grafana,
      tech.pagerDuty,
      tech.papertrail,
    ],
  },
] satisfies readonly SkillGroup[];

export const educationCopy = {
  lca: { title: 'Life Cycle Assessment (LCA) Practitioner Certification' },
  epitech: { title: "Master's degree in Computer Science" },
  chungAng: { title: 'Exchange program' },
} as const satisfies Record<EducationId, EducationCopy>;

export const englishContent = {
  ...en,
  locale: 'en',
  metadata: { ...en.metadata, ogLocale: 'en_US' },
  experienceDetails: { ...en.experienceDetails, forCompany: 'for {company}' },
  ui: {
    skipLink: 'Skip to content',
    mainNavigation: 'Main',
    themeGroup: 'Theme selection',
    themeLabels: { system: 'System', light: 'Light', dark: 'Dark' },
    backToTop: 'Back to top',
    sourceCode: 'Source code',
    portraitAlt: 'Portrait of Guillaume Becker',
    languageNavigation: 'Language',
  },
  dateSeparator: 'to',
  earlierExperienceLabel: 'Earlier experience',
  locationLabels: {
    [locations.seoul]: locations.seoul,
    [locations.france]: locations.france,
    [locations.toulouseParis]: locations.toulouseParis,
  },
  selectedWork,
  independentProjects: {
    title: 'Independent projects',
    sourceLink: 'View source',
    liveLink: 'Live application',
    overviewLink: 'Engineering overview',
    projects: {
      publishingHub: {
        title: 'Publishing Hub',
        context: 'Full-Stack Engineering · MCP Integration',
        summary:
          'A full-stack content publishing platform with editorial workflows, secure API access, and AI-assisted drafting through the Model Context Protocol (MCP). Built with Next.js, NestJS, and PostgreSQL, it separates AI-assisted content creation from human-controlled review and publication.',
      },
      clinicalTrialsExplorer: {
        title: 'Clinical Trials Explorer',
        context: 'Applied AI · Backend Engineering · Data Analytics',
        summary:
          'An experimental full-stack application that translates natural-language questions into structured clinical trial queries. A Python backend combines LLM-powered query interpretation with deterministic data retrieval and aggregation, supporting interactive visualizations and verifiable source citations.',
      },
    },
  },
  roleTitles,
  experienceCopy,
  skillGroups,
  educationCopy,
} as const satisfies PortfolioContent;
