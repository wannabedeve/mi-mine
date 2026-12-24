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

// 'use client';
// import Line from '@/components/ui/Line/Line';
// import './services.scss';

// const journey = [
//     {
//         period: "2016–2020",
//         category: "PROFESSIONAL EXPERIENCE",
//         title: "Electronics & Hardware Troubleshooting",
//         description:
//             "My early experience as an Electronics Technician developed my approach to systematic diagnosis, fault isolation, electronic components, circuit troubleshooting, and diagnostic instruments.",
//     },
//     {
//         period: "2022–2024",
//         category: "PROFESSIONAL EXPERIENCE",
//         title: "Telecommunications & Network Support",
//         description:
//             "Working in telecommunications support strengthened my understanding of network connectivity, router configuration, TCP/IP, DHCP, VLANs, NAT, PPPoE, incident handling, and service-level requirements.",
//     },
//     {
//         period: "2024–2026",
//         category: "PROFESSIONAL EXPERIENCE",
//         title: "Full-Stack Web Development",
//         description:
//             "My role in a UAE tax consultancy environment focused on web application development, frontend interfaces, backend services, APIs, database integration, and digital business workflows.",
//     },
//     {
//         period: "ITI TRAINING",
//         category: "TECHNICAL TRAINING & PROJECT WORK",
//         title: "IoT Applications Development",
//         description:
//             "Through ITI's Internet of Things Applications Development training, I explored connected systems, device communication, IoT platforms, telemetry, and the integration of software with hardware and network infrastructure.",
//     },
// ];

// const focusAreas = [
//     {
//         number: "01",
//         title: "Full-Stack Web Development",
//         description:
//             "Developing responsive web interfaces, backend services, REST APIs, and database-driven applications using modern JavaScript and TypeScript technologies.",
//     },
//     {
//         number: "02",
//         title: "IoT Applications & Systems Integration",
//         description:
//             "Exploring connected-device applications, MQTT/HTTP communication, telemetry, device monitoring, and software integration with IoT platforms.",
//     },
//     {
//         number: "03",
//         title: "Networking & Infrastructure",
//         description:
//             "Applying networking, Linux, telecommunications, and troubleshooting knowledge to investigate connectivity issues and understand integrated systems.",
//     },
// ];

// const principles = [
//     {
//         number: "01",
//         title: "Understand the Problem First",
//         description:
//             "Clarify requirements, system behavior, and the underlying technical problem before selecting an implementation.",
//     },
//     {
//         number: "02",
//         title: "Connect the Layers",
//         description:
//             "Understand how interfaces, backend services, databases, APIs, and network communication work together.",
//     },
//     {
//         number: "03",
//         title: "Troubleshoot Methodically",
//         description:
//             "Use structured investigation, testing, and verification to identify faults and evaluate solutions.",
//     },
//     {
//         number: "04",
//         title: "Build for Maintainability",
//         description:
//             "Prioritize readable code, reusable components, clear application structure, and practical documentation.",
//     },
// ];

// const interests = [
//     "Full-Stack Web Application Development",
//     "Backend Engineering & REST API Integration",
//     "IoT Applications & Connected Systems",
//     "MQTT/HTTP Communication & Device Telemetry",
//     "Linux, Networking & Technical Troubleshooting",
//     "Software Integration & Application Support",
// ];

// function SectionHero({ title }: { title: string }) {
//     return (
//         <section className="service-hero service-hero--1">
//             <div className="service-hero-inner">
//                 <figure
//                     className="service-figure"
//                     aria-hidden="true"
//                 />
//                 <h2 className="service-hero__title">{title}</h2>
//             </div>
//         </section>
//     );
// }

// function ArrowList({
//     items,
// }: {
//     items: string[];
// }) {
//     return (
//         <ul className="mt-6 space-y-4">
//             {items.map((item) => (
//                 <li
//                     key={item}
//                     className="flex items-start gap-3 text-sm leading-7 text-neutral-600 dark:text-neutral-300 sm:text-base"
//                 >
//                     <span
//                         aria-hidden="true"
//                         className="inline-block h-[1.2rem] w-[1.2rem] shrink-0 bg-[#9A783B] dark:bg-[#D4AF69] [clip-path:polygon(0%_10%,100%_70%,40%_100%,50%_70%)]"
//                     />
//                     <span>{item}</span>
//                 </li>
//             ))}
//         </ul>
//     );
// }

