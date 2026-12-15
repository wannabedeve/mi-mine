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


            <div className='sk-body mt-96'>
                <div className='my-52 ml-7'>

                    <SectionHeading
                        number="01"
                        eyebrow="SELECTED WORK"
                        title=" Explore applications and technical "
                        highlight="projects."
                        description="demonstrating my work across software development and connected systems."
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
                            Full-Stack Development
                        </p>
                        <br />
                        <br />
                        <p>
                            I develop web applications across frontend interfaces, backend services, APIs, authentication, and database integration.
                        </p>
                        <br />
                        <br />

                        <p className="description">
                            <span className="text-2xl font-bold text-amber-100">
                                Frontend
                            </span>
                            <br />
                            React, Next.js, TypeScript, JavaScript, HTML5 and CSS3, Responsive Web Design.
                            <br /> <br />
                            CMS-driven websites (Payload, Strapi, custom).
                            <br />
                            <br />
                            {/* - Foundation of: AWS, Azure, Git, GitHub, GitLab, Docker, CI/CD pipelines, Virtualization and Agile Methodology.
                            <br />
                            <br />
                            Web Servers Apache, Nginx, IIS, and cloud-based serverless architectures.
                            <br />
                            <br /> */}
                            <span className="text-2xl font-bold text-amber-100">
                                Backend
                            </span> <br />
                            Node.js, Express.js, NestJS, REST API Development, Authentication and Authorization, Role-Based Access Control (RBAC).
                            <br />

                        </p>
                    </section>

                    <section className="scroll-section s2 mt-32">
                        <p className="focus-text">
                            Additional Framework Exposure
                        </p>
                        <p className="description">
                            <span className="text-2xl font-bold text-amber-100">
                                Angular, .NET Core / C#, PHP / Laravel, Python.
                            </span> <br />
                            {/* (ISP-level) logical/physical, voice/data faults troubleshooting.
                            <br /> <br />
                            VOIP/Unified Communications System implementations.
                            <br /> <br />
                            <span className="text-2xl font-bold text-amber-100">
                                VoIP Support:
                            </span> <br />
                            SIP configuration, softphone setup, basic Asterisk/Traditional PBX, Landlines knowledge, QoS troubleshooting.
                            <br /> <br />
                            Protocols & Concepts: LAN/WAN, TCP/IP, DHCP, DNS, NAT, Routing and Switching, VLANs, VPNs.
 */}

                        </p>
                    </section>

                    <section className="scroll-section s3 mt-32">
                        <p className="focus-text">
                            Databases & Data Management
                        </p>
                        <br />
                        <br />
                        <p>
                            I work with relational and document-oriented databases to support application data, business workflows, and backend services.
                        </p>
                        <br />
                        <br />
                        <p className="description">
                            {/* Node.js, Express, NestJS
                            <br />
                            REST API design & system integrations
                            <br />
                            Authentication & Authorization (JWT, OAuth, RBAC)
                            <br />
                            Error handling, logging, and validation */}
                            MongoDB, MySQL, PostgreSQL, Microsoft SQL Server, Prisma, TypeORM, Mongoose.
                        </p>
                    </section>

                    <section className="scroll-section s4 mt-32">
                        <p className="focus-text">
                            IoT & Connected Systems
                        </p>
                        <br />
                        <br />
                        <p>
                            My IoT background combines intensive technical training with hands-on project work involving connected devices, communication protocols, platforms, and data processing.
                        </p>
                        <br />
                        <br />
                        <p className="description">
                            {/* MongoDB, PostgreSQL, MySQL
                            <br />
                            Prisma, TypeORM, Mongoose
                            <br />
                            Schema design, indexing, query optimization */}
                            <ul>
                                <li>MQTT and HTTP Communication.</li>
                                <li>IoT Telemetry and Device Data.</li>
                                <li>Arduino and Microcontroller-Based Projects.</li>
                                <li>IoT Platform Integration.</li>
                                <li>AWS IoT and Azure IoT Hub familiarity.</li>
                                <li>Google Cloud data services exposure.</li>
                                <li>LoRaWAN and Sigfox concepts.</li>
                            </ul>
                        </p>
                    </section>

                    <section className="scroll-section s5 mt-32">
                        <p className="focus-text">
                            Networking & Infrastructure
                        </p>
                        <p className="description">
                            TCP/IP Networking

                            DHCP, VLANs, NAT, and PPPoE.
                            <br />
                            Router Configuration and Troubleshooting.
                            <br />
                            Network Incident Documentation.
                            <br />
                            SLA and Escalation Workflows.
                            <br />
                            VoIP Fundamentals and PBX Platforms.
                            <br />
                            Linux Fundamentals.
                        </p>
                    </section>

                    <section className="scroll-section s6">
                        <p className="focus-text">
                            Development Tools & Practices
                        </p>

                        <p className="description">
                            Git and GitHub.
                            <br />
                            Postman API Testing.
                            <br />
                            Jest Fundamentals.
                            <br />
                            Thired party, Cloudinary Integration.
                            <br />
                            Apache Web Server.
                            <br />
                            Docker Fundamentals.
                            <br />
                            CI/CD Fundamentals.
                            <br />
                            Technical Documentation.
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
