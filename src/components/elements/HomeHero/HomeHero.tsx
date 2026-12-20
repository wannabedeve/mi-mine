"use client";

import { useId } from "react";
import "./home-hero.scss";
import DCTA from "@/components/ui/DCTA/DCTA";

type Domain = {
    id: "software" | "iot" | "network" | "smart";
    number: string;
    title: string;
    subtitle: string;
    x: number;
    y: number;
};

const domains: Domain[] = [
    {
        id: "software",
        number: "01",
        title: "Software",
        subtitle: "Development",
        x: 195,
        y: 185,
    },
    {
        id: "iot",
        number: "02",
        title: "IoT Systems",
        subtitle: "& Integration",
        x: 995,
        y: 185,
    },
    {
        id: "network",
        number: "03",
        title: "Networks",
        subtitle: "& Infrastructure",
        x: 195,
        y: 525,
    },
    {
        id: "smart",
        number: "04",
        title: "Smart Solutions",
        subtitle: "& Innovation",
        x: 995,
        y: 525,
    },
];

const connectionNodes = [
    [290, 185],
    [910, 185],
    [290, 525],
    [910, 525],
    [430, 285],
    [770, 285],
    [430, 415],
    [770, 415],
    [600, 150],
    [600, 550],
];

function DomainIcon({ type }: { type: Domain["id"] }) {
    switch (type) {
        case "software":
            return (
                <g>
                    <path d="M-10 -12  -21 0 -10 12 M10 -12 21 0 10 12 M5 -17 -5 17" />
                </g>
            );

        case "iot":
            return (
                <g>
                    <circle cx="0" cy="-8" r="3" />
                    <path d="M0 -5V15 M-13 -10Q-22 0 -13 10 M13 -10Q22 0 13 10 M-7 -3Q-12 0 -7 3 M7 -3Q12 0 7 3" />
                </g>
            );

        case "network":
            return (
                <g>
                    <path d="M0 0-15 -12 M0 0 15 -12 M0 0-15 13 M0 0 15 13 M0 0V19" />
                    <circle cx="0" cy="0" r="3" fill="currentColor" />
                    <circle cx="-15" cy="-12" r="3" />
                    <circle cx="15" cy="-12" r="3" />
                    <circle cx="-15" cy="13" r="3" />
                    <circle cx="15" cy="13" r="3" />
                    <circle cx="0" cy="19" r="3" />
                </g>
            );

        case "smart":
            return (
                <g>
                    <rect x="-12" y="-12" width="24" height="24" rx="3" />
                    <path d="M-5 -5H5V5H-5Z M-18 -7H-12 M-18 0H-12 M-18 7H-12 M12 -7H18 M12 0H18 M12 7H18 M-7 -18V-12 M0 -18V-12 M7 -18V-12 M-7 12V18 M0 12V18 M7 12V18" />
                </g>
            );
    }
}