// export default function Services() {
//     return (
//         <main className="about-page">
//             {/* HERO 01 — INTRODUCTION */}
//             <SectionHero title="About Me" />

//             {/* CONTENT 01 — INTRODUCTION */}
//             <section
//                 id="about"
//                 className="service-content about-content"
//                 aria-labelledby="about-title"
//             >
//                 <article className="service-content__inner">
//                     <p className="about-eyebrow">
//                         SOFTWARE · NETWORKS · CONNECTED SYSTEMS
//                     </p>

//                     <h1
//                         id="about-title"
//                         className="service-content__title"
//                     >
//                         A software developer with a{" "}
//                         <span className="about-highlight">
//                             systems-oriented
//                         </span>{" "}
//                         background.
//                     </h1>

//                     <h3 className="service-content__author">
//                         Khaled Al-Kharashi
//                     </h3>

//                     <div className="about-prose">
//                         <p>
//                             I'm Khaled AlKharashi, a software developer with professional experience in full-stack web development and telecommunications network support, complemented by an earlier background in electronics troubleshooting and technical training in IoT Applications Development.
//                         </p>

//                         <p>
//                             I build web applications, backend services, APIs, and database-driven workflows. My networking and electronics background also helps me understand the connectivity and hardware considerations behind connected systems.
//                         </p>
//                     </div>

//                     <blockquote className="service-blockquote">
//                         My current focus is on full-stack and backend development, IoT applications, and systems integration-combining practical software engineering with a broader understanding of how devices, data, and networks interact.
//                     </blockquote>

//                     <blockquote className="service-blockquote">
//                         completed intensive training through Egypt's Information Technology Institute (ITI)
//                         in Internet of Things Applications Development, covering web technologies, IoT platforms,
//                         messaging, telemetry, and cloud-related data services.
//                     </blockquote>


//                 </article>
//             </section>

//             {/* HERO 02 — TECHNICAL JOURNEY */}
//             <SectionHero title="My Technical Journey" />

//             {/* CONTENT 02 — EXPERIENCE TIMELINE */}
//             <section
//                 id="experience"
//                 className="service-content about-content"
//                 aria-labelledby="journey-title"
//             >
//                 <article className="service-content__inner">
//                     <p className="about-eyebrow">
//                         EXPERIENCE & TECHNICAL DEVELOPMENT
//                     </p>

//                     <h2
//                         id="journey-title"
//                         className="service-content__title"
//                     >
//                         From hardware to software.
//                     </h2>

//                     <p className="about-intro">
//                         Each stage of my technical journey has added a
//                         different perspective to how I understand, develop,
//                         and troubleshoot systems.
//                     </p>

//                     <div className="about-timeline">
//                         {journey.map((item) => (
//                             <article
//                                 key={item.title}
//                                 className="about-timeline__item"
//                             >
//                                 <span
//                                     className="about-timeline__marker"
//                                     aria-hidden="true"
//                                 />

//                                 <p className="about-timeline__period">
//                                     {item.period}
//                                 </p>

//                                 <p className="about-timeline__category">
//                                     {item.category}
//                                 </p>

//                                 <h3 className="about-subtitle">
//                                     {item.title}
//                                 </h3>

//                                 <p className="about-description">
//                                     {item.description}
//                                 </p>
//                             </article>
//                         ))}
//                     </div>
//                 </article>
//             </section>

//             {/* HERO 03 — TECHNICAL FOCUS */}
//             <SectionHero title="What I Work On" />

//             {/* CONTENT 03 — FOCUS AREAS */}
//             <section
//                 id="skills"
//                 className="service-content about-content"
//                 aria-labelledby="focus-title"
//             >
//                 <article className="service-content__inner">
//                     <p className="about-eyebrow">
//                         CORE TECHNICAL FOCUS
//                     </p>

//                     <h2
//                         id="focus-title"
//                         className="service-content__title"
//                     >
//                         Software, connectivity, and integration.
//                     </h2>

//                     <p className="about-intro">
//                         My main areas of focus combine application
//                         development with practical knowledge of networking
//                         and connected systems.
//                     </p>

