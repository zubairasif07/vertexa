import { useEffect, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight, ArrowUpRight, BrainCircuit, Building2, Check, ChevronDown, Cloud, Code2,
  ChartNoAxesCombined, GraduationCap, HeartPulse, Layers3, Menu, MessagesSquare,
  PanelsTopLeft, Shapes, ShieldCheck, ShoppingBag, Smartphone, Store, Truck, Workflow,
  WalletCards, X, type LucideIcon,
} from 'lucide-react'
import { services } from './data'
import logo from './assets/vertexa-light.png'

declare global {
  interface Window {
    emailjs?: {
      init: (options: { publicKey: string }) => void
      sendForm: (serviceId: string, templateId: string, form: HTMLFormElement) => Promise<unknown>
    }
  }
}

const EMAILJS_PUBLIC_KEY = 'Zizit-NPFJa86MEDS'
const EMAILJS_SERVICE_ID = 'service_jt2m5gk'
const EMAILJS_TEMPLATE_ID = 'template_82iyiwi'

const iconMap: Record<string, LucideIcon> = {
  Code2, BrainCircuit, PanelsTopLeft, Smartphone, Cloud, Layers3, ShieldCheck, Shapes, Workflow,
  MessagesSquare, ChartNoAxesCombined, WalletCards, HeartPulse, ShoppingBag, GraduationCap,
  Truck, Building2, Store,
}

