
'use client';

// import KBtn from '@/components/ui/KBtn/KBtn';
import './exp-tra.scss';

const modules = [
    {
        number: '01',
        icon: '◉',
        category: 'IOT CLOUD & PLATFORMS',
        title: 'IoT Cloud Platforms',
        description:
            'Building connected applications through IoT enablement platforms, telemetry pipelines, and cloud services.',
        groups: [
            {
                title: 'Platforms',
                skills: [
                    'ThingsBoard',
                    'Master of Things',
                    'ThingWorx',
                    'Google Cloud IoT Core',
                    'AWS IoT & Azure IoT Hub',
                ],
            },
            {
                title: 'Data Processing',
                skills: [
                    'Pub/Sub',
                    'Cloud Storage',
                    'Dataflow & Pipelines',
                    'BigQuery',
                    'Dataprep & Data Studio',
                ],
            },
        ],
        footer: 'MQTT · Telemetry · Custom Events · Integrations',
    },
    {
        number: '02',
        icon: '⌘',
        category: 'EMBEDDED ENGINEERING',
        title: 'Embedded Systems & IoT',
        description:
            'Implementing microcontroller-based applications with sensors, electronic components, and connected devices.',
        groups: [
            {
                title: 'Development',
                skills: [
                    'Arduino',
                    'PIC16F87XA',
                    'Proteus Simulation',
                    'ANSI C / MikroC',
                    'Sensors & Actuators',
                ],
            },
            {
                title: 'Connectivity',
                skills: [
                    'LoRaWAN',
                    'Sigfox',
                    'NB-IoT',
                    'Bluetooth Low Energy',
                    'Zigbee',
                ],
            },
        ],
        footer: 'LCD · Keypads · Motors · Switching · Low-Power Design',
    },
    {
        number: '03',
        icon: '</>',
        category: 'SOFTWARE ENGINEERING',
        title: 'Full-Stack Development',
        description:
            'Developing web applications and interfaces using modern JavaScript technologies and backend services.',
        groups: [
            {
                title: 'Web Development',
                skills: [
                    'React.js',
                    'Node.js',
                    'JavaScript',
                    'MERN Stack',
                    'Apache HTTP Server',
                ],
            },
            {
                title: 'Backend & Data',
                skills: [
                    'Python',
                    'MySQL',
                    'MongoDB',
                    'Event Handling',
                    'Database Integration',
                ],
            },
        ],
        footer: 'Frontend Interfaces · APIs · Backend Logic · Databases',
    },

];

const technologies = [
    'React.js',
    'Node.js',
    'MongoDB',
    'Python',
    'MySQL',
    'Apache2',
    'Arduino',
    'Embedded C',
    'MQTT',
    'LoRaWAN',
    'ThingWorx',
    'ThingsBoard',
];