//                     <div className="about-focus-list">
//                         {focusAreas.map((item) => (
//                             <article
//                                 key={item.number}
//                                 className="about-focus-item"
//                             >
//                                 <span
//                                     className="about-focus-item__number"
//                                     aria-hidden="true"
//                                 >
//                                     {item.number}
//                                 </span>

//                                 <div className="min-w-0">
//                                     <h3 className="about-subtitle">
//                                         {item.title}
//                                     </h3>

//                                     <p className="about-description">
//                                         {item.description}
//                                     </p>
//                                 </div>
//                             </article>
//                         ))}
//                     </div>

//                     <div className="about-interests">
//                         <h3 className="about-subtitle">
//                             Areas of Interest
//                         </h3>

//                         <ArrowList items={interests} />
//                     </div>
//                 </article>
//             </section>

//             {/* HERO 04 — PROFESSIONAL APPROACH */}
//             <SectionHero title="My Professional Approach" />

//             {/* CONTENT 04 — PRINCIPLES & OBJECTIVE */}
//             <section
//                 id="approach"
//                 className="service-content about-content"
//                 aria-labelledby="approach-title"
//             >
//                 <article className="service-content__inner">
//                     <p className="about-eyebrow">
//                         ENGINEERING PRINCIPLES
//                     </p>

//                     <h2
//                         id="approach-title"
//                         className="service-content__title"
//                     >
//                         How I approach technical problems.
//                     </h2>

//                     <div className="about-principles">
//                         {principles.map((item) => (
//                             <article
//                                 key={item.number}
//                                 className="about-principle"
//                             >
//                                 <span className="about-principle__number">
//                                     {item.number}
//                                 </span>

//                                 <div>
//                                     <h3 className="about-subtitle">
//                                         {item.title}
//                                     </h3>

//                                     <p className="about-description">
//                                         {item.description}
//                                     </p>
//                                 </div>
//                             </article>
//                         ))}
//                     </div>

//                     <div className="about-divider">
//                         <Line />
//                     </div>

//                     <div
//                         id="direction"
//                         className="about-objective"
//                     >
//                         <p className="about-eyebrow">
//                             CURRENT DIRECTION
//                         </p>

//                         <h2 className="service-content__title">
//                             Building toward connected solutions.
//                         </h2>

//                         <div className="about-prose">
//                             <p>
//                                 I'm seeking opportunities where I can apply
//                                 my software development experience, build on
//                                 my networking and electronics background, and
//                                 continue developing practical expertise in
//                                 IoT applications and systems integration.
//                             </p>

//                             <p>
//                                 I'm particularly interested in roles that
//                                 combine application development, backend
//                                 services, device connectivity, data handling,
//                                 and technical problem-solving.
//                             </p>
//                         </div>

//                         <nav
//                             aria-label="About page actions"
//                             className="about-actions"
//                         >
//                             <a
//                                 href="#skills"
//                                 className="about-button about-button--primary"
//                             >
//                                 Explore My Skills
//                                 <span aria-hidden="true">↗</span>
//                             </a>

//                             <a
//                                 href="/cv.pdf"
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 className="about-button about-button--secondary"
//                             >
//                                 View My CV
//                                 <span aria-hidden="true">↗</span>
//                             </a>

//                             <a
//                                 href="#contact"
//                                 className="about-button about-button--text"
//                             >
//                                 Contact Me
//                                 <span aria-hidden="true">→</span>
//                             </a>
//                         </nav>
//                     </div>
//                 </article>
//             </section>
//         </main>
//     );
// }

// 'use client';

// import Line from '@/components/ui/Line/Line';
// import './services.scss';

