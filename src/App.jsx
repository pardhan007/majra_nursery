import { business as b, categories, gallery, address, directions, whatsapp, pages, stats } from './data'
import { Icon } from './Icon'

const links = [
  ['/', 'Home'],
  ['/plants', 'Our plants'],
  ['/#about', 'About'],
  ['/#gallery', 'Gallery'],
  ['/contact', 'Visit us'],
]
const phone = b.phone.replace(/(\+91)(\d{5})(\d{5})/, '$1 $2 $3')
const call = 'tel:' + b.phone
const fullWidth = (n) => ([2, 4, 8, 14].includes(n) ? 1024 : [7, 11, 13, 15].includes(n) ? 1536 : 1600)
const source = (n) => '/images/' + n + '-' + fullWidth(n) + '.webp'
function Picture({ n, sizes = '(max-width: 680px) 48vw, 24vw', hero = false }) {
  const w = fullWidth(n)
  return (
    <img
      src={source(n)}
      srcSet={[400, 800, w].map((width) => `/images/${n}-${width}.webp ${width}w`).join(', ')}
      sizes={sizes}
      width={w}
      height={w === 1024 ? 1536 : w === 1536 ? 1024 : n === 6 ? 901 : 900}
      alt={gallery[n - 1]}
      loading={hero ? 'eager' : 'lazy'}
      fetchPriority={hero ? 'high' : 'low'}
    />
  )
}
function Brand() {
  return (
    <a className="brand" href="/">
      <Icon name="sprout" />
      {b.name}
    </a>
  )
}
function Header({ path }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <div className="wrap bar">
          <Brand />
          <button id="menu" aria-expanded="false" aria-controls="nav" aria-label="Open menu" hidden>
            <Icon name="menu" />
            <Icon name="close" />
          </button>
          <nav id="nav" aria-label="Main">
            {links.map(([url, text]) => (
              <a key={url} href={url} aria-current={path === url ? 'page' : undefined}>
                {text}
              </a>
            ))}
          </nav>
          <a className="btn call" href={call}>
            <Icon name="phone" />
            Call now
          </a>
        </div>
      </header>
    </>
  )
}
function Directions() {
  return (
    <a className="btn outline" href={directions}>
      <Icon name="pin" />
      Get directions
    </a>
  )
}
function Hero() {
  return (
    <section className="hero">
      <picture>
        <source
          type="image/avif"
          sizes="100vw"
          srcSet="/images/10-800.avif 800w, /images/10-1600.avif 1600w"
        />
        <Picture n={10} sizes="100vw" hero />
      </picture>
      <div className="wrap">
        <h1>Majra Nursery</h1>
        <p className="location">
          <Icon name="pin" />
          Uncha Majra, Pataudi, Haryana
        </p>
        <p className="intro">
          Palms, flowering plants and fruit trees for your home, balcony or garden.
        </p>
        <div className="actions">
          <a className="btn light" href="#plants">
            Explore plants <Icon name="arrow" />
          </a>
          <Directions />
        </div>
      </div>
    </section>
  )
}
function Chat({ children = 'Chat with us on WhatsApp', text }) {
  return (
    <a className="textlink" href={whatsapp(text)}>
      <Icon name="whatsapp" />
      {children}
    </a>
  )
}
function PlantGrid({ detail = false }) {
  return (
    <div className="grid">
      {categories.slice(0, detail ? 8 : 4).map(({ id, title, image, text }) => (
        <article key={id} id={detail ? id : undefined}>
          {detail ? (
            <>
              <Picture n={image} sizes="(max-width:680px) 95vw, 25vw" />
              <h2>{title}</h2>
              <p>{text}</p>
              <Chat
                text={`Hello Majra Nursery, I found your website. Could you share current sizes, prices and availability for ${title.toLowerCase()}?`}
              >
                Ask about {title.toLowerCase()}
              </Chat>
            </>
          ) : (
            <a href={'/plants#' + id}>
              <Picture n={image} />
              <h3>
                {title} <Icon name="diagonal" />
              </h3>
            </a>
          )}
        </article>
      ))}
    </div>
  )
}
function About() {
  return (
    <section id="about" className="sage">
      <div className="wrap pair">
        <Picture n={3} sizes="(max-width:680px) 96vw, 48vw" />
        <div>
          <h2>About Majra Nursery</h2>
          <p>
            We’re a wholesale and retail plant nursery on Bilaspur–Pataudi Road in Uncha Majra, Pataudi.
            Bring a photo of your balcony or a plan of your farmhouse garden. We’ll help you choose
            plants for the space, soil and sunlight you have.
          </p>
          <a className="btn" href="/contact">
            Plan your visit <Icon name="arrow" />
          </a>
        </div>
      </div>
    </section>
  )
}
function Gallery() {
  // Omit the illustrative sign with outdated phone numbers.
  const order = [12, 16, 9, 5, 14, 15, 2, 8, 10, 4, 13, 3, 7, 6, 1]
  const items = order.map((n) => (
    <a href={source(n)} key={n} data-photo={n}>
      <Picture n={n} sizes="(max-width:680px) 45vw, 19vw" />
    </a>
  ))
  return (
    <section className="wrap block" id="gallery">
      <div className="row">
        <h2>Gallery</h2>
        <button className="textlink" id="expand" aria-expanded="false" aria-controls="more" hidden>
          <span>View full gallery</span>
          <Icon name="diagonal" />
        </button>
      </div>
      <div className="strip">{items.slice(0, 5)}</div>
      <div className="strip" id="more">
        {items.slice(5)}
      </div>
      <p className="note">
        This site includes AI illustrations. Ask for current plant photos on{' '}
        <a href={whatsapp()}>WhatsApp</a>.
      </p>
      <dialog aria-label="Gallery viewer">
        <button aria-label="Close" id="close">
          <Icon name="close" />
        </button>
        <figure>
          <div id="image" />
          <figcaption aria-live="polite" />
        </figure>
        <button aria-label="Previous image" id="prev">
          <Icon name="arrow" />
        </button>
        <button aria-label="Next image" id="next">
          <Icon name="arrow" />
        </button>
      </dialog>
    </section>
  )
}
const questions = [
  [
    'What should I bring to choose a plant?',
    <>
      Bring a photo of the spot, the number of hours of direct sunlight and the width of your pot or
      planting bed. <a href="/plants">Browse plants and planters</a> before you visit.
    </>,
  ],
  [
    'How often should I water my pots?',
    <>
      Check the compost below the surface. If it’s still damp, wait and check again. Pots can dry out
      quickly in hot weather. <a href="/plants#care">Read the care notes</a> for drainage and watering
      tips.
    </>,
  ],
  [
    'Can I check stock before travelling?',
    <>
      Yes. Send the plant name, size and quantity on <a href={whatsapp()}>WhatsApp</a> and ask for a
      current photo and price.
    </>,
  ],
  [
    'Do you handle bulk orders and delivery?',
    <>
      For schools, housing societies and landscape projects, <a href="#contact">send your list</a> with
      the delivery area and preferred date. Confirm quantities, transport and charges before placing an
      order.
    </>,
  ],
]
function FAQ() {
  return (
    <section className="wrap pair block faq">
      <h2>Frequently asked questions</h2>
      <div>
        {questions.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Icon name="down" />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
function Enquiry() {
  return (
    <section id="contact" className="pair enquiry">
      <div className="panel">
        <Picture n={16} sizes="(max-width:680px) 100vw, 50vw" />
        <div id="visit">
          <h2>Get in touch</h2>
          <p>{address}</p>
          <p>
            {b.hours} · <a href={call}>{phone}</a>
          </p>
          <a className="textlink" href="/contact">
            Location and directions <Icon name="arrow" />
          </a>
        </div>
      </div>
      <div className="formbox">
        <h2>Send an enquiry</h2>
        <form id="enquiry" hidden>
          <label>
            Your name
            <input name="customer" autoComplete="name" required maxLength="80" pattern=".*\S.*" />
          </label>
          <label>
            Phone number
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              required
              pattern="(\+91[ ]?)?[0-9]{5}[ ]?[0-9]{5}"
              title="10 digits, optionally starting with +91"
            />
          </label>
          <label>
            Interested in
            <select name="interest">
              {categories.map((c) => (
                <option key={c.id}>{c.title}</option>
              ))}
              <option>Landscaping project</option>
              <option>Bulk / wholesale order</option>
            </select>
          </label>
          <label>
            Message (optional)
            <textarea
              name="message"
              rows="2"
              maxLength="700"
              placeholder="Quantity, size or delivery area"
            />
          </label>
          <button className="btn">
            <Icon name="whatsapp" />
            Continue to WhatsApp
          </button>
          <small>Review your message in WhatsApp before sending.</small>
        </form>
        <noscript>
          <Chat />
        </noscript>
      </div>
    </section>
  )
}
function Statistics() {
  return (
    <section id="stats" aria-label="Majra Nursery in numbers">
      <dl className="wrap">
        {stats.map(({ value, label }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              {value.toLocaleString('en-IN')}+
              <span aria-hidden="true" data-count={value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
function Home() {
  return (
    <>
      <Hero />
      <Statistics />
      <section id="plants" className="wrap block">
        <div className="row">
          <h2>Our plants</h2>
          <Chat />
        </div>
        <PlantGrid />
        <a className="textlink all" href="/plants">
          All plants, pots &amp; care notes <Icon name="arrow" />
        </a>
      </section>
      <About />
      <Gallery />
      <FAQ />
      <Enquiry />
    </>
  )
}
function PageTop({ path, heading, children }) {
  return (
    <div className="sage">
      <div className="wrap block">
        <nav className="crumb" aria-label="Breadcrumb">
          <a href="/">Home</a> / {pages[path].label}
        </nav>
        <h1>{heading}</h1>
        {children}
      </div>
    </div>
  )
}
function Plants() {
  return (
    <>
      <PageTop path="/plants" heading="Plants & planters">
        <p>
          Explore the range at Majra Nursery in Uncha Majra. Images include AI illustrations. Ask us for
          today’s selection and prices.
        </p>
      </PageTop>
      <section className="wrap block catalogue" aria-label="Categories">
        <PlantGrid detail />
      </section>
      <section id="care" className="sage">
        <div className="wrap block pair">
          <div>
            <h2>Plant care notes</h2>
            <p>Start with the light in your garden and the moisture in your pots.</p>
            <a className="btn" href="/contact">
              Ask the nursery <Icon name="arrow" />
            </a>
          </div>
          <div>
            <h3>Give roses a sunny spot</h3>
            <p>
              Choose fertile soil that holds some moisture but drains well. After monsoon rain, check
              that water isn’t pooling around the roots.
            </p>
            <h3>Protect tropical hibiscus from frost</h3>
            <p>
              Sun or partial shade suits Chinese hibiscus. Keep the roots moist in well-drained soil and
              shelter the plant from cold winds and frost.
            </p>
            <h3>Water the soil in containers</h3>
            <p>
              During hot spells, check pots daily. When the mix below the surface feels dry, water slowly
              and let excess water escape through the base. Empty the saucer.
            </p>
            <small>
              Further reading · <a href="https://www.rhs.org.uk/plants/roses">RHS roses</a> ·{' '}
              <a href="https://www.rhs.org.uk/container-gardening/how-to-water-containers">
                RHS watering
              </a>{' '}
              ·{' '}
              <a href="https://plants.ces.ncsu.edu/plants/hibiscus-rosa-sinensis/">NC State hibiscus</a>
            </small>
          </div>
        </div>
      </section>
    </>
  )
}
function Visit() {
  return (
    <>
      <PageTop path="/contact" heading="Visit Majra Nursery">
        <p>{address}</p>
      </PageTop>
      <section className="wrap pair block visit">
        <div>
          <h2>Opening hours</h2>
          <p>{b.hours}. Please call before travelling on holidays.</p>
          <a className="textlink" href={call}>
            <Icon name="phone" />
            Call {phone}
          </a>
          <br />
          <Chat />
          <h2>Directions</h2>
          <p>
            Look for Majra Nursery on the road between Bilaspur and Pataudi. Use the nursery pin for the
            last turn.
          </p>
          <div className="actions">
            <Directions />
            <a href={b.mapsUrl}>Open Google Maps</a>
          </div>
        </div>
        <div id="map">
          <div className="pin-info">
            <Icon name="pin" />
            <h3>Majra Nursery</h3>
            <p>Google Maps Plus Code</p>
            <strong>8R68+74 Uncha Majra, Haryana</strong>
            <button className="btn" id="load" hidden>
              <Icon name="pin" />
              Load Google Map
            </button>
            <noscript>
              <a href={b.mapsUrl}>View the nursery on Google Maps</a>
            </noscript>
          </div>
        </div>
      </section>
      <Enquiry />
    </>
  )
}
function Footer() {
  return (
    <>
      <footer>
        <div className="wrap">
          <div>
            <Brand />
            <p lang="hi">
              {b.hindiName}
              <br />
              {b.hindiTagline}
            </p>
          </div>
          <div>
            <strong>Quick links</strong>
            {links.map(([url, text]) => (
              <a key={url} href={url}>
                {text}
              </a>
            ))}
            <a href="#top">
              Back to top <Icon name="up" />
            </a>
          </div>
          <div>
            <strong>Contact</strong>
            <a href={call}>
              <Icon name="phone" /> {phone}
            </a>
            <Chat>WhatsApp</Chat>
            <a href={b.instagram}>
              <Icon name="instagram" /> Instagram
            </a>
            <a href="/contact#contact">Send an enquiry</a>
          </div>
          <div>
            <strong>Visit us</strong>
            <p>{address}</p>
            <p>{b.hours}</p>
            <a href={directions}>
              Get directions <Icon name="diagonal" />
            </a>
          </div>
        </div>
      </footer>
      <nav className="quick-contact" aria-label="Quick contact">
        <a href={b.instagram} target="_blank" rel="noopener noreferrer">
          <Icon name="instagram" />
          <span>Instagram</span>
        </a>
        <a href={directions}>
          <Icon name="pin" />
          <span>Directions</span>
        </a>
        <a href={call}>
          <Icon name="phone" />
          <span>Call</span>
        </a>
        <a href={whatsapp()}>
          <Icon name="whatsapp" />
          <span>WhatsApp</span>
        </a>
      </nav>
    </>
  )
}
export default function App({ path = '/' }) {
  return (
    <div id="top">
      <Header path={path} />
      <main id="main">
        {path === '/' ? (
          <Home />
        ) : path === '/plants' ? (
          <Plants />
        ) : path === '/contact' ? (
          <Visit />
        ) : (
          <section className="wrap block">
            <h1>Page not found</h1>
            <a href="/">Return to Majra Nursery</a>
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}