export default function HandsOnTraining() {
    return (
        <section
            className="hot-section"
            id="hands-on-training"
            aria-labelledby="hot-title"
        >
            <img src="https://upload.wikimedia.org/wikipedia/ar/archive/f/f9/20231126120517%21%D9%88%D8%B2%D8%A7%D8%B1%D8%A9_%D8%A7%D9%84%D8%A7%D8%AA%D8%B5%D8%A7%D9%84%D8%A7%D8%AA_%D9%88%D8%AA%D9%83%D9%86%D9%88%D9%84%D9%88%D8%AC%D9%8A%D8%A7_%D8%A7%D9%84%D9%85%D8%B9%D9%84%D9%88%D9%85%D8%A7%D8%AA.png" alt="" />

            <div className="hot-container">
                {/* INTRO */}
                <header className="hot-hero">
                    <div className="hot-hero-copy">
                        <div className="hot-eyebrow">
                            <span className="hot-eyebrow-line" />
                            <span>ITI SCHOLARSHIP</span>
                            <span className="hot-eyebrow-line" />
                        </div>

                        <h2 id="hot-title">
                            IoT &amp; <span>Software Engineering</span>
                        </h2>

                        <h3>Hands-On Training &amp; Technical Development</h3>
                        <h3>
                            Information Technology Institution
                            <br />
                            of
                            <br />
                            Egyptian Ministry of Communications and Information Technology</h3>

                        <p>
                            Exploring the intersection of connected devices, embedded
                            systems, cloud platforms, and full-stack software
                            development through practical technical training.
                        </p>

                        <div className="hot-hero-tags">
                            <span>IoT Engineering</span>
                            <span>Embedded Systems</span>
                            <span>Full-Stack Development</span>
                        </div>
                    </div>

                    <div className="hot-orbit" aria-hidden="true">
                        {/* <div className="hot-orbit-ring hot-orbit-ring-one" />
                        <div className="hot-orbit-ring hot-orbit-ring-two" />
                        <div className="hot-orbit-center">
                            <span className="hot-orbit-icon">⌘</span>
                            <span className="hot-orbit-iot">IoT</span>
                            <span className="hot-orbit-caption">
                                CONNECTED SYSTEMS
                            </span>
                        </div>
                        <span className="hot-orbit-node hot-node-one">C</span>
                        <span className="hot-orbit-node hot-node-two">{'</>'}</span>
                        <span className="hot-orbit-node hot-node-three">↗</span> */}
                        <img src={"https://iti-talent-summit.lovable.app/__l5e/assets-v1/897bf220-ecda-4f37-a566-6f08915b854e/iti-logo-color.png"} />
                    </div>
                </header>

                {/* TRAINING CARDS */}
                <div className="hot-grid">
                    {modules.map((module) => (
                        <article className="hot-card" key={module.number}>
                            <div className="hot-card-top">
                                <div className="hot-card-icon" aria-hidden="true">
                                    {module.icon}
                                </div>

                                <div className="hot-card-heading">
                                    <span className="hot-card-number">
                                        {module.number}
                                    </span>
                                    <span className="hot-card-category">
                                        {module.category}
                                    </span>
                                    <h3>{module.title}</h3>
                                </div>
                            </div>

                            <p className="hot-card-description">
                                {module.description}
                            </p>

                            <div className="hot-card-groups">
                                {module.groups.map((group) => (
                                    <div className="hot-skill-group" key={group.title}>
                                        <h4>
                                            <span className="hot-mini-mark">✳</span>
                                            {group.title}
                                        </h4>

                                        <ul>
                                            {group.skills.map((skill) => (
                                                <li key={skill}>{skill}</li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>

                            <div className="hot-card-footer">
                                <span className="hot-footer-dot" />
                                <p>{module.footer}</p>
                            </div>
                        </article>
                    ))}
                </div>

                {/* TECHNOLOGY STRIP */}
                <div className="hot-tech-strip">
                    <div className="hot-tech-heading">
                        <span className="hot-heading-accent" />
                        <div>
                            <span>TECH STACK</span>
                            <h3>Technology Coverage</h3>
                        </div>
                    </div>

                    <div className="hot-tech-list">
                        {technologies.map((technology, index) => (
                            <span className="hot-tech-chip" key={technology}>
                                <span className="hot-tech-index">
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                {technology}
                            </span>
                        ))}
                    </div>
                </div>

                {/* PRACTICAL APPLICATION */}
                <div className="hot-projects">
                    <div className="hot-projects-intro">
                        <span className="hot-section-kicker">
                            LEARNING THROUGH IMPLEMENTATION
                        </span>
                        <h3>
                            From <span>Concepts</span> to Applications
                        </h3>
                        <p>
                            Bringing hardware, communication protocols, data
                            processing, and software interfaces together to
                            understand how connected systems work.
                        </p>

                        {/* <a className="hot-project-link" href="#projects">
                            Explore My Projects <span>↗</span>
                        </a> */}
                        {/* <KBtn /> */}
                    </div>

                    <article className="hot-project-card hot-project-embedded">
                        <div className="hot-project-visual">
                            <span className="hot-visual-symbol">⌘</span>
                            <span className="hot-visual-label">HARDWARE / FIRMWARE</span>
                            <div className="hot-circuit-decoration" aria-hidden="true">
                                <span />
                                <span />
                                <span />
                                <span />
                            </div>
                        </div>

                        <div className="hot-project-info">
                            <div>
                                <span>01 / EMBEDDED SYSTEMS</span>
                                <h4>Connected Devices &amp; Hardware</h4>
                                <p>Arduino · Sensors · Microcontrollers</p>
                            </div>
                            <span className="hot-project-arrow" aria-hidden="true">
                                ↗
                            </span>
                        </div>
                    </article>

                    <article className="hot-project-card hot-project-cloud">
                        <div className="hot-project-visual">
                            <span className="hot-visual-symbol">{'{ }'}</span>
                            <span className="hot-visual-label">CLOUD / APPLICATIONS</span>
                            <div className="hot-dashboard-decoration" aria-hidden="true">
                                <span />
                                <span />
                                <span />
                                <span />
                                <span />
                                <span />
                            </div>
                        </div>

                        <div className="hot-project-info">
                            <div>
                                <span>02 / IOT APPLICATIONS</span>
                                <h4>Cloud &amp; Data Interfaces</h4>
                                <p>MQTT · Telemetry · Web Development</p>
                            </div>
                            <span className="hot-project-arrow" aria-hidden="true">
                                ↗
                            </span>
                        </div>
                    </article>
                </div>

                <footer className="hot-bottom">
                    <span>INTERNET OF THINGS</span>
                    <span className="hot-bottom-line" />
                    <span>SOFTWARE ENGINEERING</span>
                    <span className="hot-bottom-line" />
                    <span>CONTINUOUS LEARNING</span>
                </footer>
            </div>
        </section>
    );
}