// const journey = [
//     {
//         period: 'Before · 2016',
//         category: 'INDEPENDENT DEVELOPMENT',
//         title: 'Web Development & Freelance Projects',
//         description:
//             'My software development journey began with responsive web design and Python/Django backend development. I worked on paid projects for individual clients and continued developing my skills through independent practice, later exploring JavaScript, React.js, and Node.js. This work took place mainly between other jobs; exact dates and individual project details are not currently documented.',
//     },
//     {
//         period: '2016 - 2020',
//         category: 'PROFESSIONAL EMPLOYMENT',
//         title: 'Electronics Technician',
//         description:
//             'At Al-Araby Group Authorized Centers, I developed practical experience in electronics troubleshooting, fault isolation, component and circuit diagnosis, and the use of diagnostic instruments. I later operated a separate independent electronics shop; this was distinct from my authorized-service-center employment.',
//     },
//     {
//         period: '2022 - 2024',
//         category: 'PROFESSIONAL EMPLOYMENT',
//         title: 'Network Support Engineer',
//         description:
//             'At Xceed / Egypt Telecom (WE), I worked in telecommunications support, developing practical knowledge of network connectivity, router configuration, PPPoE, DHCP, VLANs, NAT, incident handling, and service-level requirements.',
//     },
//     {
//         period: '2024 - 2026',
//         category: 'PROFESSIONAL EMPLOYMENT',
//         title: 'Full-Stack Developer',
//         description:
//             'In an on-site UAE tax consultancy environment, I worked on web application development, frontend interfaces, backend functionality, APIs, database integration, and digital business workflows. This experience is the foundation of my current professional focus on full-stack and backend development.',
//     },
//     {
//         period: 'Training · 2021',
//         category: 'FORMAL TECHNICAL TRAINING',
//         title: 'IoT Applications Development - ITI',
//         description:
//             'Through training at Egypt’s Information Technology Institute (ITI), I studied IoT application development, web technologies, connected-system concepts, device communication, IoT platforms, telemetry, and cloud-related data services. This training complements my software development experience; it is not presented as professional IoT employment.',
//     },
// ];

// const focusAreas = [
//     {
//         number: '01',
//         title: 'Full-Stack Web Development',
//         description:
//             'Developing responsive web interfaces, backend functionality, REST APIs, and database-driven applications using JavaScript, TypeScript, React, and relevant Node.js technologies.',
//     },
//     {
//         number: '02',
//         title: 'Backend & Application Integration',
//         description:
//             'Working across backend services, APIs, databases, and application data workflows to support business requirements and maintainable software solutions.',
//     },
//     {
//         number: '03',
//         title: 'Technical Integration & IoT',
//         description:
//             'Applying supporting knowledge of networking, electronics troubleshooting, MQTT/HTTP communication, telemetry, and IoT application concepts to connected-system projects.',
//     },
// ];

// const principles = [
//     {
//         number: '01',
//         title: 'Understand the Problem First',
//         description:
//             'Clarify requirements, expected behavior, and constraints before selecting an implementation.',
//     },
//     {
//         number: '02',
//         title: 'Understand the Full Application',
//         description:
//             'Consider how frontend interfaces, backend services, APIs, databases, and external systems interact.',
//     },
//     {
//         number: '03',
//         title: 'Troubleshoot Methodically',
//         description:
//             'Investigate issues systematically, test potential solutions, and verify behavior rather than relying on assumptions.',
//     },
//     {
//         number: '04',
//         title: 'Build for Maintainability',
//         description:
//             'Favor readable code, reusable components, clear application structure, and practical documentation.',
//     },
// ];

// const interests = [
//     'Full-Stack Web Application Development',
//     'Backend Development with Node.js',
//     'REST APIs & Database Integration',
//     'React & TypeScript Applications',
//     'Software Integration & Application Support',
//     'IoT Applications & Connected Systems',
// ];

// function SectionHero({ title }: { title: string }) {
//     return (
//         <section className="service-hero service-hero--1">
//             <div className="service-hero-inner">
//                 <figure className="service-figure" aria-hidden="true" />
//                 <h2 className="service-hero__title">{title}</h2>
//             </div>
//         </section>
//     );
// }

// function ArrowList({ items }: { items: string[] }) {
//     return (
//         <ul className="mt-6 space-y-4">
//             {items.map((item) => (
//                 <li
//                     key={item}
//                     className="flex items-start gap-3 text-sm leading-7 text-neutral-600 dark:text-neutral-300 sm:text-base"
//                 >
//                     <span
//                         aria-hidden="true"
//                         className="inline-block h-[1.2rem] w-[1.2rem] shrink-0 bg-[#9A783B] dark:bg-[#D4AF69] [clip-path:polygon(0%_10%,100%_70%,40%_100%,50%_70%)]"
//                     />
//                     <span>{item}</span>
//                 </li>
//             ))}
//         </ul>
//     );
// }

