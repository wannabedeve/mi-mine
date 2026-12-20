
'use client';

import './exp-voip.scss';

const voipTopics = [
    {
        number: '01',
        title: 'VoIP Fundamentals',
        description:
            'Understanding IP telephony architecture and voice communication over IP networks.',
        skills: ['VoIP Architecture', 'SIP Signaling', 'RTP Fundamentals'],
    },
    {
        number: '02',
        title: 'PBX Systems',
        description:
            'Working with IP PBX platforms, extensions, and telephony configuration.',
        skills: ['Asterisk', 'FreePBX', 'Yeastar', '3CX'],
    },
    {
        number: '03',
        title: 'Linux & Configuration',
        description:
            'Linux-based VoIP environments, service configuration, and system troubleshooting.',
        skills: [
            'Linux Servers',
            'SIP Accounts',
            'Extension Registration',
            'Call Routing',
        ],
    },
    {
        number: '04',
        title: 'Troubleshooting',
        description:
            'Investigating voice connectivity problems and network-related telephony issues.',
        skills: [
            'SIP Connectivity',
            'Network Diagnostics',
            'Voice Quality',
            'Service Troubleshooting',
        ],
    },
];

const voipTechnologies = [
    'Asterisk',
    'FreePBX',
    'Yeastar',
    '3CX',
    'SIP',
    'RTP',
    'Linux',
    'IP Telephony',
];

export default function VoIPTraining() {
    return (
        <section
            className="voip-section"
            id="voip-training"
            aria-labelledby="voip-title"
        >
            <div className="voip-container">
                <header className="voip-hero">
                    <div className="voip-copy">
                        <div className="voip-eyebrow">
                            <span />
                            TELECOMMUNICATIONS & SYSTEMS
                        </div>

                        <h2 id="voip-title">
                            VoIP &amp; <span>IP Telephony</span>
                        </h2>

                        <h3>Hands-On Training &amp; Technical Practice</h3>

                        <p>
                            Exploring voice communication over IP networks,
                            Linux-based telephony systems, PBX configuration,
                            and practical troubleshooting across VoIP environments.
                        </p>

                        <div className="voip-tags">
                            <span>Voice over IP</span>
                            <span>Linux Systems</span>
                            <span>SIP &amp; PBX</span>
                        </div>
                    </div>

                    <div className="voip-visual" aria-hidden="true">
                        <div className="voip-ring voip-ring-one" />
                        <div className="voip-ring voip-ring-two" />

                        <div className="voip-phone">
                            <span className="voip-phone-symbol">☎</span>
                            <span className="voip-phone-line" />
                            <span className="voip-phone-line" />
                            <span className="voip-phone-line short" />
                        </div>

                        <span className="voip-node voip-node-one">SIP</span>
                        <span className="voip-node voip-node-two">PBX</span>
                        <span className="voip-node voip-node-three">IP</span>
                    </div>
                </header>

                <div className="voip-overview">
                    <div>
                        <span className="voip-overview-label">TRAINING FOCUS</span>
                        <h3>Understanding the complete voice stack.</h3>
                    </div>

                    <p>
                        From signaling and PBX configuration to Linux services
                        and network diagnostics, explore the technologies behind
                        modern IP telephony.
                    </p>
                </div>

                <div className="voip-grid">
                    {voipTopics.map((topic) => (
                        <article className="voip-card" key={topic.number}>
                            <div className="voip-card-top">
                                <span className="voip-number">{topic.number}</span>
                                <span className="voip-card-mark" aria-hidden="true">
                                    +
                                </span>
                            </div>

                            <h3>{topic.title}</h3>
                            <p>{topic.description}</p>

                            <ul>
                                {topic.skills.map((skill) => (
                                    <li key={skill}>{skill}</li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>

                <div className="voip-stack">
                    <div className="voip-stack-heading">
                        <span className="voip-stack-accent" />
                        <div>
                            <span>TECHNOLOGY STACK</span>
                            <h3>Platforms &amp; Protocols</h3>
                        </div>
                    </div>

                    <div className="voip-stack-list">
                        {voipTechnologies.map((technology, index) => (
                            <span className="voip-chip" key={technology}>
                                <span>{String(index + 1).padStart(2, '0')}</span>
                                {technology}
                            </span>
                        ))}
                    </div>
                </div>

                <footer className="voip-footer">
                    <span>VOICE COMMUNICATION</span>
                    <span className="voip-footer-line" />
                    <span>LINUX SYSTEMS</span>
                    <span className="voip-footer-line" />
                    <span>NETWORK TROUBLESHOOTING</span>
                </footer>
            </div>
        </section>
    );
}


