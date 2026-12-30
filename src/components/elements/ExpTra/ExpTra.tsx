
// 'use client';

// // import KBtn from '@/components/ui/KBtn/KBtn';
// import './exp-tra.scss';

// const modules = [
//     {
//         number: '01',
//         icon: '◉',
//         category: 'IOT CLOUD & PLATFORMS',
//         title: 'IoT Cloud Platforms',
//         description:
//             'Building connected applications through IoT enablement platforms, telemetry pipelines, and cloud services.',
//         groups: [
//             {
//                 title: 'Platforms',
//                 skills: [
//                     'ThingsBoard',
//                     'Master of Things',
//                     'ThingWorx',
//                     'Google Cloud IoT Core',
//                     'AWS IoT & Azure IoT Hub',
//                 ],
//             },
//             {
//                 title: 'Data Processing',
//                 skills: [
//                     'Pub/Sub',
//                     'Cloud Storage',
//                     'Dataflow & Pipelines',
//                     'BigQuery',
//                     'Dataprep & Data Studio',
//                 ],
//             },
//         ],
//         footer: 'MQTT · Telemetry · Custom Events · Integrations',
//     },
//     {
//         number: '02',
//         icon: '⌘',
//         category: 'EMBEDDED ENGINEERING',
//         title: 'Embedded Systems & IoT',
//         description:
//             'Implementing microcontroller-based applications with sensors, electronic components, and connected devices.',
//         groups: [
//             {
//                 title: 'Development',
//                 skills: [
//                     'Arduino',
//                     'PIC16F87XA',
//                     'Proteus Simulation',
//                     'ANSI C / MikroC',
//                     'Sensors & Actuators',
//                 ],
//             },
//             {
//                 title: 'Connectivity',
//                 skills: [
//                     'LoRaWAN',
//                     'Sigfox',
//                     'NB-IoT',
//                     'Bluetooth Low Energy',
//                     'Zigbee',
//                 ],
//             },
//         ],
//         footer: 'LCD · Keypads · Motors · Switching · Low-Power Design',
//     },
//     {
//         number: '03',
//         icon: '</>',
//         category: 'SOFTWARE ENGINEERING',
//         title: 'Full-Stack Development',
//         description:
//             'Developing web applications and interfaces using modern JavaScript technologies and backend services.',
//         groups: [
//             {
//                 title: 'Web Development',
//                 skills: [
//                     'React.js',
//                     'Node.js',
//                     'JavaScript',
//                     'MERN Stack',
//                     'Apache HTTP Server',
//                 ],
//             },
//             {
//                 title: 'Backend & Data',
//                 skills: [
//                     'Python',
//                     'MySQL',
//                     'MongoDB',
//                     'Event Handling',
//                     'Database Integration',
//                 ],
//             },
//         ],
//         footer: 'Frontend Interfaces · APIs · Backend Logic · Databases',
//     },

// ];

// const technologies = [
//     'React.js',
//     'Node.js',
//     'MongoDB',
//     'Python',
//     'MySQL',
//     'Apache2',
//     'Arduino',
//     'Embedded C',
//     'MQTT',
//     'LoRaWAN',
//     'ThingWorx',
//     'ThingsBoard',
// ];

// export default function HandsOnTraining() {
//     return (
//         <section
//             className="hot-section"
//             id="hands-on-training"
//             aria-labelledby="hot-title"
//         >
//             <img src="https://upload.wikimedia.org/wikipedia/ar/archive/f/f9/20231126120517%21%D9%88%D8%B2%D8%A7%D8%B1%D8%A9_%D8%A7%D9%84%D8%A7%D8%AA%D8%B5%D8%A7%D9%84%D8%A7%D8%AA_%D9%88%D8%AA%D9%83%D9%86%D9%88%D9%84%D9%88%D8%AC%D9%8A%D8%A7_%D8%A7%D9%84%D9%85%D8%B9%D9%84%D9%88%D9%85%D8%A7%D8%AA.png" alt="" />

//             <div className="hot-container">
//                 {/* INTRO */}
//                 <header className="hot-hero">
//                     <div className="hot-hero-copy">
//                         <div className="hot-eyebrow">
//                             <span className="hot-eyebrow-line" />
//                             <span>ITI SCHOLARSHIP</span>
//                             <span className="hot-eyebrow-line" />
//                         </div>

//                         <h2 id="hot-title">
//                             IoT &amp; <span>Software Engineering</span>
//                         </h2>

//                         <h3>Hands-On Training &amp; Technical Development</h3>
//                         <h3>
//                             Information Technology Institution
//                             <br />
//                             of
//                             <br />
//                             Egyptian Ministry of Communications and Information Technology</h3>

//                         <p>
//                             Exploring the intersection of connected devices, embedded
//                             systems, cloud platforms, and full-stack software
//                             development through practical technical training.
//                         </p>

//                         <div className="hot-hero-tags">
//                             <span>IoT Engineering</span>
//                             <span>Embedded Systems</span>
//                             <span>Full-Stack Development</span>
//                         </div>
//                     </div>

//                     <div className="hot-orbit" aria-hidden="true">
//                         {/* <div className="hot-orbit-ring hot-orbit-ring-one" />
//                         <div className="hot-orbit-ring hot-orbit-ring-two" />
//                         <div className="hot-orbit-center">
//                             <span className="hot-orbit-icon">⌘</span>
//                             <span className="hot-orbit-iot">IoT</span>
//                             <span className="hot-orbit-caption">
//                                 CONNECTED SYSTEMS
//                             </span>
//                         </div>
//                         <span className="hot-orbit-node hot-node-one">C</span>
//                         <span className="hot-orbit-node hot-node-two">{'</>'}</span>
//                         <span className="hot-orbit-node hot-node-three">↗</span> */}
//                         <img src={"https://iti-talent-summit.lovable.app/__l5e/assets-v1/897bf220-ecda-4f37-a566-6f08915b854e/iti-logo-color.png"} />
//                     </div>
//                 </header>

//                 {/* TRAINING CARDS */}
//                 <div className="hot-grid">
//                     {modules.map((module) => (
//                         <article className="hot-card" key={module.number}>
//                             <div className="hot-card-top">
//                                 <div className="hot-card-icon" aria-hidden="true">
//                                     {module.icon}
//                                 </div>

//                                 <div className="hot-card-heading">
//                                     <span className="hot-card-number">
//                                         {module.number}
//                                     </span>
//                                     <span className="hot-card-category">
//                                         {module.category}
//                                     </span>
//                                     <h3>{module.title}</h3>
//                                 </div>
//                             </div>

//                             <p className="hot-card-description">
//                                 {module.description}
//                             </p>

