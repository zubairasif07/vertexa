export type Service = {
  title: string
  slug: string
  summary: string
  description: string
  icon: string
  bullets: string[]
  stack: string[]
}

export const services: Service[] = [
  {
    title: 'Custom Software Development',
    slug: 'custom-software',
    summary: 'Purpose-built platforms that make complex work feel simple.',
    description:
      'From a first product idea to modernizing mission-critical systems, we build secure, scalable software around the way your business actually works.',
    icon: 'Code2',
    bullets: ['Product discovery and technical planning', 'Scalable web applications and APIs', 'Legacy modernization and integrations'],
    stack: ['React', 'Node.js', 'Python', 'PostgreSQL'],
  },
  {
    title: 'AI & Machine Learning',
    slug: 'ai-machine-learning',
    summary: 'Put your data to work with practical, responsible AI.',
    description:
      'We turn data and emerging AI capabilities into useful products: from predictive models and intelligent automation to secure generative AI experiences.',
    icon: 'BrainCircuit',
    bullets: ['AI opportunity and data-readiness audits', 'Predictive models and intelligent automation', 'Secure AI copilots and integrations'],
    stack: ['Python', 'TensorFlow', 'OpenAI', 'AWS'],
  },
  {
    title: 'Web Development',
    slug: 'web-development',
    summary: 'Fast, accessible digital experiences built to convert.',
    description:
      'Our web teams combine thoughtful product design with robust engineering to deliver responsive sites, portals, and platforms that work everywhere.',
    icon: 'PanelsTopLeft',
    bullets: ['Corporate websites and customer portals', 'Headless commerce and content platforms', 'Performance, accessibility, and SEO'],
    stack: ['React', 'Next.js', 'TypeScript', 'Node.js'],
  },
  {
    title: 'Mobile App Development',
    slug: 'mobile-app-development',
    summary: 'Useful, intuitive apps for the moments that matter.',
    description:
      'We design and engineer mobile products for iOS and Android, helping teams bring frictionless experiences to customers and employees.',
    icon: 'Smartphone',
    bullets: ['Native and cross-platform applications', 'Mobile product strategy and prototyping', 'App store launch and ongoing support'],
    stack: ['Flutter', 'React Native', 'Firebase', 'Node.js'],
  },
  {
    title: 'Cloud Computing',
    slug: 'cloud-computing',
    summary: 'A dependable cloud foundation for your next stage.',
    description:
      'Get more from the cloud with secure architecture, modern infrastructure, and expert support for your migration and optimization journey.',
    icon: 'Cloud',
    bullets: ['Cloud readiness and migration planning', 'Cloud-native architecture and DevOps', 'Cost, reliability, and security optimization'],
    stack: ['AWS', 'Azure', 'Docker', 'Kubernetes'],
  },
  {
    title: 'SaaS Development',
    slug: 'saas-development',
    summary: 'Take your software idea from first release to scale.',
    description:
      'Launch a new subscription product or evolve an established SaaS platform with a partner that understands product-market fit and scale.',
    icon: 'Layers3',
    bullets: ['MVP strategy and product validation', 'Multi-tenant platforms and billing', 'Analytics, integrations, and scale'],
    stack: ['React', 'Node.js', 'Stripe', 'AWS'],
  },
  {
    title: 'Cybersecurity',
    slug: 'cybersecurity',
    summary: 'Build trust into every layer of your digital business.',
    description:
      'We help teams reduce risk with secure-by-design engineering, practical security assessments, and resilient cloud and application controls.',
    icon: 'ShieldCheck',
    bullets: ['Application and cloud security reviews', 'Identity, access, and secure architecture', 'Security-first development practices'],
    stack: ['OWASP', 'AWS Security', 'Azure', 'DevSecOps'],
  },
  {
    title: 'UI/UX Design',
    slug: 'ui-ux-design',
    summary: 'Make every interaction feel clear, considered, and human.',
    description:
      'From research and product strategy to polished design systems, our designers create experiences people love to use and teams can confidently build.',
    icon: 'Shapes',
    bullets: ['User research and journey mapping', 'Product design and interactive prototyping', 'Accessible design systems'],
    stack: ['Figma', 'FigJam', 'Storybook', 'WCAG'],
  },
  {
    title: 'Digital Transformation',
    slug: 'digital-transformation',
    summary: 'Make technology a meaningful advantage, not a roadblock.',
    description:
      'We partner with leadership teams to modernize operations, connect systems, and create a practical roadmap for lasting digital change.',
    icon: 'Workflow',
    bullets: ['Digital maturity and opportunity assessment', 'Process automation and system integration', 'Change enablement and delivery roadmaps'],
    stack: ['Cloud', 'APIs', 'Automation', 'Analytics'],
  },
  {
    title: 'IT Consulting',
    slug: 'it-consulting',
    summary: 'Clear technical direction from people who build.',
    description:
      'Get independent, experienced guidance on architecture, product delivery, and technology choices—grounded in your business priorities.',
    icon: 'MessagesSquare',
    bullets: ['Architecture and technology advisory', 'Product and delivery team augmentation', 'Technology roadmaps and due diligence'],
    stack: ['AWS', 'Azure', 'React', 'Python'],
  },
  {
    title: 'Data Analytics',
    slug: 'data-analytics',
    summary: 'Turn disconnected information into confident decisions.',
    description:
      'We help teams unify, understand, and activate their data with modern analytics platforms and clear, decision-ready reporting.',
    icon: 'ChartNoAxesCombined',
    bullets: ['Data engineering and platform design', 'Business intelligence and dashboards', 'Forecasting and actionable insights'],
    stack: ['Python', 'Power BI', 'Snowflake', 'SQL'],
  },
]

