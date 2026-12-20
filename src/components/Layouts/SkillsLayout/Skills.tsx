'use client'

import React from 'react'
import './skills.css'
// import Header from '@/components/ui/Header/Header'
import { Layout, Layers, Server, Database, Cpu, Globe, Code2, Network } from "lucide-react";
import SectionHeading from '@/components/ui/SectionHead/SectionHead';




const icons = [Code2, Layout, Layers, Server, Database, Cpu, Globe, Network];


export default function SkillsPage() {
    return (
        <>


            <div className='sk-body mt-64'>
                <div className='my-52 ml-7'>

                    <SectionHeading
                        number="01"
                        eyebrow="SKILLS PAGE"
                        title=" Technical Skills & Engineering "
                        highlight="Focus."
                        description="My technical background spans full-stack web development, backend integration, databases, IoT application concepts, networking, and troubleshooting. The categories below reflect the technologies and disciplines relevant to my professional experience, training, and project work."
                        align="left"
                    />

                </div>

                {/* <!-- Mobile Progress Widget --> */}
                {/* <div className="mobile-progress">
                    <svg viewBox="0 0 100 100">
                        <circle className="track-circle" cx="50" cy="50" r="40" />
                        <circle className="progress-circle" cx="50" cy="50" r="40" pathLength="1" />
                    </svg>
                </div> */}

                {/* <!-- Visuals Container --> */}
                <div className="sticky-visual">
                    {/* <div className="desktop-progress"></div> */}

                    {icons.map((Icon, index) => (
                        <div key={index} className={`shape-container shape-${index + 1} mt-32`}>
                            <Icon className="system-icon" />
                        </div>
                    ))}


                </div>

                {/* <!-- Scroll Content --> */}
                <div className="content">
                    {/* header */}

                    <section className="scroll-section s1">
                        <p className="focus-text">
                            01. Full-Stack Web Development
                        </p>
                        <br />
                        <br />
                        <p>
                            I develop web applications across frontend interfaces, backend services, APIs, authentication, and database integration.
                        </p>
                        <br />
                        <br />

                        <p className="description">
                            JavaScript, TypeScript, React.js, Next.js, Redux Toolkit, HTML5 and CSS3, Responsive web development,
                            Reusable UI components, Node.js, Express.js, NestJS, RESTful API development, Application debugging
                        </p>
                    </section>

                    <section className="scroll-section s2 mt-32">
                        <p className="focus-text">
                            02. Backend Development & Data
                        </p>
                        <p className="description">
                            REST API design and integration, MongoDB, PostgreSQL, MySQL, SQL Server,
                            Prisma, TypeORM, Mongoose, JWT authentication, OAuth fundamentals,
                            Role-based access control, Data modeling, API testing with Postman

                        </p>
                    </section>

                    <section className="scroll-section s3 mt-32">
                        <p className="focus-text">
                            03. IoT Applications & Connected Systems
                        </p>

                        <p className="description">
                            Internet of Things application development, MQTT and HTTP communication,
                            Device telemetry concepts, Sensor and device integration, IoT dashboards and monitoring concepts
                            Arduino, PIC16F87XA, Embedded C / MikroC, FreeRTOS exposure, IoT platform exposure: ThingsBoard,
                            ThingWorx, and Master of Things, Exposure to AWS IoT and Azure IoT Hub,
                            IoT data processing and cloud-service concepts
                        </p>
                    </section>

                    <section className="scroll-section s4 mt-32">
                        <p className="focus-text">
                            04. Networking, Linux & Telecommunications
                        </p>

                        <p className="description">
                            TCP/IP, DHCP, VLANs, NAT, PPPoE, Router configuration and troubleshooting
                            Network connectivity diagnosis, Linux Administation, Bash scripting fundamentals,
                            VoIP and SIP concepts, Asterisk, FreePBX, Yeastar, Technical incident handling
                            Service-level and performance requirements
                        </p>
                    </section>

                    <section className="scroll-section s5 mt-32">
                        <p className="focus-text">
                            05. Electronics & Embedded Foundations
                        </p>
                        <p className="description">
                            Electronic device troubleshooting, Analog and digital circuit fundamentals
                            AC/DC circuit fundamentals, Electronic component diagnosis,
                            Soldering and component replacement, SMD component familiarity
                            Multimeters and oscilloscopes, Circuit schematic interpretation
                            Microcontroller-based project work
                        </p>
                    </section>

                    <section className="scroll-section s6">
                        <p className="focus-text">
                            06. Development Tools & Practices
                        </p>

                        <p className="description">
                            Git and version control, Postman, Jest fundamentals
                            Functional debugging and testing, Environment configuration, Application deployment fundamentals
                            Code organization and maintainability, Technical documentation, Independent problem-solving
                        </p>
                    </section>


                    <section className="scroll-section s7">
                        <p className="focus-text">
                            Technical Strengths
                        </p>

                        <p className="description">
                            Troubleshooting and problem-solving.
                            <br />
                            API and database integration.
                            <br />
                            Understanding software and networking interactions.
                            <br />
                            Working across frontend and backend layers.
                            <br />
                            Learning new tools and technologies.
                            <br />
                            Translating requirements into practical implementations.
                        </p>
                    </section>

                </div>

            </div>
            <section className="about-strengths mx-9" aria-labelledby="strengths-title">
                <div className="about-strengths__header">
                    <span className="about-strengths__eyebrow">
                        PROFESSIONAL PROFILE
                    </span>

                    <h2 id="strengths-title" className="about-strengths__title">
                        My core <span>strengths</span>
                    </h2>

                    <p className="about-strengths__intro">
                        A practical combination of application development,
                        systems understanding, and structured problem-solving.
                    </p>
                </div>

                <div className="about-strengths__grid">
                    <article className="about-strength">
                        <span className="about-strength__number">01</span>
                        <div>
                            <h3>Application Development</h3>
                            <p>
                                Building user interfaces and working across backend
                                functionality, APIs, and data persistence.
                            </p>
                        </div>
                    </article>

                    <article className="about-strength">
                        <span className="about-strength__number">02</span>
                        <div>
                            <h3>Systems Thinking</h3>
                            <p>
                                Understanding the relationships between software,
                                databases, devices, and network infrastructure.
                            </p>
                        </div>
                    </article>

                    <article className="about-strength">
                        <span className="about-strength__number">03</span>
                        <div>
                            <h3>Technical Troubleshooting</h3>
                            <p>
                                Applying a structured approach to diagnosing
                                software, network, and electronics issues.
                            </p>
                        </div>
                    </article>

                    <article className="about-strength">
                        <span className="about-strength__number">04</span>
                        <div>
                            <h3>Continuous Learning</h3>
                            <p>
                                Extending an established software development
                                foundation toward connected systems and IoT integration.
                            </p>
                        </div>
                    </article>
                </div>

                <aside className="about-strengths__note">
                    <span className="about-strengths__note-label">
                        SKILLS NOTE
                    </span>
                    <p>
                        Retain only technologies you have personally used or can
                        confidently explain. Distinguish hands-on implementation
                        from introductory knowledge and platform exposure.
                    </p>
                </aside>
            </section>



        </>
    )
}


