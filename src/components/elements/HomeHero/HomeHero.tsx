"use client";

import { useId } from "react";
import "./home-hero.scss";
import HomeLinks from "@/components/ui/HomeLinks/HomeLinks";
import Line from "@/components/ui/Line/Line";
import SectionTitle from "@/components/ui/Heading/SectionTitle";

const domains = [
    {
        id: "software",
        number: "01",
        title: "Software",
        subtitle: "Development",
        x: 5,
        y: 185,
    },
    {
        id: "iot",
        number: "02",
        title: "IoT Systems",
        subtitle: "& Integration",
        x: 1195,
        y: 185,
    },
    {
        id: "network",
        number: "03",
        title: "Networks",
        subtitle: "& Infrastructure",
        x: 5,
        y: 525,
    },
    {
        id: "smart",
        number: "04",
        title: "Smart Solutions",
        subtitle: "& Innovation",
        x: 1195,
        y: 525,
    },
];

function DomainIcon({ type }: { type: string }) {
    switch (type) {
        case "software":
            return (
                <g>
                    <path d="M-10 -12 L-21 0 L-10 12 M10 -12 L21 0 L10 12 M5 -17 L-5 17" />
                </g>
            );

        case "iot":
            return (
                <g>
                    <circle cx="0" cy="-8" r="3" />
                    <path d="M0 -5 V15 M-13 -10 Q-22 0 -13 10 M13 -10 Q22 0 13 10 M-7 -3 Q-12 0 -7 3 M7 -3 Q12 0 7 3" />
                </g>
            );

        case "network":
            return (
                <g>
                    <path d="M0 0 L-15 -12 M0 0 L15 -12 M0 0 L-15 13 M0 0 L15 13 M0 0 V19" />
                    <circle cx="0" cy="0" r="3" fill="currentColor" />
                    <circle cx="-15" cy="-12" r="3" />
                    <circle cx="15" cy="-12" r="3" />
                    <circle cx="-15" cy="13" r="3" />
                    <circle cx="15" cy="13" r="3" />
                    <circle cx="0" cy="19" r="3" />
                </g>
            );

        default:
            return (
                <g>
                    <rect x="-12" y="-12" width="24" height="24" rx="3" />
                    <path d="M-5 -5 H5 V5 H-5 Z M-18 -7 H-12 M-18 0 H-12 M-18 7 H-12 M12 -7 H18 M12 0 H18 M12 7 H18 M-7 -18 V-12 M0 -18 V-12 M7 -18 V-12 M-7 12 V18 M0 12 V18 M7 12 V18" />
                </g>
            );
    }
}

