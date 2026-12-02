import { useEffect, useRef, useState } from 'react'
import './App.css'

/** The Android build served from public/downloads/. */
const APK_URL = '/downloads/shes-safe.apk'
const APK_SIZE = '117 MB'

/* The five onboarding slides, lifted from the app so the site and the first
   run of the app tell the same story in the same words. */
const slides = [
  {
    image: '/app/onboarding_img1.png',
    width: 1236,
    height: 1422,
    title: 'Welcome!',
    tagline: 'Your safety, always within reach.',
    body: 'Stay connected, stay prepared, and feel safer wherever you go.',
    onLilac: true,
  },
  {
    image: '/app/onboarding_img2.png',
    width: 1236,
    height: 1422,
    title: 'Emergency Help!',
    tagline: 'Help when you need it.',
    body: 'Send an SOS alert to your trusted contacts with one tap.',
    onLilac: true,
  },
  {
    image: '/app/onboarding_img3.png',
    width: 1206,
    height: 1416,
    title: 'Stay Connected',
    tagline: 'Your people, your safety net',
    body: 'Add emergency contacts who can be there when you need them most.',
    onLilac: false,
  },
  {
    image: '/app/onboarding_img4.png',
    width: 1236,
    height: 1422,
    title: 'Safe Routes!',
    tagline: 'Know your way, feel safer.',
    body: 'Plan a journey, see how an area reads, and pick the way you trust.',
    onLilac: true,
  },
  {
    image: '/app/onboarding_img5.png',
    width: 1206,
    height: 1416,
    title: 'You’re in Control!',
    tagline: 'Safety that works for you.',
    body: 'Set up your safety profile and take control of your journey.',
    onLilac: false,
  },
]

const features = [
  {
    icon: 'sos',
    title: 'One-tap SOS',
    body:
      'Hold the SOS button and every trusted contact gets an alert with your live location. Calling the police is one tap away on the same screen.',
    tone: 'sos',
  },
  {
    icon: 'people',
    title: 'Your safety circle',
    body:
      'Invite the people you actually trust over WhatsApp. They see your alerts, your check-ins, and where you are when it matters.',
  },
  {
    icon: 'route',
    title: 'Safe journeys',
    body:
      'Set a destination and compare routes before you leave, so you travel the way that feels right rather than the way that is shortest.',
  },
  {
    icon: 'walk',
    title: 'Walk with me',
    body:
      'Start a walk and your circle watches it in real time. Miss a check-in and they know — no explaining, no phone call needed.',
  },
  {
    icon: 'place',
    title: 'Find safe places',
    body:
      'Pharmacies, cafes and stations nearby, each read for lighting, crowd and area status, so you know what you are walking into.',
    tone: 'safe',
  },
  {
    icon: 'flag',
    title: 'Report an incident',
    body:
      'Log what happened, where and when. Your reports help the next woman walking the same street after dark.',
  },
]

const steps = [
  {
    n: '01',
    title: 'Create your safety profile',
    body: 'Sign up in under a minute — name, number, and the basics your contacts would need.',
  },
  {
    n: '02',
    title: 'Add your trusted contacts',
    body: 'Invite three or four people by WhatsApp. They confirm, and your circle is live.',
  },
  {
    n: '03',
    title: 'Head out covered',
    body: 'Start a journey, start a walk, or just carry it. SOS is always one hold away.',
  },
]

const faqs = [
  {
    q: 'Is She’s Safe free?',
    a: 'Yes. Every safety feature — SOS, walk with me, safe routes, incident reports — is free, and we have no plans to put safety behind a paywall.',
  },
  {
    q: 'Who can see my location?',
    a: 'Only the trusted contacts you invite, and only when you raise an SOS or start a walk or journey. Nothing is shared in the background.',
  },
  {
    q: 'Does it work without internet?',
    a: 'SOS falls back to your phone’s messaging and dialler, so your contacts and the police can still be reached on a weak connection. Maps and safe places need data.',
  },
  {
    q: 'Is it on the App Store and Play Store?',
    a: 'Both listings are on the way. Until they are live you can install the Android build directly from this page.',
  },
]

