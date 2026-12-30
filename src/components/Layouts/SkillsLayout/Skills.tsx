// 'use client'

// import React from 'react'
// import './skills.css'
// // import Header from '@/components/ui/Header/Header'
// import { Layout, Layers, Server, Database, Cpu, Globe, Code2, Network } from "lucide-react";
// import SectionHeading from '@/components/ui/SectionHead/SectionHead';




// const icons = [Code2, Layout, Layers, Server, Database, Cpu, Globe, Network];


// export default function SkillsPage() {
//     return (
//         <>


//             <div className='sk-body mt-64'>
//                 <div className='my-52 ml-7'>

//                     <SectionHeading
//                         number="01"
//                         eyebrow="SKILLS PAGE"
//                         title=" Technical Skills & Engineering "
//                         highlight="Focus."
//                         description="My technical background spans full-stack web development, backend integration, databases, IoT application concepts, networking, and troubleshooting. The categories below reflect the technologies and disciplines relevant to my professional experience, training, and project work."
//                         align="left"
//                     />

//                 </div>

//                 {/* <!-- Mobile Progress Widget --> */}
//                 {/* <div className="mobile-progress">
//                     <svg viewBox="0 0 100 100">
//                         <circle className="track-circle" cx="50" cy="50" r="40" />
//                         <circle className="progress-circle" cx="50" cy="50" r="40" pathLength="1" />
//                     </svg>
//                 </div> */}

//                 {/* <!-- Visuals Container --> */}
//                 <div className="sticky-visual">
//                     {/* <div className="desktop-progress"></div> */}

//                     {icons.map((Icon, index) => (
//                         <div key={index} className={`shape-container shape-${index + 1} mt-32`}>
//                             <Icon className="system-icon" />
//                         </div>
//                     ))}


//                 </div>

//                 {/* <!-- Scroll Content --> */}
//                 <div className="content">
//                     {/* header */}

//                     <section className="scroll-section s1">
//                         <p className="focus-text">
//                             01. Full-Stack Web Development
//                         </p>
//                         <br />
//                         <br />
//                         <p>
//                             I develop web applications across frontend interfaces, backend services, APIs, authentication, and database integration.
//                         </p>
//                         <br />
//                         <br />

//                         <p className="description">
//                             JavaScript, TypeScript, React.js, Next.js, Redux Toolkit, HTML5 and CSS3, Responsive web development,
//                             Reusable UI components, Node.js, Express.js, NestJS, RESTful API development, Application debugging
//                         </p>
//                     </section>

//                     <section className="scroll-section s2 mt-32">
//                         <p className="focus-text">
//                             02. Backend Development & Data
//                         </p>
//                         <p className="description">
//                             REST API design and integration, MongoDB, PostgreSQL, MySQL, SQL Server,
//                             Prisma, TypeORM, Mongoose, JWT authentication, OAuth fundamentals,
//                             Role-based access control, Data modeling, API testing with Postman

//                         </p>
//                     </section>

//                     <section className="scroll-section s3 mt-32">
//                         <p className="focus-text">
//                             03. IoT Applications & Connected Systems
//                         </p>

//                         <p className="description">
//                             Internet of Things application development, MQTT and HTTP communication,
//                             Device telemetry concepts, Sensor and device integration, IoT dashboards and monitoring concepts
//                             Arduino, PIC16F87XA, Embedded C / MikroC, FreeRTOS exposure, IoT platform exposure: ThingsBoard,
//                             ThingWorx, and Master of Things, Exposure to AWS IoT and Azure IoT Hub,
//                             IoT data processing and cloud-service concepts
//                         </p>
//                     </section>

//                     <section className="scroll-section s4 mt-32">
//                         <p className="focus-text">
//                             04. Networking, Linux & Telecommunications
//                         </p>

//                         <p className="description">
//                             TCP/IP, DHCP, VLANs, NAT, PPPoE, Router configuration and troubleshooting
//                             Network connectivity diagnosis, Linux Administation, Bash scripting fundamentals,
//                             VoIP and SIP concepts, Asterisk, FreePBX, Yeastar, Technical incident handling
//                             Service-level and performance requirements
//                         </p>
//                     </section>

//                     <section className="scroll-section s5 mt-32">
//                         <p className="focus-text">
//                             05. Electronics & Embedded Foundations
//                         </p>
//                         <p className="description">
//                             Electronic device troubleshooting, Analog and digital circuit fundamentals
//                             AC/DC circuit fundamentals, Electronic component diagnosis,
//                             Soldering and component replacement, SMD component familiarity
//                             Multimeters and oscilloscopes, Circuit schematic interpretation
//                             Microcontroller-based project work
//                         </p>
//                     </section>

//                     <section className="scroll-section s6">
//                         <p className="focus-text">
//                             06. Development Tools & Practices
//                         </p>

//                         <p className="description">
//                             Git and version control, Postman, Jest fundamentals
//                             Functional debugging and testing, Environment configuration, Application deployment fundamentals
//                             Code organization and maintainability, Technical documentation, Independent problem-solving
//                         </p>
//                     </section>


//                     <section className="scroll-section s7">
//                         <p className="focus-text">
//                             Technical Strengths
//                         </p>

//                         <p className="description">
//                             Troubleshooting and problem-solving.
//                             <br />
//                             API and database integration.
//                             <br />
//                             Understanding software and networking interactions.
//                             <br />
//                             Working across frontend and backend layers.
//                             <br />
//                             Learning new tools and technologies.
//                             <br />
//                             Translating requirements into practical implementations.
//                         </p>
//                     </section>

//                 </div>

//             </div>
//             <section className="about-strengths mx-9" aria-labelledby="strengths-title">
//                 <div className="about-strengths__header">
//                     <span className="about-strengths__eyebrow">
//                         PROFESSIONAL PROFILE
//                     </span>

//                     <h2 id="strengths-title" className="about-strengths__title">
//                         My core <span>strengths</span>
//                     </h2>

//                     <p className="about-strengths__intro">
//                         A practical combination of application development,
//                         systems understanding, and structured problem-solving.
//                     </p>
//                 </div>

//                 <div className="about-strengths__grid">
//                     <article className="about-strength">
//                         <span className="about-strength__number">01</span>
//                         <div>
//                             <h3>Application Development</h3>
//                             <p>
//                                 Building user interfaces and working across backend
//                                 functionality, APIs, and data persistence.
//                             </p>
//                         </div>
//                     </article>

//                     <article className="about-strength">
//                         <span className="about-strength__number">02</span>
//                         <div>
//                             <h3>Systems Thinking</h3>
//                             <p>
//                                 Understanding the relationships between software,
//                                 databases, devices, and network infrastructure.
//                             </p>
//                         </div>
//                     </article>

//                     <article className="about-strength">
//                         <span className="about-strength__number">03</span>
//                         <div>
//                             <h3>Technical Troubleshooting</h3>
//                             <p>
//                                 Applying a structured approach to diagnosing
//                                 software, network, and electronics issues.
//                             </p>
//                         </div>
//                     </article>

//                     <article className="about-strength">
//                         <span className="about-strength__number">04</span>
//                         <div>
//                             <h3>Continuous Learning</h3>
//                             <p>
//                                 Extending an established software development
//                                 foundation toward connected systems and IoT integration.
//                             </p>
//                         </div>
//                     </article>
//                 </div>

