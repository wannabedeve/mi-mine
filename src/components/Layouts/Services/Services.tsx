// 'use client';

// import Header from '../ui/Header/Header';
// import './services.scss'
// const headlines: string[] = [
//     'Explore our world',
//     'View all its beauty',
//     'Take lots of photos',
//     'Each one of them pretty',
// ];

// export default function Services() {
//     return (
//         <>
//             <Header
//                 textPage='About'
//                 textHead='I Build Software That Businesses Actually Use Daily'
//             />
//             {/* HERO SECTIONS */}
//             {headlines.map((headline, index) => (
//                 <>
//                     <section className="service-hero" key={index}>
//                         <div className="service-hero-inner" id={`section-${index}`}>
//                             <figure className='service-figure' />
//                             <h2 className="service-hero__title">{headline}</h2>
//                         </div>
//                     </section>

//                     {/* CONTENT SECTION */}
//                     <section className="service-content">
//                         <article className="service-content__inner">
//                             <h1 className="service-content__title">Some Happy Little Text</h1>
//                             <h3 className="service-content__author">By Bob Ross</h3>

//                             <p>
//                                 A thin paint will stick to a thick paint. The shadows are just like
//                                 the highlights, but we're going in the opposite direction. When you
//                                 do it your way you can go anywhere you choose.
//                             </p>

//                             <p>
//                                 You have to make almighty decisions when you're the creator. When
//                                 you buy that first tube of paint it gives you an artist license.
//                                 There we go. The little tiny Tim easels will let you down. Let's just
//                                 drop a little Evergreen right here.
//                             </p>

//                             <p>
//                                 Trees grow in all kinds of ways. They're not all perfectly straight.
//                                 Not every limb is perfect. I really believe that if you practice
//                                 enough you could paint the 'Mona Lisa' with a two-inch brush. Just
//                                 pretend you are a whisper floating across a mountain. This is your
//                                 world, whatever makes you happy you can put in it. Go crazy.
//                             </p>

//                             <p>
//                                 The first step to doing anything is to believe you can do it. See it
//                                 finished in your mind before you ever start. We'll play with clouds
//                                 today. Every single thing in the world has its own personality - and
//                                 it is up to you to make friends with the little rascals. Don't kill
//                                 all your dark areas - you need them to show the light. We don't want
//                                 to set these clouds on fire. Every day I learn.
//                             </p>

//                             <blockquote className='service-blockquote'>
//                                 When you do it your way you can go anywhere you choose.
//                             </blockquote>

//                             <p>
//                                 Let's get wild today. Once you learn the technique, ohhh! Turn you
//                                 loose on the world; you become a tiger. This is probably the
//                                 greatest thing to happen in my life - to be able to share this with
//                                 you.
//                             </p>

//                             <p>
//                                 I'm a water fanatic. I love water. This is gonna be a happy little
//                                 seascape. Put light against light - you have nothing. Put dark
//                                 against dark - you have nothing. It's the contrast of light and
//                                 dark that each give the other one meaning. Let's put a touch more of
//                                 the magic here. I'm going to mix up a little color. We’ll use Van
//                                 Dyke Brown, Permanent Red, and a little bit of Prussian Blue.
//                             </p>

//                             <p>
//                                 And that's when it becomes fun - you don't have to spend your time
//                                 thinking about what's happening - you just let it happen. Let all
//                                 these things just sort of happen. Don't fight it, use what happens.
//                                 Let's put some happy little bushes on the other side now.
//                             </p>

//                             <blockquote className='service-blockquote'>Don't fight it, use what happens.</blockquote>

//                             <p>
//                                 If we're going to have animals around we all have to be concerned
//                                 about them and take care of them. I'll go over the colors one more
//                                 time that we use: Titanium white, Thalo green, Prussian blue, Van
//                                 Dyke brown, Alizarin crimson, Sap green, Cad yellow, and Permanent
//                                 red. Anytime you learn something your time and energy are not
//                                 wasted. This is your world. We want to use a lot pressure while
//                                 using no pressure at all. Just let go - and fall like a little
//                                 waterfall.
//                             </p>