export function Icon({ name, size = 22, ...props }: { name: string; size?: number } & ComponentProps<LucideIcon>) {
  const IconComponent = iconMap[name] ?? Code2
  return <IconComponent size={size} aria-hidden="true" {...props} />
}

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  eyebrow, title, description, centered = false,
}: { eyebrow: string; title: string; description?: string; centered?: boolean }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="page-intro">
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  )
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', updateScroll, { passive: true })
    updateScroll()
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  const closeMenu = () => {
    setMenuOpen(false)
    setServicesOpen(false)
  }

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="brand" aria-label="Vertexa home" onClick={closeMenu}>
          <img src={logo} alt="Vertexa" width="40" height="40" />
          <span>vertexa<span className="brand-dot">.</span></span>
        </Link>
        <button className="mobile-menu-toggle icon-button" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav${menuOpen ? ' nav-open' : ''}`} aria-label="Main navigation">
          <div className="nav-dropdown">
            <button type="button" className="nav-dropdown-trigger" aria-expanded={servicesOpen} onClick={() => setServicesOpen(!servicesOpen)}>
              Services <ChevronDown size={14} className={servicesOpen ? 'rotate-icon' : ''} />
            </button>
            <div className={`mega-menu${servicesOpen ? ' mega-menu-open' : ''}`}>
              <div className="mega-menu-intro">
                <span className="eyebrow">What we do</span>
                <strong>Technology that moves business forward.</strong>
                <Link to="/services" onClick={closeMenu}>Explore all services <ArrowRight size={15} /></Link>
              </div>
              <div className="mega-menu-grid">
                {services.slice(0, 6).map((service) => (
                  <Link key={service.slug} to={`/services/${service.slug}`} onClick={closeMenu}>
                    <span className="mega-icon"><Icon name={service.icon} size={17} /></span>
                    <span>{service.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link to="/about" onClick={closeMenu}>About</Link>
          <Link to="/blog" onClick={closeMenu}>Blog</Link>
          <Link to="/careers" onClick={closeMenu}>Careers</Link>
          <Link to="/contact" className="button button-primary nav-cta" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight size={16} /></Link>
        </nav>
      </div>
    </header>
  )
}

export function Footer() {
  const [newsletterStatus, setNewsletterStatus] = useState('')

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNewsletterStatus('Thanks for subscribing. Look out for our next update.')
    event.currentTarget.reset()
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="brand"><img src={logo} alt="" width="40" height="40" /><span>vertexa<span className="brand-dot">.</span></span></Link>
            <p>We build digital products and software that help ambitious businesses do their best work.</p>
          </div>
          <div className="footer-links">
            <h3>Explore</h3>
            <Link to="/about">About Vertexa</Link>
            <Link to="/industries">Industries</Link>
            <Link to="/portfolio">Our work</Link>
            <Link to="/careers">Careers <span className="hiring-pill">We&apos;re hiring</span></Link>
            <Link to="/blog">Insights</Link>
          </div>
          <div className="footer-links">
            <h3>What we do</h3>
            <Link to="/services">All services</Link>
            <Link to="/services/custom-software">Custom software</Link>
            <Link to="/services/ai-machine-learning">AI &amp; machine learning</Link>
            <Link to="/services/web-development">Web development</Link>
            <Link to="/services/cloud-computing">Cloud solutions</Link>
          </div>
          <div className="footer-contact">
            <h3>Let&apos;s stay connected</h3>
            <p>Get thoughtful notes on product, design, and technology. No noise, just useful ideas.</p>
            <form className="newsletter-form" onSubmit={subscribe}>
              <label className="sr-only" htmlFor="newsletter-email">Your work email</label>
              <input id="newsletter-email" type="email" placeholder="Your work email" required />
              <button type="submit" aria-label="Subscribe to newsletter"><ArrowRight size={18} /></button>
            </form>
            <p className="form-status" aria-live="polite">{newsletterStatus}</p>
            <a href="mailto:teamvertexa@gmail.com">teamvertexa@gmail.com</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Vertexa Technologies. All rights reserved.</span>
          <span>Pakistan-based delivery. International standards.</span>
        </div>
      </div>
    </footer>
  )
}

export function FloatingActions() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <div className="floating-actions">
      <a className="whatsapp-button" href="https://wa.me/923088504688" target="_blank" rel="noreferrer" aria-label="Chat with Vertexa on WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.02 3.2A12.6 12.6 0 0 0 5.2 22.25L3.5 28.5l6.4-1.68A12.6 12.6 0 1 0 16.02 3.2Zm0 22.94c-1.9 0-3.77-.5-5.4-1.46l-.39-.23-3.8 1 1.02-3.7-.25-.4a10.34 10.34 0 1 1 8.82 4.8Zm5.68-7.75c-.31-.16-1.84-.91-2.13-1.01-.29-.11-.5-.16-.7.16-.22.32-.81 1.01-.99 1.22-.19.22-.36.24-.68.08-.32-.16-1.34-.5-2.55-1.59-.94-.84-1.58-1.88-1.77-2.2-.18-.32-.02-.49.14-.65.15-.14.32-.37.48-.55.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.71-1.72-.97-2.35-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.64s1.14 3.06 1.3 3.28c.16.21 2.25 3.43 5.45 4.81.76.33 1.35.53 1.81.68.76.24 1.45.21 2 .13.61-.09 1.84-.75 2.1-1.48.26-.73.26-1.35.18-1.48-.08-.13-.29-.21-.61-.37Z" /></svg>
      </a>
      {visible && <button className="back-top icon-button" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowRight size={18} /></button>}
    </div>
  )
}

export function CtaBanner({ title = 'Let’s build what’s next.', description = 'Tell us where you want to go. We’ll help you figure out a smart way to get there.' }: { title?: string; description?: string }) {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-banner">
          <div className="cta-glow" aria-hidden="true" />
          <span className="eyebrow">Your next chapter starts here</span>
          <h2>{title}</h2>
          <p>{description}</p>
          <Link to="/contact" className="button button-primary">Talk to our team <ArrowUpRight size={17} /></Link>
        </div>
      </div>
    </section>
  )
}

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  useEffect(() => {
    if (window.emailjs && !EMAILJS_PUBLIC_KEY.startsWith('YOUR_')) {
      window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY })
    }
  }, [])

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const phoneInput = form.querySelector<HTMLInputElement>('#phone')
    if (phoneInput) {
      phoneInput.setCustomValidity('')
      if (!/^\+?[\d\s()-]{8,20}$/.test(phoneInput.value.trim())) {
        phoneInput.setCustomValidity('Enter a valid phone number, including your country code.')
      }
    }
    if (!form.checkValidity()) {
      setStatus('error')
      form.reportValidity()
      return
    }
    setStatus('sending')
    try {
      if (!window.emailjs) throw new Error('EmailJS has not loaded')
      if (EMAILJS_PUBLIC_KEY.startsWith('YOUR_') || EMAILJS_SERVICE_ID.startsWith('YOUR_') || EMAILJS_TEMPLATE_ID.startsWith('YOUR_')) {
        throw new Error('EmailJS configuration is incomplete')
      }
      await window.emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form)
      setStatus('success')
      form.reset()
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  return (
    <form id="contact-form" className="contact-form" onSubmit={submitForm} noValidate>
      <div className="form-row">
        <div className="form-field"><label htmlFor="name">Your name <span>*</span></label><input id="name" name="name" autoComplete="name" placeholder="e.g. Alex Morgan" required minLength={2} /></div>
        <div className="form-field"><label htmlFor="email">Work email <span>*</span></label><input id="email" name="email" type="email" autoComplete="email" placeholder="alex@company.com" required /></div>
      </div>
      <div className="form-row">
        <div className="form-field"><label htmlFor="phone">Phone number <span>*</span></label><input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+92 300 123 4567" inputMode="tel" onChange={(event) => event.currentTarget.setCustomValidity('')} required /></div>
        <div className="form-field"><label htmlFor="service">What can we help with? <span>*</span></label><select id="service" name="service" defaultValue="" required><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.slug} value={service.title}>{service.title}</option>)}<option>Something else</option></select></div>
      </div>
      <div className="form-field"><label htmlFor="message">A little about your project <span>*</span></label><textarea id="message" name="message" rows={5} placeholder="What are you looking to build or improve?" required minLength={12} /></div>
      {status === 'success' && <p className="form-alert success" role="status"><Check size={17} /> Thanks for reaching out. Our team will be in touch soon.</p>}
      {status === 'error' && <p className="form-alert error" role="alert">Please check the highlighted fields and try again.</p>}
      <button type="submit" className="button button-primary form-submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : <>Send your enquiry <ArrowRight size={17} /></>}</button>
      <p className="form-privacy">Your details stay private. We typically reply within one business day.</p>
    </form>
  )
}