// @media (max-width: 768px) {
//   .sticky-visual {
//     position: absolute; /* FIX */
//     inset: 0;
//     width: 100%;
//     z-index: -1;
//     opacity: 0.12;
//     border-left: none;
//   }

//   .content {
//     width: 100%;
//   }

//   /* header, */
//   .scroll-section,
//   .closing-section {
//     padding-left: 1.5rem;
//     padding-right: 1.5rem;
//   }

//   .desktop-progress {
//     display: none;
//   }
// }



// 'use client'

// import { useEffect, useRef } from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'
// import './skills.css'

// gsap.registerPlugin(ScrollTrigger)

// export default function SkillsLayout() {
//     const rootRef = useRef<HTMLDivElement>(null)

//     useEffect(() => {
//         if (!rootRef.current) return

//         const ctx = gsap.context(() => {
//             /* ===============================
//                SHAPE FADE (RIGHT VISUALS)
//             =============================== */
//             gsap.utils.toArray<HTMLElement>('.shape-container').forEach((shape, i) => {
//                 const section = document.querySelector(`.s${i + 1}`)

//                 if (!section) return

//                 gsap.fromTo(
//                     shape,
//                     { opacity: 0, y: 40, scale: 0.9 },
//                     {
//                         opacity: 1,
//                         y: 0,
//                         scale: 1,
//                         scrollTrigger: {
//                             trigger: section,
//                             start: 'top center',
//                             end: 'bottom center',
//                             scrub: true,
//                         },
//                     }
//                 )
//             })

//             /* ===============================
//                TEXT FOCUS EFFECT
//             =============================== */
//             gsap.utils.toArray<HTMLElement>('.scroll-section').forEach(section => {
//                 const focus = section.querySelector('.focus-text')
//                 const desc = section.querySelector('.description')

//                 gsap.fromTo(
//                     [focus, desc],
//                     {
//                         opacity: 0,
//                         filter: 'blur(12px)',
//                         y: 40,
//                         scale: 0.8,
//                     },
//                     {
//                         opacity: 1,
//                         filter: 'blur(0px)',
//                         y: 0,
//                         scale: 1,
//                         scrollTrigger: {
//                             trigger: section,
//                             start: 'top 60%',
//                             end: 'bottom 40%',
//                             scrub: true,
//                         },
//                     }
//                 )
//             })