export default function HomeHero() {
    const instanceId = useId().replace(/:/g, "");
    const gradientId = `${instanceId}-connection-gradient`;
    const glowId = `${instanceId}-core-glow`;
    const blurId = `${instanceId}-core-blur`;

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

    return (
        <>
            {/* <MainHeading /> */}
            <section
                className="centered-hero mt-24"
                aria-labelledby="centered-hero-title"
            >
                <div className="centered-hero__background" aria-hidden="true">
                    <div className="centered-hero__glow" />
                    <div className="centered-hero__grid" />
                    <div className="centered-hero__noise" />
                </div>

                <div className="centered-hero__stage">
                    <svg
                        className="centered-hero__diagram"
                        viewBox="10 -50 1200 700"
                        preserveAspectRatio="xMidYMid meet"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        focusable="false"
                    >
                        <defs>
                            <linearGradient
                                id={gradientId}
                                x1="0"
                                y1="0"
                                x2="1"
                                y2="1"
                            >
                                <stop
                                    stopColor="#287CFF"
                                    stopOpacity=".1"
                                />
                                <stop
                                    offset=".5"
                                    stopColor="#4CAEFF"
                                />
                                <stop
                                    offset="1"
                                    stopColor="#4CE0DB"
                                    stopOpacity=".1"
                                />
                            </linearGradient>

                            {/* <radialGradient id={glowId}>
                                <stop
                                    stopColor="#fff"
                                    stopOpacity=".12"
                                />
                                <stop
                                    offset="1"
                                    stopColor="#e1e650"
                                    stopOpacity="0.05"
                                />
                            </radialGradient> */}

                            <filter id={blurId}>
                                <feGaussianBlur stdDeviation="22" />
                            </filter>
                        </defs>

                        {/* Central atmosphere */}
                        <circle
                            className="centered-hero__core-glow"
                            cx="600"
                            cy="350"
                            r="290"
                            fill={`url(#${glowId})`}
                        />

                        {/* Outer technical geometry */}
                        <g
                            className="centered-hero__orbit"
                        // transform-origin="600px 350px"
                        >
                            <circle
                                cx="600"
                                cy="350"
                                r="270"
                                stroke="#6B9BC8"
                                strokeOpacity="1.16"
                                strokeDasharray="2 9"
                            />
                            <circle
                                cx="600"
                                cy="350"
                                r="246"
                                stroke="#6B9BC8"
                                strokeOpacity="1.2"
                            />
                            <circle
                                cx="600"
                                cy="350"
                                r="222"
                                stroke="#6B9BC8"
                                strokeOpacity="1.12"
                                strokeDasharray="4 10"
                            />
                        </g>

                        <circle
                            cx="600"
                            cy="350"
                            r="195"
                            stroke="#4C91D7"
                            strokeOpacity="1.2"
                        />
                        <circle
                            cx="600"
                            cy="350"
                            r="180"
                            stroke="#4C91D7"
                            strokeOpacity="1.12"
                            strokeDasharray="1 8"
                        />

                        {/* Main connection paths */}
                        <g
                            stroke={`url(#${gradientId})`}
                            strokeWidth="1.8"
                        >
                            <path d="M105 185 H290 Q330 185 365 220 L430 285" />
                            <path d="M1095 185 H910 Q870 185 835 220 L770 285" />
                            <path d="M105 525 H290 Q330 525 365 480 L430 415" />
                            <path d="M1095 525 H910 Q870 525 835 480 L770 415" />
                        </g>

                        {/* Secondary paths */}
                        <g
                            stroke="#5F9DCE"
                            strokeOpacity="1.22"
                            strokeWidth="1.8"
                        >
                            <path d="M105 185 H230 V110 H410" />
                            <path d="M1095 185 H970 V110 H790" />
                            <path d="M105 525 H230 V590 H410" />
                            <path d="M1095 525 H970 V590 H790" />
                            <path d="M600 55 V150 M600 550 V645" />
                            <path d="M355 350 H405 M795 350 H845" />
                        </g>

                        {/* Central decorative geometry */}
                        <g
                            stroke="#5E9BD0"
                            strokeOpacity="1.18"
                        >
                            <path d="M600 65 V165 M600 535 V635" />
                            <path d="M350 350 H435 M765 350 H850" />
                            <path d="M420 170 L475 225 M780 475 L835 530" />
                        </g>

                        {/* Domain nodes */}
                        {domains.map((domain) => (
                            <g
                                key={domain.id}
                                className="centered-hero__domain"
                                transform={`translate(${domain.x} ${domain.y})`}
                            >
                                <circle
                                    className="centered-hero__node"
                                    r="48"
                                    fill="#10233A"
                                    fillOpacity="1.8"
                                    stroke="#4E92D4"
                                    strokeOpacity="1.2"
                                />

                                <circle
                                    r="39"
                                    stroke="#6CB6EE"
                                    strokeOpacity="1.2"
                                    strokeDasharray="2 5"
                                />

                                <g
                                    stroke="#80C7FF"
                                    strokeWidth="2.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <DomainIcon type={domain.id} />
                                </g>

                                <circle
                                    r="4"
                                    fill="#64D8E8"
                                    filter={`url(#${blurId})`}
                                />
                            </g>
                        ))}

                        {/* Connection nodes */}
                        {connectionNodes.map(([x, y], index) => (
                            <g key={index}>
                                <circle
                                    cx={x}
                                    cy={y}
                                    r="8"
                                    fill="#319CFF"
                                    opacity=".17"
                                />
                                <circle
                                    cx={x}
                                    cy={y}
                                    r="2.5"
                                    fill="#8DCEFF"
                                />
                            </g>
                        ))}

                        {/* Animated data signals */}
                        {/* <g>
                            <circle r="3" fill="#A1E7FF">
                                <animateMotion
                                    dur="5s"
                                    repeatCount="indefinite"
                                    path="M105 185 H290 Q330 185 365 220 L430 285"
                                />
                            </circle>

                            <circle r="3" fill="#A1E7FF">
                                <animateMotion
                                    dur="5.8s"
                                    repeatCount="indefinite"
                                    path="M1095 185 H910 Q870 185 835 220 L770 285"
                                />
                            </circle>

                            <circle r="3" fill="#A1E7FF">
                                <animateMotion
                                    dur="5.4s"
                                    repeatCount="indefinite"
                                    path="M105 525 H290 Q330 525 365 480 L430 415"
                                />
                            </circle>

                            <circle r="3" fill="#A1E7FF">
                                <animateMotion
                                    dur="6s"
                                    repeatCount="indefinite"
                                    path="M1095 525 H910 Q870 525 835 480 L770 415"
                                />
                            </circle>
                        </g> */}

                        {/* Central light points */}
                        <g fill="#A4DFFF">
                            <circle cx="600" cy="80" r="2" />
                            <circle cx="600" cy="620" r="2" />
                            <circle cx="360" cy="350" r="2" />
                            <circle cx="840" cy="350" r="2" />
                        </g>
                    </svg>

                    {/* Domain labels */}
                    <div className="centered-hero__labels">
                        {domains.map((domain) => (
                            <div
                                key={domain.id}
                                className={`centered-hero__label centered-hero__label--${domain.id}`}
                            >
                                <span className="centered-hero__number">
                                    {domain.number}
                                </span>
                                <span className="centered-hero__label-title">
                                    {domain.title}
                                </span>
                                <span className="centered-hero__label-subtitle">
                                    {domain.subtitle}
                                </span>
                            </div>
                        ))}
                    </div>
                    {/* <div className="mx-auto text-center text-2xl mt-8">
                        <SectionTitle title="WELCOME" />
                        <SectionTitle title="TO" />
                        <SectionTitle title="MY" />


                    </div>
                    <br />
                    <br /> */}
                    {/* Central identity */}
                    <div className="centered-hero__identity">

                        {/* <span className="centered-hero__brand">
                            <span className="centered-hero__brand-mark">K.</span>
                            <span>PERSONAL PORTFOLIO</span>
                        </span> */}
                        {/* <br /> */}
                        {/* <span className="centered-hero__identity-top">
                            ENGINEERING / TECHNOLOGY / INNOVATION
                        </span> */}

                        <h1 id="centered-hero-title">
                            <span className="centered-hero__first-name">
                                <span className="centered-hero__status rounded bg-amber-400/10 px-2 py-1
               font-semibold text-amber-300
               ring-1 ring-amber-400/20 mb-5">
                                    <span aria-hidden="true" />
                                    AVAILABLE FOR OPPORTUNITIES
                                </span>
                                {/* <Line /> */}
                                <br />
                                <span className="shimmer">
                                    Khaled AlKharashi

                                </span>
                                <br />
                                <div className="text-lg mt-5  font-extralight font-sans"
                                >Software Engineer &amp; IoT Systems Integrator</div>
                            </span>
                        </h1>



                        {/* <div
                            className="centered-hero__identity-divider"
                            aria-hidden="true"
                        >
                            <span />
                            <i />
                            <span />
                        </div> */}

                        {/* <p>Software Engineer &amp; IoT Systems Integrator</p> */}
                    </div>

                </div>


                <br />
                <div className="mx-auto text-center">
                    <br />
                    {/* <SectionTitle title='Downloads:' /> */}
                    {/* <SectionTitle title="Downloads" />
                    <Line /> */}
                    <HomeLinks link="/" />
                    <HomeLinks link="/" />

                    {/* <Social /> */}
                </div>


                {/* <footer className="centered-hero__footer">
                    <span>BUILDING DIGITAL EXPERIENCES</span>

                    <span
                        className="centered-hero__footer-line"
                        aria-hidden="true"
                    />

                    <a href="#projects">
                        EXPLORE MY WORK <span aria-hidden="true">↗</span>
                    </a>
                </footer> */}

                <div className="important-statement mt-10">
                    <div className="statement-header">
                        <span className="statement-label">Briefing</span>
                        <span className="statement-index" aria-hidden="true">
                            About Me
                        </span>
                    </div>

                    <p className="statement-text text-center">
                        I build{" "}
                        <span className="statement-highlight">
                            full-stack web applications
                        </span>{" "}
                        and explore connected-system solutions that bring software, data, devices, and networks together. My background combines web development, network support, electronics troubleshooting, and hands-on IoT training.
                        <br /><br />
                        I focus on building practical digital solutions, developing frontend, backend services and APIs, integrating databases, and understanding how software communicates with connected devices.
                        <br />
                        <br />
                        Core Focus:
                        <br />

                        Full-Stack Web Development
                        <br />
                        IoT Applications & Systems Integration
                        <br />
                        Networking & Infrastructure
                        <br /><br />
                        Availability: Open to relevant software development and IoT integration opportunities.
                    </p>

                    <div className="statement-footer" aria-hidden="true">
                        <span className="statement-line" />
                        <span className="statement-caption">
                            Full-Stack Development <span>×</span> IoT Integration <span>×</span> Networking
                        </span>
                    </div>
                </div>


                {/* points punks */}
                {/* <div className="relative z-10 my-10 flex items-center justify-center">

                    <ul className="cyberpunk italic">
                        <li>I work across software development, networking, and IoT Technologies.</li>
                        <br />
                        <li>building my career toward IoT integration and connected systems.</li>
                        <br />
                        <li> building and support web applications, Frontend, APIs, backend services, and databases.</li>
                    </ul>
                </div> */}



            </section>

        </>
    );
}







