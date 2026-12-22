import { useEffect, useRef, useState } from 'react'
import { nav, stats, services, fleet, capability, team, cities, compliance, credentials } from './data.js'
import './styles.css'

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('[data-reveal]'))
    if (reduceMotion() || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    )
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setProgress(max > 0 ? Math.min(1, h.scrollTop / max) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return progress
}

function Stat({ value, suffix, label, note }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(reduceMotion() ? value : 0)

  useEffect(() => {
    const el = ref.current
    if (!el || reduceMotion()) return
    let raf = 0
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const duration = 1500
        const tick = (t) => {
          const p = Math.min(1, (t - start) / duration)
          const eased = 1 - Math.pow(1 - p, 3)
          setDisplay(Math.round(eased * value))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.5 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value])

  return (
    <div className="stat" ref={ref}>
      <div className="stat__value">
        {display}
        <span className="stat__suffix">{suffix}</span>
      </div>
      <div className="stat__label">{label}</div>
      <div className="stat__note">{note}</div>
    </div>
  )
}

function SectionHead({ index, label, title, lede, id }) {
  return (
    <header className="section-head" data-reveal>
      <div className="section-head__meta">
        <span className="mono">{index}</span>
        <span className="rule" />
        <span className="eyebrow">{label}</span>
      </div>
      <div className="section-head__body">
        <h2 id={id}>{title}</h2>
        {lede && <p className="lede">{lede}</p>}
      </div>
    </header>
  )
}

function Nav({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (id) => {
    setOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); go('top') }} aria-label="Sentinella, back to top">
          <svg className="brand__mark" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16 3l11 4.6v9.1c0 7.4-4.6 12.6-11 16.3C9.6 29.3 5 24.1 5 16.7V7.6L16 3z" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <path d="M11 16.2l3.6 3.7L21 12.7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="brand__word">Sentinella</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {nav.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={(e) => { e.preventDefault(); go(item.id) }}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="btn btn--ghost nav__cta" href="#contact" onClick={(e) => { e.preventDefault(); go('contact') }}>
            Request consultation
          </a>
          <button
            className="nav__toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="nav__toggle-lines" aria-hidden="true" />
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} hidden={!open}>
        <nav aria-label="Mobile">
          {nav.map((item, i) => (
            <a key={item.id} href={`#${item.id}`} onClick={(e) => { e.preventDefault(); go(item.id) }}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
              {item.label}
            </a>
          ))}
          <a className="mobile-menu__cta" href="#contact" onClick={(e) => { e.preventDefault(); go('contact') }}>
            Request consultation
          </a>
        </nav>
      </div>
    </>
  )
}

function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    if (reduceMotion()) return
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const el = heroRef.current
        if (!el) return
        const y = Math.min(window.scrollY, window.innerHeight)
        el.style.setProperty('--parallax', `${y * 0.18}px`)
        el.style.setProperty('--fade', `${Math.min(0.55, y / (window.innerHeight * 1.4))}`)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="hero" id="top" ref={heroRef}>
      <div className="hero__media" aria-hidden="true">
        <img src="/images/hero.jpg" alt="" />
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__kicker">
          <span className="dot" />
          <span className="eyebrow">Milano · Roma · Firenze · Lago di Como</span>
        </div>

        <h1 className="hero__title">
          Protection for people who cannot afford <em>exposure</em>.
        </h1>

        <p className="hero__sub">
          Close protection, licensed armed teams and armored mobility for principals, families and
          institutions across Italy. Discreet in practice. Absolute in standard.
        </p>

        <div className="hero__actions">
          <a className="btn btn--solid" href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
            Request a consultation
          </a>
          <a className="btn btn--line" href="#services" onClick={(e) => { e.preventDefault(); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }) }}>
            Our capability
          </a>
        </div>

        <div className="hero__foot">
          <div className="hero__stats">
            {stats.slice(0, 3).map((s) => (
              <div key={s.label} className="hero__stat">
                <span className="hero__stat-value">
                  {s.value}
                  {s.suffix}
                </span>
                <span className="hero__stat-label">{s.label}</span>
              </div>
            ))}
          </div>
          <div className="hero__scroll">
            <span className="mono">Scroll</span>
            <span className="hero__scroll-line" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}

