import { useEffect, type ReactNode } from 'react'

export function SiteLayout({ children }: { children: ReactNode }) {
  useEffect(() => {
    const sectionId = window.location.hash.slice(1)
    if (sectionId) document.getElementById(sectionId)?.scrollIntoView()
  }, [])

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="/" aria-label="Bitcoin home">
            <img src="/favicon.svg" width="34" height="34" alt="" />
            <span>Bitcoin</span>
          </a>
          <nav className="site-nav" aria-label="Main">
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="container">
          <p>
            <strong>Disclaimer:</strong> This website is an independent educational and technology
            consulting resource. All information is provided for educational purposes only and does
            not constitute financial, investment, legal or tax advice. Bitcoin and Bitcoin mining
            involve financial risk, and profitability is not guaranteed.
          </p>
          <p>
            Consulting services focus on education and technical assistance. I do not manage client
            investments, take custody of funds, or request private keys or recovery phrases.
          </p>
        </div>
      </footer>
    </>
  )
}