export default function HomeHero() {
    const id = useId().replace(/:/g, "");
    const gradientId = `${id}-connection-gradient`;
    const glowId = `${id}-core-glow`;
    const blurId = `${id}-core-blur`;

    return (
        <section className="centered-hero" aria-labelledby="centered-hero-title">
            {/* <div className="centered-hero__background" aria-hidden="true">
                <span className="centered-hero__glow" />
                <span className="centered-hero__grid" />
                <span className="centered-hero__noise" />
            </div> */}

            <div className="centered-hero__stage">
                <svg
                    className="centered-hero__diagram"
                    viewBox="0 0 1200 700"
                    preserveAspectRatio="xMidYMid meet"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                    focusable="false"
                >
                    <defs>
                        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
                            <stop stopColor="#6E9FCB" stopOpacity=".12" />
                            <stop offset=".5" stopColor="#70B7D8" stopOpacity=".72" />
                            <stop offset="1" stopColor="#C5AD78" stopOpacity=".16" />
                        </linearGradient>

                        <radialGradient id={glowId}>
                            <stop stopColor="#6BA9D2" stopOpacity=".13" />
                            <stop offset="1" stopColor="#6BA9D2" stopOpacity="0" />
                        </radialGradient>

                        <filter id={blurId} x="-300%" y="-300%" width="700%" height="700%">
                            <feGaussianBlur stdDeviation="5" />
                        </filter>
                    </defs>

                    <circle cx="600" cy="350" r="290" fill={`url(#${glowId})`} />

                    <g className="centered-hero__orbit">
                        <circle cx="600" cy="350" r="270" className="diagram-orbit diagram-orbit--dashed" />
                        <circle cx="600" cy="350" r="246" className="diagram-orbit" />
                        <circle cx="600" cy="350" r="222" className="diagram-orbit diagram-orbit--dashed" />
                    </g>

                    <circle cx="600" cy="350" r="195" className="diagram-ring" />
                    <circle cx="600" cy="350" r="180" className="diagram-ring diagram-ring--dashed" />

                    <g className="diagram-connections" stroke={`url(#${gradientId})`}>
                        <path d="M105 185H290Q330 185 365 220L430 285" />
                        <path d="M1095 185H910Q870 185 835 220L770 285" />
                        <path d="M105 525H290Q330 525 365 480L430 415" />
                        <path d="M1095 525H910Q870 525 835 480L770 415" />
                    </g>

                    <g className="diagram-secondary">
                        <path d="M105 185H230V110H410 M1095 185H970V110H790" />
                        <path d="M105 525H230V590H410 M1095 525H970V590H790" />
                        <path d="M600 55V150 M600 550V645 M355 350H405 M795 350H845" />
                        <path d="M600 65V165 M600 535V635 M350 350H435 M765 350H850" />
                        <path d="M420 170 475 225 M780 475 835 530" />
                    </g>

                    {domains.map((domain) => (
                        <g
                            key={domain.id}
                            className={`centered-hero__domain centered-hero__domain--${domain.id}`}
                            transform={`translate(${domain.x} ${domain.y})`}
                        >
                            <circle r="48" className="diagram-node" />
                            <circle r="39" className="diagram-node__inner" />
                            <g className="diagram-icon">
                                <DomainIcon type={domain.id} />
                            </g>
                            <circle r="3" className="diagram-node__core" filter={`url(#${blurId})`} />
                        </g>
                    ))}

                    {connectionNodes.map(([x, y], index) => (
                        <g key={`${x}-${y}-${index}`} className="diagram-connection-node">
                            <circle cx={x} cy={y} r="7" className="diagram-connection-node__halo" />
                            <circle cx={x} cy={y} r="2.2" className="diagram-connection-node__point" />
                        </g>
                    ))}

                    <g className="diagram-signals">
                        <circle r="3" className="diagram-signal">
                            <animateMotion dur="6s" repeatCount="indefinite" path="M105 185H290Q330 185 365 220L430 285" />
                        </circle>
                        <circle r="3" className="diagram-signal">
                            <animateMotion dur="7s" repeatCount="indefinite" path="M1095 185H910Q870 185 835 220L770 285" />
                        </circle>
                        <circle r="3" className="diagram-signal">
                            <animateMotion dur="6.5s" repeatCount="indefinite" path="M105 525H290Q330 525 365 480L430 415" />
                        </circle>
                        <circle r="3" className="diagram-signal">
                            <animateMotion dur="7.5s" repeatCount="indefinite" path="M1095 525H910Q870 525 835 480L770 415" />
                        </circle>
                    </g>

                    <g className="diagram-markers">
                        <circle cx="600" cy="80" r="2" />
                        <circle cx="600" cy="620" r="2" />
                        <circle cx="360" cy="350" r="2" />
                        <circle cx="840" cy="350" r="2" />
                    </g>
                </svg>

                <div className="centered-hero__labels" aria-hidden="true">
                    {domains.map((domain) => (
                        <div
                            key={domain.id}
                            className={`centered-hero__label centered-hero__label--${domain.id}`}
                        >
                            <span className="centered-hero__number">{domain.number}</span>
                            <span className="centered-hero__label-title">{domain.title}</span>
                            <span className="centered-hero__label-subtitle">{domain.subtitle}</span>
                        </div>
                    ))}
                </div>

                <div className="centered-hero__identity">
                    <span className="centered-hero__eyebrow">
                        <span className="centered-hero__status-dot" />
                        Available for opportunities
                    </span>

                    <h1 id="centered-hero-title">
                        <span className="centered-hero__name shimmer p-5">Khaled&ensp; AlKharashi</span>
                    </h1>

                    <div className="centered-hero__roles">
                        <span>Software Engineering</span>
                        <span className="centered-hero__role-divider" aria-hidden="true" />
                        <span>IoT Systems Integration</span>
                    </div>

                    <p className="centered-hero__intro">
                        Connecting software, devices, data, and networks to build practical
                        digital solutions.
                    </p>
                </div>
            </div>
            {/* <div className="centered-hero__links"> */}
            {/* <HomeLinks link="/" />
            <HomeLinks link="/" /> */}
            {/* </div> */}

            <article className="important-statement" aria-labelledby="statement-title">
                <DCTA />
                <br />
                <header className="statement-header">
                    <span className="statement-label" id="statement-title">Profile overview</span>
                    <span className="statement-index">About me / 01</span>
                </header>
                <p className="statement-text">

                    I build <span className="statement-highlight">full-stack web applications</span>{" "}
                    and explore connected-system solutions that bring software, data,
                    devices, and networks together. My background combines web development,
                    network support, electronics troubleshooting, and hands-on IoT training.
                </p>

                <p className="statement-text statement-text--secondary">
                    My career has developed across three complementary technical areas: electronics servicing, telecommunications network support, and full-stack software development. This progression gives me a practical perspective on software, hardware, connectivity, and the systems that connect them.
                </p>

                <br />

                {/* 
                <div className="dark text-center">
                    <span className="inline-block shrink-0 w-[1.2rem] h-[1.2rem] bg-[#009E60] dark:bg-white [clip-path:polygon(0%_10%,100%_70%,40%_100%,50%_70%)]"></span>
                    &nbsp;&nbsp;
                    01.&nbsp; Full-Stack Web Development - Developing responsive web interfaces, backend services, REST APIs, and database-driven applications using modern JavaScript and TypeScript technologies.
                    <br /><br />
                    <span className="inline-block shrink-0 w-[1.2rem] h-[1.2rem] bg-[#009E60] dark:bg-white [clip-path:polygon(0%_10%,100%_70%,40%_100%,50%_70%)]"></span>
                    &nbsp;&nbsp;
                    02.&nbsp; IoT Applications & Systems Integration - Exploring connected-device applications, MQTT/HTTP communication, telemetry, device monitoring, and the integration of software with IoT systems.
                    <br /><br />
                    <span className="inline-block shrink-0 w-[1.2rem] h-[1.2rem] bg-[#009E60] dark:bg-white [clip-path:polygon(0%_10%,100%_70%,40%_100%,50%_70%)]"></span>
                    &nbsp;&nbsp;
                    03.&nbsp; Networking & Infrastructure: Applying practical networking, Linux, telecommunications, and troubleshooting knowledge to understand connectivity, diagnose technical issues, and support integrated systems.
                </div> */}
                <div className="dark mx-auto w-full space-y-6 text-left text-sm leading-7 text-neutral-300 sm:text-base">
                    {[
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
                                "Exploring connected-device applications, MQTT/HTTP communication, telemetry, device monitoring, and the integration of software with IoT systems.",
                        },
                        {
                            number: "03",
                            title: "Networking & Infrastructure",
                            description:
                                "Applying practical networking, Linux, telecommunications, and troubleshooting knowledge to understand connectivity, diagnose technical issues, and support integrated systems.",
                        },
                    ].map((item) => (
                        <div key={item.number} className="flex items-start gap-3 sm:gap-4">
                            {/* <span
                                aria-hidden="true"
                                className="mt-1.5 inline-block h-[1.2rem] w-[1.2rem] shrink-0 bg-[#009E60] dark:bg-white [clip-path:polygon(0%_10%,100%_70%,40%_100%,50%_70%)]"
                            /> */}

                            <div className="min-w-0 flex-1">
                                <p className="mb-1 flex flex-wrap items-baseline gap-x-2 font-semibold tracking-wide text-neutral-900 dark:text-white">
                                    <span className="font-mono text-sm text-[#009E60] dark:text-[#D4AF69]">
                                        {item.number}.
                                    </span>
                                    <span>{item.title}</span>
                                </p>

                                <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-400 sm:text-base">
                                    <span
                                        aria-hidden="true"
                                        className="mt-1.5 inline-block h-[1.2rem] w-[1.2rem] shrink-0 bg-[#009E60] dark:bg-white [clip-path:polygon(0%_10%,100%_70%,40%_100%,50%_70%)]"
                                    />&nbsp;&nbsp;&nbsp;
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <br />

                <p className="statement-text statement-text--secondary">
                    I focus on frontend experiences, backend services and APIs, database
                    integration, and the communication between software and connected devices.
                </p>
                <br />
                Availability:
                <p className="statement-text statement-text--secondary">
                    OPEN TO RELEVANT SOFTWARE DEVELOPMENT & IoT INTEGRATION OPPORTUNITIES
                </p>

                <div className="statement-focus">
                    <span className="statement-focus__label">Core focus</span>
                    <ul>
                        <li>Full-Stack Web Development</li>
                        <li>IoT Applications &amp; Systems Integration</li>
                        <li>Networking &amp; Infrastructure</li>
                    </ul>
                </div>

                <footer className="statement-footer">
                    <span className="statement-line" />
                    <span className="statement-caption">
                        Full-Stack Development <i>×</i> IoT Integration <i>×</i> Networking
                    </span>
                </footer>
            </article>



        </section>
    );
}