//                             <div className="hot-card-groups">
//                                 {module.groups.map((group) => (
//                                     <div className="hot-skill-group" key={group.title}>
//                                         <h4>
//                                             <span className="hot-mini-mark">✳</span>
//                                             {group.title}
//                                         </h4>

//                                         <ul>
//                                             {group.skills.map((skill) => (
//                                                 <li key={skill}>{skill}</li>
//                                             ))}
//                                         </ul>
//                                     </div>
//                                 ))}
//                             </div>

//                             <div className="hot-card-footer">
//                                 <span className="hot-footer-dot" />
//                                 <p>{module.footer}</p>
//                             </div>
//                         </article>
//                     ))}
//                 </div>

//                 {/* TECHNOLOGY STRIP */}
//                 <div className="hot-tech-strip">
//                     <div className="hot-tech-heading">
//                         <span className="hot-heading-accent" />
//                         <div>
//                             <span>TECH STACK</span>
//                             <h3>Technology Coverage</h3>
//                         </div>
//                     </div>

//                     <div className="hot-tech-list">
//                         {technologies.map((technology, index) => (
//                             <span className="hot-tech-chip" key={technology}>
//                                 <span className="hot-tech-index">
//                                     {String(index + 1).padStart(2, '0')}
//                                 </span>
//                                 {technology}
//                             </span>
//                         ))}
//                     </div>
//                 </div>

//                 {/* PRACTICAL APPLICATION */}
//                 <div className="hot-projects">
//                     <div className="hot-projects-intro">
//                         <span className="hot-section-kicker">
//                             LEARNING THROUGH IMPLEMENTATION
//                         </span>
//                         <h3>
//                             From <span>Concepts</span> to Applications
//                         </h3>
//                         <p>
//                             Bringing hardware, communication protocols, data
//                             processing, and software interfaces together to
//                             understand how connected systems work.
//                         </p>

//                         {/* <a className="hot-project-link" href="#projects">
//                             Explore My Projects <span>↗</span>
//                         </a> */}
//                         {/* <KBtn /> */}
//                     </div>

//                     <article className="hot-project-card hot-project-embedded">
//                         <div className="hot-project-visual">
//                             <span className="hot-visual-symbol">⌘</span>
//                             <span className="hot-visual-label">HARDWARE / FIRMWARE</span>
//                             <div className="hot-circuit-decoration" aria-hidden="true">
//                                 <span />
//                                 <span />
//                                 <span />
//                                 <span />
//                             </div>
//                         </div>

//                         <div className="hot-project-info">
//                             <div>
//                                 <span>01 / EMBEDDED SYSTEMS</span>
//                                 <h4>Connected Devices &amp; Hardware</h4>
//                                 <p>Arduino · Sensors · Microcontrollers</p>
//                             </div>
//                             <span className="hot-project-arrow" aria-hidden="true">
//                                 ↗
//                             </span>
//                         </div>
//                     </article>

//                     <article className="hot-project-card hot-project-cloud">
//                         <div className="hot-project-visual">
//                             <span className="hot-visual-symbol">{'{ }'}</span>
//                             <span className="hot-visual-label">CLOUD / APPLICATIONS</span>
//                             <div className="hot-dashboard-decoration" aria-hidden="true">
//                                 <span />
//                                 <span />
//                                 <span />
//                                 <span />
//                                 <span />
//                                 <span />
//                             </div>
//                         </div>

//                         <div className="hot-project-info">
//                             <div>
//                                 <span>02 / IOT APPLICATIONS</span>
//                                 <h4>Cloud &amp; Data Interfaces</h4>
//                                 <p>MQTT · Telemetry · Web Development</p>
//                             </div>
//                             <span className="hot-project-arrow" aria-hidden="true">
//                                 ↗
//                             </span>
//                         </div>
//                     </article>
//                 </div>

//                 <footer className="hot-bottom">
//                     <span>INTERNET OF THINGS</span>
//                     <span className="hot-bottom-line" />
//                     <span>SOFTWARE ENGINEERING</span>
//                     <span className="hot-bottom-line" />
//                     <span>CONTINUOUS LEARNING</span>
//                 </footer>
//             </div>
//         </section>
//     );
// }


// 'use client';
// import './exp-tra.scss';

// const modules = [
//     {
//         number: '01',
//         icon: '◉',
//         category: 'IOT CLOUD & PLATFORMS',
//         title: 'IoT Cloud Platforms',
//         description:
//             'Exploring IoT enablement platforms, telemetry pipelines, messaging, and cloud data services for connected applications.',
//         groups: [
//             {
//                 title: 'IoT Platforms',
//                 skills: [
//                     'ThingsBoard',
//                     'Master of Things',
//                     'ThingWorx',
//                     'AWS IoT',
//                     'Azure IoT Hub',
//                 ],
//             },
//             {
//                 title: 'Cloud & Data',
//                 skills: [
//                     'Pub/Sub Concepts',
//                     'Cloud Storage',
//                     'Dataflow Concepts',
//                     'BigQuery',
//                     'Data Visualization',
//                 ],
//             },
//         ],
//         footer: 'MQTT · Telemetry · Messaging · Data Integration',
//     },
//     {
//         number: '02',
//         icon: '⌘',
//         category: 'EMBEDDED SYSTEMS',
//         title: 'Embedded Systems & IoT',
//         description:
//             'Studying microcontroller-based applications, electronic components, sensors, and communication between connected devices.',
//         groups: [
//             {
//                 title: 'Development',
//                 skills: [
//                     'Arduino',
//                     'PIC16F87XA',
//                     'Proteus Simulation',
//                     'Embedded C / MikroC',
//                     'Sensors & Actuators',
//                 ],
//             },
//             {
//                 title: 'Connectivity',
//                 skills: [
//                     'MQTT',
//                     'HTTP',
//                     'LoRaWAN Concepts',
//                     'Sigfox Concepts',
//                     'Device Communication',
//                 ],
//             },
//         ],
//         footer: 'Microcontrollers · Sensors · Firmware · Connectivity',
//     },
//     {
//         number: '03',
//         icon: '</>',
//         category: 'SOFTWARE ENGINEERING',
//         title: 'Full-Stack Development',
//         description:
//             'Developing web applications with JavaScript technologies, backend services, and database integration.',
//         groups: [
//             {
//                 title: 'Web Development',
//                 skills: [
//                     'React.js',
//                     'Node.js',
//                     'JavaScript',
//                     'MERN Stack',
//                     'Apache HTTP Server',
//                 ],
//             },
//             {
//                 title: 'Backend & Data',
//                 skills: [
//                     'Python',
//                     'MySQL',
//                     'MongoDB',
//                     'REST APIs',
//                     'Database Integration',
//                 ],
//             },
//         ],
//         footer: 'Frontend · APIs · Backend Logic · Databases',
//     },
// ];