//                 <aside className="about-strengths__note">
//                     <span className="about-strengths__note-label">
//                         SKILLS NOTE
//                     </span>
//                     <p>
//                         Retain only technologies you have personally used or can
//                         confidently explain. Distinguish hands-on implementation
//                         from introductory knowledge and platform exposure.
//                     </p>
//                 </aside>
//             </section>



//         </>
//     )
// }

// 'use client'

// import React from 'react'
// import './skills.css'
// import {
//     Code2,
//     Database,
//     Workflow,
//     Cpu,
//     Network,
//     CircuitBoard,
//     Wrench,
//     FlaskConical,
// } from 'lucide-react'
// import SectionHeading from '@/components/ui/SectionHead/SectionHead'

// const icons = [
//     Code2,          // 01. Full-Stack Web Development
//     Database,       // 02. Backend Development & Databases
//     Workflow,       // 03. Additional Backend Technologies
//     FlaskConical,   // 04. Testing & Development Practices
//     Cpu,            // 05. IoT Applications & Connected Systems
//     Network,        // 06. Networking, Linux & Telecommunications
//     CircuitBoard,   // 07. Electronics & Hardware Troubleshooting
//     Wrench,         // 08. Professional Strengths
// ]

// export default function SkillsPage() {
//     return (
//         <>
//             <div className="sk-body mt-64">
//                 <div className="my-52 ml-7">
//                     <SectionHeading
//                         number="01"
//                         eyebrow="TECHNICAL SKILLS"
//                         title="Full-Stack Development & "
//                         highlight="Integration."
//                         description="My primary focus is building web applications across frontend interfaces, backend services, APIs, and databases. My additional background in telecommunications, electronics, and IoT application development supports a broader understanding of technical systems and integration."
//                         align="left"
//                     />
//                 </div>

//                 {/* Sticky technical visuals */}
//                 <div className="sticky-visual">
//                     {icons.map((Icon, index) => (
//                         <div
//                             key={index}
//                             className={`shape-container shape-${index + 1} mt-32`}
//                         >
//                             <Icon className="system-icon" />
//                         </div>
//                     ))}
//                 </div>

//                 {/* Skills content */}
//                 <div className="content">
//                     <section className="scroll-section s1">
//                         <p className="focus-text">
//                             01. Full-Stack Web Development
//                         </p>
//                         <br />
//                         <br />
//                         <p>
//                             My primary technical focus is developing web
//                             applications, building reusable interfaces, and
//                             connecting frontend functionality with backend
//                             services and application data.
//                         </p>
//                         <br />
//                         <br />

//                         <p className="description">
//                             JavaScript, TypeScript, React.js, Next.js,
//                             Redux Toolkit, HTML5, CSS3, responsive web design,
//                             reusable UI components, Node.js, Express.js,
//                             NestJS, REST APIs, application debugging
//                         </p>
//                     </section>

//                     <section className="scroll-section s2 mt-32">
//                         <p className="focus-text">
//                             02. Backend Development & Databases
//                         </p>
//                         <br />
//                         <br />

//                         <p>
//                             Working with server-side application logic, API
//                             integration, data persistence, authentication
//                             concepts, and relational and document databases.
//                             My earlier development work also included Python
//                             and Django.
//                         </p>
//                         <br />
//                         <br />

//                         <p className="description">
//                             Node.js, Express.js, NestJS, Python, Django,
//                             REST API development and integration, MongoDB,
//                             PostgreSQL, MySQL, SQL Server, Prisma, TypeORM,
//                             Mongoose, data modeling, JWT authentication,
//                             OAuth fundamentals, role-based access control
//                         </p>
//                     </section>

//                     <section className="scroll-section s3 mt-32">
//                         <p className="focus-text">
//                             03. Additional Backend Technologies
//                         </p>
//                         <br />
//                         <br />

//                         <p>
//                             Foundational knowledge of additional backend
//                             ecosystems, providing a basis for understanding
//                             different application architectures and adapting
//                             to project-specific technology requirements.
//                         </p>
//                         <br />
//                         <br />

//                         <p className="description">
//                             C#, .NET Core, PHP, Laravel, MVC architecture,
//                             server-side development concepts, relational
//                             databases, backend development fundamentals
//                         </p>
//                     </section>

//                     <section className="scroll-section s4 mt-32">
//                         <p className="focus-text">
//                             04. Testing & Development Practices
//                         </p>
//                         <br />
//                         <br />

//                         <p>
//                             Checking application behavior, investigating
//                             defects, and validating API and frontend
//                             functionality. Familiar with foundational
//                             automated testing and practical debugging
//                             workflows.
//                         </p>
//                         <br />
//                         <br />

//                         <p className="description">
//                             Jest fundamentals, unit testing basics,
//                             Postman API testing, manual functional testing,
//                             debugging, Git and version control,
//                             environment configuration, code organization,
//                             maintainability, technical documentation,
//                             deployment fundamentals
//                         </p>
//                     </section>

//                     <section className="scroll-section s5 mt-32">
//                         <p className="focus-text">
//                             05. IoT Applications & Connected Systems
//                         </p>
//                         <br />
//                         <br />

//                         <p>
//                             Supporting knowledge developed through IoT
//                             application development training and project work.
//                             This area complements my software development
//                             focus; it does not represent years of dedicated
//                             IoT engineering employment.
//                         </p>
//                         <br />
//                         <br />

//                         <p className="description">
//                             IoT application concepts, MQTT and HTTP
//                             communication, device telemetry, sensor and
//                             device integration concepts, IoT dashboards and
//                             monitoring concepts, Arduino, PIC16F87XA,
//                             Embedded C / MikroC, FreeRTOS exposure,
//                             ThingsBoard, ThingWorx, Master of Things,
//                             AWS IoT and Azure IoT Hub exposure, cloud and
//                             IoT data-processing concepts
//                         </p>
//                     </section>

//                     <section className="scroll-section s6 mt-32">
//                         <p className="focus-text">
//                             06. Networking, Linux & Telecommunications
//                         </p>
//                         <br />
//                         <br />

//                         <p>
//                             Professional experience in telecommunications
//                             support, connectivity troubleshooting, and
//                             structured incident handling, supported by
//                             foundational knowledge of network services.
//                         </p>
//                         <br />
//                         <br />

//                         <p className="description">
//                             TCP/IP, DHCP, VLANs, NAT, PPPoE, router
//                             configuration and troubleshooting, network
//                             connectivity diagnostics, Linux fundamentals,
//                             Bash scripting fundamentals, VoIP and SIP
//                             concepts, familiarity with Asterisk, FreePBX
//                             and Yeastar, incident handling, service-level
//                             and operational performance requirements
//                         </p>
//                     </section>

//                     <section className="scroll-section s7 mt-32">
//                         <p className="focus-text">
//                             07. Electronics & Hardware Troubleshooting
//                         </p>
//                         <br />
//                         <br />

//                         <p>
//                             Practical experience diagnosing electronic
//                             device faults and isolating hardware issues.
//                             These skills strengthen my general troubleshooting
//                             approach but are secondary to my software career
//                             direction.
//                         </p>
//                         <br />
//                         <br />

