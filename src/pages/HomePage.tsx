import { useState } from 'react'
import { ServiceCard } from '../components/Content'
import { Icon } from '../components/Icon'

const email = 'bitcoin@natefinck.com'

const serviceGroups = [
  {
    title: 'Wallets and self-custody',
    icon: 'shield',
    services: ['Bitcoin wallet education', 'Hardware wallet setup assistance'],
  },
  {
    title: 'Home mining and heating',
    icon: 'flame',
    services: ['Home miner installation', 'Space heaters that use heat from Bitcoin mining'],
  },
  {
    title: 'Education and technical support',
    icon: 'book',
    services: ['One-on-one educational sessions', 'Remote equipment monitoring'],
  },
] as const

export function HomePage() {
  const [copyMessage, setCopyMessage] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopyMessage('Email address copied.')
    } catch {
      setCopyMessage('Couldn’t copy the email address. You can select and copy it manually.')
    }
  }

  return (
    <>
      <section className="container hero" aria-labelledby="home-title">
        <div>
          <p className="eyebrow">Bitcoin education and consulting in Nebraska</p>
          <h1 id="home-title">Bitcoin, made <em>approachable.</em></h1>
          <p className="hero-description">
            I’m Nate, a Nebraska-based software engineer and Bitcoin technology consultant. With over eight years of experience in the Bitcoin space, I help people get started, navigate self-custody, and set up home mining solutions. I offer personalized consulting and hands-on technical assistance both locally in Nebraska and remotely.
          </p>
        </div>
        <div className="hero-visual">
          <img
            src="/images/bitcoin-hardware.jpg"
            srcSet="/images/bitcoin-hardware-small.jpg 720w, /images/bitcoin-hardware.jpg 1200w"
            sizes="(min-width: 78rem) 36rem, (min-width: 52rem) 46vw, (min-width: 44rem) calc(100vw - 4rem), calc(100vw - 2.5rem)"
            width="1200"
            height="800"
            alt=""
            fetchPriority="high"
          />
        </div>
      </section>

      <section id="services" className="section section--border" aria-labelledby="services-title">
        <div className="container">
          <h2 id="services-title">How I can help</h2>
          <ul className="service-grid">
            {serviceGroups.map((group) => <ServiceCard key={group.title} {...group} />)}
          </ul>
          <p className="service-note">
            For mining and heating projects, we’ll talk through electricity costs, electrical capacity,
            ventilation and noise.
          </p>
        </div>
      </section>

      <section id="contact" className="section section--surface" aria-labelledby="contact-title">
        <div className="container contact-panel">
          <div>
            <h2 id="contact-title">Get in touch</h2>
            <p>Tell me what you’d like to learn or what you’re working on. Keep recovery phrases and private keys out of your email.</p>
          </div>
          <div>
            <div className="email-actions">
              <a className="email-link" href={`mailto:${email}`}>
                <Icon name="mail" />
                {email}
              </a>
              <button className="copy-button" type="button" aria-label="Copy email address" onClick={copyEmail}>
                Copy
              </button>
            </div>
            <div className="copy-status" role="status">{copyMessage}</div>
          </div>
        </div>
      </section>
    </>
  )
}