// const technologies = [
//     'React.js',
//     'Node.js',
//     'MongoDB',
//     'Python',
//     'MySQL',
//     'Apache HTTP Server',
//     'Arduino',
//     'Embedded C',
//     'MQTT',
//     'LoRaWAN',
//     'ThingWorx',
//     'ThingsBoard',
// ];

// const voipTopics = [
//     {
//         number: '01',
//         title: 'VoIP Fundamentals',
//         description:
//             'Understanding IP telephony architecture and the fundamentals of voice communication over IP networks.',
//         skills: ['VoIP Architecture', 'SIP Signaling', 'RTP Fundamentals'],
//     },
//     {
//         number: '02',
//         title: 'PBX Systems',
//         description:
//             'Technical exposure to IP PBX platforms, extensions, and telephony configuration.',
//         skills: ['Asterisk', 'FreePBX', 'Yeastar', '3CX'],
//     },
//     {
//         number: '03',
//         title: 'Linux & Configuration',
//         description:
//             'Working with Linux-based telephony environments, service configuration, and system diagnostics.',
//         skills: [
//             'Linux Servers',
//             'SIP Accounts',
//             'Extension Registration',
//             'Call Routing',
//         ],
//     },
//     {
//         number: '04',
//         title: 'Troubleshooting',
//         description:
//             'Investigating voice connectivity issues and network-related telephony problems.',
//         skills: [
//             'SIP Connectivity',
//             'Network Diagnostics',
//             'Voice Quality',
//             'Service Troubleshooting',
//         ],
//     },
// ];

// const voipTechnologies = [
//     'Asterisk',
//     'FreePBX',
//     'Yeastar',
//     '3CX',
//     'SIP',
//     'RTP',
//     'Linux',
//     'IP Telephony',
// ];

// const itiLogo =
//     'https://iti-talent-summit.lovable.app/__l5e/assets-v1/897bf220-ecda-4f37-a566-6f08915b854e/iti-logo-color.png';

// export default function HandsOnTraining() {
//     return (
//         <div className="technical-development">
//             {/* ITI / SOFTWARE / IOT */}
//             <section
//                 className="hot-section"
//                 id="hands-on-training"
//                 aria-labelledby="hot-title"
//             >
//                 <div className="hot-container">
//                     <header className="hot-hero">
//                         <div className="hot-hero-copy">
//                             <div className="hot-eyebrow">
//                                 <span className="hot-eyebrow-line" />
//                                 <span>ITI TECHNICAL TRAINING</span>
//                                 <span className="hot-eyebrow-line" />
//                             </div>

//                             <h2 id="hot-title">
//                                 IoT &amp;{' '}
//                                 <span>Software Engineering</span>
//                             </h2>

//                             <h3>
//                                 Hands-On Training &amp; Technical Development
//                             </h3>

//                             <p className="hot-institution">
//                                 Information Technology Institute (ITI)
//                                 <span>
//                                     Egyptian Ministry of Communications and
//                                     Information Technology
//                                 </span>
//                             </p>

//                             <p className="hot-intro">
//                                 Technical training spanning full-stack
//                                 development, embedded systems, IoT platforms,
//                                 device communication, and cloud data concepts.
//                                 This foundation complements my software
//                                 development and systems support background.
//                             </p>

//                             <div className="hot-hero-tags">
//                                 <span>IoT Applications</span>
//                                 <span>Embedded Systems</span>
//                                 <span>Full-Stack Development</span>
//                             </div>
//                         </div>

//                         <div className="hot-orbit" aria-label="ITI logo">
//                             <div className="hot-orbit-ring hot-orbit-ring-one" />
//                             <div className="hot-orbit-ring hot-orbit-ring-two" />
//                             <div className="hot-logo-frame">
//                                 <img
//                                     src={itiLogo}
//                                     alt="Information Technology Institute logo"
//                                     width="240"
//                                     height="140"
//                                     loading="lazy"
//                                 />
//                             </div>
//                             <span className="hot-orbit-label">
//                                 CONNECTED SYSTEMS
//                             </span>
//                         </div>
//                     </header>

//                     <div className="hot-section-heading">
//                         <span>01 / TECHNICAL FOUNDATION</span>
//                         <h3>Training &amp; Learning Areas</h3>
//                         <p>
//                             Core areas explored through technical training,
//                             tools, and application-oriented learning.
//                         </p>
//                     </div>

//                     <div className="hot-grid">
//                         {modules.map((module) => (
//                             <article
//                                 className="hot-card"
//                                 key={module.number}
//                             >
//                                 <div className="hot-card-top">
//                                     <div
//                                         className="hot-card-icon"
//                                         aria-hidden="true"
//                                     >
//                                         {module.icon}
//                                     </div>

//                                     <div className="hot-card-heading">
//                                         <span className="hot-card-number">
//                                             {module.number}
//                                         </span>
//                                         <span className="hot-card-category">
//                                             {module.category}
//                                         </span>
//                                         <h4>{module.title}</h4>
//                                     </div>
//                                 </div>

//                                 <p className="hot-card-description">
//                                     {module.description}
//                                 </p>

//                                 <div className="hot-card-groups">
//                                     {module.groups.map((group) => (
//                                         <div
//                                             className="hot-skill-group"
//                                             key={group.title}
//                                         >
//                                             <h5>
//                                                 <span aria-hidden="true">
//                                                     ✳
//                                                 </span>
//                                                 {group.title}
//                                             </h5>

//                                             <ul>
//                                                 {group.skills.map((skill) => (
//                                                     <li key={skill}>
//                                                         {skill}
//                                                     </li>
//                                                 ))}
//                                             </ul>
//                                         </div>
//                                     ))}
//                                 </div>

//                                 <div className="hot-card-footer">
//                                     <span
//                                         className="hot-footer-dot"
//                                         aria-hidden="true"
//                                     />
//                                     <p>{module.footer}</p>
//                                 </div>
//                             </article>
//                         ))}
//                     </div>

//                     <div className="hot-tech-strip">
//                         <div className="hot-tech-heading">
//                             <span className="hot-heading-accent" />
//                             <div>
//                                 <span>TECHNOLOGY OVERVIEW</span>
//                                 <h3>Selected Technologies</h3>
//                             </div>
//                         </div>

//                         <div className="hot-tech-list">
//                             {technologies.map((technology, index) => (
//                                 <span
//                                     className="hot-tech-chip"
//                                     key={technology}
//                                 >
//                                     <span className="hot-tech-index">
//                                         {String(index + 1).padStart(2, '0')}
//                                     </span>
//                                     {technology}
//                                 </span>
//                             ))}
//                         </div>
//                     </div>

