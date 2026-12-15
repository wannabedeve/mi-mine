
import "./featured-proj.scss";

import Link from "next/link";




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


// function SectionEyebrow({
//     number,
//     children,
// }: {
//     number: string;
//     children: React.ReactNode;
// }) {
//     return (
//         <div className="home-eyebrow">
//             <span className="home-eyebrow__number">{number}</span>
//             <span className="home-eyebrow__line" />
//             <span>{children}</span>
//         </div>
//     );
// }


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


export default function FeaturedProj() {
    return (
        <div className="portfolio-home">

            <section className="home-section home-projects" id="selected-work">
                <div className="home-container">
                    {/* <div className="home-section__heading">
                        <div>
                            <SectionEyebrow number="02">SELECTED WORK</SectionEyebrow>
                            <h2>
                                Explore applications and technical projects demonstrating my work across software development
                                <span> - and connected systems.</span>
                            </h2>
                        </div>

                        <Link href="/works" className="home-inline-link">
                            View all projects <ArrowIcon />
                        </Link>
                    </div> */}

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


        </div>
    );
}









