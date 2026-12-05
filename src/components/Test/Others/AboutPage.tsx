import Link from "next/link";
import PortfolioLayout from "./PortfolioLayout";

const principles = [
  { number: "01", title: "Understand the whole system", text: "I look beyond an individual screen or endpoint to understand how interfaces, services, data, devices, and networks fit together." },
  { number: "02", title: "Build for real use", text: "I value clear user flows, maintainable code, useful feedback, and solutions that address a real business or operational need." },
  { number: "03", title: "Keep learning by building", text: "I continue developing my skills through hands-on projects, technical training, troubleshooting, and exploring better approaches." },
];

export default function AboutPage() {
  return (
    <PortfolioLayout active="About">
      <main id="top" className="inner-page about-page">
        <section className="inner-hero">
          <div className="inner-container inner-hero__grid">
            <div>
              <div className="inner-eyebrow"><span>01</span><i /> ABOUT ME</div>
              <h1>Curiosity built my path.<br /><em>Engineering shapes it.</em></h1>
              <p className="inner-hero__lead">I&apos;m Khaled Ahmed, a Full-Stack Developer with experience across web applications, network support, electronics troubleshooting, and IoT application development.</p>
              <div className="inner-hero__actions">
                <Link className="inner-button inner-button--gold" href="/works">Explore my work <span>↗</span></Link>
                <Link className="inner-button inner-button--line" href="/experience">View experience <span>→</span></Link>
              </div>
            </div>
            <div className="about-art" aria-label="Abstract connected systems illustration">
              <div className="about-art__ring about-art__ring--one" />
              <div className="about-art__ring about-art__ring--two" />
              <div className="about-art__ring about-art__ring--three" />
              <div className="about-art__center"><span>K.</span><small>SOFTWARE × SYSTEMS</small></div>
              <span className="about-art__chip about-art__chip--one">WEB</span>
              <span className="about-art__chip about-art__chip--two">IoT</span>
              <span className="about-art__chip about-art__chip--three">NETWORKS</span>
              <span className="about-art__caption">CONNECTING THE LAYERS</span>
            </div>
          </div>
        </section>

        <section className="inner-section">
          <div className="inner-container about-intro">
            <div className="inner-section__title"><div className="inner-eyebrow"><span>02</span><i /> MY BACKGROUND</div><h2>More than one<br /><em>way of thinking.</em></h2></div>
            <div className="about-intro__copy">
              <p className="about-intro__highlight">My career has given me a practical view of technology—from diagnosing physical devices and network issues to developing web applications and backend services.</p>
              <p>As a Full-Stack Web Developer, I work with modern frontend and backend technologies to create business-oriented applications and APIs. My earlier network support and electronics experience also helps me approach problems methodically and understand the infrastructure behind connected systems.</p>
              <p>Through ITI training in Internet of Things Applications Development, I explored connected-device concepts, IoT platforms, telemetry, and full-stack application development. I bring these areas together as complementary skills, while keeping software engineering at the center of my professional direction.</p>
              <div className="about-intro__signature"><span>K.</span><div><strong>Software first. Systems-aware.</strong><small>A practical, connected approach to engineering.</small></div></div>
            </div>
          </div>
        </section>

        <section className="inner-section inner-section--soft">
          <div className="inner-container">
            <div className="inner-section__heading"><div><div className="inner-eyebrow"><span>03</span><i /> HOW I WORK</div><h2>Principles behind<br /><em>the process.</em></h2></div><p>Good engineering is not only about the tools. It is about understanding the problem and making deliberate decisions.</p></div>
            <div className="about-principles">{principles.map((item) => <article className="about-principle" key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
          </div>
        </section>

        <section className="inner-section about-path">
          <div className="inner-container about-path__grid">
            <div><div className="inner-eyebrow"><span>04</span><i /> MY JOURNEY</div><h2>Different experiences.<br /><em>One evolving direction.</em></h2><p>Each stage has added a different layer to how I understand and build technology.</p></div>
            <div className="about-path__list">
              <div><span>2016–2020</span><strong>Electronics & diagnostics</strong><p>Hands-on troubleshooting and hardware-level problem solving.</p></div>
              <div><span>2022–2024</span><strong>Networking & technical support</strong><p>Connectivity, network services, device configuration, and support.</p></div>
              <div><span>2024–2026</span><strong>Full-stack web development</strong><p>Business applications, web interfaces, backend services, and APIs.</p></div>
              <div><span>TECHNICAL TRAINING</span><strong>Internet of Things Applications Development</strong><p>IoT platforms, connected devices, and application integration.</p></div>
            </div>
          </div>
        </section>

        <section className="inner-cta"><div className="inner-container inner-cta__inner"><div><span className="inner-cta__label">NEXT STEP</span><h2>Let&apos;s turn a good idea<br /><em>into a working solution.</em></h2></div><Link href="/contact" className="inner-button inner-button--dark">Get in touch <span>↗</span></Link></div></section>
      </main>
    </PortfolioLayout>
  );
}