//                     <div className="hot-projects">
//                         <div className="hot-projects-intro">
//                             <span className="hot-section-kicker">
//                                 LEARNING THROUGH IMPLEMENTATION
//                             </span>
//                             <h3>
//                                 From <span>Concepts</span> to Applications
//                             </h3>
//                             <p>
//                                 Exploring how hardware, communication
//                                 protocols, data processing, and software
//                                 interfaces fit together in connected systems.
//                             </p>
//                         </div>

//                         <article className="hot-project-card hot-project-embedded">
//                             <div className="hot-project-visual">
//                                 <span
//                                     className="hot-visual-symbol"
//                                     aria-hidden="true"
//                                 >
//                                     ⌘
//                                 </span>
//                                 <span className="hot-visual-label">
//                                     HARDWARE / FIRMWARE
//                                 </span>
//                                 <div
//                                     className="hot-circuit-decoration"
//                                     aria-hidden="true"
//                                 >
//                                     <span />
//                                     <span />
//                                     <span />
//                                     <span />
//                                 </div>
//                             </div>

//                             <div className="hot-project-info">
//                                 <div>
//                                     <span>01 / EMBEDDED SYSTEMS</span>
//                                     <h4>Connected Devices &amp; Hardware</h4>
//                                     <p>
//                                         Arduino · Microcontrollers · Sensors
//                                     </p>
//                                 </div>
//                                 <span
//                                     className="hot-project-arrow"
//                                     aria-hidden="true"
//                                 >
//                                     ↗
//                                 </span>
//                             </div>
//                         </article>

//                         <article className="hot-project-card hot-project-cloud">
//                             <div className="hot-project-visual">
//                                 <span
//                                     className="hot-visual-symbol"
//                                     aria-hidden="true"
//                                 >
//                                     {'{ }'}
//                                 </span>
//                                 <span className="hot-visual-label">
//                                     CLOUD / APPLICATIONS
//                                 </span>
//                                 <div
//                                     className="hot-dashboard-decoration"
//                                     aria-hidden="true"
//                                 >
//                                     <span />
//                                     <span />
//                                     <span />
//                                     <span />
//                                     <span />
//                                     <span />
//                                 </div>
//                             </div>

//                             <div className="hot-project-info">
//                                 <div>
//                                     <span>02 / IOT APPLICATIONS</span>
//                                     <h4>Cloud &amp; Data Interfaces</h4>
//                                     <p>
//                                         MQTT · Telemetry · Web Development
//                                     </p>
//                                 </div>
//                                 <span
//                                     className="hot-project-arrow"
//                                     aria-hidden="true"
//                                 >
//                                     ↗
//                                 </span>
//                             </div>
//                         </article>
//                     </div>

//                     <footer className="hot-bottom">
//                         <span>INTERNET OF THINGS</span>
//                         <span className="hot-bottom-line" />
//                         <span>SOFTWARE ENGINEERING</span>
//                         <span className="hot-bottom-line" />
//                         <span>CONTINUOUS LEARNING</span>
//                     </footer>
//                 </div>
//             </section>

//             {/* VOIP / IP TELEPHONY */}
//             <section
//                 className="voip-section"
//                 id="voip-training"
//                 aria-labelledby="voip-title"
//             >
//                 <div className="voip-container">
//                     <header className="voip-hero">
//                         <div className="voip-copy">
//                             <div className="voip-eyebrow">
//                                 <span />
//                                 TELECOMMUNICATIONS &amp; SYSTEMS
//                             </div>

//                             <h2 id="voip-title">
//                                 VoIP &amp; <span>IP Telephony</span>
//                             </h2>

//                             <h3>
//                                 Telephony Systems &amp; Technical Practice
//                             </h3>

//                             <p>
//                                 Experience with network support and
//                                 troubleshooting, complemented by technical
//                                 exposure to IP telephony, Linux-based PBX
//                                 platforms, SIP signaling, and voice
//                                 connectivity.
//                             </p>

//                             <div className="voip-tags">
//                                 <span>Voice over IP</span>
//                                 <span>Linux Systems</span>
//                                 <span>SIP &amp; PBX</span>
//                             </div>
//                         </div>

//                         <div
//                             className="voip-visual"
//                             aria-hidden="true"
//                         >
//                             <div className="voip-ring voip-ring-one" />
//                             <div className="voip-ring voip-ring-two" />

//                             <div className="voip-phone">
//                                 <span className="voip-phone-symbol">☎</span>
//                                 <span className="voip-phone-line" />
//                                 <span className="voip-phone-line" />
//                                 <span className="voip-phone-line short" />
//                             </div>

//                             <span className="voip-node voip-node-one">
//                                 SIP
//                             </span>
//                             <span className="voip-node voip-node-two">
//                                 PBX
//                             </span>
//                             <span className="voip-node voip-node-three">
//                                 IP
//                             </span>
//                         </div>
//                     </header>

//                     <div className="voip-overview">
//                         <div>
//                             <span className="voip-overview-label">
//                                 TECHNICAL FOCUS
//                             </span>
//                             <h3>
//                                 Understanding the IP telephony stack.
//                             </h3>
//                         </div>

//                         <p>
//                             From signaling and PBX concepts to Linux services
//                             and network diagnostics, these areas support
//                             troubleshooting voice communication across IP
//                             networks.
//                         </p>
//                     </div>

//                     <div className="voip-grid">
//                         {voipTopics.map((topic) => (
//                             <article
//                                 className="voip-card"
//                                 key={topic.number}
//                             >
//                                 <div className="voip-card-top">
//                                     <span className="voip-number">
//                                         {topic.number}
//                                     </span>
//                                     <span
//                                         className="voip-card-mark"
//                                         aria-hidden="true"
//                                     >
//                                         +
//                                     </span>
//                                 </div>

//                                 <h4>{topic.title}</h4>
//                                 <p>{topic.description}</p>

//                                 <ul>
//                                     {topic.skills.map((skill) => (
//                                         <li key={skill}>{skill}</li>
//                                     ))}
//                                 </ul>
//                             </article>
//                         ))}
//                     </div>

//                     <div className="voip-stack">
//                         <div className="voip-stack-heading">
//                             <span className="voip-stack-accent" />
//                             <div>
//                                 <span>TECHNOLOGY OVERVIEW</span>
//                                 <h3>Platforms &amp; Protocols</h3>
//                             </div>
//                         </div>

//                         <div className="voip-stack-list">
//                             {voipTechnologies.map(
//                                 (technology, index) => (
//                                     <span
//                                         className="voip-chip"
//                                         key={technology}
//                                     >
//                                         <span>
//                                             {String(index + 1).padStart(2, '0')}
//                                         </span>
//                                         {technology}
//                                     </span>
//                                 ),
//                             )}
//                         </div>
//                     </div>

