"use client";

import "./text-exp.scss";

const experiences = [
    {
        id: "01",
        years: "04",
        period: "2016 — 2020",
        role: "Electronics Technician",
        company: "Al-Araby Group Authorized Centers",
        description:
            "Technical diagnostics, electronics repair, hardware troubleshooting and component-level maintenance.",
        skills: ["Electronics", "Diagnostics", "Hardware"],
    },
    {
        id: "02",
        years: "02",
        period: "2022 — 2024",
        role: "Network Support Engineer",
        company: "Telecommunications / ISP Support",
        description:
            "Network troubleshooting, connectivity management, router configuration, technical support and VoIP systems.",
        skills: ["Networking", "VoIP", "ISP Support"],
    },
    {
        id: "03",
        years: "02",
        period: "2024 — 2026",
        role: "Full-Stack Web Developer",
        company: "Tax Consultancy — UAE",
        description:
            "Developing web applications, backend services, REST APIs, database solutions and digital business workflows.",
        skills: ["React", "Next.js", "Node.js", "Databases"],
    },
];

export default function TextExp() {
    return (
        <section className="career-section">
            <div className="career-section__heading">
                <span>THE JOURNEY</span>
                <h2>
                    Professional <em>Experience</em>
                </h2>
            </div>

            <div className="career-list">
                {experiences.map((item) => (
                    <article className="career-item" key={item.id}>
                        <div className="career-item__top">
                            <span className="career-item__index">
                                {item.id} / EXPERIENCE
                            </span>

                            <span className="career-item__period">
                                {item.period}
                            </span>
                        </div>

                        <div className="career-item__main">
                            <div className="career-item__duration">
                                <span>{item.years}</span>
                                <small>YEARS</small>
                            </div>

                            <div className="career-item__information">
                                <h3>{item.role}</h3>
                                <span className="career-item__company">
                                    {item.company}
                                </span>

                                <p>{item.description}</p>

                                <div className="career-item__skills">
                                    {item.skills.map((skill) => (
                                        <span key={skill}>{skill}</span>
                                    ))}
                                </div>
                            </div>

                            <span className="career-item__arrow" aria-hidden="true">
                                ↗
                            </span>
                        </div>

                        <div className="career-item__line" />
                    </article>
                ))}
            </div>
        </section>
    );
}