// export default function Services() {
//     return (
//         <main className="about-page">
//             {/* HERO 01 — INTRODUCTION */}
//             <SectionHero title="About Me" />

//             <section
//                 id="about"
//                 className="service-content about-content"
//                 aria-labelledby="about-title"
//             >
//                 <article className="service-content__inner">
//                     <p className="about-eyebrow">
//                         FULL-STACK DEVELOPMENT · BACKEND · INTEGRATION
//                     </p>

//                     <h1
//                         id="about-title"
//                         className="service-content__title"
//                     >
//                         I build web applications with a
//                         {' '}
//                         <span className="about-highlight">
//                             systems-oriented
//                         </span>
//                         {' '}
//                         approach.
//                     </h1>

//                     <h3 className="service-content__author">
//                         Khaled AlKharashi
//                     </h3>

//                     <div className="about-prose">
//                         <p>
//                             I’m a Full-Stack Developer with professional
//                             software development experience in a UAE tax
//                             consultancy environment. My primary focus is
//                             building web applications, backend functionality,
//                             APIs, and data-driven business solutions.
//                         </p>

//                         <p>
//                             My journey in software began before my electronics
//                             technician career, with responsive web design,
//                             Python/Django backend development, and paid
//                             projects for individual clients. I continued
//                             learning and exploring modern JavaScript
//                             technologies, including React.js and Node.js,
//                             while also gaining professional experience in
//                             electronics servicing and telecommunications
//                             network support.
//                         </p>

//                         <p>
//                             These experiences give me an additional
//                             perspective on technical troubleshooting,
//                             connectivity, and the interaction between
//                             software and physical systems. My main career
//                             direction, however, is full-stack and backend
//                             software development.
//                         </p>
//                     </div>

//                     <blockquote className="service-blockquote">
//                         My goal is to build and contribute in reliable, maintainable
//                         applications that solve practical business problems,
//                         with technical integration and IoT knowledge as
//                         complementary strengths.
//                     </blockquote>

//                     <blockquote className="service-blockquote">
//                         I also completed ITI training in Internet of Things
//                         Applications Development, extending my understanding
//                         of connected devices, communication protocols, IoT
//                         platforms, and data workflows.
//                     </blockquote>
//                 </article>
//             </section>

//             {/* HERO 02 — TECHNICAL JOURNEY */}
//             <SectionHero title="My Technical Journey" />

//             <section
//                 id="experience"
//                 className="service-content about-content"
//                 aria-labelledby="journey-title"
//             >
//                 <article className="service-content__inner">
//                     <p className="about-eyebrow">
//                         PROFESSIONAL EXPERIENCE & DEVELOPMENT
//                     </p>

//                     <h2
//                         id="journey-title"
//                         className="service-content__title"
//                     >
//                         A broader technical background.
//                     </h2>

//                     <p className="about-intro">
//                         My career includes independent web development,
//                         electronics servicing, telecommunications support,
//                         and professional full-stack development. Each has
//                         contributed to my practical approach to software
//                         engineering and technical problem-solving.
//                     </p>

//                     <div className="about-timeline">
//                         {journey.map((item) => (
//                             <article
//                                 key={item.title}
//                                 className="about-timeline__item"
//                             >
//                                 <span
//                                     className="about-timeline__marker"
//                                     aria-hidden="true"
//                                 />

//                                 <p className="about-timeline__period">
//                                     {item.period}
//                                 </p>

//                                 <p className="about-timeline__category">
//                                     {item.category}
//                                 </p>

//                                 <h3 className="about-subtitle">
//                                     {item.title}
//                                 </h3>

//                                 <p className="about-description">
//                                     {item.description}
//                                 </p>
//                             </article>
//                         ))}
//                     </div>
//                 </article>
//             </section>

//             {/* HERO 03 — TECHNICAL FOCUS */}
//             <SectionHero title="What I Work On" />

//             <section
//                 id="skills"
//                 className="service-content about-content"
//                 aria-labelledby="focus-title"
//             >
//                 <article className="service-content__inner">
//                     <p className="about-eyebrow">
//                         PRIMARY SPECIALIZATION & SUPPORTING SKILLS
//                     </p>