//                     <footer className="voip-footer">
//                         <span>VOICE COMMUNICATION</span>
//                         <span className="voip-footer-line" />
//                         <span>LINUX SYSTEMS</span>
//                         <span className="voip-footer-line" />
//                         <span>NETWORK TROUBLESHOOTING</span>
//                     </footer>
//                 </div>
//             </section>

//         </div>
//     );
// }

// 'use client';

// import './exp-tra.scss';

// const modules = [
//     {
//         number: '01',
//         icon: '◉',
//         category: 'IOT CLOUD & PLATFORMS',
//         title: 'IoT Cloud Platforms',
//         description:
//             'Explored IoT enablement platforms, telemetry, messaging, and cloud data services for connected applications.',
//         groups: [
//             {
//                 title: 'IoT Platforms',
//                 skills: [
//                     'ThingsBoard',
//                     'Master of Things',
//                     'ThingWorx',
//                     'AWS IoT',
//                     'Azure IoT Hub',
//                 ],
//             },
//             {
//                 title: 'Cloud & Data',
//                 skills: [
//                     'Pub/Sub Concepts',
//                     'Cloud Storage',
//                     'Dataflow Concepts',
//                     'BigQuery Concepts',
//                     'Data Visualization',
//                 ],
//             },
//         ],
//         footer: 'IoT Platforms · Messaging · Telemetry · Cloud Data',
//     },
//     {
//         number: '02',
//         icon: '⌘',
//         category: 'EMBEDDED SYSTEMS',
//         title: 'Embedded Systems & IoT',
//         description:
//             'Studied microcontroller-based systems, electronic components, sensors, and communication between connected devices.',
//         groups: [
//             {
//                 title: 'Hardware & Development',
//                 skills: [
//                     'Arduino',
//                     'PIC16F87XA',
//                     'Proteus Simulation',
//                     'Embedded C / MikroC',
//                     'Sensors & Actuators',
//                 ],
//             },
//             {
//                 title: 'Connectivity',
//                 skills: [
//                     'MQTT',
//                     'HTTP',
//                     'Device Communication',
//                     'LoRaWAN Concepts',
//                     'Sigfox Concepts',
//                 ],
//             },
//         ],
//         footer: 'Microcontrollers · Sensors · Firmware Concepts',
//     },
//     {
//         number: '03',
//         icon: '</>',
//         category: 'SOFTWARE ENGINEERING',
//         title: 'Full-Stack Development',
//         description:
//             'Developed foundational web application skills across JavaScript technologies, backend services, and database integration.',
//         groups: [
//             {
//                 title: 'Web Development',
//                 skills: [
//                     'JavaScript',
//                     'React.js',
//                     'Node.js',
//                     'MERN Stack',
//                     'Apache HTTP Server',
//                 ],
//             },
//             {
//                 title: 'Backend & Data',
//                 skills: [
//                     'Python',
//                     'MySQL',
//                     'MongoDB',
//                     'REST APIs',
//                     'Database Integration',
//                 ],
//             },
//         ],
//         footer: 'Web Applications · APIs · Backend · Databases',
//     },
//     {
//         number: '04',
//         icon: '☁',
//         category: 'ITI SUB-COURSE',
//         title: 'Industrial IoT & Google Cloud IoT Core',
//         description:
//             'Coursework covering industrial IoT architecture, device connectivity, telemetry ingestion, and cloud-based data processing concepts.',
//         groups: [
//             {
//                 title: 'Industrial IoT',
//                 skills: [
//                     'Industrial IoT Concepts',
//                     'Device-to-Cloud Communication',
//                     'MQTT & HTTP',
//                     'Device Telemetry',
//                 ],
//             },
//             {
//                 title: 'Google Cloud Services',
//                 skills: [
//                     'Google Cloud IoT Core Concepts',
//                     'Cloud Pub/Sub',
//                     'Cloud Storage',
//                     'Dataflow Concepts',
//                     'BigQuery Concepts',
//                 ],
//             },
//         ],
//         footer: 'Industrial IoT · Cloud Messaging · Data Pipelines',
//     },
// ];

// const technologies = [
//     'JavaScript',
//     'React.js',
//     'Node.js',
//     'Python',
//     'MongoDB',
//     'MySQL',
//     'Arduino',
//     'Embedded C',
//     'MQTT',
//     'ThingWorx',
//     'ThingsBoard',
//     'Google Cloud IoT Core Concepts',
//     'Cloud Pub/Sub',
//     'Cloud Storage',
//     'Dataflow Concepts',
//     'BigQuery Concepts',
// ];

// const voipTopics = [
//     {
//         number: '01',
//         title: 'VoIP Fundamentals',
//         description:
//             'IP telephony architecture and the fundamentals of voice communication over IP networks.',
//         skills: ['VoIP Architecture', 'SIP Signaling', 'RTP Fundamentals'],
//     },
//     {
//         number: '02',
//         title: 'PBX Systems',
//         description:
//             'Technical exposure to IP PBX platforms, extensions, and telephony configuration.',
//         skills: ['Asterisk', 'FreePBX', 'Yeastar', '3CX'],
//     },
//     {
//         number: '03',
//         title: 'Linux & Configuration',
//         description:
//             'Linux-based telephony environments, service configuration, and system diagnostics.',
//         skills: [
//             'Linux Servers',
//             'SIP Accounts',
//             'Extension Registration',
//             'Call Routing',
//         ],
//     },
//     {
//         number: '04',
//         title: 'Troubleshooting',
//         description:
//             'Voice connectivity and network-related telephony troubleshooting concepts.',
//         skills: [
//             'SIP Connectivity',
//             'Network Diagnostics',
//             'Voice Quality',
//             'Service Troubleshooting',
//         ],
//     },
// ];

// const voipTechnologies = [
//     'Asterisk',
//     'FreePBX',
//     'Yeastar',
//     '3CX',
//     'SIP',
//     'RTP',
//     'Linux',
//     'IP Telephony',
// ];

// const itiLogo =
//     'https://iti-talent-summit.lovable.app/__l5e/assets-v1/897bf220-ecda-4f37-a566-6f08915b854e/iti-logo-color.png';

// export default function HandsOnTraining() {
//     return (
//         <div className="technical-development">
//             <section
//                 className="hot-section"
//                 id="hands-on-training"
//                 aria-labelledby="hot-title"
//             >
//                 <div className="hot-container">
//                     <header className="hot-hero">
//                         <div className="hot-hero-copy">
//                             <div className="hot-eyebrow">
//                                 <span className="hot-eyebrow-line" />
//                                 <span>ITI TECHNICAL TRAINING</span>
//                                 <span className="hot-eyebrow-line" />
//                             </div>

//                             <h2 id="hot-title">
//                                 IoT &amp; <span>Software Engineering</span>
//                             </h2>

//                             <h3>
//                                 Training, Coursework &amp; Technical Development
//                             </h3>

