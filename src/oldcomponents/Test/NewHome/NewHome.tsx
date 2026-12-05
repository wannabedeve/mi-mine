
import Link from "next/link";
import "./new-home.scss";

const navigation = [
    { label: "Home", href: "/", number: "01" },
    { label: "About", href: "/about", number: "02" },
    { label: "Skills", href: "/skills", number: "03" },
    { label: "Experience", href: "/experience", number: "04" },
    { label: "Projects", href: "/works", number: "05" },
    { label: "Blog", href: "/blog", number: "06" },
];

const services = [
    {
        number: "01",
        title: "Full-Stack Development",
        description:
            "Building responsive web applications, robust APIs, and data-driven digital experiences from frontend to backend.",
        tags: ["React", "Next.js", "Node.js", "TypeScript"],
        icon: "⌘",
    },
    {
        number: "02",
        title: "IoT Integration",
        description:
            "Connecting devices, sensors, platforms, and applications to turn real-world data into useful digital solutions.",
        tags: ["MQTT", "Sensors", "Cloud", "Dashboards"],
        icon: "⌁",
    },
    {
        number: "03",
        title: "Systems & Connectivity",
        description:
            "Applying practical networking, Linux, and troubleshooting experience to support reliable connected systems.",
        tags: ["Networking", "Linux", "APIs", "VoIP"],
        icon: "◎",
    },
];