//                         <p className="description">
//                             Electronic device diagnostics, analog and digital
//                             circuit fundamentals, AC/DC circuits, electronic
//                             component diagnosis, soldering and component
//                             replacement, SMD component familiarity,
//                             multimeters, oscilloscopes, circuit schematic
//                             interpretation, microcontroller-based project work
//                         </p>
//                     </section>

//                     <section className="scroll-section s8 mt-32">
//                         <p className="focus-text">
//                             08. Professional Strengths
//                         </p>

//                         <p className="description">
//                             <strong>Application development:</strong>
//                             {' '}working across frontend and backend layers.
//                             <br />
//                             <strong>Integration:</strong>
//                             {' '}connecting APIs, databases, and application
//                             components.
//                             <br />
//                             <strong>Testing and debugging:</strong>
//                             {' '}checking application behavior and
//                             investigating implementation issues.
//                             <br />
//                             <strong>Systems understanding:</strong>
//                             {' '}applying software, networking, and hardware
//                             knowledge where relevant.
//                             <br />
//                             <strong>Adaptability:</strong>
//                             {' '}learning unfamiliar tools and technologies
//                             to address practical requirements.
//                             <br />
//                             <strong>Technical communication:</strong>
//                             {' '}explaining issues and following structured
//                             troubleshooting processes.
//                         </p>
//                     </section>
//                 </div>
//             </div>

//             <section
//                 className="about-strengths mx-9"
//                 aria-labelledby="strengths-title"
//             >
//                 <div className="about-strengths__header">
//                     <span className="about-strengths__eyebrow">
//                         PROFESSIONAL PROFILE
//                     </span>

//                     <h2
//                         id="strengths-title"
//                         className="about-strengths__title"
//                     >
//                         My core <span>strengths</span>
//                     </h2>

//                     <p className="about-strengths__intro">
//                         A software development foundation supported by
//                         application integration, systematic troubleshooting,
//                         and practical experience across technical environments.
//                     </p>
//                 </div>

//                 <div className="about-strengths__grid">
//                     <article className="about-strength">
//                         <span className="about-strength__number">01</span>
//                         <div>
//                             <h3>Full-Stack Application Development</h3>
//                             <p>
//                                 Developing web application interfaces and
//                                 contributing to backend functionality, APIs,
//                                 and database-driven features.
//                             </p>
//                         </div>
//                     </article>

//                     <article className="about-strength">
//                         <span className="about-strength__number">02</span>
//                         <div>
//                             <h3>Backend & Data Integration</h3>
//                             <p>
//                                 Working with application services, API
//                                 integration, data persistence, and database
//                                 concepts to support complete application
//                                 workflows.
//                             </p>
//                         </div>
//                     </article>

//                     <article className="about-strength">
//                         <span className="about-strength__number">03</span>
//                         <div>
//                             <h3>Structured Troubleshooting</h3>
//                             <p>
//                                 Applying a methodical approach to investigating
//                                 application errors, network issues, and
//                                 electronics faults.
//                             </p>
//                         </div>
//                     </article>

//                     <article className="about-strength">
//                         <span className="about-strength__number">04</span>
//                         <div>
//                             <h3>Technical Adaptability</h3>
//                             <p>
//                                 Drawing on software, telecommunications, and
//                                 IoT training to understand system interactions
//                                 and learn the tools required by a project.
//                             </p>
//                         </div>
//                     </article>
//                 </div>

//                 <aside className="about-strengths__note">
//                     <span className="about-strengths__note-label">
//                         SKILLS & PROFICIENCY
//                     </span>
//                     <p>
//                         Technologies listed here reflect a combination of
//                         professional experience, independent projects, training,
//                         and technical familiarity. The inclusion of a technology
//                         does not imply expert-level proficiency or that it was
//                         used in every professional role. Hands-on experience
//                         should be discussed in the context of the relevant
//                         project or responsibility.
//                     </p>
//                 </aside>
//             </section>
//         </>
//     )
// }

// 'use client';

// import React from 'react';
// import './skills.css';
// import {
//     Code2,
//     Database,
//     Workflow,
//     Cpu,
//     Network,
//     CircuitBoard,
//     Wrench,
//     FlaskConical,
// } from 'lucide-react';
// import SectionHeading from '@/components/ui/SectionHead/SectionHead';

// const icons = [
//     Code2,          // 01. Full-Stack Development
//     Database,       // 02. Backend, APIs & Databases
//     Workflow,       // 03. Additional Backend Technologies
//     FlaskConical,   // 04. Testing & Development Practices
//     Cpu,            // 05. IoT & Embedded Systems
//     Network,        // 06. Networking & Telecommunications
//     CircuitBoard,   // 07. Electronics & Hardware
//     Wrench,         // 08. Professional Strengths
// ];

// export default function SkillsPage() {
//     return (
//         <>
//             <div className="sk-body mt-64">
//                 <div className="my-52 ml-7">
//                     <SectionHeading
//                         number="01"
//                         eyebrow="TECHNICAL SKILLS"
//                         title="Full-Stack Development & "
//                         highlight="Integration."
//                         description="My primary focus is web application development, with an emphasis on backend functionality, REST APIs, databases, and application integration. My wider technical background includes testing, networking, IoT training, and electronics troubleshooting."
//                         align="left"
//                     />
//                 </div>

//                 {/* Sticky technical visuals */}
//                 <div className="sticky-visual">
//                     {icons.map((Icon, index) => (
//                         <div
//                             key={index}
//                             className={`shape-container shape-${index + 1} mt-32`}
//                         >
//                             <Icon className="system-icon" />
//                         </div>
//                     ))}
//                 </div>

//                 {/* Skills content */}
//                 <div className="content">
//                     <section className="scroll-section s1">
//                         <p className="focus-text">
//                             01. Full-Stack Web Development
//                         </p>
//                         <br />
//                         <br />

//                         <p>
//                             My main development focus is building web
//                             application features, creating reusable
//                             interfaces, and connecting frontend experiences
//                             to backend services and application data.
//                             My commercial experience and independent work
//                             include modern JavaScript frameworks, CMS-driven
//                             websites, and existing application maintenance.
//                         </p>
//                         <br />
//                         <br />

//                         <p className="description">
//                             <strong>Core:</strong>{' '}
//                             JavaScript, TypeScript, React, Next.js, Node.js
//                             <br />
//                             <strong>Frontend:</strong>{' '}
//                             HTML5, CSS3, responsive design, reusable UI
//                             components, Redux Toolkit
//                             <br />
//                             <strong>Backend frameworks:</strong>{' '}
//                             NestJS, Express.js
//                             <br />
//                             <strong>CMS & application work:</strong>{' '}
//                             Strapi, Payload CMS
//                         </p>
//                     </section>

//                     <section className="scroll-section s2 mt-32">
//                         <p className="focus-text">
//                             02. Backend, APIs & Databases
//                         </p>
//                         <br />
//                         <br />

//                         <p>
//                             I work across server-side functionality, API
//                             development and integration, data persistence,
//                             and application workflows. My experience includes
//                             document and relational databases, ORM tools,
//                             authentication-related implementation, and
//                             connecting applications with external services.
//                         </p>
//                         <br />
//                         <br />