//                             <p className="hot-institution">
//                                 Information Technology Institute (ITI)
//                                 <span>
//                                     Egyptian Ministry of Communications and
//                                     Information Technology
//                                 </span>
//                             </p>

//                             <p className="hot-intro">
//                                 Technical training across web development,
//                                 embedded systems, IoT platforms, and cloud data
//                                 concepts. This foundation complements my main
//                                 focus on software development and application
//                                 integration.
//                             </p>

//                             <div className="hot-hero-tags">
//                                 <span>IoT Applications</span>
//                                 <span>Embedded Systems</span>
//                                 <span>Web Development</span>
//                             </div>
//                         </div>

//                         <div className="hot-orbit" aria-label="ITI logo">
//                             <div className="hot-orbit-ring hot-orbit-ring-one" />
//                             <div className="hot-orbit-ring hot-orbit-ring-two" />
//                             <div className="hot-logo-frame">
//                                 <img
//                                     src={itiLogo}
//                                     alt="Information Technology Institute logo"
//                                     width="240"
//                                     height="140"
//                                     loading="lazy"
//                                 />
//                             </div>
//                             <span className="hot-orbit-label">
//                                 CONNECTED SYSTEMS
//                             </span>
//                         </div>
//                     </header>

//                     <div className="hot-section-heading">
//                         <span>01 / TECHNICAL FOUNDATION</span>
//                         <h3>Training &amp; Learning Areas</h3>
//                         <p>
//                             Selected subjects, platforms, and technologies
//                             explored through coursework and application-oriented
//                             learning.
//                         </p>
//                     </div>

//                     <div className="hot-grid">
//                         {modules.map((module) => (
//                             <article className="hot-card" key={module.number}>
//                                 <div className="hot-card-top">
//                                     <div
//                                         className="hot-card-icon"
//                                         aria-hidden="true"
//                                     >
//                                         {module.icon}
//                                     </div>

//                                     <div className="hot-card-heading">
//                                         <span className="hot-card-number">
//                                             {module.number}
//                                         </span>
//                                         <span className="hot-card-category">
//                                             {module.category}
//                                         </span>
//                                         <h4>{module.title}</h4>
//                                     </div>
//                                 </div>

//                                 <p className="hot-card-description">
//                                     {module.description}
//                                 </p>

//                                 <div className="hot-card-groups">
//                                     {module.groups.map((group) => (
//                                         <div
//                                             className="hot-skill-group"
//                                             key={group.title}
//                                         >
//                                             <h5>
//                                                 <span aria-hidden="true">✳</span>
//                                                 {group.title}
//                                             </h5>

//                                             <ul>
//                                                 {group.skills.map((skill) => (
//                                                     <li key={skill}>{skill}</li>
//                                                 ))}
//                                             </ul>
//                                         </div>
//                                     ))}
//                                 </div>

//                                 <div className="hot-card-footer">
//                                     <span
//                                         className="hot-footer-dot"
//                                         aria-hidden="true"
//                                     />
//                                     <p>{module.footer}</p>
//                                 </div>
//                             </article>
//                         ))}
//                     </div>

//                     <div className="hot-tech-strip">
//                         <div className="hot-tech-heading">
//                             <span className="hot-heading-accent" />
//                             <div>
//                                 <span>TECHNOLOGY OVERVIEW</span>
//                                 <h3>Selected Technologies &amp; Concepts</h3>
//                             </div>
//                         </div>

//                         <div className="hot-tech-list">
//                             {technologies.map((technology, index) => (
//                                 <span className="hot-tech-chip" key={technology}>
//                                     <span className="hot-tech-index">
//                                         {String(index + 1).padStart(2, '0')}
//                                     </span>
//                                     {technology}
//                                 </span>
//                             ))}
//                         </div>
//                     </div>

//                     <div className="hot-projects">
//                         <div className="hot-projects-intro">
//                             <span className="hot-section-kicker">
//                                 LEARNING THROUGH IMPLEMENTATION
//                             </span>
//                             <h3>
//                                 From <span>Concepts</span> to Applications
//                             </h3>
//                             <p>
//                                 Exploring how hardware, communication
//                                 protocols, data processing, and software
//                                 interfaces work together in connected systems.
//                             </p>
//                         </div>

//                         <article className="hot-project-card hot-project-embedded">
//                             <div className="hot-project-visual">
//                                 <span className="hot-visual-symbol" aria-hidden="true">
//                                     ⌘
//                                 </span>
//                                 <span className="hot-visual-label">
//                                     HARDWARE / FIRMWARE
//                                 </span>
//                                 <div className="hot-circuit-decoration" aria-hidden="true">
//                                     <span />
//                                     <span />
//                                     <span />
//                                     <span />
//                                 </div>
//                             </div>

//                             <div className="hot-project-info">
//                                 <div>
//                                     <span>01 / EMBEDDED SYSTEMS</span>
//                                     <h4>Connected Devices &amp; Hardware</h4>
//                                     <p>Arduino · Microcontrollers · Sensors</p>
//                                 </div>
//                                 <span className="hot-project-arrow" aria-hidden="true">
//                                     ↗
//                                 </span>
//                             </div>
//                         </article>

//                         <article className="hot-project-card hot-project-cloud">
//                             <div className="hot-project-visual">
//                                 <span className="hot-visual-symbol" aria-hidden="true">
//                                     {'{ }'}
//                                 </span>
//                                 <span className="hot-visual-label">
//                                     CLOUD / APPLICATIONS
//                                 </span>
//                                 <div className="hot-dashboard-decoration" aria-hidden="true">
//                                     <span />
//                                     <span />
//                                     <span />
//                                     <span />
//                                     <span />
//                                     <span />
//                                 </div>
//                             </div>

//                             <div className="hot-project-info">
//                                 <div>
//                                     <span>02 / IOT APPLICATIONS</span>
//                                     <h4>Cloud &amp; Data Workflows</h4>
//                                     <p>MQTT · Telemetry · Data Services</p>
//                                 </div>
//                                 <span className="hot-project-arrow" aria-hidden="true">
//                                     ↗
//                                 </span>
//                             </div>
//                         </article>
//                     </div>

//                     <footer className="hot-bottom">
//                         <span>INTERNET OF THINGS</span>
//                         <span className="hot-bottom-line" />
//                         <span>SOFTWARE DEVELOPMENT</span>
//                         <span className="hot-bottom-line" />
//                         <span>CONTINUOUS LEARNING</span>
//                     </footer>
//                 </div>
//             </section>

//             <section
//                 className="voip-section"
//                 id="voip-training"
//                 aria-labelledby="voip-title"
//             >
//                 <div className="voip-container">
//                     <header className="voip-hero">
//                         <div className="voip-copy">
//                             <div className="voip-eyebrow">
//                                 <span />
//                                 TELECOMMUNICATIONS &amp; SYSTEMS
//                             </div>