export type Project = {
  title: string
  slug: string
  client: string
  category: string
  summary: string
  result: string
  image: string
  tags: string[]
}

export const projects: Project[] = [
  {
    title: 'A clearer view of every transaction',
    slug: 'northstar-finance',
    client: 'Northstar Finance',
    category: 'FinTech',
    summary: 'A modern payments platform built to help growing businesses move money with confidence.',
    result: '42% faster payment reconciliation',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    tags: ['FinTech', 'Product design', 'React'],
  },
  {
    title: 'Better care, connected',
    slug: 'carepath-health',
    client: 'Carepath Health',
    category: 'Healthcare',
    summary: 'A patient-first care coordination experience that brings teams and information together.',
    result: '3.2× more patient engagement',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    tags: ['Healthcare', 'Mobile', 'Cloud'],
  },
  {
    title: 'Commerce built for what comes next',
    slug: 'form-and-foundry',
    client: 'Form & Foundry',
    category: 'E-commerce',
    summary: 'A flexible commerce ecosystem designed for a distinctive customer journey.',
    result: '31% increase in completed checkouts',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
    tags: ['E-commerce', 'SaaS', 'Analytics'],
  },
  {
    title: 'Smarter routes, fewer delays',
    slug: 'atlas-logistics',
    client: 'Atlas Logistics',
    category: 'Logistics',
    summary: 'An operations dashboard that makes dispatch decisions faster and more visible.',
    result: '18% improvement in on-time delivery',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    tags: ['Logistics', 'Data', 'AI'],
  },
]

export const testimonials = [
  {
    quote:
      'Vertexa brought clarity to a complicated product challenge. The team listened carefully, moved with purpose, and delivered something our customers genuinely enjoy using.',
    name: 'Sarah Ahmed',
    role: 'Chief Product Officer, Northstar Finance',
    initials: 'SA',
  },
  {
    quote:
      'We needed a partner who could think beyond the brief and still execute the details. Vertexa has been a thoughtful extension of our team from day one.',
    name: 'Daniel Foster',
    role: 'VP of Digital, Carepath Health',
    initials: 'DF',
  },
  {
    quote:
      'The new platform has given our teams the confidence to grow. Communication was excellent, delivery was transparent, and the results are already tangible.',
    name: 'Ayesha Malik',
    role: 'Managing Director, Form & Foundry',
    initials: 'AM',
  },
]

export const industries = [
  { title: 'FinTech', icon: 'WalletCards', detail: 'Payments, lending, and digital banking' },
  { title: 'Healthcare', icon: 'HeartPulse', detail: 'Patient platforms and connected care' },
  { title: 'E-commerce', icon: 'ShoppingBag', detail: 'Commerce experiences that convert' },
  { title: 'Education', icon: 'GraduationCap', detail: 'Learning platforms for every learner' },
  { title: 'Logistics', icon: 'Truck', detail: 'Clearer, more efficient operations' },
  { title: 'Real Estate', icon: 'Building2', detail: 'Better property and tenant journeys' },
  { title: 'Retail & POS', icon: 'Store', detail: 'Connected retail from shelf to screen' },
]

export const blogPosts = [
  {
    title: 'A practical guide to building your first AI-enabled product',
    slug: 'building-your-first-ai-product',
    category: 'Artificial Intelligence',
    date: 'May 14, 2025',
    readTime: '6 min read',
    excerpt: 'Start with the problem, not the model. A thoughtful path from a promising AI idea to a product people can trust.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Choosing the right cloud foundation for a growing business',
    slug: 'cloud-foundations-for-growth',
    category: 'Cloud & Engineering',
    date: 'April 28, 2025',
    readTime: '5 min read',
    excerpt: 'A straightforward framework for balancing flexibility, reliability, and cost as your digital product grows.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'What great product discovery looks like in practice',
    slug: 'product-discovery-in-practice',
    category: 'Product & Design',
    date: 'April 10, 2025',
    readTime: '4 min read',
    excerpt: 'The best delivery plans begin with shared understanding. Here is how to make early discovery count.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
  },
]

export const processSteps = [
  ['01', 'Discover', 'We get close to your customers, goals, and constraints to align on what matters most.'],
  ['02', 'Design', 'We shape the right experience and architecture before investing in the build.'],
  ['03', 'Develop', 'Small, cross-functional teams turn the plan into production-ready software.'],
  ['04', 'Test', 'Quality, accessibility, and security are part of the work—not a final checkpoint.'],
  ['05', 'Deploy', 'We launch with care, clear ownership, and an observability plan.'],
  ['06', 'Support', 'We stay close after launch to improve, adapt, and help you scale.'],
]

export const technologies = [
  'React', 'Node.js', 'Python', 'Flutter', 'AWS', 'Azure', 'Docker', 'TensorFlow', 'TypeScript', 'PostgreSQL', 'Next.js', 'Kubernetes',
]