//                         <p className="description">
//                             <strong>Backend:</strong>{' '}
//                             Node.js, NestJS, Express.js, REST APIs
//                             <br />
//                             <strong>Databases:</strong>{' '}
//                             MongoDB, PostgreSQL, MySQL, SQL Server
//                             <br />
//                             <strong>Data access:</strong>{' '}
//                             Prisma, TypeORM, Mongoose, data modeling
//                             <br />
//                             <strong>Authentication & security:</strong>{' '}
//                             JWT, role-based access control, authentication
//                             fundamentals
//                             <br />
//                             <strong>Integrations:</strong>{' '}
//                             MongoDB Atlas, Cloudinary, external APIs and
//                             services
//                         </p>
//                     </section>

//                     <section className="scroll-section s3 mt-32">
//                         <p className="focus-text">
//                             03. Additional Backend Technologies
//                         </p>
//                         <br />
//                         <br />

//                         <p>
//                             My broader development background includes
//                             experience with .NET technologies and exposure
//                             to other server-side ecosystems. These skills
//                             support my understanding of different application
//                             architectures, but my primary professional
//                             direction is JavaScript and TypeScript development.
//                         </p>
//                         <br />
//                         <br />

//                         <p className="description">
//                             <strong>.NET:</strong>{' '}
//                             C#, ASP.NET Core Web API, Entity Framework,
//                             SQL Server, authentication and JWT concepts                            <br />
//                             <strong>Other technologies:</strong>{' '}
//                             Python, Django
//                             <br />
//                             <strong>Foundations:</strong>{' '}
//                             MVC architecture, object-oriented programming,
//                             data structures, algorithms, backend development
//                             fundamentals
//                         </p>
//                     </section>

//                     <section className="scroll-section s4 mt-32">
//                         <p className="focus-text">
//                             04. Testing & Development Practices
//                         </p>
//                         <br />
//                         <br />

//                         <p>
//                             Manual testing and API validation.
//                             <br />
//                             Automated testing with Jest.
//                             <br />
//                             Unit-testing fundamentals.
//                             <br />
//                             Debugging and functional verification.
//                         </p>
//                         <br />
//                         <br />

//                         <p className="description">
//                             <strong>Testing:</strong>{' '}
//                             Postman, manual API testing, functional testing,
//                             Jest, unit testing fundamentals
//                             <br />
//                             <strong>Development workflow:</strong>{' '}
//                             Git, debugging, environment configuration,
//                             code organization, maintainability
//                             <br />
//                             <strong>Additional foundations:</strong>{' '}
//                             technical documentation, deployment concepts,
//                             basic Docker and CI/CD familiarity
//                         </p>
//                     </section>

//                     <section className="scroll-section s5 mt-32">
//                         <p className="focus-text">
//                             05. IoT Applications & Embedded Systems
//                         </p>
//                         <br />
//                         <br />

//                         <p>
//                             My IoT knowledge comes from technical training
//                             and project work involving connected devices,
//                             communication protocols, and application-level
//                             integration. This is a supporting technical
//                             foundation rather than a claim of dedicated
//                             professional IoT engineering employment.
//                         </p>
//                         <br />
//                         <br />

//                         <p className="description">
//                             <strong>Communication:</strong>{' '}
//                             MQTT, HTTP, device telemetry concepts
//                             <br />
//                             <strong>Platforms:</strong>{' '}
//                             ThingsBoard, ThingWorx, Master of Things,
//                             AWS IoT and Azure IoT Hub familiarity
//                             <br />
//                             <strong>Hardware & embedded:</strong>{' '}
//                             Arduino, PIC16F87XA, Embedded C / MikroC,
//                             sensor and device integration concepts,
//                             FreeRTOS exposure
//                             <br />
//                             <strong>Data workflows:</strong>{' '}
//                             IoT dashboards, monitoring concepts, cloud-based
//                             data processing fundamentals
//                         </p>
//                     </section>

//                     <section className="scroll-section s6 mt-32">
//                         <p className="focus-text">
//                             06. Networking, Linux & Telecommunications
//                         </p>
//                         <br />
//                         <br />

//                         <p>
//                             My telecommunications support experience involved
//                             connectivity troubleshooting, router configuration,
//                             incident handling, and service-level requirements.
//                             This background helps me understand network-related
//                             issues that can affect applications and connected
//                             systems.
//                         </p>
//                         <br />
//                         <br />

//                         <p className="description">
//                             <strong>Networking:</strong>{' '}
//                             TCP/IP, DHCP, VLANs, NAT, PPPoE, router
//                             configuration and connectivity troubleshooting
//                             <br />
//                             <strong>Systems:</strong>{' '}
//                             Linux fundamentals, Bash scripting fundamentals
//                             <br />
//                             <strong>Telecommunications:</strong>{' '}
//                             VoIP and SIP concepts, familiarity with Asterisk,
//                             FreePBX, Yeastar and related systems
//                             <br />
//                             <strong>Operations:</strong>{' '}
//                             incident handling, customer support, service-level
//                             and performance requirements
//                         </p>
//                     </section>

//                     <section className="scroll-section s7 mt-32">
//                         <p className="focus-text">
//                             07. Electronics & Hardware Troubleshooting
//                         </p>
//                         <br />
//                         <br />

//                         <p>
//                             My electronics technician experience developed
//                             practical skills in fault isolation, component
//                             diagnosis, and electronic device repair. These
//                             skills complement my software background by
//                             reinforcing systematic diagnosis and
//                             problem-solving.
//                         </p>
//                         <br />
//                         <br />

//                         <p className="description">
//                             Electronic device diagnostics, analog and digital
//                             circuit fundamentals, AC/DC circuits, component
//                             diagnosis, soldering and component replacement,
//                             SMD component familiarity, multimeters,
//                             oscilloscopes, circuit schematic interpretation,
//                             microcontroller-based project work
//                         </p>
//                     </section>

//                     <section className="scroll-section s8 mt-32">
//                         <p className="focus-text">
//                             08. Engineering & Professional Competencies
//                         </p>
//                         <br />
//                         <br />

//                         <p>
//                             <strong>Application development:</strong>
//                             {' '}working across frontend and backend layers.
//                             <br />
//                             <strong>API and data integration:</strong>
//                             {' '}connecting services, databases, and
//                             application components.
//                             <br />
//                             <strong>Testing and debugging:</strong>
//                             {' '}checking behavior and investigating
//                             implementation issues.
//                             <br />
//                             <strong>Systems troubleshooting:</strong>
//                             {' '}applying structured diagnosis to software,
//                             network, and hardware problems.
//                             <br />
//                             <strong>Technical adaptability:</strong>
//                             {' '}learning tools and technologies to address
//                             practical requirements.
//                             <br />
//                             <strong>Collaboration:</strong>
//                             {' '}working with technical colleagues and
//                             communicating with customers and business teams.
//                         </p>
//                     </section>
//                 </div>
//             </div>

//             <section
//                 className="about-strengths mx-9"
//                 aria-labelledby="strengths-title"
//             >
//                 <div className="about-strengths__header">
//                     <span className="about-strengths__eyebrow">
//                         PROFESSIONAL PROFILE
//                     </span>

//                     <h2
//                         id="strengths-title"
//                         className="about-strengths__title"
//                     >
//                         My core <span>strengths</span>
//                     </h2>

//                     <p className="about-strengths__intro">
//                         A software development foundation supported by
//                         backend and API work, database integration,
//                         systematic troubleshooting, and experience across
//                         different technical environments.
//                     </p>
//                 </div>