//                             <h2 id="voip-title">
//                                 VoIP &amp; <span>IP Telephony</span>
//                             </h2>

//                             <h3>Telephony Systems &amp; Technical Practice</h3>

//                             <p>
//                                 Additional technical training and exposure
//                                 covering IP telephony, Linux-based PBX
//                                 platforms, SIP signaling, and voice
//                                 connectivity. This complements my network
//                                 support background.
//                             </p>

//                             <div className="voip-tags">
//                                 <span>Voice over IP</span>
//                                 <span>Linux Systems</span>
//                                 <span>SIP &amp; PBX</span>
//                             </div>
//                         </div>

//                         <div className="voip-visual" aria-hidden="true">
//                             <div className="voip-ring voip-ring-one" />
//                             <div className="voip-ring voip-ring-two" />

//                             <div className="voip-phone">
//                                 <span className="voip-phone-symbol">☎</span>
//                                 <span className="voip-phone-line" />
//                                 <span className="voip-phone-line" />
//                                 <span className="voip-phone-line short" />
//                             </div>

//                             <span className="voip-node voip-node-one">SIP</span>
//                             <span className="voip-node voip-node-two">PBX</span>
//                             <span className="voip-node voip-node-three">IP</span>
//                         </div>
//                     </header>

//                     <div className="voip-overview">
//                         <div>
//                             <span className="voip-overview-label">
//                                 TECHNICAL FOCUS
//                             </span>
//                             <h3>Understanding the IP telephony stack.</h3>
//                         </div>

//                         <p>
//                             Topics include signaling, PBX concepts, Linux
//                             services, and network diagnostics for investigating
//                             voice communication issues across IP networks.
//                         </p>
//                     </div>

//                     <div className="voip-grid">
//                         {voipTopics.map((topic) => (
//                             <article className="voip-card" key={topic.number}>
//                                 <div className="voip-card-top">
//                                     <span className="voip-number">
//                                         {topic.number}
//                                     </span>
//                                     <span className="voip-card-mark" aria-hidden="true">
//                                         +
//                                     </span>
//                                 </div>

//                                 <h4>{topic.title}</h4>
//                                 <p>{topic.description}</p>

//                                 <ul>
//                                     {topic.skills.map((skill) => (
//                                         <li key={skill}>{skill}</li>
//                                     ))}
//                                 </ul>
//                             </article>
//                         ))}
//                     </div>

//                     <div className="voip-stack">
//                         <div className="voip-stack-heading">
//                             <span className="voip-stack-accent" />
//                             <div>
//                                 <span>TECHNOLOGY OVERVIEW</span>
//                                 <h3>Platforms &amp; Protocols</h3>
//                             </div>
//                         </div>

//                         <div className="voip-stack-list">
//                             {voipTechnologies.map((technology, index) => (
//                                 <span className="voip-chip" key={technology}>
//                                     <span>
//                                         {String(index + 1).padStart(2, '0')}
//                                     </span>
//                                     {technology}
//                                 </span>
//                             ))}
//                         </div>
//                     </div>

//                     <footer className="voip-footer">
//                         <span>VOICE COMMUNICATION</span>
//                         <span className="voip-footer-line" />
//                         <span>LINUX SYSTEMS</span>
//                         <span className="voip-footer-line" />
//                         <span>NETWORK TROUBLESHOOTING</span>
//                     </footer>
//                 </div>
//             </section>
//         </div>
//     );
// }


'use client';

import Line from '@/components/ui/Line/Line';
import './exp-tra.scss';

const itiModules = [
    {
        number: '01',
        label: 'SOFTWARE ENGINEERING',
        title: 'Full-Stack Development',
        summary: 'Foundational web application training across frontend development, backend services, and database integration.',
        groups: [
            { title: 'Web Development', skills: ['JavaScript', 'React.js', 'Node.js', 'MERN Stack', 'Apache HTTP Server'] },
            { title: 'Backend & Data', skills: ['Python', 'REST APIs', 'MongoDB', 'MySQL', 'Database Integration'] },
        ],
    },
    {
        number: '02',
        label: 'IOT CLOUD & PLATFORMS',
        title: 'IoT Cloud Platforms',
        summary: 'Explored IoT enablement platforms, telemetry, messaging, and cloud data services for connected applications.',
        groups: [
            { title: 'IoT Platforms', skills: ['ThingsBoard', 'Master of Things', 'ThingWorx', 'AWS IoT', 'Azure IoT Hub'] },
            { title: 'Cloud & Data', skills: ['Pub/Sub Concepts', 'Cloud Storage', 'Dataflow Concepts', 'BigQuery Concepts', 'Data Visualization'] },
        ],
    },
    {
        number: '03',
        label: 'EMBEDDED SYSTEMS',
        title: 'Embedded Systems & IoT',
        summary: 'Studied microcontroller-based systems, electronic components, sensors, and communication between connected devices.',
        groups: [
            { title: 'Hardware & Development', skills: ['Arduino', 'PIC16F87XA', 'Proteus Simulation', 'Embedded C / MikroC', 'Sensors & Actuators'] },
            { title: 'Connectivity', skills: ['MQTT', 'HTTP', 'Device Communication', 'LoRaWAN Concepts', 'Sigfox Concepts'] },
        ],
    },
    {
        number: '04',
        label: 'ITI SUB-COURSE',
        title: 'Industrial IoT & Google Cloud',
        summary: 'Coursework covering industrial IoT architecture, device connectivity, telemetry ingestion, and cloud data-processing concepts.',
        groups: [
            { title: 'Industrial IoT', skills: ['Industrial IoT Concepts', 'Device-to-Cloud Communication', 'MQTT & HTTP', 'Device Telemetry'] },
            { title: 'Google Cloud Topics', skills: ['Google Cloud IoT Core Concepts', 'Cloud Pub/Sub', 'Cloud Storage', 'Dataflow Concepts', 'BigQuery Concepts'] },
        ],
    },
];

const voipModules = [
    {
        number: '01',
        label: 'CORE CONCEPTS',
        title: 'VoIP Fundamentals',
        summary: 'Training in IP telephony architecture and the fundamentals of voice communication over IP networks.',
        groups: [{ title: 'Topics', skills: ['VoIP Architecture', 'SIP Signaling', 'RTP Fundamentals'] }],
    },
    {
        number: '02',
        label: 'TELEPHONY PLATFORMS',
        title: 'PBX Systems',
        summary: 'Technical exposure to IP PBX platforms, extensions, and telephony configuration.',
        groups: [{ title: 'Platforms', skills: ['Asterisk', 'FreePBX', 'Yeastar', '3CX'] }],
    },
    {
        number: '03',
        label: 'SYSTEMS',
        title: 'Linux & Configuration',
        summary: 'Linux-based telephony environments, service configuration, and system diagnostics.',
        groups: [{ title: 'Topics', skills: ['Linux Servers', 'SIP Accounts', 'Extension Registration', 'Call Routing'] }],
    },
    {
        number: '04',
        label: 'DIAGNOSTICS',
        title: 'Troubleshooting',
        summary: 'Voice connectivity and network-related telephony troubleshooting concepts.',
        groups: [{ title: 'Topics', skills: ['SIP Connectivity', 'Network Diagnostics', 'Voice Quality', 'Service Troubleshooting'] }],
    },
];