//                     <h2
//                         id="focus-title"
//                         className="service-content__title"
//                     >
//                         Software development first.
//                     </h2>

//                     <p className="about-intro">
//                         I prioritize web application and backend development,
//                         supported by practical experience with APIs,
//                         databases, networking, and technical troubleshooting.
//                     </p>

//                     <div className="about-focus-list">
//                         {focusAreas.map((item) => (
//                             <article
//                                 key={item.number}
//                                 className="about-focus-item"
//                             >
//                                 <span
//                                     className="about-focus-item__number"
//                                     aria-hidden="true"
//                                 >
//                                     {item.number}
//                                 </span>

//                                 <div className="min-w-0">
//                                     <h3 className="about-subtitle">
//                                         {item.title}
//                                     </h3>

//                                     <p className="about-description">
//                                         {item.description}
//                                     </p>
//                                 </div>
//                             </article>
//                         ))}
//                     </div>

//                     <div className="about-interests">
//                         <h3 className="about-subtitle">
//                             Areas of Professional Interest
//                         </h3>

//                         <ArrowList items={interests} />
//                     </div>
//                 </article>
//             </section>

//             {/* HERO 04 — PROFESSIONAL APPROACH */}
//             <SectionHero title="My Professional Approach" />

//             <section
//                 id="approach"
//                 className="service-content about-content"
//                 aria-labelledby="approach-title"
//             >
//                 <article className="service-content__inner">
//                     <p className="about-eyebrow">
//                         ENGINEERING PRINCIPLES
//                     </p>

//                     <h2
//                         id="approach-title"
//                         className="service-content__title"
//                     >
//                         How I approach technical problems.
//                     </h2>

//                     <div className="about-principles">
//                         {principles.map((item) => (
//                             <article
//                                 key={item.number}
//                                 className="about-principle"
//                             >
//                                 <span className="about-principle__number">
//                                     {item.number}
//                                 </span>

//                                 <div>
//                                     <h3 className="about-subtitle">
//                                         {item.title}
//                                     </h3>

//                                     <p className="about-description">
//                                         {item.description}
//                                     </p>
//                                 </div>
//                             </article>
//                         ))}
//                     </div>

//                     <div className="about-divider">
//                         <Line />
//                     </div>

//                     <div id="direction" className="about-objective">
//                         <p className="about-eyebrow">
//                             CURRENT CAREER DIRECTION
//                         </p>

//                         <h2 className="service-content__title">
//                             Growing through practical software engineering.
//                         </h2>

//                         <div className="about-prose">
//                             <p>
//                                 I’m seeking opportunities as a Full-Stack
//                                 Developer, Backend Developer, Node.js
//                                 Developer, or Software Engineer where I can
//                                 contribute to application development and
//                                 continue strengthening my engineering skills.
//                             </p>

//                             <p>
//                                 I’m also open to suitable software integration
//                                 and IoT application roles that match my
//                                 demonstrated skills and project experience.
//                                 My priority is a stable role where I can
//                                 deliver useful software, collaborate with
//                                 a team, and grow professionally.
//                             </p>
//                         </div>

//                         <nav
//                             aria-label="About page actions"
//                             className="about-actions"
//                         >
//                             <a
//                                 href="#skills"
//                                 className="about-button about-button--primary"
//                             >
//                                 Explore My Skills
//                                 <span aria-hidden="true">↗</span>
//                             </a>

//                             <a
//                                 href="/cv.pdf"
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 className="about-button about-button--secondary"
//                             >
//                                 View My CV
//                                 <span aria-hidden="true">↗</span>
//                             </a>

//                             <a
//                                 href="#contact"
//                                 className="about-button about-button--text"
//                             >
//                                 Contact Me
//                                 <span aria-hidden="true">→</span>
//                             </a>
//                         </nav>
//                     </div>
//                 </article>
//             </section>
//         </main>
//     );
// }


'use client';

import Line from '@/components/ui/Line/Line';
import './services.scss';

