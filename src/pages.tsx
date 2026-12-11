import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import {
  ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, Check, ChevronLeft,
  CirclePlay, Compass, Lightbulb, Rocket, Sparkles,
  TrendingUp, Users,
} from 'lucide-react'
import { blogPosts, industries, processSteps, projects, services } from './data'
import { ContactForm, CtaBanner, Icon, PageIntro, Reveal, SectionHeading } from './components'
import logo from './assets/vertexa-light.png'

function Seo({ title, description }: { title: string; description: string }) {
  return (
    <Helmet>
      <title>{title} | Vertexa</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={`${title} | Vertexa`} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta name="theme-color" content="#f7f9fc" />
    </Helmet>
  )
}

function ServiceCard({ service, index }: { service: (typeof services)[number]; index: number }) {
  return (
    <Reveal delay={(index % 3) * 0.06}>
      <Link to={`/services/${service.slug}`} className="service-card">
        <span className="service-icon"><Icon name={service.icon} size={22} /></span>
        <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
        <h3>{service.title}</h3>
        <p>{service.summary}</p>
        <span className="card-link">Explore service <ArrowUpRight size={16} /></span>
      </Link>
    </Reveal>
  )
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <Link className="project-card" to={`/work/${project.slug}`}>
      <div className="project-image-wrap">
        <img src={project.image} alt={`${project.client} digital product`} loading="lazy" />
        <span className="project-open"><ArrowUpRight size={19} /></span>
      </div>
      <div className="project-card-copy">
        <span className="project-category">{project.category} <span>·</span> {project.client}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <span className="project-result"><TrendingUp size={15} /> {project.result}</span>
      </div>
    </Link>
  )
}