//                             <p>
//                                 Let's build some happy little clouds up here. Everyone is going to
//                                 see things differently - and that's the way it should be. Let's do
//                                 that again. A tree needs to be your friend if you're going to paint
//                                 him. That's why I paint - because I can create the kind of world I
//                                 want - and I can make this world as happy as I want it.
//                             </p>
//                         </article>
//                     </section>

//                 </>
//             ))}


//         </>
//     );
// }


// import { Fragment } from 'react';
// import Header from '../ui/Header/Header';
// import './services.scss';
// import Marker from '../Marker/Marker';

// const headlines: string[] = [
//     'Explore our world',
//     'View all its beauty',
//     'Take lots of photos',
//     'Each one of them pretty',
// ];

// export default function Services() {
//     return (
//         <>
//             {/* <Header
//                 textPage="About"
//                 textHead="A Software-Oriented Approach to IoT Integration and Web Development"

//             /> */}


//             {/* HERO SECTION */}
//             <section
//                 className={'service-hero service-hero--1'}
//             >
//                 <div className="service-hero-inner">
//                     <figure
//                         className="service-figure"
//                         aria-hidden="true"
//                     />

//                     <h2 className="service-hero__title">
//                         About Me
//                     </h2>
//                 </div>
//             </section>

//             {/* CONTENT SECTION */}
//             <section className="service-content">
//                 <article className="service-content__inner">
//                     <h1 className="service-content__title">
//                         A software developer with a systems-oriented background.
//                     </h1>

//                     <h3 className="service-content__author">
//                         Khaled Al-Kharashi
//                     </h3>

//                     {/* Keep your existing paragraphs and blockquotes here */}
//                     <p>
//                         I'm Khaled AlKharashi, a software developer with a professional background in full-stack web development and telecommunications network support, complemented by experience in electronics troubleshooting and hands-on IoT application development training.
//                     </p>

//                     <p>
//                         My work and learning interests sit at the intersection of software, data, devices, and networks. I enjoy understanding how applications work beyond the user interface—from backend logic and data persistence to APIs, connectivity, and system behavior.
//                     </p>
//                     <blockquote className="service-blockquote">
//                         completed intensive training through Egypt's Information Technology Institute (ITI) in Internet of Things Applications Development, covering web technologies, IoT platforms, messaging, telemetry, and cloud-related data services.
//                     </blockquote>



//                 </article>
//             </section>
//             {/* HERO SECTION */}
//             <section
//                 className={'service-hero service-hero--1'}
//             >
//                 <div className="service-hero-inner">
//                     <figure
//                         className="service-figure"
//                         aria-hidden="true"
//                     />

//                     <h2 className="service-hero__title">
//                         What I Work On
//                     </h2>
//                 </div>
//             </section>

//             {/* CONTENT SECTION */}
//             <section className="service-content">
//                 <article className="service-content__inner">
//                     <h1 className="service-content__title">
//                         What I Work On
//                     </h1>

//                     <h3 className="service-content__author">
//                         Khaled Al-Kharashi
//                     </h3>

//                     {/* Keep your existing paragraphs and blockquotes here */}
//                     <blockquote className="service-blockquote">
//                         Full-Stack Development
//                     </blockquote>
//                     <p>
//                         Building web interfaces, backend services, APIs, database-driven applications, and content management solutions.
//                     </p>
//                     <blockquote className="service-blockquote">
//                         IoT & Systems Integration
//                     </blockquote>
//                     <p>
//                         Exploring device-to-platform communication, MQTT-based messaging, telemetry, dashboards, and connected applications.
//                     </p>
//                     <blockquote className="service-blockquote">
//                         Networking & Technical Troubleshooting
//                     </blockquote>
//                     <p>
//                         Applying my background in network support, connectivity troubleshooting, and electronics repair to understand problems across hardware and software boundaries.
//                     </p>

//                 </article>
//             </section>
//             {/* HERO SECTION */}
//             <section
//                 className={'service-hero service-hero--1'}
//             >
//                 <div className="service-hero-inner">
//                     <figure
//                         className="service-figure"
//                         aria-hidden="true"
//                     />

//                     <h2 className="service-hero__title">
//                         My Professional Approach
//                     </h2>
//                 </div>
//             </section>