const projects = [
    {
        number: "01",
        category: "BUSINESS APPLICATION",
        title: "Proposal Management System",
        description:
            "A digital workflow for building proposals, managing form submissions, handling dynamic responses, and generating PDFs.",
        stack: ["React", "Forms", "PDF"],
        visual: "proposal",
        href: "/works",
    },
    {
        number: "02",
        category: "INTERNET OF THINGS",
        title: "IoT Location Tracking",
        description:
            "A tracking concept focused on live location information, multiple tracked locations, alerts, dashboards, and history.",
        stack: ["IoT", "Telemetry", "Dashboard"],
        visual: "tracking",
        href: "/works",
    },
    {
        number: "03",
        category: "WEB PLATFORMS",
        title: "Web & Content Systems",
        description:
            "Web application and content-management work combining modern interfaces, backend services, and data integration.",
        stack: ["Next.js", "Node.js", "CMS"],
        visual: "web",
        href: "/works",
    },
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
    return (
        <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
        >
            {diagonal ? (
                <path
                    d="M7 17 17 7M7 7h10v10"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            ) : (
                <path
                    d="M4 12h15m-6-6 6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            )}
        </svg>
    );
}

function BrandMark() {
    return (
        <Link href="/" className="home-brand" aria-label="Home">
            <span className="home-brand__symbol">K.</span>
            <span className="home-brand__name">
                KHALED
                <small>DEVELOPER & INTEGRATOR</small>
            </span>
        </Link>
    );
}

function SectionEyebrow({
    number,
    children,
}: {
    number: string;
    children: React.ReactNode;
}) {
    return (
        <div className="home-eyebrow">
            <span className="home-eyebrow__number">{number}</span>
            <span className="home-eyebrow__line" />
            <span>{children}</span>
        </div>
    );
}

function HeroArtwork() {
    return (
        <div className="home-art" aria-label="Abstract illustration of connected technology">
            <div className="home-art__orbit home-art__orbit--outer" />
            <div className="home-art__orbit home-art__orbit--middle" />
            <div className="home-art__orbit home-art__orbit--inner" />

            <div className="home-art__cross home-art__cross--one" />
            <div className="home-art__cross home-art__cross--two" />

            <div className="home-art__core">
                <div className="home-art__core-ring">
                    <span>K</span>
                </div>
                <div className="home-art__core-caption">CONNECT / BUILD / INTEGRATE</div>
            </div>

            <div className="home-art__node home-art__node--top">
                <span className="home-art__node-icon">{"</>"}</span>
                <span>SOFTWARE</span>
            </div>

            <div className="home-art__node home-art__node--right">
                <span className="home-art__pulse" />
                <span>CONNECTED</span>
            </div>

            <div className="home-art__node home-art__node--bottom">
                <span className="home-art__node-icon">⌁</span>
                <span>IoT SYSTEMS</span>
            </div>

            <div className="home-art__node home-art__node--left">
                <span className="home-art__node-icon">◎</span>
                <span>NETWORKS</span>
            </div>

            <div className="home-art__coordinate home-art__coordinate--top">
                SYSTEMS THINKING
                <br />
                DIGITAL ENGINEERING
            </div>

            <div className="home-art__coordinate home-art__coordinate--bottom">
                <span>FIG. 001</span>
                <span>IDEAS INTO SYSTEMS</span>
            </div>
        </div>
    );
}

export default function NewHome() {
    return (
        <main className="portfolio-home">
            <div className="home-grain" aria-hidden="true" />

            {/* Navigation */}
            <header className="home-header">
                <div className="home-container home-header__inner">
                    <BrandMark />

                    <nav className="home-nav" aria-label="Main navigation">
                        {navigation.map((item) => (
                            <Link
                                key={item.number}
                                href={item.href}
                                className={`home-nav__link ${item.label === "Home" ? "is-active" : ""
                                    }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <Link href="/blog" className="home-header__cta">
                        Explore insights <ArrowIcon diagonal />
                    </Link>
                </div>
            </header>

            {/* Hero */}
            <section className="home-hero">
                <div className="home-container home-hero__grid">
                    <div className="home-hero__content">
                        <div className="home-status">
                            <span className="home-status__dot" />
                            FULL-STACK DEVELOPMENT · IoT INTEGRATION
                        </div>

                        <h1>
                            I build software
                            <br />
                            that connects
                            <br />
                            <span>ideas to impact.</span>
                        </h1>

                        <p className="home-hero__description">
                            I&apos;m Khaled, a Full-Stack Developer with a background in
                            networking, systems, and Internet of Things applications. I
                            bring software, data, and connected technologies together to
                            build practical digital solutions.
                        </p>

                        <div className="home-hero__actions">
                            <Link href="/works" className="home-button home-button--gold">
                                Explore my projects <ArrowIcon />
                            </Link>
                            <Link href="/about" className="home-button home-button--text">
                                More about me <ArrowIcon diagonal />
                            </Link>
                        </div>

                        <div className="home-hero__signature">
                            <span className="home-hero__signature-line" />
                            <span>FROM CODE TO CONNECTED SYSTEMS</span>
                        </div>
                    </div>

                    <div className="home-hero__visual">
                        <HeroArtwork />
                    </div>

                    <div className="home-hero__index" aria-hidden="true">
                        <span>PORTFOLIO</span>
                        <span>2026 — PRESENT</span>
                    </div>
                </div>

                <div className="home-hero__bottom">
                    <div className="home-container home-hero__bottom-inner">
                        <span>SCROLL TO EXPLORE</span>
                        <span className="home-scroll-line" />
                        <span>SOFTWARE / IoT / SYSTEMS</span>
                    </div>
                </div>
            </section>

            {/* Expertise */}
            <section className="home-section home-expertise" id="expertise">
                <div className="home-container">
                    <div className="home-section__heading">
                        <div>
                            <SectionEyebrow number="01">WHAT I DO</SectionEyebrow>
                            <h2>
                                Different layers.
                                <br />
                                <span>One connected vision.</span>
                            </h2>
                        </div>
                        <p>
                            My work sits at the intersection of software engineering,
                            connected devices, and the systems that help them communicate.
                        </p>
                    </div>

                    <div className="home-services">
                        {services.map((service) => (
                            <article className="home-service" key={service.number}>
                                <div className="home-service__top">
                                    <span className="home-service__number">
                                        {service.number} / 03
                                    </span>
                                    <span className="home-service__icon">{service.icon}</span>
                                </div>

                                <h3>{service.title}</h3>
                                <p>{service.description}</p>

                                <div className="home-service__tags">
                                    {service.tags.map((tag) => (
                                        <span key={tag}>{tag}</span>
                                    ))}
                                </div>

                                <Link
                                    href="/skills"
                                    className="home-service__link"
                                    aria-label={`Explore skills related to ${service.title}`}
                                >
                                    Explore capabilities <ArrowIcon diagonal />
                                </Link>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Projects */}
            <section className="home-section home-projects" id="selected-work">
                <div className="home-container">
                    <div className="home-section__heading">
                        <div>
                            <SectionEyebrow number="02">SELECTED WORK</SectionEyebrow>
                            <h2>
                                Ideas made
                                <br />
                                <span>tangible.</span>
                            </h2>
                        </div>

                        <Link href="/works" className="home-inline-link">
                            View all projects <ArrowIcon />
                        </Link>
                    </div>

                    <div className="home-projects__grid">
                        {projects.map((project) => (
                            <article className="home-project" key={project.number}>
                                <Link
                                    href={project.href}
                                    className={`home-project__visual home-project__visual--${project.visual}`}
                                    aria-label={`View ${project.title}`}
                                >
                                    <div className="home-project__visual-top">
                                        <span>PROJECT / {project.number}</span>
                                        <span className="home-project__visual-arrow">
                                            <ArrowIcon diagonal />
                                        </span>
                                    </div>

                                    {project.visual === "proposal" && (
                                        <div className="proposal-mockup" aria-hidden="true">
                                            <div className="proposal-mockup__sidebar">
                                                <span className="proposal-mockup__brand">P.</span>
                                                <i />
                                                <i />
                                                <i />
                                                <i />
                                            </div>
                                            <div className="proposal-mockup__main">
                                                <div className="proposal-mockup__heading">
                                                    <span />
                                                    <span />
                                                </div>
                                                <div className="proposal-mockup__hero">
                                                    <span>PROPOSAL WORKSPACE</span>
                                                    <i />
                                                    <i />
                                                </div>
                                                <div className="proposal-mockup__cards">
                                                    <i />
                                                    <i />
                                                    <i />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {project.visual === "tracking" && (
                                        <div className="tracking-mockup" aria-hidden="true">
                                            <div className="tracking-mockup__map">
                                                <span className="tracking-mockup__road tracking-mockup__road--one" />
                                                <span className="tracking-mockup__road tracking-mockup__road--two" />
                                                <span className="tracking-mockup__road tracking-mockup__road--three" />
                                                <i className="tracking-mockup__pin tracking-mockup__pin--one" />
                                                <i className="tracking-mockup__pin tracking-mockup__pin--two" />
                                                <i className="tracking-mockup__pin tracking-mockup__pin--three" />
                                            </div>
                                            <div className="tracking-mockup__panel">
                                                <span>LIVE TRACKING</span>
                                                <strong>Device overview</strong>
                                                <i />
                                                <i />
                                                <i />
                                            </div>
                                        </div>
                                    )}

                                    {project.visual === "web" && (
                                        <div className="web-mockup" aria-hidden="true">
                                            <div className="web-mockup__browser">
                                                <div className="web-mockup__toolbar">
                                                    <i />
                                                    <i />
                                                    <i />
                                                    <span />
                                                </div>
                                                <div className="web-mockup__content">
                                                    <div className="web-mockup__headline">
                                                        <i />
                                                        <i />
                                                        <span />
                                                    </div>
                                                    <div className="web-mockup__image" />
                                                    <div className="web-mockup__lines">
                                                        <i />
                                                        <i />
                                                        <i />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </Link>

                                <div className="home-project__meta">
                                    <span>{project.category}</span>
                                    <span>{project.number}</span>
                                </div>

                                <h3>{project.title}</h3>
                                <p>{project.description}</p>

                                <div className="home-project__bottom">
                                    <div className="home-project__tags">
                                        {project.stack.map((tag) => (
                                            <span key={tag}>{tag}</span>
                                        ))}
                                    </div>
                                    <Link
                                        href={project.href}
                                        className="home-project__link"
                                        aria-label={`Explore ${project.title}`}
                                    >
                                        <ArrowIcon diagonal />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Background and experience */}
            <section className="home-section home-journey">
                <div className="home-container home-journey__grid">
                    <div className="home-journey__intro">
                        <SectionEyebrow number="03">THE BIGGER PICTURE</SectionEyebrow>
                        <h2>
                            A technical
                            <br />
                            background.
                            <br />
                            <span>A broader perspective.</span>
                        </h2>
                        <p>
                            My experience spans software development, network support, and
                            electronics troubleshooting. Combined with dedicated IoT
                            training, that background helps me understand not just an
                            application, but also the systems around it.
                        </p>
                        <Link href="/about" className="home-button home-button--outline">
                            Discover my story <ArrowIcon />
                        </Link>
                    </div>

                    <div className="home-journey__timeline">
                        <article className="home-timeline-item">
                            <span className="home-timeline-item__marker" />
                            <span className="home-timeline-item__period">2024 — 2026</span>
                            <h3>Full-Stack Web Developer</h3>
                            <p>
                                Web applications, APIs, business workflows, and digital
                                services in a UAE tax consultancy environment.
                            </p>
                            <span className="home-timeline-item__type">
                                SOFTWARE DEVELOPMENT
                            </span>
                        </article>

                        <article className="home-timeline-item">
                            <span className="home-timeline-item__marker" />
                            <span className="home-timeline-item__period">2022 — 2024</span>
                            <h3>Network Support Engineer</h3>
                            <p>
                                Connectivity troubleshooting, network services, device
                                configuration, and technical support.
                            </p>
                            <span className="home-timeline-item__type">
                                NETWORKS & SYSTEMS
                            </span>
                        </article>

                        <article className="home-timeline-item">
                            <span className="home-timeline-item__marker" />
                            <span className="home-timeline-item__period">2016 — 2020</span>
                            <h3>Electronics Technician</h3>
                            <p>
                                Practical electronics diagnostics, equipment troubleshooting,
                                and hardware-level problem solving.
                            </p>
                            <span className="home-timeline-item__type">
                                ELECTRONICS & DIAGNOSTICS
                            </span>
                        </article>

                        <div className="home-journey__training">
                            <span className="home-journey__training-icon">✳</span>
                            <div>
                                <span>TECHNICAL TRAINING</span>
                                <h3>Internet of Things Applications Development</h3>
                                <p>
                                    IoT platforms, connected devices, cloud concepts, and
                                    full-stack application development.
                                </p>
                            </div>
                        </div>

                        <Link href="/experience" className="home-inline-link">
                            Explore my experience <ArrowIcon />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Blog */}
            <section className="home-section home-insights">
                <div className="home-container home-insights__inner">
                    <div>
                        <SectionEyebrow number="04">NOTES FROM THE BUILD</SectionEyebrow>
                        <h2>
                            Learning, building,
                            <br />
                            <span>sharing what works.</span>
                        </h2>
                        <p>
                            A space for technical notes, development insights, and ideas
                            around software, connected systems, and practical engineering.
                        </p>
                    </div>

                    <Link href="/blog" className="home-insights__button">
                        Visit the blog <ArrowIcon diagonal />
                    </Link>

                    <div className="home-insights__decoration" aria-hidden="true">
                        <span>010</span>
                        <span>101</span>
                        <span>001</span>
                    </div>
                </div>
            </section>

            {/* Contact call to action */}
            <section className="home-contact">
                <div className="home-container home-contact__inner">
                    <div className="home-contact__eyebrow">
                        <span className="home-status__dot" />
                        HAVE A PROJECT IN MIND?
                    </div>

                    <h2>
                        Let&apos;s build
                        <br />
                        <span>something meaningful.</span>
                    </h2>

                    <p>
                        Interested in web development, IoT solutions, or connecting
                        software with real-world systems? Let&apos;s start a conversation.
                    </p>

                    <a
                        className="home-button home-button--gold"
                        href="mailto:YOUR_EMAIL@example.com"
                    >
                        Get in touch <ArrowIcon diagonal />
                    </a>
                </div>
            </section>

            {/* Premium footer */}
            <footer className="home-footer">
                <div className="home-container">
                    <div className="home-footer__main">
                        <div className="home-footer__brand-column">
                            <BrandMark />
                            <p>
                                Building useful software.
                                <br />
                                Connecting systems.
                                <br />
                                Turning ideas into reality.
                            </p>

                            <div className="home-footer__socials">
                                <a
                                    href="YOUR_LINKEDIN_URL"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="LinkedIn profile"
                                >
                                    in
                                </a>
                                <a
                                    href="YOUR_GITHUB_URL"
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="GitHub profile"
                                >
                                    gh
                                </a>
                                <a href="mailto:YOUR_EMAIL@example.com" aria-label="Email">
                                    @
                                </a>
                            </div>
                        </div>

                        <div className="home-footer__column">
                            <span className="home-footer__heading">EXPLORE</span>
                            {navigation.map((item) => (
                                <Link key={item.number} href={item.href}>
                                    {item.label}
                                </Link>
                            ))}
                        </div>

                        <div className="home-footer__column">
                            <span className="home-footer__heading">FOCUS AREAS</span>
                            <Link href="/skills">Full-Stack Development</Link>
                            <Link href="/skills">IoT Integration</Link>
                            <Link href="/skills">APIs & Backend Systems</Link>
                            <Link href="/skills">Networking & Linux</Link>
                        </div>

                        <div className="home-footer__contact">
                            <span className="home-footer__heading">HAVE AN IDEA?</span>
                            <h3>Let&apos;s make it work.</h3>
                            <a href="mailto:YOUR_EMAIL@example.com">
                                Start a conversation <ArrowIcon diagonal />
                            </a>
                            <span className="home-footer__availability">
                                OPEN TO INTERESTING PROJECTS & OPPORTUNITIES
                            </span>
                        </div>
                    </div>

                    <div className="home-footer__signature">
                        <span className="home-footer__signature-mark">K.</span>
                        <span>CODE IS A TOOL. IMPACT IS THE GOAL.</span>
                    </div>

                    <div className="home-footer__bottom">
                        <span>
                            © {new Date().getFullYear()} Khaled Ahmed. All rights reserved.
                        </span>
                        <span>DESIGNED WITH PURPOSE · BUILT WITH CODE</span>
                        <Link href="/" className="home-footer__back-top">
                            Back to top ↑
                        </Link>
                    </div>
                </div>
            </footer>
        </main>
    );
}