//             /* ===============================
//                DESKTOP PROGRESS LINE
//             =============================== */
//             gsap.fromTo(
//                 '.desktop-progress',
//                 { scaleY: 0 },
//                 {
//                     scaleY: 1,
//                     transformOrigin: 'top',
//                     scrollTrigger: {
//                         trigger: '.content',
//                         start: 'top top',
//                         end: 'bottom bottom',
//                         scrub: true,
//                     },
//                 }
//             )

//             /* ===============================
//                MOBILE CIRCULAR PROGRESS
//             =============================== */
//             gsap.fromTo(
//                 '.progress-circle',
//                 { strokeDashoffset: 1 },
//                 {
//                     strokeDashoffset: 0,
//                     scrollTrigger: {
//                         trigger: '.content',
//                         start: 'top top',
//                         end: 'bottom bottom',
//                         scrub: true,
//                     },
//                 }
//             )
//         }, rootRef)

//         return () => ctx.revert()
//     }, [])

//     return (
//         <div ref={rootRef} className="sk-body">
//             {/* Mobile Progress */}
//             <div className="mobile-progress">
//                 <svg viewBox="0 0 100 100">
//                     <circle className="track-circle" cx="50" cy="50" r="40" />
//                     <circle
//                         className="progress-circle"
//                         cx="50"
//                         cy="50"
//                         r="40"
//                         pathLength="1"
//                     />
//                 </svg>
//             </div>

//             {/* Sticky Visuals */}
//             <div className="sticky-visual">
//                 <div className="desktop-progress" />

//                 <div className="shape-container shape-1">
//                     <div className="circle-outline" />
//                 </div>

//                 <div className="shape-container shape-2">
//                     <div className="stone-block" />
//                 </div>

//                 <div className="shape-container shape-3">
//                     <div className="grid-lines">
//                         <div className="grid-box" />
//                         <div className="grid-box" />
//                         <div className="grid-box" />
//                         <div className="grid-box" />
//                     </div>
//                 </div>

//                 <div className="shape-container shape-4">
//                     <div className="balance">
//                         <div className="b-circle b-1" />
//                         <div className="b-circle b-2" />
//                     </div>
//                 </div>

//                 <div className="shape-container shape-5">
//                     <div className="light-orb" />
//                 </div>

//                 <div className="shape-container shape-6">
//                     <div className="end-line" />
//                 </div>
//             </div>

//             {/* Content */}
//             <div className="content sk-content">
//                 <header className="sk-header">
//                     <div>
//                         <h1 className="sk-h1">MÅNE Studio</h1>
//                         <span className="title-large">
//                             Architecture
//                             <br />
//                             of Silence.
//                         </span>
//                     </div>
//                 </header>

//                 {[1, 2, 3, 4, 5, 6].map(i => (
//                     <section key={i} className={`scroll-section s${i}`}>
//                         <p className="focus-text">
//                             Section {i} headline text goes here.
//                         </p>
//                         <p className="description">
//                             Supporting description text that fades and focuses with scroll.
//                         </p>
//                     </section>
//                 ))}

//                 <div className="closing-section">
//                     <div className="closer">
//                         <strong>Start the conversation.</strong>
//                         hello@manestudio.com
//                         <br />
//                         Copenhagen / Tokyo / New York
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }



// 'use client'

// import { useEffect, useRef } from 'react'
// import gsap from 'gsap'
// import { ScrollTrigger } from 'gsap/ScrollTrigger'
// import './skills.css'

// gsap.registerPlugin(ScrollTrigger)

// export default function SkillsPage() {
//     const rootRef = useRef<HTMLDivElement>(null)

//     useEffect(() => {
//         if (!rootRef.current) return

//         const ctx = gsap.context(() => {
//             /* ===============================
//                SHAPE TRANSITIONS
//             =============================== */
//             gsap.utils.toArray<HTMLElement>('.shape-container').forEach((shape, i) => {
//                 const section = document.querySelector(`.s${i + 1}`)
//                 if (!section) return

//                 ScrollTrigger.create({
//                     trigger: '.content',
//                     start: 'top top',
//                     end: 'bottom bottom',
//                     pin: '.sticky-visual',
//                     pinSpacing: false,
//                 })


//                 gsap.fromTo(
//                     shape,
//                     { opacity: 0, y: 40, scale: 0.9 },
//                     {
//                         opacity: 1,
//                         y: 0,
//                         scale: 1,
//                         scrollTrigger: {
//                             trigger: section,
//                             start: 'top 60%',
//                             end: 'bottom 40%',
//                             scrub: true,
//                         },
//                     }
//                 )
//             })

//             /* ===============================
//                TEXT FOCUS EFFECT
//             =============================== */
//             gsap.utils.toArray<HTMLElement>('.scroll-section').forEach(section => {
//                 const focus = section.querySelector('.focus-text')
//                 const desc = section.querySelector('.description')