const technologyGroups = [
    { title: 'Software & Data', items: ['JavaScript', 'React.js', 'Node.js', 'Python', 'REST APIs', 'MongoDB', 'MySQL'] },
    { title: 'IoT & Cloud', items: ['Arduino', 'Embedded C', 'MQTT', 'ThingWorx', 'ThingsBoard', 'Cloud Pub/Sub', 'Cloud Storage', 'Dataflow Concepts', 'BigQuery Concepts'] },
];

const itiLogo = '/images/other/iti-logo.png';

type TrainingModule = {
    number: string;
    label: string;
    title: string;
    summary: string;
    groups: { title: string; skills: string[] }[];
};

function ModuleGrid({ modules, className = '' }: { modules: TrainingModule[]; className?: string }) {
    return (
        <div className={`training-grid ${className}`}>
            {modules.map((module) => (
                <article className="training-card" key={`${className}-${module.number}-${module.title}`}>
                    <div className="training-card-head">
                        <span className="training-number">{module.number}</span>
                        <span className="training-label">{module.label}</span>
                    </div>
                    <h3>{module.title}</h3>
                    <p className="training-card-summary">{module.summary}</p>
                    <div className={`training-groups ${module.groups.length === 1 ? 'training-groups--single' : ''}`}>
                        {module.groups.map((group) => (
                            <div className="training-group" key={group.title}>
                                <h4>{group.title}</h4>
                                <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
                            </div>
                        ))}
                    </div>
                </article>
            ))}
        </div>
    );
}

export default function HandsOnTraining() {
    return (
        <main className="technical-development" id="technical-development">
            <section className="training-section" id="iti-training" aria-labelledby="iti-training-title">
                <div className="training-container">
                    <header className="training-hero">
                        <div className="training-hero-copy">
                            <p className="section-eyebrow"><span /> FORMAL TECHNICAL TRAINING <span className="eyebrow-index">01 / 02</span></p>
                            <h1 id="iti-training-title"><em>Internet of Things</em> & Software Engineering</h1>
                            <p className="training-lead">Technical training through the Information Technology Institute (ITI), covering web development, embedded systems, IoT platforms, and cloud-data concepts. This foundation supports my primary focus on software development and application integration.</p>
                            <div className="training-tags"><span>Web Development</span><span>IoT Applications</span><span>Embedded Systems</span><span>Cloud Concepts</span></div>
                        </div>
                        <aside className="institution-panel" aria-label="Training institution">
                            <p className="institution-kicker">TRAINING INSTITUTION</p>
                            <div className="institution-logo"><img src={itiLogo} alt="Information Technology Institute (ITI) logo" width="240" height="140" loading="lazy" /></div>
                            <h2>Information Technology Institute <span>(ITI)</span></h2>
                            <p>Egyptian Ministry of Communications and Information Technology</p>
                            <div className="institution-rule" />
                            <p className="institution-note">Internet of Things Applications Development</p>
                        </aside>
                    </header>

                    <div className="section-heading">
                        <div><p className="section-eyebrow"><span /> LEARNING AREAS</p><h2>Technical <em>foundation</em></h2></div>
                        <p>Selected subjects, platforms, and technologies explored through coursework and application-oriented learning.</p>
                    </div>
                    <ModuleGrid modules={itiModules} />

                    <section className="technology-panel" aria-labelledby="technology-title">
                        <div className="technology-heading">
                            <p className="section-eyebrow"><span /> QUICK REFERENCE</p>
                            <h2 id="technology-title">Selected tools &amp; <em>concepts</em></h2>
                            <p>A compact overview of technologies and topics covered across the ITI training areas.</p>
                        </div>
                        <div className="technology-content">
                            {technologyGroups.map((group) => (
                                <div className="technology-group" key={group.title}>
                                    <h3>{group.title}</h3>
                                    <div className="technology-chips">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                                </div>
                            ))}
                            <p className="technology-note">Google Cloud IoT Core is a retired service and is included only as a historical coursework topic. Related Google Cloud services are listed as concepts studied, not as production experience.</p>
                        </div>
                    </section>
                    <footer className="training-bottomline"><span>SOFTWARE DEVELOPMENT</span><i /><span>CONNECTED SYSTEMS</span><i /><span>CONTINUOUS LEARNING</span></footer>
                </div>
            </section>
            <Line />
            <section className="training-section training-section--secondary" id="voip-training" aria-labelledby="voip-training-title">
                <div className="training-container">
                    <header className="training-hero training-hero--compact">
                        <div className="training-hero-copy">
                            <p className="section-eyebrow"><span /> ADDITIONAL TECHNICAL TRAINING <span className="eyebrow-index">02 / 02</span></p>
                            <h2 id="voip-training-title">VoIP &amp; <em>IP telephony</em></h2>
                            <p className="training-lead">Additional training and technical exposure covering IP telephony, Linux-based PBX platforms, SIP signaling, and voice connectivity. This complements my network-support background.</p>
                            <div className="training-tags"><span>Voice over IP</span><span>PBX Platforms</span><span>Linux</span><span>Network Diagnostics</span></div>
                        </div>
                        <div className="voip-mark" aria-hidden="true"><span className="voip-mark-main">SIP</span><span className="voip-mark-node voip-mark-node--one">PBX</span><span className="voip-mark-node voip-mark-node--two">IP</span><span className="voip-mark-line voip-mark-line--one" /><span className="voip-mark-line voip-mark-line--two" /></div>
                    </header>
                    <div className="section-heading section-heading--secondary">
                        <div><p className="section-eyebrow"><span /> LEARNING AREAS</p><h2>Telephony &amp; <em>troubleshooting</em></h2></div>
                        <p>A separate training track focused on voice systems, platform configuration, and connectivity diagnostics.</p>
                    </div>
                    <ModuleGrid modules={voipModules} className="training-grid--voip" />
                    <footer className="training-bottomline"><span>VOICE COMMUNICATION</span><i /><span>LINUX SYSTEMS</span><i /><span>NETWORK TROUBLESHOOTING</span></footer>
                </div>
            </section>
        </main>
    );
}