export function HomePage() {
  return (
    <>
      <Seo title="Digital products built for what’s next" description="Vertexa is a Pakistan-based software and digital solutions company building custom software, AI, web and mobile products for ambitious businesses worldwide." />
      <section className="hero-section">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow hero-glow-one" aria-hidden="true" />
        <div className="hero-glow hero-glow-two" aria-hidden="true" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <div className="hero-kicker"><span className="pulse-dot" /> Pakistan-based. Built for the world.</div>
            <h1>Engineering the next era of <span>digital business.</span></h1>
            <p>We turn ambitious ideas into thoughtful digital products, intelligent software, and lasting business advantage.</p>
            <div className="hero-actions">
              <Link to="/contact" className="button button-primary">Start your project <ArrowUpRight size={17} /></Link>
              <Link to="/portfolio" className="button button-quiet"><CirclePlay size={18} /> View our work</Link>
            </div>
            <div className="hero-proof"><span className="pulse-dot" /><div><strong>Strategy, design, and engineering.</strong><span>One team, from first idea to launch.</span></div></div>
          </div>
          <div className="hero-art" aria-label="Illustration of connected Vertexa digital products">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="hero-core"><img src={logo} alt="" /><span>Ideas into impact</span></div>
            <div className="floating-card card-insight"><span className="mini-label"><span className="pulse-dot" /> PRODUCT THINKING</span><strong>Built around you.</strong><span>Clear plans. Thoughtful delivery.</span><div className="mini-chart"><b /><b /><b /><b /><b /><b /><b /><b /><b /><b /><b /><b /></div></div>
            <div className="floating-card card-ship"><span className="floating-icon"><Rocket size={17} /></span><span><strong>Built to scale</strong><small>Cloud-native by design</small></span><span className="status-check"><Check size={12} /></span></div>
            <div className="floating-card card-ai"><span className="floating-icon"><Sparkles size={16} /></span><span><strong>AI, made useful</strong><small>Human-first intelligence</small></span></div>
            <div className="hero-art-caption"><span className="caption-line" /> A better kind of technology partner</div>
          </div>
        </div>
        <a className="scroll-cue" href="#services"><ArrowDown size={15} /> Explore our services</a>
      </section>

      <section className="section services-section" id="services">
        <div className="container">
          <div className="section-topline"><SectionHeading eyebrow="What we do" title="Digital solutions, made for your next move." description="From custom software to AI and cloud, we bring the right expertise to help your business move forward." /><Link to="/services" className="text-link">Explore all services <ArrowRight size={17} /></Link></div>
          <div className="services-grid home-services-grid">{services.slice(0, 3).map((service, index) => <ServiceCard key={service.slug} service={service} index={index} />)}</div>
        </div>
      </section>

      <section className="section work-section">
        <div className="container">
          <div className="section-topline"><SectionHeading eyebrow="Selected work" title="A few things we’ve helped make." description="Thoughtful product work, built around real business needs." /><Link to="/portfolio" className="text-link">View our work <ArrowRight size={17} /></Link></div>
          <div className="projects-grid home-projects-grid">{projects.slice(0, 2).map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
        </div>
      </section>
      <CtaBanner />
    </>
  )
}

export function ServicesPage() {
  return (
    <>
      <Seo title="Software and digital services" description="Explore Vertexa's custom software, AI, web, mobile, cloud, SaaS, cybersecurity, design, data, and consulting services." />
      <PageIntro eyebrow="Our capabilities" title="Technology that makes progress possible." description="A thoughtful mix of product strategy, design, and engineering to help you solve today’s challenges—and seize tomorrow’s opportunities." />
      <section className="section"><div className="container"><div className="services-grid services-page-grid">{services.map((service, index) => <ServiceCard key={service.slug} service={service} index={index} />)}</div></div></section>
      <CtaBanner title="Tell us what you’re working on." />
    </>
  )
}

export function ServiceDetailPage() {
  const { slug } = useParams()
  const service = services.find((item) => item.slug === slug)
  if (!service) return <NotFoundPage />
  return (
    <>
      <Seo title={service.title} description={service.description} />
      <PageIntro eyebrow="Vertexa services" title={service.title} description={service.description} />
      <section className="section detail-section"><div className="container detail-layout">
        <div className="detail-main"><span className="service-icon detail-icon"><Icon name={service.icon} size={26} /></span><h2>Make your next move with confidence.</h2><p>{service.summary} We bring strategy, product thinking, and reliable engineering together, so your solution delivers value well beyond launch.</p><h3>How we can help</h3><ul className="check-list">{service.bullets.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul><h3>Our approach</h3><p>We start by understanding your people, workflows, and goals. Then we shape a clear plan, work in short feedback loops, and keep quality visible at every stage. Your team stays close to the work and in control of the decisions.</p></div>
        <aside className="detail-sidebar"><span className="eyebrow">A modern toolkit</span><h3>Technology that fits your goals</h3><div className="stack-tags">{service.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="sidebar-divider" /><span className="eyebrow">Let&apos;s make it happen</span><p>Have a project in mind? Talk with the people who will help build it.</p><Link to="/contact" className="button button-primary">Book a discovery call <ArrowRight size={16} /></Link></aside>
      </div></section>
      <section className="section process-section"><div className="container"><SectionHeading eyebrow="How it comes together" title="A partnership that keeps momentum." centered /><div className="process-grid">{processSteps.slice(0, 4).map(([number, title, copy]) => <div className="process-step" key={number}><span className="process-number">{number}</span><div className="process-marker"><i /></div><h3>{title}</h3><p>{copy}</p></div>)}</div></div></section>
      <section className="section faq-section"><div className="container faq-layout"><div><SectionHeading eyebrow="Frequently asked" title="A few things worth knowing." description="Not sure where to start? Here are answers to some common questions." /></div><div className="faq-list">{[
        ['How do we get started?', 'We begin with a conversation about your goals, users, and constraints. From there, we’ll recommend a focused discovery step and share a clear plan.'],
        ['Can you work with our existing team?', 'Absolutely. We can own an end-to-end engagement or integrate with your in-house product, design, and engineering teams.'],
        ['How do you handle pricing and timelines?', 'We agree on scope, delivery milestones, and investment before work begins. Engagements can be planned in USD or PKR, depending on your preference.'],
        ['What happens after launch?', 'We can provide ongoing support, maintenance, and product development so your solution continues to improve as your business grows.'],
      ].map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></div></section>
      <CtaBanner title={`Ready to talk ${service.title.toLowerCase()}?`} />
    </>
  )
}

export function IndustriesPage() {
  return (
    <>
      <Seo title="Industries we serve" description="Vertexa helps teams in finance, healthcare, e-commerce, education, logistics, real estate, and retail solve complex digital challenges." />
      <PageIntro eyebrow="Industries we serve" title="Built around the realities of your industry." description="Every sector has its own customers, constraints, and opportunities. We bring the right context to create technology that earns its place." />
      <section className="section"><div className="container industry-detail-list">{industries.map((industry, index) => <article id={industry.title.toLowerCase().replace(/[^a-z]+/g, '-')} className={`industry-detail-card${index % 2 ? ' reverse' : ''}`} key={industry.title}><div className="industry-detail-art"><span className="industry-art-glow" /><Icon name={industry.icon} size={58} /></div><div><span className="eyebrow">0{index + 1} / Industry expertise</span><h2>{industry.title}</h2><p>{industry.detail}. We help businesses here deliver better customer experiences, streamline operations, and unlock new ways to grow with thoughtful, reliable digital products.</p><Link to="/contact" className="text-link">Explore what&apos;s possible <ArrowRight size={16} /></Link></div></article>)}</div></section>
      <CtaBanner title="Your industry is changing. Let’s get ahead of it." />
    </>
  )
}

export function PortfolioPage() {
  const [filter, setFilter] = useState('All work')
  const filters = ['All work', ...Array.from(new Set(projects.map((project) => project.category)))]
  const visibleProjects = filter === 'All work' ? projects : projects.filter((project) => project.category === filter)
  return (
    <>
      <Seo title="Our work and case studies" description="Explore selected Vertexa work across fintech, healthcare, e-commerce, and logistics." />
      <PageIntro eyebrow="Selected work" title="Proof that thoughtful technology works." description="See how we help ambitious teams turn complex challenges into products and experiences that move business forward." />
      <section className="section"><div className="container">
        <div className="filter-tabs" role="group" aria-label="Filter projects">{filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div>
        <div className="projects-grid portfolio-grid">{visibleProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
        <div className="portfolio-note"><Sparkles size={18} /><p>Every engagement is different. We&apos;d love to learn what a meaningful result looks like for your team.</p><Link to="/contact" className="text-link">Start a conversation <ArrowRight size={16} /></Link></div>
      </div></section>
      <CtaBanner title="Your project could be next." />
    </>
  )
}

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  if (!project) return <NotFoundPage />
  return (
    <>
      <Seo title={project.title} description={project.summary} />
      <PageIntro eyebrow={`${project.category} / Case study`} title={project.title} description={project.summary} />
      <section className="section case-study-section"><div className="container">
        <img className="case-study-hero" src={project.image} alt={`${project.client} project`} loading="lazy" decoding="async" />
        <div className="case-study-stats"><div><span>Partner</span><strong>{project.client}</strong></div><div><span>Industry</span><strong>{project.category}</strong></div><div><span>Outcome</span><strong>{project.result}</strong></div></div>
        <div className="detail-layout"><article className="detail-main"><span className="eyebrow">The opportunity</span><h2>Turning a complex challenge into a clear experience.</h2><p>{project.summary} Together with the {project.client} team, we aligned on the outcomes that mattered, then shaped a focused product roadmap and a delivery plan built around real user needs.</p><h3>What we delivered</h3><p>Vertexa brought product strategy, design, and engineering together to create a scalable digital foundation. The result is a more intuitive experience for customers and a clearer view for the teams who support them.</p><h3>The impact</h3><p>{project.result}. The partnership continues as we identify new ways to improve the experience and support the business as it grows.</p></article><aside className="detail-sidebar"><span className="eyebrow">Capabilities</span><div className="stack-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="sidebar-divider" /><p>Could your next project use a similar approach?</p><Link to="/contact" className="button button-primary">Talk with our team <ArrowRight size={16} /></Link></aside></div>
      </div></section>
      <CtaBanner title="Let’s create your next success story." />
    </>
  )
}

export function AboutPage() {
  return (
    <>
      <Seo title="About Vertexa" description="Meet Vertexa, a Pakistan-based software and digital solutions company building meaningful technology for teams around the world." />
      <PageIntro eyebrow="About Vertexa" title="Technology should move people forward." description="We’re an independent team of strategists, designers, and engineers who believe the best digital work starts with understanding people." />
      <section className="section story-section"><div className="container story-layout"><div><span className="eyebrow">Our story</span><h2>Grounded here.<br /><span>Open to everywhere.</span></h2></div><div><p>Vertexa began with a simple idea: businesses deserve a technology partner that cares as much about the outcome as the implementation. Today, we work from Pakistan with teams across the world to make that idea real.</p><p>We’re intentionally collaborative, relentlessly curious, and proud to bring a global standard of delivery to every partnership—whether we’re launching a new product or improving the systems people rely on every day.</p><Link to="/contact" className="text-link">Meet your next partner <ArrowRight size={16} /></Link></div></div></section>
      <section className="section values-section"><div className="container"><SectionHeading eyebrow="What guides us" title="The values behind the work." centered /><div className="values-grid">{[[Compass, 'Stay curious', 'Ask better questions, keep learning, and look beyond the obvious answer.'], [Lightbulb, 'Make it meaningful', 'Put people first and make every decision count toward a useful outcome.'], [Users, 'Build together', 'Be honest, generous with context, and better as a team than we are alone.'], [BadgeCheck, 'Own the details', 'Take responsibility for quality, follow-through, and the trust we earn.']].map(([IconComponent, title, copy]) => { const ValueIcon = IconComponent as typeof Compass; return <article className="value-card" key={title as string}><ValueIcon size={23} /><h3>{title as string}</h3><p>{copy as string}</p></article> })}</div></div></section>
      <section className="section mission-section"><div className="container mission-grid"><article><span className="eyebrow">Our mission</span><h2>Make useful technology more human.</h2><p>We help people and businesses solve meaningful challenges with thoughtful digital products and dependable partnerships.</p></article><article><span className="eyebrow">Our vision</span><h2>A world where good ideas get built.</h2><p>We want to make ambitious, high-quality digital work more accessible—starting in Pakistan and collaborating everywhere.</p></article></div></section>
      <CtaBanner title="Good work begins with a good conversation." />
    </>
  )
}

export function BlogPage() {
  return (
    <>
      <Seo title="Ideas and insights" description="Practical ideas from Vertexa on software, product design, AI, and building better digital businesses." />
      <PageIntro eyebrow="Vertexa journal" title="Ideas for building what’s next." description="Practical perspectives from our product, design, and engineering teams—made for people shaping the future of digital business." />
      <section className="section"><div className="container blog-grid">{blogPosts.map((post, index) => <article className={`blog-card${index === 0 ? ' blog-featured' : ''}`} key={post.slug}><Link to={`/blog/${post.slug}`} className="blog-image"><img src={post.image} alt="" loading="lazy" /><span>{post.category}</span></Link><div className="blog-card-copy"><div className="blog-meta">{post.date}<span>·</span>{post.readTime}</div><h2><Link to={`/blog/${post.slug}`}>{post.title}</Link></h2><p>{post.excerpt}</p><Link to={`/blog/${post.slug}`} className="text-link">Read article <ArrowRight size={16} /></Link></div></article>)}</div></section>
      <CtaBanner title="Have a question you’d like us to explore?" description="We’re always interested in the challenges businesses are thinking through." />
    </>
  )
}

export function BlogPostPage() {
  const { slug } = useParams()
  const post = blogPosts.find((item) => item.slug === slug)
  if (!post) return <NotFoundPage />
  return (
    <>
      <Seo title={post.title} description={post.excerpt} />
      <article className="article-page">
        <header className="article-header"><div className="container"><Link to="/blog" className="back-link"><ChevronLeft size={16} /> All insights</Link><span className="eyebrow">{post.category}</span><h1>{post.title}</h1><p>{post.excerpt}</p><div className="blog-meta">{post.date}<span>·</span>{post.readTime}</div></div></header>
        <div className="container article-content"><img className="article-image" src={post.image} alt="" loading="lazy" decoding="async" /><div className="article-body"><p className="article-lead">{post.excerpt}</p><h2>Start with the outcome you want to change.</h2><p>Technology can open up remarkable new possibilities, but the best projects begin with a specific human or business need. Before choosing tools or defining features, take time to understand the people involved and the problem they are trying to solve.</p><p>That clarity helps teams ask better questions, prioritize confidently, and build something that has a meaningful place in the day-to-day experience.</p><h2>Make progress visible, early.</h2><p>Break the work into small, testable steps. Share early prototypes, learn from real feedback, and make decisions with the people who will use and support the product. A good delivery partner makes trade-offs clear and keeps the team aligned as new information emerges.</p><p>At Vertexa, we bring product, design, and engineering together from the beginning. It helps us move from uncertainty to a confident plan—and from a good idea to a product people trust.</p><div className="article-callout"><Sparkles size={20} /><p>Looking at a digital product challenge of your own? <Link to="/contact">Let&apos;s talk it through.</Link></p></div><Link to="/blog" className="back-link"><ChevronLeft size={16} /> Back to insights</Link></div></div>
      </article>
      <CtaBanner title="Let’s turn a good idea into something real." />
    </>
  )
}

export function CareersPage() {
  const roles = [
    ['Senior React Engineer', 'Engineering', 'Lahore / Remote', 'Full-time'],
    ['Product Designer', 'Design', 'Lahore / Remote', 'Full-time'],
    ['Cloud & DevOps Engineer', 'Engineering', 'Pakistan / Remote', 'Full-time'],
    ['Business Development Associate', 'Growth', 'Lahore / Hybrid', 'Full-time'],
  ]
  return (
    <>
      <Seo title="Careers at Vertexa" description="Join a collaborative team of designers, engineers, and strategists building useful technology at Vertexa." />
      <PageIntro eyebrow="Careers at Vertexa" title="Do work that makes a difference." description="We’re building a thoughtful, ambitious team—and a culture where good people can do their best work." />
      <section className="section culture-section"><div className="container culture-layout"><div><span className="eyebrow">Life at Vertexa</span><h2>Curiosity, craft, and room to grow.</h2></div><p>We value honest communication, shared ownership, and the kind of collaboration that makes difficult work feel possible. You’ll get meaningful challenges, supportive teammates, and the chance to help shape a growing company from Pakistan to the world.</p></div></section>
      <section className="section roles-section"><div className="container"><SectionHeading eyebrow="Open positions" title="Find your place on the team." description="See a role that feels like a good fit? We’d love to hear what you can bring." /><div className="roles-list">{roles.map(([role, team, location, type]) => <div className="role-row" key={role}><span><h3>{role}</h3><p>{team} <span>·</span> {location} <span>·</span> {type}</p></span><a href={`mailto:careers@vertexa.io?subject=${encodeURIComponent(`Application: ${role}`)}`} className="role-link">Apply <ArrowUpRight size={17} /></a></div>)}</div><div className="spontaneous-apply"><span>Don&apos;t see your role?</span><a href="mailto:careers@vertexa.io">Tell us what you do well <ArrowRight size={16} /></a></div></div></section>
      <CtaBanner title="Bring your best ideas. We’ll bring ours." description="Let’s build a team—and technology—that makes a difference." />
    </>
  )
}

export function ContactPage() {
  return (
    <>
      <Seo title="Talk to Vertexa" description="Tell Vertexa about your software, AI, web, mobile, or digital transformation project. We typically reply within one business day." />
      <PageIntro eyebrow="Start a conversation" title="A good project starts with a good question." description="Share a little about what you’re working on. We’ll get back to you within one business day with a thoughtful next step." />
      <section className="section contact-page-section"><div className="container contact-layout"><div className="contact-form-wrap"><span className="eyebrow">Tell us what you have in mind</span><ContactForm /></div></div></section>
    </>
  )
}

export function NotFoundPage() {
  return (
    <>
      <Seo title="Page not found" description="The page you’re looking for could not be found." />
      <section className="not-found"><div className="container"><span className="eyebrow">Error 404</span><h1>This page took a different turn.</h1><p>That link may have changed, or the page is no longer here. Let’s get you back on track.</p><Link to="/" className="button button-primary">Back to home <ArrowRight size={16} /></Link></div></section>
    </>
  )
}