function Icon({ name }) {
  const paths = {
    sos: <path d="M12 2 3 6v6c0 5 3.8 9.2 9 10 5.2-.8 9-5 9-10V6l-9-4Zm0 5v6m0 3.5v.5" />,
    people: (
      <>
        <circle cx="9" cy="8" r="3.2" />
        <path d="M2.5 20a6.5 6.5 0 0 1 13 0M17 5.5a3 3 0 0 1 0 5.8M18 14.4A5.6 5.6 0 0 1 21.5 20" />
      </>
    ),
    route: (
      <>
        <circle cx="6" cy="5.5" r="2.5" />
        <circle cx="18" cy="18.5" r="2.5" />
        <path d="M6 8v4a4 4 0 0 0 4 4h4" />
      </>
    ),
    walk: (
      <>
        <circle cx="13" cy="4" r="2" />
        <path d="m9 21 2.5-6L9 12l1-5 3.5 2 3 1M11.5 15 9.5 21m4-6 2.5 6" />
      </>
    ),
    place: (
      <>
        <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.6" />
      </>
    ),
    flag: <path d="M5 21V4m0 1h11l-2 4 2 4H5" />,
    download: <path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />,
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

/** The phone frame used in the hero and the tour, wrapping one slide. */
function Phone({
  index,
  className = '',
  eager = false,
  decorative = false,
  heading = true,
}) {
  const slide = slides[index]
  const TitleTag = heading ? 'h3' : 'p'
  const altText = decorative
    ? ''
    : `She’s Safe app screen — ${slide.title}: ${slide.tagline}`

  return (
    <div
      className={`phone ${slide.onLilac ? 'on-lilac' : 'on-white'} ${className}`}
      aria-hidden={decorative || undefined}
    >
      <div className="phone-screen">
        <span className="skip">Skip &rarr;</span>
        <div className="art">
          {slide.onLilac && <span className="disc" />}
          <img
            src={slide.image}
            alt={altText}
            width={slide.width}
            height={slide.height}
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : undefined}
            decoding="async"
          />
        </div>
        <div className="copy">
          <TitleTag className={heading ? undefined : 'phone-title'}>
            {slide.title}
          </TitleTag>
          <p className="tagline">{slide.tagline}</p>
          <p className="body">{slide.body}</p>
        </div>
        <span className="cta">{index === 0 ? 'Get Started' : 'Continue'}</span>
        <div className="dots">
          {slides.map((s, i) => (
            <span key={s.title} className={i === index ? 'on' : ''} />
          ))}
        </div>
      </div>
    </div>
  )
}

/** Fades children in as they scroll into view. */
function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const nodes = ref.current?.querySelectorAll('[data-reveal]') ?? []
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced || !window.IntersectionObserver) {
      nodes.forEach((n) => n.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])
  return ref
}