function CredentialStrip() {
  const items = [...credentials, ...credentials]
  return (
    <div className="strip" aria-label="Certifications and standards">
      <div className="strip__track">
        {items.map((c, i) => (
          <span key={`${c}-${i}`} className="strip__item">
            {c}
            <span className="strip__sep" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  )
}

function Services() {
  return (
    <section className="section services" id="services">
      <div className="wrap">
        <SectionHead
          index="01"
          label="Services"
          title="Six disciplines, one command."
          lede="Assignments are planned, staffed and reviewed by the same operations team. You deal with one person, and that person holds the detail."
          id="services-title"
        />

        <div className="services__grid">
          {services.map((s, i) => (
            <article className="card" key={s.id} data-reveal style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="card__media">
                <img src={s.image} alt={s.alt} loading="lazy" />
                <span className="card__index mono">{s.index}</span>
              </div>
              <div className="card__body">
                <h3>{s.title}</h3>
                <p className="card__lead">{s.lead}</p>
                <p className="card__text">{s.body}</p>
                <ul className="card__points">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Fleet() {
  const [active, setActive] = useState(0)
  const vehicle = fleet[active]

  return (
    <section className="section fleet" id="fleet">
      <div className="wrap">
        <SectionHead
          index="02"
          label="Fleet"
          title="Armored mobility, certified and maintained in house."
          lede="Nine vehicles across four platforms, all armored to EN 1522 and serviced by our own fleet officer. Choose a platform to see its specification."
          id="fleet-title"
        />

        <div className="fleet__layout">
          <div className="fleet__tabs" role="tablist" aria-label="Vehicle platforms">
            {fleet.map((v, i) => (
              <button
                key={v.id}
                role="tab"
                type="button"
                aria-selected={i === active}
                aria-controls="fleet-panel"
                className={`fleet__tab ${i === active ? 'is-active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="fleet__tab-name">{v.name}</span>
                <span className="fleet__tab-role">{v.role}</span>
              </button>
            ))}
          </div>

          <div className="fleet__panel" id="fleet-panel" role="tabpanel" aria-live="polite">
            <div className="fleet__figure" key={vehicle.id}>
              <img src={vehicle.image} alt={vehicle.alt} />
              <span className="fleet__badge mono">{vehicle.specs[0][1]}</span>
            </div>
            <div className="fleet__detail">
              <h3>{vehicle.name}</h3>
              <p className="fleet__summary">{vehicle.summary}</p>
              <dl className="specs">
                {vehicle.specs.map(([k, v]) => (
                  <div className="specs__row" key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Capability() {
  return (
    <section className="section capability" id="capability">
      <div className="wrap">
        <SectionHead
          index="03"
          label="Armament, equipment and training"
          title="Armed capability is granted, not assumed."
          lede="Every armed assignment runs under an authorisation issued by the competent Italian authority, with named operators, registered equipment and a written order."
          id="capability-title"
        />

        <div className="capability__layout">
          <figure className="capability__figure" data-reveal>
            <img src="/images/equipment.jpg" alt="Protective equipment laid out: ballistic vest, helmet, radio, gloves and trauma kit" loading="lazy" />
            <figcaption className="mono">Operational equipment set · protection, communications, medical</figcaption>
          </figure>

          <div className="capability__text" data-reveal>
            <p className="capability__lead">
              Equipment is selected for protection and discretion rather than display: certified
              ballistic protection, encrypted communications and trauma care in every vehicle.
            </p>
            <p>
              Operators are trained and re-certified on a fixed cycle, and the company keeps a
              written record of every qualification. We do not publish weapon specifications,
              procurement or handling detail. Clients receive a capability statement and full
              documentation during onboarding.
            </p>

            <ul className="capability__list">
              {capability.map((c, i) => (
                <li key={c.title} data-reveal style={{ transitionDelay: `${i * 50}ms` }}>
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h4>{c.title}</h4>
                    <p>{c.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="capability__band" data-reveal>
          <img src="/images/training.jpg" alt="Operators on a training ground at dawn" loading="lazy" />
          <div className="capability__band-text">
            <h3>Training that is documented, not claimed.</h3>
            <p>
              Defensive and evasive driving, close protection drills, tactical casualty care and the
              Italian legal framework. Each operator carries a training record that the client can
              request before deployment.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Team() {
  return (
    <section className="section team" id="team">
      <div className="wrap">
        <SectionHead
          index="04"
          label="The team"
          title="Operators with a record you can read."
          lede="Senior staff are named, and their background is verifiable. The same people plan the assignment and stand on it."
          id="team-title"
        />

        <div className="team__grid">
          {team.map((m, i) => (
            <article className="member" key={m.name} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="member__media">
                <img src={m.image} alt={m.alt} loading="lazy" />
              </div>
              <div className="member__body">
                <h3>{m.name}</h3>
                <p className="member__role">{m.role}</p>
                <p className="member__bio">{m.bio}</p>
                <dl className="member__facts">
                  {m.facts.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Coverage() {
  return (
    <section className="section coverage" id="coverage">
      <div className="wrap">
        <SectionHead
          index="05"
          label="Coverage"
          title="Four cities, one operations desk."
          lede="Teams are based where our clients live and work. Nationwide deployment is arranged on request."
          id="coverage-title"
        />

        <div className="coverage__grid">
          {cities.map((c, i) => (
            <article className="city" key={c.name} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="city__top">
                <h3>{c.name}</h3>
                <span className="city__response mono">{c.response}</span>
              </div>
              <p className="city__region">{c.region}</p>
              <p className="city__note">{c.note}</p>
              <p className="city__detail">{c.detail}</p>
            </article>
          ))}
        </div>

        <div className="coverage__foot" data-reveal>
          <div className="coverage__stat">
            <span className="mono">Response</span>
            <p>Deployment times measured from the operations desk receiving a confirmed request.</p>
          </div>
          <div className="coverage__stat">
            <span className="mono">Beyond Italy</span>
            <p>Cross border movement into Switzerland, France and Austria is arranged with vetted partners.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Compliance() {
  return (
    <section className="section compliance" id="compliance">
      <div className="wrap">
        <SectionHead
          index="06"
          label="Compliance and licensing"
          title="The paperwork matters as much as the detail."
          lede="Private security in Italy is regulated work. We keep the authorisations, insurance and records that make an assignment defensible."
          id="compliance-title"
        />

        <div className="compliance__grid">
          {compliance.map((c, i) => (
            <article className="compliance__item" key={c.title} data-reveal style={{ transitionDelay: `${i * 50}ms` }}>
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [form, setForm] = useState({
    name: '',
    organisation: '',
    email: '',
    phone: '',
    service: 'Close Protection',
    city: 'Milan',
    message: '',
    consent: false
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [reference, setReference] = useState('')

  const update = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Please enter a name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = 'Please enter a valid email address.'
    if (form.message.trim().length < 12) next.message = 'Please give us a little more detail.'
    if (!form.consent) next.consent = 'Please confirm before sending.'
    return next
  }

  const submit = (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length) return
    setStatus('sending')
    window.setTimeout(() => {
      const code = Math.random().toString(36).slice(2, 6).toUpperCase()
      setReference(`SGL-${code}`)
      setStatus('sent')
    }, 700)
  }

  return (
    <section className="section contact" id="contact">
      <div className="contact__media" aria-hidden="true">
        <img src="/images/cta.jpg" alt="" loading="lazy" />
      </div>
      <div className="wrap contact__wrap">
        <div className="contact__intro" data-reveal>
          <div className="section-head__meta">
            <span className="mono">07</span>
            <span className="rule" />
            <span className="eyebrow">Contact</span>
          </div>
          <h2>Request a consultation.</h2>
          <p className="lede">
            Tell us the shape of the requirement. An operations officer will respond within two
            hours, in confidence, and with no obligation.
          </p>
          <ul className="contact__notes">
            <li><span className="mono">Desk</span> Staffed 24 hours, every day of the year</li>
            <li><span className="mono">Response</span> Within two hours, usually sooner</li>
            <li><span className="mono">Discretion</span> Enquiries are never discussed outside the desk</li>
          </ul>
        </div>

        <div className="contact__panel" data-reveal>
          {status === 'sent' ? (
            <div className="contact__success" role="status">
              <span className="contact__success-mark" aria-hidden="true">
                <svg viewBox="0 0 32 32"><path d="M6 17l7 7L26 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <h3>Enquiry received</h3>
              <p>
                Reference <strong>{reference}</strong>. An operations officer will come back to you
                within two hours. Nothing is shared outside the desk.
              </p>
              <button
                type="button"
                className="btn btn--line"
                onClick={() => {
                  setStatus('idle')
                  setForm({ name: '', organisation: '', email: '', phone: '', service: 'Close Protection', city: 'Milan', message: '', consent: false })
                }}
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form className="form" onSubmit={submit} noValidate>
              <div className="form__row">
                <label className="field">
                  <span>Name</span>
                  <input type="text" value={form.name} onChange={update('name')} autoComplete="name" aria-invalid={Boolean(errors.name)} />
                  {errors.name && <em className="field__error">{errors.name}</em>}
                </label>
                <label className="field">
                  <span>Organisation <i>optional</i></span>
                  <input type="text" value={form.organisation} onChange={update('organisation')} autoComplete="organization" />
                </label>
              </div>

              <div className="form__row">
                <label className="field">
                  <span>Email</span>
                  <input type="email" value={form.email} onChange={update('email')} autoComplete="email" aria-invalid={Boolean(errors.email)} />
                  {errors.email && <em className="field__error">{errors.email}</em>}
                </label>
                <label className="field">
                  <span>Phone <i>optional</i></span>
                  <input type="tel" value={form.phone} onChange={update('phone')} autoComplete="tel" />
                </label>
              </div>

              <div className="form__row">
                <label className="field">
                  <span>Service</span>
                  <select value={form.service} onChange={update('service')}>
                    {services.map((s) => (
                      <option key={s.id}>{s.title}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Location</span>
                  <select value={form.city} onChange={update('city')}>
                    {cities.map((c) => (
                      <option key={c.name}>{c.name}</option>
                    ))}
                    <option>Elsewhere in Italy</option>
                  </select>
                </label>
              </div>

              <label className="field">
                <span>Requirement</span>
                <textarea rows="4" value={form.message} onChange={update('message')} aria-invalid={Boolean(errors.message)} />
                {errors.message && <em className="field__error">{errors.message}</em>}
              </label>

              <label className="check">
                <input type="checkbox" checked={form.consent} onChange={update('consent')} aria-invalid={Boolean(errors.consent)} />
                <span>
                  I agree to be contacted about this enquiry. This is a demonstration site: the form
                  validates and confirms locally and sends nothing.
                </span>
              </label>
              {errors.consent && <em className="field__error">{errors.consent}</em>}

              <button className="btn btn--solid form__submit" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending' : 'Send enquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div className="footer__brand">
          <div className="brand brand--footer">
            <svg className="brand__mark" viewBox="0 0 32 32" aria-hidden="true">
              <path d="M16 3l11 4.6v9.1c0 7.4-4.6 12.6-11 16.3C9.6 29.3 5 24.1 5 16.7V7.6L16 3z" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <path d="M11 16.2l3.6 3.7L21 12.7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="brand__word">Sentinella</span>
          </div>
          <p>
            Sentinella Sicurezza S.r.l. Close protection, armed security and armored mobility.
            Milan, Italy.
          </p>
        </div>

        <div className="footer__col">
          <span className="eyebrow">Services</span>
          {services.slice(0, 4).map((s) => (
            <a key={s.id} href="#services">{s.title}</a>
          ))}
        </div>

        <div className="footer__col">
          <span className="eyebrow">Company</span>
          <a href="#fleet">Fleet</a>
          <a href="#capability">Capability</a>
          <a href="#team">Team</a>
          <a href="#compliance">Compliance</a>
        </div>

        <div className="footer__col">
          <span className="eyebrow">Cities</span>
          {cities.map((c) => (
            <span key={c.name}>{c.name}</span>
          ))}
        </div>
      </div>

      <div className="wrap footer__base">
        <span>© 2026 Sentinella Sicurezza S.r.l.</span>
        <span className="footer__demo">Fictional company, built as a design demonstration.</span>
        <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Back to top</a>
      </div>
    </footer>
  )
}

export default function App() {
  useReveal()
  const progress = useScrollProgress()

  const navigate = (id) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const el = document.getElementById(id)
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 72
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  return (
    <>
      <a className="skip" href="#services">Skip to content</a>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <Nav onNavigate={navigate} />
      <main>
        <Hero />
        <CredentialStrip />
        <Services />
        <Fleet />
        <Capability />
        <Team />
        <Coverage />
        <Compliance />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