//             {/* CONTENT SECTION */}
//             <section className="service-content">
//                 <article className="service-content__inner">
//                     <h1 className="service-content__title">
//                         My Professional Approach
//                     </h1>

//                     <h3 className="service-content__author">
//                         Khaled Al-Kharashi
//                     </h3>

//                     {/* Keep your existing paragraphs and blockquotes here */}
//                     <p>
//                         I value practical problem-solving, maintainable code, clear technical documentation, and continuous learning. I aim to build solutions that are understandable, useful, and aligned with real requirements.
//                     </p>



//                 </article>
//                 <br />
//                 <br />
//                 <br />
//                 <br />
//                 <br />
//                 <Line />
//                 <br />
//                 <br />
//                 <br />
//                 <br />
//                 <br />
//                 <article className="service-content__inner">
//                     <h1 className="service-content__title">
//                         Current Direction
//                     </h1>

//                     <br />

//                     {/* Keep your existing paragraphs and blockquotes here */}
//                     <p>
//                         My goal is to continue developing as a software engineer while growing toward IoT engineering and systems integration, combining application development with networking and connected technologies.
//                     </p>


//                 </article>
//             </section>



//         </>
//     );
// }

'use client';
import Line from '@/components/ui/Line/Line';
import './services.scss';

const journey = [
    {
        period: "2016–2020",
        category: "PROFESSIONAL EXPERIENCE",
        title: "Electronics & Hardware Troubleshooting",
        description:
            "My early experience as an Electronics Technician developed my approach to systematic diagnosis, fault isolation, electronic components, circuit troubleshooting, and diagnostic instruments.",
    },
    {
        period: "2022–2024",
        category: "PROFESSIONAL EXPERIENCE",
        title: "Telecommunications & Network Support",
        description:
            "Working in telecommunications support strengthened my understanding of network connectivity, router configuration, TCP/IP, DHCP, VLANs, NAT, PPPoE, incident handling, and service-level requirements.",
    },
    {
        period: "2024–2026",
        category: "PROFESSIONAL EXPERIENCE",
        title: "Full-Stack Web Development",
        description:
            "My role in a UAE tax consultancy environment focused on web application development, frontend interfaces, backend services, APIs, database integration, and digital business workflows.",
    },
    {
        period: "ITI TRAINING",
        category: "TECHNICAL TRAINING & PROJECT WORK",
        title: "IoT Applications Development",
        description:
            "Through ITI's Internet of Things Applications Development training, I explored connected systems, device communication, IoT platforms, telemetry, and the integration of software with hardware and network infrastructure.",
    },
];

const focusAreas = [
    {
        number: "01",
        title: "Full-Stack Web Development",
        description:
            "Developing responsive web interfaces, backend services, REST APIs, and database-driven applications using modern JavaScript and TypeScript technologies.",
    },
    {
        number: "02",
        title: "IoT Applications & Systems Integration",
        description:
            "Exploring connected-device applications, MQTT/HTTP communication, telemetry, device monitoring, and software integration with IoT platforms.",
    },
    {
        number: "03",
        title: "Networking & Infrastructure",
        description:
            "Applying networking, Linux, telecommunications, and troubleshooting knowledge to investigate connectivity issues and understand integrated systems.",
    },
];

const principles = [
    {
        number: "01",
        title: "Understand the Problem First",
        description:
            "Clarify requirements, system behavior, and the underlying technical problem before selecting an implementation.",
    },
    {
        number: "02",
        title: "Connect the Layers",
        description:
            "Understand how interfaces, backend services, databases, APIs, and network communication work together.",
    },
    {
        number: "03",
        title: "Troubleshoot Methodically",
        description:
            "Use structured investigation, testing, and verification to identify faults and evaluate solutions.",
    },
    {
        number: "04",
        title: "Build for Maintainability",
        description:
            "Prioritize readable code, reusable components, clear application structure, and practical documentation.",
    },
];

const interests = [
    "Full-Stack Web Application Development",
    "Backend Engineering & REST API Integration",
    "IoT Applications & Connected Systems",
    "MQTT/HTTP Communication & Device Telemetry",
    "Linux, Networking & Technical Troubleshooting",
    "Software Integration & Application Support",
];