const journey = [
    {
        period: 'Early Development',
        category: 'INDEPENDENT & CLIENT WORK',
        title: 'Web Development & Freelance Projects',
        description:
            'My software development journey began with responsive web design and Python/Django development. Alongside other work, I continued building my skills, working with individual clients, and exploring JavaScript, React, and Node.js. I also contributed to website and application work through freelance and agency-related projects. Exact dates and the scope of individual early projects are not fully documented.',
    },
    {
        period: '2016–2020',
        category: 'PROFESSIONAL EMPLOYMENT',
        title: 'Electronics Technician',
        description:
            'At Al-Araby Group Authorized Service Centers, I developed hands-on experience in electronics troubleshooting, fault isolation, component and circuit diagnosis, and diagnostic instruments. After this employment, I separately operated an independent electronics repair shop, extending my experience with customer-facing diagnosis and repair.',
    },
    {
        period: 'Technical Training',
        category: 'ITI · INTERNET OF THINGS',
        title: 'IoT Applications Development',
        description:
            'Through training at Egypt’s Information Technology Institute (ITI), I studied web application development, connected-system concepts, device communication, IoT platforms, telemetry, and cloud-related data workflows. This training and project work complement my software background; they are not presented as professional IoT employment.',
    },
    {
        period: 'Dates to Confirm',
        category: 'PROFESSIONAL EMPLOYMENT',
        title: 'Network Support Engineer',
        description:
            'At Xceed, supporting Egypt Telecom (WE) ISP services, I worked with network connectivity, router configuration, PPPoE, DHCP, VLANs, NAT, incident handling, and service-level requirements. The role also developed my troubleshooting, customer communication, and teamwork skills. The employment dates need confirmation before publishing a definitive timeline.',
    },
    {
        period: 'Jan 2024 – Mar 2026',
        category: 'PROFESSIONAL EMPLOYMENT · UAE',
        title: 'Full-Stack Web Developer',
        description:
            'In an on-site tax consultancy environment, I worked on web application development using JavaScript and TypeScript technologies, including React, backend functionality, APIs, and database-backed workflows. My work also included CMS integration and maintaining existing Laravel applications. This commercial experience is the foundation of my current focus on full-stack and backend development.',
    },
];

const focusAreas = [
    {
        number: '01',
        title: 'Full-Stack Web Development',
        description:
            'Building web application features across frontend interfaces, backend functionality, APIs, and database-backed workflows using JavaScript, TypeScript, React, and Node.js technologies.',
    },
    {
        number: '02',
        title: 'Backend & Application Integration',
        description:
            'Working with backend services, REST APIs, databases, CMS platforms, and external services to support business requirements and maintain existing applications.',
    },
    {
        number: '03',
        title: 'Technical Foundations & IoT',
        description:
            'Applying supporting knowledge of networking, electronics troubleshooting, C programming, algorithms and data structures, and IoT concepts such as MQTT, HTTP, and telemetry.',
    },
];

const principles = [
    {
        number: '01',
        title: 'Understand the Problem First',
        description:
            'Clarify requirements, expected behavior, and constraints before deciding how to implement a solution.',
    },
    {
        number: '02',
        title: 'Understand the Application as a Whole',
        description:
            'Consider how frontend interfaces, backend services, APIs, databases, and external systems interact.',
    },
    {
        number: '03',
        title: 'Troubleshoot Methodically',
        description:
            'Investigate issues systematically, test possible solutions, and verify behavior instead of relying on assumptions.',
    },
    {
        number: '04',
        title: 'Build for Maintainability',
        description:
            'Favor readable code, reusable components, clear application structure, and practical documentation.',
    },
];

const interests = [
    'Full-Stack Web Application Development',
    'Backend Development with Node.js',
    'REST APIs & Database Integration',
    'React & TypeScript Applications',
    'Application Integration & Maintenance',
    'IoT Applications & Connected Systems',
];

function SectionHero({ title }: { title: string }) {
    return (
        <section className="service-hero service-hero--1">
            <div className="service-hero-inner">
                <figure className="service-figure" aria-hidden="true" />
                <h2 className="service-hero__title">{title}</h2>
            </div>
        </section>
    );
}