function App() {
  const page = useReveal()
  const [open, setOpen] = useState(null)
  const [tour, setTour] = useState(0)

  return (
    <div id="top" ref={page}>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="nav">
        <a className="brand" href="#top" aria-label="She’s Safe home">
          <img src="/app/logo_mark.png" alt="" width="34" height="34" />
          <span>She&rsquo;s Safe</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#tour">The app</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="btn btn-sm" href="#get">Get the app</a>
      </header>

      <main id="main-content">
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-copy" data-reveal>
            <span className="pill">Free &middot; Android &amp; iOS</span>
            <h1 id="hero-heading">
              Your safety,<br />
              <em>always within reach.</em>
            </h1>
            <p className="lede">
              She&rsquo;s Safe puts an SOS, your trusted people, and a safer way
              home on one screen. Stay connected, stay prepared, and feel safer
              wherever you go.
            </p>
            <div className="actions">
              <a
                className="btn"
                href={APK_URL}
                download
                type="application/vnd.android.package-archive"
              >
                <Icon name="download" />
                Install She&rsquo;s Safe
              </a>
              <a className="btn btn-ghost" href="#features">See what it does</a>
            </div>
            <p className="under-cta">
              Android APK &middot; {APK_SIZE} &middot; free.{' '}
              <a href="#get">iPhone or need help installing?</a>
            </p>
            <ul className="proof">
              <li>
                <strong>1 tap</strong>
                <span>to raise an SOS</span>
              </li>
              <li>
                <strong>Live</strong>
                <span>location to your circle</span>
              </li>
              <li>
                <strong>Free</strong>
                <span>every feature, always</span>
              </li>
            </ul>
          </div>
          <div className="hero-art" data-reveal>
            <Phone index={1} className="p-left" decorative heading={false} />
            <Phone index={0} className="p-mid" eager heading={false} />
            <Phone index={2} className="p-right" decorative heading={false} />
          </div>
        </section>

        <section id="features" className="section" aria-labelledby="features-heading">
          <div className="head" data-reveal>
            <span className="eyebrow">What&rsquo;s inside</span>
            <h2 id="features-heading">Six ways it has your back</h2>
            <p>
              Every screen is built for the moment you actually need it &mdash;
              quick to reach, hard to fumble.
            </p>
          </div>
          <div className="grid">
            {features.map((f) => (
              <article className={`card ${f.tone ?? ''}`} key={f.title} data-reveal>
                <span className="card-icon">
                  <Icon name={f.icon} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how" className="section band" aria-labelledby="how-heading">
          <div className="head" data-reveal>
            <span className="eyebrow">Getting started</span>
            <h2 id="how-heading">Set up once. Covered from then on.</h2>
          </div>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.n} data-reveal>
                <span className="step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="tour" className="section tour" aria-labelledby="tour-heading">
          <div className="head" data-reveal>
            <span className="eyebrow">A look inside</span>
            <h2 id="tour-heading">The first five screens</h2>
            <p>This is exactly what opening She&rsquo;s Safe looks like.</p>
          </div>
          <div className="tour-body" data-reveal>
            <Phone index={tour} className="p-solo" />
            <div className="tour-nav">
              {slides.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  aria-pressed={i === tour}
                  className={i === tour ? 'on' : ''}
                  onClick={() => setTour(i)}
                >
                  <strong>{s.title}</strong>
                  <span>{s.tagline}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="get" className="section get" aria-labelledby="get-heading">
          <div className="get-inner" data-reveal>
            <h2 id="get-heading">Get She&rsquo;s Safe</h2>
            <p>
              Install it, add your people, and head out knowing they are one tap
              away.
            </p>
            <div className="stores">
              <a
                className="store"
                href={APK_URL}
                download
                type="application/vnd.android.package-archive"
              >
                <Icon name="download" />
                <span>
                  <small>Download for Android</small>
                  <strong>shes-safe.apk &middot; {APK_SIZE}</strong>
                </span>
              </a>
              <span className="store soon">
                <Icon name="route" />
                <span>
                  <small>Coming soon to</small>
                  <strong>Google Play</strong>
                </span>
              </span>
              <span className="store soon">
                <Icon name="walk" />
                <span>
                  <small>Coming soon to</small>
                  <strong>App Store</strong>
                </span>
              </span>
            </div>
            <ol className="install-steps">
              <li>
                <strong>Tap download.</strong> Your browser may warn that APK
                files can harm your device &mdash; choose <em>Download anyway</em>.
              </li>
              <li>
                <strong>Open the file</strong> from your notifications or your
                Downloads folder.
              </li>
              <li>
                <strong>Allow this source.</strong> Android asks once whether
                your browser may install apps. Turn it on, then press back.
              </li>
              <li>
                <strong>Tap Install</strong>, open She&rsquo;s Safe, and set up
                your safety profile.
              </li>
            </ol>
            <p className="fine">
              Needs Android 8.0 or newer. On iPhone, the App Store build is on
              the way &mdash; nothing to install yet.
            </p>
          </div>
        </section>

        <section id="faq" className="section" aria-labelledby="faq-heading">
          <div className="head" data-reveal>
            <span className="eyebrow">Questions</span>
            <h2 id="faq-heading">Good to know</h2>
          </div>
          <div className="faq" data-reveal>
            {faqs.map((f, i) => {
              const btnId = `faq-q-${i}`
              const ansId = `faq-a-${i}`
              const isOpen = open === i
              return (
                <div className={`qa ${isOpen ? 'open' : ''}`} key={f.q}>
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={ansId}
                      onClick={() => setOpen(isOpen ? null : i)}
                    >
                      <span>{f.q}</span>
                      <i aria-hidden="true" />
                    </button>
                  </h3>
                  <p id={ansId} role="region" aria-labelledby={btnId}>
                    {f.a}
                  </p>
                </div>
              )
            })}
          </div>
        </section>
      </main>

      <footer>
        <div className="foot-brand">
          <img src="/app/logo_mark_white.png" alt="" width="30" height="30" />
          <span>She&rsquo;s Safe</span>
        </div>
        <p>Your safety, always within reach.</p>
        <nav className="foot-nav" aria-label="Footer navigation">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#tour">The app</a>
          <a href="#get">Install</a>
          <a href="#faq">FAQ</a>
        </nav>
        <small>
          In an emergency, always call your local emergency number. India: 112
          &middot; Women&rsquo;s helpline: 1091
        </small>
      </footer>
    </div>
  )
}

export default App
