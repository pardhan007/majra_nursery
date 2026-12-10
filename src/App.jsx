import { useEffect, useRef, useState } from 'react'
import { business, categories, features, gallery, photos, stats } from './data'
import { Icon } from './Icon'
import './App.css'

const NAV = [
  ['about', 'About'],
  ['plants', 'Plants'],
  ['gallery', 'Gallery'],
  ['visit', 'Visit'],
  ['contact', 'Contact'],
]

const YEAR = new Date().getFullYear()
const formatPhone = (n) => `${n.slice(0, 5)} ${n.slice(5)}`
const waLink = (text) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`
const mapsUrl = business.mapsUrl

/* Adds `is-visible` once an element scrolls into view. */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.15 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled || open ? 'header--solid' : ''}`}>
      <div className="container header__inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand__mark">
            <Icon name="sprout" />
          </span>
          <span className="brand__text">
            Majra <em>Nursery</em>
          </span>
        </a>
        <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label="Main">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="btn btn--leaf nav__cta" href={`tel:+91${business.phones[0]}`}>
            <Icon name="phone" /> Call now
          </a>
        </nav>
        <button
          type="button"
          className="menu-btn"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <img className="hero__bg" src={photos.hero} alt="" fetchPriority="high" />
      <div className="hero__shade" />
      <div className="container hero__content">
        <p className="eyebrow eyebrow--light">Uncha Majra · Pataudi · Haryana</p>
        <h1>
          Your garden dream
          <br />
          <span>comes true here.</span>
        </h1>
        <p className="hero__hindi" lang="hi">
          {business.hindiTagline}
        </p>
        <p className="hero__lead">
          Palms, roses, fruit plants, bonsai and pots, grown with care in our own
          greenhouses and ready for your home, farmhouse or landscape project.
        </p>
        <div className="hero__actions">
          <a className="btn btn--light" href="#plants">
            Explore plants <Icon name="arrow" />
          </a>
          <a className="btn btn--ghost" href={mapsUrl} target="_blank" rel="noreferrer">
            <Icon name="pin" /> Get directions
          </a>
        </div>
      </div>
      <a href="#stats" className="hero__scroll" aria-label="Scroll down">
        <span />
      </a>
    </section>
  )
}

function CountUp({ value, suffix }) {
  const ref = useRef(null)
  const [n, setN] = useState(() => ('IntersectionObserver' in window ? 0 : value))

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    let raf
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const dur = 1800
        const tick = (t) => {
          const k = Math.min((t - start) / dur, 1)
          setN(Math.round(value * (1 - Math.pow(1 - k, 3))))
          if (k < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value])

  return (
    <span ref={ref} className="stat__value">
      {n.toLocaleString('en-IN')}
      {suffix}
    </span>
  )
}

