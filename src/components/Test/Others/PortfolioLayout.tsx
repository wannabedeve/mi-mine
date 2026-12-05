import Link from "next/link";
import "./inner-pages.scss";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Skills", "/skills"],
  ["Experience", "/experience"],
  ["Projects", "/works"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
] as const;

export default function PortfolioLayout({
  children,
  active,
}: {
  children: React.ReactNode;
  active: string;
}) {
  return (
    <div className="inner-site">
      <header className="inner-header">
        <div className="inner-container inner-header__row">
          <Link href="/" className="inner-brand" aria-label="Khaled home">
            <span className="inner-brand__mark">K.</span>
            <span className="inner-brand__text">KHALED<small>DEVELOPER & INTEGRATOR</small></span>
          </Link>
          <nav className="inner-nav" aria-label="Main navigation">
            {links.map(([label, href]) => (
              <Link key={label} href={href} className={active === label ? "is-active" : ""}>
                {label}
              </Link>
            ))}
          </nav>
          <a className="inner-header__cta" href="mailto:YOUR_EMAIL@example.com">Let&apos;s talk ↗</a>
        </div>
      </header>

      {children}

      <footer className="inner-footer">
        <div className="inner-container">
          <div className="inner-footer__main">
            <div className="inner-footer__identity">
              <Link href="/" className="inner-brand">
                <span className="inner-brand__mark">K.</span>
                <span className="inner-brand__text">KHALED<small>DEVELOPER & INTEGRATOR</small></span>
              </Link>
              <p>Building useful software.<br />Connecting systems.<br />Turning ideas into reality.</p>
              <div className="inner-footer__socials">
                <a href="YOUR_LINKEDIN_URL" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
                <a href="YOUR_GITHUB_URL" target="_blank" rel="noreferrer" aria-label="GitHub">gh</a>
                <a href="mailto:YOUR_EMAIL@example.com" aria-label="Email">@</a>
              </div>
            </div>
            <div className="inner-footer__column">
              <span className="inner-footer__label">EXPLORE</span>
              {links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
            </div>
            <div className="inner-footer__column">
              <span className="inner-footer__label">FOCUS AREAS</span>
              <Link href="/skills">Full-Stack Development</Link>
              <Link href="/skills">IoT Integration</Link>
              <Link href="/skills">APIs & Backend Systems</Link>
              <Link href="/skills">Networking & Linux</Link>
            </div>
            <div className="inner-footer__contact">
              <span className="inner-footer__label">HAVE AN IDEA?</span>
              <h3>Let&apos;s make it work.</h3>
              <p>Have a project or opportunity in mind?</p>
              <Link href="/contact">Start a conversation ↗</Link>
            </div>
          </div>
          <div className="inner-footer__signature"><span>K.</span> CODE IS A TOOL. IMPACT IS THE GOAL.</div>
          <div className="inner-footer__bottom">
            <span>© {new Date().getFullYear()} Khaled Ahmed. All rights reserved.</span>
            <span>DESIGNED WITH PURPOSE · BUILT WITH CODE</span>
            <Link href="#top">Back to top ↑</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