//                 <div className="about-strengths__grid">
//                     <article className="about-strength">
//                         <span className="about-strength__number">01</span>
//                         <div>
//                             <h3>Full-Stack Application Development</h3>
//                             <p>
//                                 Building web interfaces and contributing
//                                 to backend functionality, APIs, and
//                                 database-driven application features.
//                             </p>
//                         </div>
//                     </article>

//                     <article className="about-strength">
//                         <span className="about-strength__number">02</span>
//                         <div>
//                             <h3>Backend & Data Integration</h3>
//                             <p>
//                                 Working with server-side functionality,
//                                 REST APIs, databases, CMS platforms,
//                                 and external services to support
//                                 application workflows.
//                             </p>
//                         </div>
//                     </article>

//                     <article className="about-strength">
//                         <span className="about-strength__number">03</span>
//                         <div>
//                             <h3>Structured Troubleshooting</h3>
//                             <p>
//                                 Investigating application errors, network
//                                 connectivity issues, and electronics faults
//                                 through a methodical problem-solving approach.
//                             </p>
//                         </div>
//                     </article>

//                     <article className="about-strength">
//                         <span className="about-strength__number">04</span>
//                         <div>
//                             <h3>Technical Adaptability</h3>
//                             <p>
//                                 Drawing on software development, technical
//                                 training, and systems experience to understand
//                                 requirements and work across related technologies.
//                             </p>
//                         </div>
//                     </article>
//                 </div>

//                 <aside className="about-strengths__note">
//                     <span className="about-strengths__note-label">
//                         SKILLS & PROFICIENCY
//                     </span>
//                     <p>
//                         This profile combines professional experience,
//                         freelance and independent projects, technical
//                         training, and foundational knowledge. Not every
//                         listed technology was used in a commercial role.
//                         Proficiency varies by technology, and the relevant
//                         project or responsibility provides the best context
//                         for evaluating hands-on experience.
//                     </p>
//                 </aside>
//             </section>
//         </>
//     );
// }

'use client';

import React from 'react';
import './skills.css';

import {
    Code2,
    Database,
    Workflow,
    FlaskConical,
    Cpu,
    Network,
    CircuitBoard,
    Wrench,
} from 'lucide-react';

import SectionHeading from '@/components/ui/SectionHead/SectionHead';

const icons = [
    Code2,          // 01. Full-Stack Development
    Database,       // 02. Backend, APIs & Databases
    Workflow,       // 03. Additional Development Technologies
    Network,        // 04. DevOps, Linux & Infrastructure
    FlaskConical,   // 05. Testing & Development Practices
    Cpu,            // 06. IoT & Embedded Systems
    Network,        // 07. Networking & Telecommunications
    CircuitBoard,   // 08. Electronics & Hardware
];