function SectionHero({ title }: { title: string }) {
    return (
        <section className="service-hero service-hero--1">
            <div className="service-hero-inner">
                <figure
                    className="service-figure"
                    aria-hidden="true"
                />
                <h2 className="service-hero__title">{title}</h2>
            </div>
        </section>
    );
}

function ArrowList({
    items,
}: {
    items: string[];
}) {
    return (
        <ul className="mt-6 space-y-4">
            {items.map((item) => (
                <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-7 text-neutral-600 dark:text-neutral-300 sm:text-base"
                >
                    <span
                        aria-hidden="true"
                        className="inline-block h-[1.2rem] w-[1.2rem] shrink-0 bg-[#9A783B] dark:bg-[#D4AF69] [clip-path:polygon(0%_10%,100%_70%,40%_100%,50%_70%)]"
                    />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}

export default function Services() {
    return (
        <main className="about-page">
            {/* HERO 01 — INTRODUCTION */}
            <SectionHero title="About Me" />

            {/* CONTENT 01 — INTRODUCTION */}
            <section
                id="about"
                className="service-content about-content"
                aria-labelledby="about-title"
            >
                <article className="service-content__inner">
                    <p className="about-eyebrow">
                        SOFTWARE · NETWORKS · CONNECTED SYSTEMS
                    </p>

                    <h1
                        id="about-title"
                        className="service-content__title"
                    >
                        A software developer with a{" "}
                        <span className="about-highlight">
                            systems-oriented
                        </span>{" "}
                        background.
                    </h1>

                    <h3 className="service-content__author">
                        Khaled Al-Kharashi
                    </h3>

                    <div className="about-prose">
                        <p>
                            I'm Khaled AlKharashi, a software developer with
                            professional experience in full-stack web
                            development and telecommunications network
                            support, complemented by experience in electronics
                            troubleshooting and hands-on IoT application
                            development training.
                        </p>

                        <p>
                            My work and learning interests sit at the
                            intersection of software, data, devices, and
                            networks. I enjoy understanding how applications
                            work beyond the user interface—from backend logic
                            and data persistence to APIs, connectivity, and
                            system behavior.
                        </p>
                    </div>

                    <blockquote className="service-blockquote">
                        I approach software as part of a wider system,
                        considering how applications, data, connectivity, and
                        devices interact to solve practical technical
                        problems.
                    </blockquote>

                    <blockquote className="service-blockquote">
                        completed intensive training through Egypt's Information Technology Institute (ITI)
                        in Internet of Things Applications Development, covering web technologies, IoT platforms,
                        messaging, telemetry, and cloud-related data services.
                    </blockquote>


                </article>
            </section>

            {/* HERO 02 — TECHNICAL JOURNEY */}
            <SectionHero title="My Technical Journey" />

            {/* CONTENT 02 — EXPERIENCE TIMELINE */}
            <section
                id="experience"
                className="service-content about-content"
                aria-labelledby="journey-title"
            >
                <article className="service-content__inner">
                    <p className="about-eyebrow">
                        EXPERIENCE & TECHNICAL DEVELOPMENT
                    </p>

                    <h2
                        id="journey-title"
                        className="service-content__title"
                    >
                        From hardware to software.
                    </h2>

                    <p className="about-intro">
                        Each stage of my technical journey has added a
                        different perspective to how I understand, develop,
                        and troubleshoot systems.
                    </p>

                    <div className="about-timeline">
                        {journey.map((item) => (
                            <article
                                key={item.title}
                                className="about-timeline__item"
                            >
                                <span
                                    className="about-timeline__marker"
                                    aria-hidden="true"
                                />

                                <p className="about-timeline__period">
                                    {item.period}
                                </p>

                                <p className="about-timeline__category">
                                    {item.category}
                                </p>

                                <h3 className="about-subtitle">
                                    {item.title}
                                </h3>

                                <p className="about-description">
                                    {item.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </article>
            </section>

            {/* HERO 03 — TECHNICAL FOCUS */}
            <SectionHero title="What I Work On" />

            {/* CONTENT 03 — FOCUS AREAS */}
            <section
                id="skills"
                className="service-content about-content"
                aria-labelledby="focus-title"
            >
                <article className="service-content__inner">
                    <p className="about-eyebrow">
                        CORE TECHNICAL FOCUS
                    </p>

                    <h2
                        id="focus-title"
                        className="service-content__title"
                    >
                        Software, connectivity, and integration.
                    </h2>

                    <p className="about-intro">
                        My main areas of focus combine application
                        development with practical knowledge of networking
                        and connected systems.
                    </p>

                    <div className="about-focus-list">
                        {focusAreas.map((item) => (
                            <article
                                key={item.number}
                                className="about-focus-item"
                            >
                                <span
                                    className="about-focus-item__number"
                                    aria-hidden="true"
                                >
                                    {item.number}
                                </span>

                                <div className="min-w-0">
                                    <h3 className="about-subtitle">
                                        {item.title}
                                    </h3>

                                    <p className="about-description">
                                        {item.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="about-interests">
                        <h3 className="about-subtitle">
                            Areas of Interest
                        </h3>

                        <ArrowList items={interests} />
                    </div>
                </article>
            </section>

            {/* HERO 04 — PROFESSIONAL APPROACH */}
            <SectionHero title="My Professional Approach" />

            {/* CONTENT 04 — PRINCIPLES & OBJECTIVE */}
            <section
                id="approach"
                className="service-content about-content"
                aria-labelledby="approach-title"
            >
                <article className="service-content__inner">
                    <p className="about-eyebrow">
                        ENGINEERING PRINCIPLES
                    </p>

                    <h2
                        id="approach-title"
                        className="service-content__title"
                    >
                        How I approach technical problems.
                    </h2>

                    <div className="about-principles">
                        {principles.map((item) => (
                            <article
                                key={item.number}
                                className="about-principle"
                            >
                                <span className="about-principle__number">
                                    {item.number}
                                </span>

                                <div>
                                    <h3 className="about-subtitle">
                                        {item.title}
                                    </h3>

                                    <p className="about-description">
                                        {item.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="about-divider">
                        <Line />
                    </div>

                    <div
                        id="direction"
                        className="about-objective"
                    >
                        <p className="about-eyebrow">
                            CURRENT DIRECTION
                        </p>

                        <h2 className="service-content__title">
                            Building toward connected solutions.
                        </h2>

                        <div className="about-prose">
                            <p>
                                I'm seeking opportunities where I can apply
                                my software development experience, build on
                                my networking and electronics background, and
                                continue developing practical expertise in
                                IoT applications and systems integration.
                            </p>

                            <p>
                                I'm particularly interested in roles that
                                combine application development, backend
                                services, device connectivity, data handling,
                                and technical problem-solving.
                            </p>
                        </div>

                        <nav
                            aria-label="About page actions"
                            className="about-actions"
                        >
                            <a
                                href="#skills"
                                className="about-button about-button--primary"
                            >
                                Explore My Skills
                                <span aria-hidden="true">↗</span>
                            </a>

                            <a
                                href="/cv.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="about-button about-button--secondary"
                            >
                                View My CV
                                <span aria-hidden="true">↗</span>
                            </a>

                            <a
                                href="#contact"
                                className="about-button about-button--text"
                            >
                                Contact Me
                                <span aria-hidden="true">→</span>
                            </a>
                        </nav>
                    </div>
                </article>
            </section>
        </main>
    );
}

// {/* HERO SECTION */}
// <section
//     className={'service-hero service-hero--1'}
// >
//     <div className="service-hero-inner">
//         <figure
//             className="service-figure"
//             aria-hidden="true"
//         />

//         <h2 className="service-hero__title">
//             Current Direction
//         </h2>
//     </div>
// </section>

// {/* CONTENT SECTION */}
// <section className="service-content">
//     <article className="service-content__inner">
//         <h1 className="service-content__title">
//             Current Direction
//         </h1>

//         <h3 className="service-content__author">
//             Khaled Al-Kharashi
//         </h3>

//         {/* Keep your existing paragraphs and blockquotes here */}
//         <p>
//             My goal is to continue developing as a software engineer while growing toward IoT engineering and systems integration, combining application development with networking and connected technologies.
//         </p>


//     </article>
// </section>