function ArrowList({ items }: { items: string[] }) {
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

            <section
                id="about"
                className="service-content about-content"
                aria-labelledby="about-title"
            >
                <article className="service-content__inner">
                    <p className="about-eyebrow">
                        FULL-STACK DEVELOPMENT · BACKEND · INTEGRATION
                    </p>

                    <h1
                        id="about-title"
                        className="service-content__title"
                    >
                        I build web applications with a{' '}
                        <span className="about-highlight">
                            systems-oriented
                        </span>{' '}
                        approach.
                    </h1>

                    <h3 className="service-content__author">
                        Khaled AlKharashi
                    </h3>

                    <div className="about-prose">
                        <p>
                            I’m a Full-Stack Developer focused on building
                            business web applications, backend functionality,
                            APIs, and database-driven workflows. My commercial
                            software development experience includes working
                            in a UAE tax consultancy environment, contributing
                            to application features, CMS integration, and
                            existing application maintenance.
                        </p>

                        <p>
                            My development journey began with responsive web
                            design and Python/Django development, alongside
                            independent learning and client work. Over time,
                            I expanded my experience with modern JavaScript
                            technologies, including React, TypeScript, and
                            Node.js. My freelance and agency-related work has
                            also involved CMS-driven websites and contributions
                            to existing client applications.
                        </p>

                        <p>
                            Earlier professional experience in electronics
                            servicing and telecommunications support has
                            strengthened my practical troubleshooting,
                            connectivity, and customer communication skills.
                            I also completed ITI training in IoT Applications
                            Development. These are supporting parts of my
                            technical background; my primary career direction
                            is software development, particularly backend
                            development and full-stack application work.
                        </p>
                    </div>

                    <blockquote className="service-blockquote">
                        My goal is to contribute to reliable, maintainable
                        applications that solve practical business problems,
                        while continuing to deepen my backend engineering
                        skills and understanding of complete application
                        systems.
                    </blockquote>
                </article>
            </section>

            {/* HERO 02 — TECHNICAL JOURNEY */}
            <SectionHero title="My Technical Journey" />

            <section
                id="experience"
                className="service-content about-content"
                aria-labelledby="journey-title"
            >
                <article className="service-content__inner">
                    <p className="about-eyebrow">
                        EMPLOYMENT · CLIENT WORK · TECHNICAL TRAINING
                    </p>

                    <h2
                        id="journey-title"
                        className="service-content__title"
                    >
                        Different experiences. One software-focused direction.
                    </h2>

                    <p className="about-intro">
                        My background combines commercial software
                        development, independent client work, technical
                        training, telecommunications support, and electronics
                        servicing. These experiences support my approach to
                        understanding requirements, integrating systems, and
                        troubleshooting technical problems.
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

            <section
                id="skills"
                className="service-content about-content"
                aria-labelledby="focus-title"
            >
                <article className="service-content__inner">
                    <p className="about-eyebrow">
                        PRIMARY SPECIALIZATION & SUPPORTING FOUNDATIONS
                    </p>

                    <h2
                        id="focus-title"
                        className="service-content__title"
                    >
                        Software development first.
                    </h2>

                    <p className="about-intro">
                        My main focus is web application and backend
                        development, supported by experience with APIs,
                        databases, CMS platforms, and application maintenance.
                        Networking, electronics, and IoT provide additional
                        technical context rather than competing with that
                        primary direction.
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
                            Areas of Professional Interest
                        </h3>

                        <ArrowList items={interests} />
                    </div>
                </article>
            </section>

            {/* HERO 04 — PROFESSIONAL APPROACH */}
            <SectionHero title="My Professional Approach" />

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

                    <div id="direction" className="about-objective">
                        <p className="about-eyebrow">
                            CURRENT CAREER DIRECTION
                        </p>

                        <h2 className="service-content__title">
                            Growing through practical software engineering.
                        </h2>

                        <div className="about-prose">
                            <p>
                                I’m interested in opportunities as a
                                Full-Stack Developer, Backend Developer,
                                Node.js Developer, or Software Engineer where
                                I can contribute to application development
                                while continuing to strengthen my backend
                                engineering skills.
                            </p>

                            <p>
                                I’m also open to software integration and IoT
                                application roles that match my demonstrated
                                skills and project experience. I’m looking for
                                an environment where I can contribute
                                consistently, collaborate with a team, and
                                continue growing as a software engineer.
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