export default function SkillsPage() {
    return (
        <>
            <div className="sk-body mt-64">
                <div className="my-52 ml-7">
                    <SectionHeading
                        number="01"
                        eyebrow="TECHNICAL SKILLS"
                        title="Full-Stack Development & "
                        highlight="Systems Integration."
                        description="My primary focus is full-stack application development, with an emphasis on backend services, APIs, databases, and application integration. My broader technical foundation includes Linux, infrastructure, networking, IoT, embedded systems, and electronics."
                        align="left"
                    />
                </div>

                {/* Sticky technical visuals */}
                <div className="sticky-visual">
                    {icons.map((Icon, index) => (
                        <div
                            key={index}
                            className={`shape-container shape-${index + 1} mt-32`}
                        >
                            <Icon className="system-icon" />
                        </div>
                    ))}
                </div>

                {/* Skills content */}
                <div className="content">

                    {/* 01. Full-Stack Development */}
                    <section className="scroll-section s1">
                        <p className="focus-text">
                            01. Full-Stack Web Development
                        </p>

                        <br />
                        <br />

                        <p>
                            My primary development focus is building business
                            web applications, developing reusable interfaces,
                            and connecting frontend experiences with backend
                            services and application data. My experience spans
                            commercial development, freelance projects, CMS
                            integration, and existing application maintenance.
                        </p>

                        <br />
                        <br />

                        <p className="description">
                            <strong>Core:</strong>{' '}
                            JavaScript, TypeScript, React, Next.js, Node.js
                            <br />
                            <strong>Frontend:</strong>{' '}
                            HTML5, CSS3, responsive design, reusable UI
                            components, Redux Toolkit
                            <br />
                            <strong>Backend frameworks:</strong>{' '}
                            NestJS, Express.js
                            <br />
                            <strong>CMS & application development:</strong>{' '}
                            Strapi, Payload CMS, WordPress
                        </p>
                    </section>

                    {/* 02. Backend, APIs & Databases */}
                    <section className="scroll-section s2 mt-32">
                        <p className="focus-text">
                            02. Backend, APIs & Databases
                        </p>

                        <br />
                        <br />

                        <p>
                            Working across server-side functionality, REST
                            APIs, data persistence, authentication, and
                            application integration. My experience includes
                            relational and document databases, data-access
                            tools, and connecting applications with external
                            services.
                        </p>

                        <br />
                        <br />

                        <p className="description">
                            <strong>Backend:</strong>{' '}
                            Node.js, NestJS, Express.js, REST APIs
                            <br />
                            <strong>Databases:</strong>{' '}
                            MongoDB, PostgreSQL, MySQL, SQL Server
                            <br />
                            <strong>Data access:</strong>{' '}
                            Prisma, TypeORM, Mongoose, data modeling
                            <br />
                            <strong>Authentication:</strong>{' '}
                            JWT, authentication fundamentals, role-based
                            access control
                            <br />
                            <strong>Integrations:</strong>{' '}
                            MongoDB Atlas, Cloudinary, external APIs and
                            services
                        </p>
                    </section>

                    {/* 03. Additional Development Technologies */}
                    <section className="scroll-section s3 mt-32">
                        <p className="focus-text">
                            03. Additional Development Technologies
                        </p>

                        <br />
                        <br />

                        <p>
                            My broader development background includes
                            experience and project-based exposure to different
                            backend ecosystems. These technologies complement
                            my primary JavaScript and TypeScript direction and
                            strengthen my understanding of application
                            architecture and programming concepts.
                        </p>

                        <br />
                        <br />

                        <p className="description">
                            <strong>.NET:</strong>{' '}
                            C#, ASP.NET Core Web API, Entity Framework,
                            SQL Server, authentication and JWT concepts
                            <br />
                            <strong>Python:</strong>{' '}
                            Python 3, Django
                            <br />
                            <strong>Programming foundations:</strong>{' '}
                            C/C++, object-oriented programming, MVC,
                            data structures, algorithms
                        </p>
                    </section>

                    {/* 04. DevOps, Linux & Infrastructure */}
                    <section className="scroll-section s4 mt-32">
                        <p className="focus-text">
                            04. DevOps, Linux & Infrastructure
                        </p>

                        <br />
                        <br />

                        <p>
                            My infrastructure foundation supports an
                            understanding of how applications operate within
                            server environments. It includes Linux
                            administration fundamentals, command-line tools,
                            web server concepts, version control, and
                            introductory deployment practices.
                        </p>

                        <br />
                        <br />

                        <p className="description">
                            <strong>Operating systems:</strong>{' '}
                            Linux environments, basic system administration
                            <br />
                            <strong>Command line:</strong>{' '}
                            Bash scripting fundamentals
                            <br />
                            <strong>Web infrastructure:</strong>{' '}
                            Apache2, web server fundamentals
                            <br />
                            <strong>Development operations:</strong>{' '}
                            Git, GitHub, environment configuration,
                            deployment fundamentals
                            <br />
                            <strong>DevOps concepts:</strong>{' '}
                            Docker and CI/CD introductory familiarity
                        </p>
                    </section>

                    {/* 05. Testing & Development Practices */}
                    <section className="scroll-section s5 mt-32">
                        <p className="focus-text">
                            05. Testing & Development Practices
                        </p>

                        <br />
                        <br />

                        <p>
                            Applying structured testing and debugging
                            practices to verify application behavior,
                            investigate defects, and improve implementation
                            quality throughout development.
                        </p>

                        <br />
                        <br />

                        <p className="description">
                            <strong>API & functional testing:</strong>{' '}
                            Postman, manual API validation, functional checks
                            <br />
                            <strong>Automated testing:</strong>{' '}
                            Jest and unit-testing fundamentals
                            <br />
                            <strong>Debugging:</strong>{' '}
                            Application troubleshooting and issue
                            investigation
                            <br />
                            <strong>Development workflow:</strong>{' '}
                            Git, code organization, technical documentation,
                            maintainability
                        </p>
                    </section>

                    {/* 06. IoT & Embedded Systems */}
                    <section className="scroll-section s6 mt-32">
                        <p className="focus-text">
                            06. IoT & Embedded Systems
                        </p>

                        <br />
                        <br />

                        <p>
                            My IoT background comes from technical training
                            and project work involving connected devices,
                            communication protocols, embedded programming,
                            and application-level integration. It provides
                            additional understanding of how physical devices
                            exchange data with software platforms.
                        </p>

                        <br />
                        <br />

                        <p className="description">
                            <strong>Communication:</strong>{' '}
                            MQTT, HTTP, device telemetry concepts
                            <br />
                            <strong>IoT platforms:</strong>{' '}
                            ThingsBoard, ThingWorx, Master of Things,
                            AWS IoT and Azure IoT Hub familiarity
                            <br />
                            <strong>Embedded development:</strong>{' '}
                            Arduino, PIC16F87XA, Embedded C, MikroC,
                            FreeRTOS exposure
                            <br />
                            <strong>Device integration:</strong>{' '}
                            Sensors, connected devices, data acquisition,
                            application integration
                            <br />
                            <strong>Data workflows:</strong>{' '}
                            IoT dashboards, monitoring and cloud data
                            processing fundamentals
                        </p>
                    </section>

                    {/* 07. Networking & Telecommunications */}
                    <section className="scroll-section s7 mt-32">
                        <p className="focus-text">
                            07. Networking & Telecommunications
                        </p>

                        <br />
                        <br />

                        <p>
                            My telecommunications support experience involved
                            diagnosing connectivity issues, troubleshooting
                            routers and network services, and handling
                            technical incidents in an ISP environment.
                            This background helps me understand the network
                            layer underlying web applications and connected
                            systems.
                        </p>

                        <br />
                        <br />

                        <p className="description">
                            <strong>Networking:</strong>{' '}
                            TCP/IP, DHCP, VLANs, NAT, PPPoE, router
                            configuration and connectivity troubleshooting
                            <br />
                            <strong>Telecommunications:</strong>{' '}
                            VoIP, SIP concepts, familiarity with Asterisk,
                            FreePBX and Yeastar
                            <br />
                            <strong>Network operations:</strong>{' '}
                            Incident handling, CRM workflows, customer
                            support, service-level requirements
                        </p>
                    </section>

                    {/* 08. Electronics & Hardware */}
                    <section className="scroll-section s8 mt-32">
                        <p className="focus-text">
                            08. Electronics & Hardware Troubleshooting
                        </p>

                        <br />
                        <br />

                        <p>
                            My electronics technician experience developed
                            practical skills in hardware diagnostics,
                            component-level troubleshooting, circuit
                            fundamentals, and systematic fault isolation.
                            These foundations also support my understanding
                            of embedded and connected-device systems.
                        </p>

                        <br />
                        <br />

                        <p className="description">
                            <strong>Electronics:</strong>{' '}
                            Analog and digital circuits, AC/DC fundamentals
                            <br />
                            <strong>Hardware diagnostics:</strong>{' '}
                            Component testing, fault isolation, circuit
                            troubleshooting
                            <br />
                            <strong>Repair techniques:</strong>{' '}
                            Soldering, component replacement, SMD familiarity
                            <br />
                            <strong>Test instruments:</strong>{' '}
                            Multimeters, oscilloscopes
                            <br />
                            <strong>Technical interpretation:</strong>{' '}
                            Circuit schematics and microcontroller-based
                            project work
                        </p>
                    </section>
                </div>
            </div>

            {/* Professional strengths */}
            <section
                className="about-strengths mx-9"
                aria-labelledby="strengths-title"
            >
                <div className="about-strengths__header">
                    <span className="about-strengths__eyebrow">
                        PROFESSIONAL PROFILE
                    </span>

                    <h2
                        id="strengths-title"
                        className="about-strengths__title"
                    >
                        My core <span>strengths</span>
                    </h2>

                    <p className="about-strengths__intro">
                        Combining application development with backend
                        integration, infrastructure awareness, and
                        systematic technical problem-solving.
                    </p>
                </div>

                <div className="about-strengths__grid">
                    <article className="about-strength">
                        <span className="about-strength__number">01</span>
                        <div>
                            <h3>Full-Stack Development</h3>
                            <p>
                                Building web applications across frontend,
                                backend, APIs, and database-driven workflows.
                            </p>
                        </div>
                    </article>

                    <article className="about-strength">
                        <span className="about-strength__number">02</span>
                        <div>
                            <h3>System & Data Integration</h3>
                            <p>
                                Connecting application components, databases,
                                external services, and connected systems.
                            </p>
                        </div>
                    </article>

                    <article className="about-strength">
                        <span className="about-strength__number">03</span>
                        <div>
                            <h3>Technical Troubleshooting</h3>
                            <p>
                                Investigating software, network, and hardware
                                issues through structured diagnosis.
                            </p>
                        </div>
                    </article>

                    <article className="about-strength">
                        <span className="about-strength__number">04</span>
                        <div>
                            <h3>Cross-Domain Technical Understanding</h3>
                            <p>
                                Applying knowledge across software,
                                infrastructure, networking, electronics,
                                and connected devices.
                            </p>
                        </div>
                    </article>
                </div>

                <aside className="about-strengths__note">
                    <span className="about-strengths__note-label">
                        SKILLS & PROFICIENCY
                    </span>
                    <p>
                        This profile combines professional experience,
                        freelance and personal projects, technical training,
                        and foundational knowledge. Not every listed
                        technology was used in a commercial role.
                        Proficiency varies by technology and is best
                        understood through the relevant projects and
                        responsibilities.
                    </p>
                </aside>
            </section>
        </>
    );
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






















// /* ===============================
//    Config & Variables
// ================================ */
// :root {
//   /* --bg: #080808; */
//   --text-muted: #444;
//   --text-light: #e5e5e5;
//   --accent: #d4c5a3;

//   timeline-scope: --s1, --s2, --s3, --s4, --s5, --s6, --s7;
// }

// /* ===============================
//    Base / Reset
// ================================ */

// .sk-body {
//   /* margin: 0; */
//   /* margin-top: -80%; */
//   padding: 0;
//   max-width: 100%;
//   overflow-x: clip; /* STRONGER than hidden */
//   /* background: var(--bg); */
//   color: var(--text-light);
//   font-family: "Manrope", sans-serif;
//   -webkit-font-smoothing: antialiased;
// }

// /* ===============================
//    Sticky Visual (Desktop)
// ================================ */
// .sticky-visual {
//   position: fixed;
//   top: 0;
//   right: 0;
//   width: 50%;
//   height: 100svh; /* mobile-safe */
//   display: grid;
//   place-items: center;
//   z-index: 10;
//   pointer-events: none;
//   border-left: 1px solid rgba(255, 255, 255, 0.05);
//   overflow: hidden;
// }

// /* ===============================
//    Shapes Container
// ================================ */
// .shape-container {
//   position: absolute;
//   width: clamp(200px, 60vw, 400px);
//   height: clamp(200px, 60vw, 400px);
//   display: grid;
//   place-items: center;
//   opacity: 0;

//   animation-name: shape-fade;
//   animation-fill-mode: both;
//   animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
// }

// /* Timeline bindings */
// .shape-1 {
//   animation-timeline: --s1;
// }
// .shape-2 {
//   animation-timeline: --s2;
// }
// .shape-3 {
//   animation-timeline: --s3;
// }
// .shape-4 {
//   animation-timeline: --s4;
// }
// .shape-5 {
//   animation-timeline: --s5;
// }
// .shape-6 {
//   animation-timeline: --s6;
// }
// .shape-7 {
//   animation-timeline: --s7;
// }

// /* ===============================
//    Content (Left)
// ================================ */
// .content {
//   width: 50%;
//   padding-bottom: 20svh;
//   position: relative;
//   z-index: 20;
// }

// /* min-height: 90svh; */
// /* header {
//   display: flex;
//   align-items: center;
//   padding-left: 10vw;
// } */

// .scroll-section {
//   min-height: 70svh;
//   display: flex;
//   flex-direction: column;
//   justify-content: center;
//   padding-left: 10vw;
//   padding-right: 2rem;

//   view-timeline-axis: block;
//   view-timeline-inset: 40% 40%;
// }

// /* Timeline names */
// .s1 {
//   view-timeline-name: --s1;
// }
// .s2 {
//   view-timeline-name: --s2;
// }
// .s3 {
//   view-timeline-name: --s3;
// }
// .s4 {
//   view-timeline-name: --s4;
// }
// .s5 {
//   view-timeline-name: --s5;
// }
// .s6 {
//   view-timeline-name: --s6;
// }
// .s7 {
//   view-timeline-name: --s7;
// }

// .closing-section {
//   min-height: 60svh;
//   display: flex;
//   align-items: center;
//   padding-left: 10vw;
//   border-top: 1px solid rgba(255, 255, 255, 0.1);
//   /* margin-top: 10svh; */
// }

// /* ===============================
//    Typography
// ================================ */
// /* .sk-h1 {
//   font-size: 1.5rem;
//   letter-spacing: 0.2em;
//   text-transform: uppercase;
//   font-weight: 300;
//   margin: 0;
//   color: var(--accent);
//   opacity: 0.8;
// } */

// /* .title-large {
//   display: block;
//   font-size: clamp(3rem, 6vw, 5rem);
//   font-weight: 800;
//   letter-spacing: -0.02em;
//   line-height: 1;
// } */

// .focus-text {
//   font-size: clamp(2rem, 5vw, 3.5rem);
//   font-weight: 600;
//   line-height: 1.1;
//   /* color: white; */
//   color: var(--accent);

//   max-width: 32rem;
//   margin: 0;

//   animation: content-focus linear both;
//   animation-timeline: view();
//   animation-range: cover 0% cover 100%;
// }

// .description {
//   font-size: 1.2rem;
//   color: white;
//   /* margin-top: 1.5rem; */
//   max-width: 26rem;
//   line-height: 1.7;
//   font-weight: 300;
//   border-left: 2px solid var(--accent);
//   padding-left: 1.5rem;

//   animation: content-focus linear both;
//   animation-timeline: view();
//   animation-range: cover 0% cover 100%;
// }

// /* ===============================
//    Shapes (Responsive)
// ================================ */
// .circle-outline,
// .grid-lines,
// .balance,
// .light-orb {
//   width: clamp(180px, 55vw, 300px);
//   height: clamp(180px, 55vw, 300px);
// }

// .circle-outline {
//   border: 2px solid var(--text-light);
//   border-radius: 50%;
//   box-shadow: 0 0 60px rgba(255, 255, 255, 0.05);
// }

// .stone-block {
//   width: clamp(180px, 55vw, 260px);
//   height: clamp(240px, 65vw, 340px);
//   background: linear-gradient(135deg, #333, #111);
//   border-radius: 4px;
//   position: relative;
//   overflow: hidden;
// }

// .grid-lines {
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   gap: 20px;
// }

// .balance {
//   position: relative;
// }

// .b-circle {
//   position: absolute;
//   width: 50%;
//   height: 50%;
//   border-radius: 50%;
//   mix-blend-mode: exclusion;
// }

// /* ===============================
//    Progress Indicators
// ================================ */
// /* .desktop-progress {
//   position: absolute;
//   inset-inline-start: 0;
//   top: 0;
//   width: 3px;
//   height: 100%;
//   background: var(--accent);
//   transform-origin: top;
//   transform: scaleY(0);
//   animation: progress-grow linear;
//   animation-timeline: scroll();
// } */

// /* ===============================
//    Animations
// ================================ */
// @keyframes shape-fade {
//   entry 0% {
//     opacity: 0;
//     transform: translateY(40px) scale(0.7);
//   }
//   entry 100% {
//     opacity: 1;
//     transform: none;
//   }
//   exit 100% {
//     opacity: 0;
//     transform: translateY(-40px) scale(1.1);
//   }
// }

// @keyframes content-focus {
//   0% {
//     opacity: 0;
//     transform: scale(0.5) translateY(40px);
//   }
//   50% {
//     opacity: 1;
//     transform: none;
//   }
//   100% {
//     opacity: 0;
//     transform: scale(0.95) translateY(-40px);
//   }
// }

// /* @keyframes progress-grow {
//   to { transform: scaleY(1); }
// } */

// /* ===============================
//    Mobile Fix (CRITICAL)
// ================================ */
// @media (max-width: 768px) {
//   .sticky-visual {
//     position: absolute; /* FIX */
//     inset: 0;
//     width: 100%;
//     z-index: -1;
//     opacity: 0.12;
//     border-left: none;
//   }

//   .description {
//     /* margin-left: -9%; */
//     /* padding-right: 10%; */
//     /* padding-left: 0; */
//   }

//   .content {
//     width: 100%;
//     /* margin-left: 1.5rem; */
//   }

//   .scroll-section,
//   .closing-section {
//     /* padding-left: 1.5rem;
//     padding-right: 1.5rem; */
//   }

//   .desktop-progress {
//     display: none;
//   }
//   /*
//   .focus-text {
//     color: var(--accent);
//   } */

//   .system-icon {
//     width: clamp(180px, 55vw, 300px);
//     height: clamp(180px, 55vw, 300px);
//     stroke: var(--accent);
//     stroke-width: 2;

//     animation-name: shape-fade;
//     animation-fill-mode: both;
//     animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
//   }
// }

// .system-icon {
//   width: clamp(180px, 55vw, 300px);
//   height: clamp(180px, 55vw, 300px);
//   stroke: var(--accent);
//   stroke-width: 2;

//   animation-name: shape-fade;
//   animation-fill-mode: both;
//   animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
// }

// /* =========================================
//    ABOUT — CORE STRENGTHS
//    Premium Obsidian Gold | Responsive
//    ========================================= */

// .about-strengths {
//   --strength-gold: #e0bd78;
//   --strength-text: #c5cad2;
//   --strength-heading: #f7f7f8;
//   --strength-border: rgb(212 175 105 / 24%);

//   /* box-sizing: border-box; */
//   /* width: 95%;
//   max-width: 100%;
//   min-width: 0; */
//   margin-top: clamp(3rem, 7vw, 5.5rem);
//   color: var(--strength-text);
//   overflow-wrap: anywhere;
// }

// .about-strengths *,
// .about-strengths *::before,
// .about-strengths *::after {
//   box-sizing: border-box;
// }

// .about-strengths__header {
//   width: 100%;
//   max-width: 680px;
//   min-width: 0;
//   margin-bottom: clamp(1.75rem, 4vw, 3rem);
// }

// .about-strengths__eyebrow {
//   display: inline-block;
//   margin-bottom: 0.85rem;
//   color: var(--strength-gold);
//   font-size: 0.72rem;
//   font-weight: 700;
//   line-height: 1.6;
//   letter-spacing: 0.16em;
//   overflow-wrap: anywhere;
// }

// .about-strengths__title {
//   max-width: 100%;
//   margin: 0;
//   color: var(--strength-heading);
//   font-size: clamp(1.9rem, 5vw, 3.1rem);
//   font-weight: 600;
//   line-height: 1.2;
//   letter-spacing: -0.04em;
//   overflow-wrap: anywhere;
//   text-wrap: balance;
// }

// .about-strengths__title span {
//   color: var(--strength-gold);
// }

// .about-strengths__intro {
//   max-width: 560px;
//   margin: 1rem 0 0;
//   color: #c5cad2;
//   font-size: 1rem;
//   line-height: 1.8;
//   overflow-wrap: anywhere;
// }

// /* Responsive card grid */
// .about-strengths__grid {
//   display: grid;
//   grid-template-columns: repeat(2, minmax(0, 1fr));
//   gap: 1rem;
//   width: 100%;
//   min-width: 0;
// }

// /* Individual cards */
// .about-strength {
//   position: relative;
//   display: grid;
//   grid-template-columns: 2rem minmax(0, 1fr);
//   align-content: start;
//   align-items: start;
//   gap: 0.85rem;

//   width: 100%;
//   min-width: 0;
//   padding: clamp(1rem, 2.5vw, 1.5rem);

//   background: linear-gradient(145deg, rgb(27 35 47 / 96%), rgb(17 23 33 / 98%));

//   border: 1px solid var(--strength-border);
//   border-radius: 8px;

//   box-shadow:
//     inset 0 1px 0 rgb(255 255 255 / 3%),
//     0 8px 24px rgb(0 0 0 / 12%);

//   transition:
//     border-color 180ms ease,
//     background-color 180ms ease,
//     transform 180ms ease;
// }

// .about-strength:hover {
//   border-color: rgb(224 189 120 / 55%);
//   background: linear-gradient(145deg, rgb(34 42 54 / 98%), rgb(20 26 36 / 99%));
// }

// .about-strength__number {
//   display: grid;
//   place-items: center;

//   width: 2rem;
//   min-height: 2rem;
//   padding: 0.25rem;

//   color: #f1d69e;
//   background: rgb(212 175 105 / 12%);
//   border: 1px solid rgb(212 175 105 / 28%);
//   border-radius: 5px;

//   font-family: monospace;
//   font-size: 0.8rem;
//   font-weight: 700;
//   line-height: 1.2;
// }

// .about-strength > div {
//   min-width: 0;
// }

// .about-strength h3 {
//   margin: 0;
//   color: #f7f7f8;
//   font-size: clamp(0.98rem, 1.7vw, 1.12rem);
//   font-weight: 650;
//   line-height: 1.5;
//   letter-spacing: -0.015em;
//   overflow-wrap: anywhere;
//   hyphens: auto;
// }

// .about-strength p {
//   max-width: 100%;
//   margin: 0.65rem 0 0;
//   color: #c5cad2;
//   font-size: 0.93rem;
//   line-height: 1.8;
//   overflow-wrap: anywhere;
//   word-break: normal;
// }

// /* Skills accuracy note */
// .about-strengths__note {
//   display: grid;
//   grid-template-columns: minmax(0, 115px) minmax(0, 1fr);
//   align-items: start;
//   gap: 0.75rem 1rem;

//   width: 100%;
//   min-width: 0;
//   margin-top: 1.5rem;
//   padding: 1.25rem;

//   background: rgb(212 175 105 / 6%);
//   border: 1px solid rgb(212 175 105 / 22%);
//   border-left: 3px solid var(--strength-gold);
//   border-radius: 6px;
// }

// .about-strengths__note-label {
//   color: var(--strength-gold);
//   font-size: 0.7rem;
//   font-weight: 750;
//   line-height: 1.7;
//   letter-spacing: 0.09em;
//   overflow-wrap: anywhere;
// }

// .about-strengths__note p {
//   min-width: 0;
//   margin: 0;
//   color: #d0d4db;
//   font-size: 0.88rem;
//   line-height: 1.8;
//   overflow-wrap: anywhere;
// }

// /* Tablet and mobile */
// @media (max-width: 640px) {
//   .about-strengths__grid {
//     grid-template-columns: minmax(0, 1fr);
//     gap: 0.85rem;
//   }

//   .about-strength {
//     padding: 1.15rem;
//   }

//   .about-strengths__note {
//     grid-template-columns: minmax(0, 1fr);
//     gap: 0.45rem;
//     padding: 1rem;
//   }
// }

// /* Very narrow screens */
// @media (max-width: 360px) {
//   .about-strength {
//     grid-template-columns: 1.75rem minmax(0, 1fr);
//     gap: 0.65rem;
//     padding: 0.9rem;
//   }

//   .about-strength__number {
//     width: 1.75rem;
//     min-height: 1.75rem;
//     font-size: 0.72rem;
//   }

//   .about-strength h3 {
//     font-size: 0.95rem;
//   }

//   .about-strength p {
//     font-size: 0.88rem;
//   }
// }

// /* Accessible motion */
// @media (prefers-reduced-motion: no-preference) {
//   .about-strength:hover {
//     transform: translateY(-2px);
//   }
// }

// @media (prefers-reduced-motion: reduce) {
//   .about-strength {
//     transition: none;
//   }
// }

// /* Timeline bindings already exist */
// /* .shape-1 { animation-timeline: --s1; }
// .shape-2 { animation-timeline: --s2; }
// .shape-3 { animation-timeline: --s3; }
// .shape-4 { animation-timeline: --s4; }
// .shape-5 { animation-timeline: --s5; }
// .shape-6 { animation-timeline: --s6; } */