function Stats() {
  return (
    <section className="stats" id="stats" aria-label="Majra Nursery in numbers">
      <div className="container stats__row">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <CountUp value={s.value} suffix={s.suffix} />
            <span className="stat__label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="container about__grid">
        <div className="about__media reveal">
          <img src={photos.shop} alt="Majra Nursery shop with pots and flowering plants" loading="lazy" />
          <img
            className="about__inset"
            src={photos.team}
            alt="Our team among areca palms"
            loading="lazy"
          />
          <div className="about__badge">
            <strong>All types</strong>
            <span>of pots &amp; flowers</span>
          </div>
        </div>
        <div className="about__copy reveal">
          <p className="eyebrow">About us</p>
          <h2>A family nursery rooted in Pataudi.</h2>
          <p>
            Majra Nursery started with a few rows of saplings in Uncha Majra. Today our
            greenhouses and open fields hold palms, flowering shrubs, fruit plants,
            ornamental trees and an entire shop of pots and planters.
          </p>
          <p>
            Whether you need one plant for a balcony or a few thousand for a farmhouse,
            we will help you choose what suits your soil, sunlight and budget, and show
            you how to keep it healthy.
          </p>
          <ul className="checks">
            <li>
              <Icon name="check" /> Home, farmhouse &amp; society landscaping
            </li>
            <li>
              <Icon name="check" /> Wholesale and retail orders
            </li>
            <li>
              <Icon name="check" /> Plant care guidance with every purchase
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

function Plants() {
  return (
    <section className="section plants" id="plants">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">What we grow</p>
          <h2>Something for every corner of your garden.</h2>
          <p>
            Visit the nursery to walk through the full collection, or message us on
            WhatsApp and we will send current photos and prices.
          </p>
        </div>
        <div className="cards">
          {categories.map((c, i) => (
            <article className="card reveal" key={c.title} style={{ '--d': `${(i % 4) * 80}ms` }}>
              <div className="card__img">
                <img src={c.img} alt={c.title} loading="lazy" />
              </div>
              <div className="card__body">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <a href={waLink(`Hi Majra Nursery, I'd like to know about ${c.title}.`)} target="_blank" rel="noreferrer">
                  Ask on WhatsApp <Icon name="arrow" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Why() {
  return (
    <section className="why">
      <img className="why__bg" src={photos.path} alt="" loading="lazy" />
      <div className="why__shade" />
      <div className="container why__inner">
        <div className="section__head section__head--light reveal">
          <p className="eyebrow eyebrow--light">Why Majra Nursery</p>
          <h2>Healthy plants, straight from the grower.</h2>
        </div>
        <div className="features">
          {features.map((f, i) => (
            <div className="feature reveal" key={f.title} style={{ '--d': `${i * 90}ms` }}>
              <span className="feature__icon">
                <Icon name={f.icon} />
              </span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (active === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive((a) => (a + 1) % gallery.length)
      if (e.key === 'ArrowLeft') setActive((a) => (a - 1 + gallery.length) % gallery.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [active])

  return (
    <section className="section gallery" id="gallery">
      <div className="container">
        <div className="section__head reveal">
          <p className="eyebrow">Gallery</p>
          <h2>A walk through the nursery.</h2>
        </div>
        <div className="masonry">
          {gallery.map((g, i) => (
            <button
              type="button"
              className="masonry__item reveal"
              key={g.src}
              onClick={() => setActive(i)}
              aria-label={`Open photo: ${g.alt}`}
            >
              <img src={g.src} alt={g.alt} loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={gallery[active].alt} onClick={() => setActive(null)}>
          <button type="button" className="lightbox__close" aria-label="Close" onClick={() => setActive(null)}>
            <Icon name="close" />
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation()
              setActive((a) => (a - 1 + gallery.length) % gallery.length)
            }}
          >
            <Icon name="arrow" />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={gallery[active].src} alt={gallery[active].alt} />
            <figcaption>
              {gallery[active].alt}
              <span>
                {active + 1} / {gallery.length}
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            className="lightbox__nav"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation()
              setActive((a) => (a + 1) % gallery.length)
            }}
          >
            <Icon name="arrow" />
          </button>
        </div>
      )}
    </section>
  )
}

function Visit() {
  return (
    <section className="section visit" id="visit">
      <div className="container visit__grid">
        <div className="visit__info reveal">
          <p className="eyebrow">Visit the nursery</p>
          <h2>Come walk the rows.</h2>
          <p>
            The best way to choose a plant is to see it in person. Drop by any day and
            our team will show you around.
          </p>

          <div className="info">
            <div className="info__item">
              <Icon name="pin" />
              <div>
                <h3>Address</h3>
                {business.address.map((l) => (
                  <p key={l}>{l}</p>
                ))}
                <a href={mapsUrl} target="_blank" rel="noreferrer">
                  Open in Google Maps <Icon name="arrow" />
                </a>
              </div>
            </div>
            <div className="info__item">
              <Icon name="phone" />
              <div>
                <h3>Phone</h3>
                {business.phones.map((ph) => (
                  <p key={ph}>
                    <a href={`tel:+91${ph}`}>+91 {formatPhone(ph)}</a>
                  </p>
                ))}
              </div>
            </div>
            <div className="info__item">
              <Icon name="clock" />
              <div>
                <h3>Open hours</h3>
                {business.hours.map(([d, t]) => (
                  <p key={d}>
                    <span className="muted">{d}</span> · {t}
                  </p>
                ))}
              </div>
            </div>
            <div className="info__item">
              <Icon name="instagram" />
              <div>
                <h3>Instagram</h3>
                <a href={business.instagram} target="_blank" rel="noreferrer">
                  @majra_nursery445 <Icon name="arrow" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="visit__map reveal">
          <iframe
            title="Map to Majra Nursery"
            src={`https://www.google.com/maps?q=${encodeURIComponent(business.mapQuery)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', interest: 'Palms', message: '' })
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const text = [
      `Hi Majra Nursery, I'm ${form.name}.`,
      `Phone: ${form.phone}`,
      `Interested in: ${form.interest}`,
      form.message && `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join('\n')
    window.open(waLink(text), '_blank', 'noopener')
  }

  return (
    <section className="section contact" id="contact">
      <div className="container contact__card reveal">
        <div className="contact__intro">
          <p className="eyebrow eyebrow--light">Enquiry</p>
          <h2>Planning a garden? Tell us about it.</h2>
          <p>
            Send your requirement and we will reply on WhatsApp with suggestions,
            photos and prices.
          </p>
          <img src={photos.sign} alt="Majra Nursery signboard" loading="lazy" />
        </div>
        <form className="form" onSubmit={submit}>
          <label>
            Your name
            <input required value={form.name} onChange={update('name')} placeholder="Full name" />
          </label>
          <label>
            Phone number
            <input
              required
              type="tel"
              pattern="[0-9 +]{10,14}"
              value={form.phone}
              onChange={update('phone')}
              placeholder="10-digit mobile"
            />
          </label>
          <label>
            Interested in
            <select value={form.interest} onChange={update('interest')}>
              {categories.map((c) => (
                <option key={c.title}>{c.title}</option>
              ))}
              <option>Landscaping project</option>
              <option>Bulk / wholesale order</option>
            </select>
          </label>
          <label>
            Message <span className="muted">(optional)</span>
            <textarea rows="3" value={form.message} onChange={update('message')} placeholder="Quantity, size, location…" />
          </label>
          <button type="submit" className="btn btn--leaf btn--block">
            <Icon name="whatsapp" /> Send on WhatsApp
          </button>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <a href="#top" className="brand brand--light">
            <span className="brand__mark">
              <Icon name="sprout" />
            </span>
            <span className="brand__text">
              Majra <em>Nursery</em>
            </span>
          </a>
          <p className="footer__tag">{business.tagline}</p>
          <p className="footer__hindi" lang="hi">
            {business.hindiName}
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </div>
        <div>
          <h3>Call us</h3>
          {business.phones.map((ph) => (
            <a key={ph} href={`tel:+91${ph}`}>
              +91 {formatPhone(ph)}
            </a>
          ))}
        </div>
        <div>
          <h3>Find us</h3>
          {business.address.map((l) => (
            <p key={l}>{l}</p>
          ))}
          <a className="footer__social" href={business.instagram} target="_blank" rel="noreferrer">
            <Icon name="instagram" /> @majra_nursery445
          </a>
        </div>
      </div>
      <div className="container footer__bottom">
        © {YEAR} Majra Nursery. All rights reserved.
      </div>
    </footer>
  )
}

function FloatingActions() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fab">
      <button
        type="button"
        className={`fab__btn fab__btn--top ${show ? 'is-shown' : ''}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <Icon name="up" />
      </button>
      <a
        className="fab__btn fab__btn--ig"
        href={business.instagram}
        target="_blank"
        rel="noreferrer"
        aria-label="Follow Majra Nursery on Instagram"
      >
        <Icon name="instagram" />
      </a>
      <a className="fab__btn fab__btn--call" href={`tel:+91${business.phones[0]}`} aria-label="Call Majra Nursery">
        <Icon name="phone" />
      </a>
      <a
        className="fab__btn fab__btn--wa"
        href={waLink('Hi Majra Nursery, I have an enquiry.')}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <Icon name="whatsapp" />
      </a>
    </div>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Plants />
        <Why />
        <Gallery />
        <Visit />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