//                 gsap.fromTo(
//                     [focus, desc],
//                     {
//                         opacity: 0,
//                         filter: 'blur(12px)',
//                         y: 40,
//                         scale: 0.85,
//                     },
//                     {
//                         opacity: 1,
//                         filter: 'blur(0px)',
//                         y: 0,
//                         scale: 1,
//                         scrollTrigger: {
//                             trigger: section,
//                             start: 'top 65%',
//                             end: 'bottom 35%',
//                             scrub: true,
//                         },
//                     }
//                 )
//             })

//             /* ===============================
//                DESKTOP PROGRESS BAR
//             =============================== */
//             gsap.fromTo(
//                 '.desktop-progress',
//                 { scaleY: 0 },
//                 {
//                     scaleY: 1,
//                     transformOrigin: 'top',
//                     scrollTrigger: {
//                         trigger: '.content',
//                         start: 'top top',
//                         end: 'bottom bottom',
//                         scrub: true,
//                     },
//                 }
//             )

//             /* ===============================
//                MOBILE CIRCULAR PROGRESS
//             =============================== */
//             gsap.fromTo(
//                 '.progress-circle',
//                 { strokeDashoffset: 1 },
//                 {
//                     strokeDashoffset: 0,
//                     scrollTrigger: {
//                         trigger: '.content',
//                         start: 'top top',
//                         end: 'bottom bottom',
//                         scrub: true,
//                     },
//                 }
//             )
//         }, rootRef)

//         return () => ctx.revert()
//     }, [])

//     return (
//         <div ref={rootRef} className="sk-body">
//             {/* Mobile Progress */}
//             <div className="mobile-progress">
//                 <svg viewBox="0 0 100 100">
//                     <circle className="track-circle" cx="50" cy="50" r="40" />
//                     <circle className="progress-circle" cx="50" cy="50" r="40" pathLength="1" />
//                 </svg>
//             </div>

//             {/* Sticky Visuals */}
//             <div className="sticky-visual">
//                 <div className="desktop-progress" />

//                 <div className="shape-container shape-1">
//                     <div className="circle-outline" />
//                 </div>

//                 <div className="shape-container shape-2">
//                     <div className="stone-block" />
//                 </div>

//                 <div className="shape-container shape-3">
//                     <div className="grid-lines">
//                         <div className="grid-box" />
//                         <div className="grid-box" />
//                         <div className="grid-box" />
//                         <div className="grid-box" />
//                     </div>
//                 </div>

//                 <div className="shape-container shape-4">
//                     <div className="balance">
//                         <div className="b-circle b-1" />
//                         <div className="b-circle b-2" />
//                     </div>
//                 </div>

//                 <div className="shape-container shape-5">
//                     <div className="light-orb" />
//                 </div>

//                 <div className="shape-container shape-6">
//                     <div className="end-line" />
//                 </div>
//             </div>

//             {/* Content */}
//             <div className="content sk-content">
//                 <header className="sk-header">
//                     <div>
//                         <h1 className="sk-h1">MÅNE Studio</h1>
//                         <span className="title-large">
//                             Architecture
//                             <br />
//                             of Silence.
//                         </span>
//                     </div>
//                 </header>

//                 <section className="scroll-section s1">
//                     <p className="focus-text">We don't just fill space. We shape the void.</p>
//                     <p className="description">
//                         True luxury is the absence of noise. Our design philosophy centers on negative space.
//                     </p>
//                 </section>

//                 <section className="scroll-section s2">
//                     <p className="focus-text">Honest materials that age, but never break.</p>
//                     <p className="description">
//                         Raw oak. Brushed steel. Travertine stone. Materials that develop a story.
//                     </p>
//                 </section>

//                 <section className="scroll-section s3">
//                     <p className="focus-text">Rigorous structure. Fluid living.</p>
//                     <p className="description">
//                         The grid is our foundation, but life remains organic.
//                     </p>
//                 </section>

//                 <section className="scroll-section s4">
//                     <p className="focus-text">Objects that don't scream for attention.</p>
//                     <p className="description">
//                         Quiet confidence, absolute purpose.
//                     </p>
//                 </section>

//                 <section className="scroll-section s5">
//                     <p className="focus-text">Light as the fourth dimension.</p>
//                     <p className="description">
//                         Light guides the eye and reveals time.
//                     </p>
//                 </section>

//                 <section className="scroll-section s6">
//                     <p className="focus-text">Sustainability is not a feature.</p>
//                     <p className="description">
//                         It is the default.
//                     </p>
//                 </section>

//                 <div className="closing-section">
//                     <div className="closer">
//                         <strong>Start the conversation.</strong>
//                         hello@manestudio.com
//                         <br />
//                         Copenhagen / Tokyo / New York
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }
