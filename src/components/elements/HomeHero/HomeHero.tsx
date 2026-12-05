"use client";

import { useId } from "react";
import "./home-hero.scss";
import HomeLinks from "@/components/ui/HomeLinks/HomeLinks";
import Social from "@/components/ui/Social/Social";
import SectionTitle from "@/oldcomponents/ui/Heading/SectionTitle";
import Line from "@/components/ui/Line/Line";
import MainHeading from "@/components/ui/MainHeading/MainHeading";

const domains = [
    {
        id: "software",
        number: "01",
        title: "Software",
        subtitle: "Development",
        x: 105,
        y: 185,
    },
    {
        id: "iot",
        number: "02",
        title: "IoT Systems",
        subtitle: "& Integration",
        x: 1095,
        y: 185,
    },
    {
        id: "network",
        number: "03",
        title: "Networks",
        subtitle: "& Infrastructure",
        x: 105,
        y: 525,
    },
    {
        id: "smart",
        number: "04",
        title: "Smart Solutions",
        subtitle: "& Innovation",
        x: 1095,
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
                className="centered-hero mt-1"
                aria-labelledby="centered-hero-title"
            >
                <div className="centered-hero__background" aria-hidden="true">
                    <div className="centered-hero__glow" />
                    <div className="centered-hero__grid" />
                    <div className="centered-hero__noise" />
                </div>

                <header className="centered-hero__top">
                    <span className="centered-hero__brand">
                        <span className="centered-hero__brand-mark">K.</span>
                        <span>PERSONAL PORTFOLIO</span>
                    </span>

                    <span className="centered-hero__status">
                        <span aria-hidden="true" />
                        AVAILABLE FOR OPPORTUNITIES
                    </span>
                </header>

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

                            <radialGradient id={glowId}>
                                <stop
                                    stopColor="#318DFF"
                                    stopOpacity=".22"
                                />
                                <stop
                                    offset="1"
                                    stopColor="#318DFF"
                                    stopOpacity="0"
                                />
                            </radialGradient>

                            <filter id={blurId}>
                                <feGaussianBlur stdDeviation="22" />
                            </filter>
                        </defs>

                        {/* Central atmosphere */}
                        {/* <circle
                            className="centered-hero__core-glow"
                            cx="600"
                            cy="350"
                            r="290"
                            fill={`url(#${glowId})`}
                        /> */}

                        {/* Outer technical geometry */}
                        <g
                            className="centered-hero__orbit"
                            transform-origin="600px 350px"
                        >
                            <circle
                                cx="600"
                                cy="350"
                                r="270"
                                stroke="#6B9BC8"
                                strokeOpacity=".16"
                                strokeDasharray="2 9"
                            />
                            <circle
                                cx="600"
                                cy="350"
                                r="246"
                                stroke="#6B9BC8"
                                strokeOpacity=".2"
                            />
                            <circle
                                cx="600"
                                cy="350"
                                r="222"
                                stroke="#6B9BC8"
                                strokeOpacity=".12"
                                strokeDasharray="4 10"
                            />
                        </g>

                        <circle
                            cx="600"
                            cy="350"
                            r="195"
                            stroke="#4C91D7"
                            strokeOpacity=".2"
                        />
                        <circle
                            cx="600"
                            cy="350"
                            r="180"
                            stroke="#4C91D7"
                            strokeOpacity=".12"
                            strokeDasharray="1 8"
                        />

                        {/* Main connection paths */}
                        {/* <g
                            stroke={`url(#${gradientId})`}
                            strokeWidth="1.4"
                        >
                            <path d="M105 185 H290 Q330 185 365 220 L430 285" />
                            <path d="M1095 185 H910 Q870 185 835 220 L770 285" />
                            <path d="M105 525 H290 Q330 525 365 480 L430 415" />
                            <path d="M1095 525 H910 Q870 525 835 480 L770 415" />
                        </g> */}

                        {/* Secondary paths */}
                        <g
                            stroke="#5F9DCE"
                            strokeOpacity=".22"
                            strokeWidth=".8"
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
                            strokeOpacity=".18"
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
                                    fillOpacity=".8"
                                    stroke="#4E92D4"
                                    strokeOpacity=".5"
                                />

                                <circle
                                    r="39"
                                    stroke="#6CB6EE"
                                    strokeOpacity=".2"
                                    strokeDasharray="2 5"
                                />

                                <g
                                    stroke="#80C7FF"
                                    strokeWidth="1.6"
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
                        <g>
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
                        </g>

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

                    {/* Central identity */}
                    <div className="centered-hero__identity">
                        <span className="centered-hero__identity-top">
                            ENGINEERING / TECHNOLOGY / INNOVATION
                        </span>

                        <h1 id="centered-hero-title">
                            <span className="centered-hero__first-name shimmer">
                                <Line />
                                <br />
                                Khaled A.
                                {/* <br /> */}
                                {/* <Line /> */}
                                {/* AlKharashi */}
                            </span>

                            {/* <span className="centered-hero__last-name shimmer">
                            AlKharashi<span className="centered-hero__dot">.</span>
                        </span> */}
                        </h1>

                        <div
                            className="centered-hero__identity-divider"
                            aria-hidden="true"
                        >
                            <span />
                            <i />
                            <span />
                        </div>

                        <p>Software Engineer &amp; IoT Systems Integrator</p>
                    </div>
                </div>

                <footer className="centered-hero__footer">
                    <span>BUILDING DIGITAL EXPERIENCES</span>

                    <span
                        className="centered-hero__footer-line"
                        aria-hidden="true"
                    />

                    <a href="#projects">
                        EXPLORE MY WORK <span aria-hidden="true">↗</span>
                    </a>
                </footer>
                <br />
                <div className="text-center text-white text-3xl cyberpunk-title">
                    <p className="service-btn"><span>IoT Integration Engineering</span></p>
                    <br />
                    <Line />
                    <br />
                    <p className="service-btn-2"><span>Full Stack Web Developer</span></p>
                </div>
                <br />
                <div className="mx-auto flex flex-col gap-12">
                    <SectionTitle title='Downloads:' />

                    <Line />
                    <HomeLinks link="/" />
                    <Line />
                    <HomeLinks link="/" />
                    <Line />

                    {/* <Social /> */}
                </div>
                {/* <br />
                <br />
                <br />
                <br />

                <div className="text-center text-white text-3xl cyberpunk-title">
                    <p className="service-btn"><span>IoT Integration Engineering</span></p>
                    <br />
                    <Line />
                    <br />
                    <p className="service-btn-2"><span>Full Stack Web Developer</span></p>
                </div> */}


                {/* points punks */}
                <div className="relative z-10 my-10 flex items-center justify-center">

                    <ul className="cyberpunk italic">
                        <li>I work across software development, networking, and IoT Technologies.</li>
                        <br />
                        <li>building my career toward IoT integration and connected systems.</li>
                        <br />
                        <li> building and support web applications, Frontend, APIs, backend services, and databases.</li>
                    </ul>
                </div>

                {/* brief exp */}
                {/* <section
                className="relative py-32 bg-fixed bg-center bg-cover "
                style={{ backgroundImage: "url('/images/other/bgg.jpg')" }}
                aria-label="Quote"
            >
                <div className="absolute inset-0 bg-black/40"></div>

                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
                    <h2 className="text-4xl md:text-6xl font-serif italic text-white tracking-wide mb-8">
                        “TOTAL EXPERIENCE.”
                    </h2>

                    <div className="flex justify-center space-x-12 mt-12">
                        <div className="text-center">
                            <span className="block text-4xl md:text-5xl font-serif text-[#009e60] text-brand-gold" data-count="25">+4</span><span className='tracking-wide'>Years</span>
                            <span className="text-[1rem] font-bold uppercase tracking-widest mt-2 block text-[#009e60]">Web</span>
                        </div>
                        <div className="text-center">
                            <span className="block text-4xl md:text-5xl font-serif text-[#009e60] text-brand-gold" data-count="7">+2</span><span className='tracking-wide'>Years</span>
                            <span className="text-[1rem] font-bold uppercase tracking-widest mt-2 block text-[#009e60]">Network</span>
                        </div>
                        <div className="text-center">
                            <span className="block text-4xl md:text-5xl font-serif text-[#009e60] text-brand-gold" data-count="100">+1</span><span className='tracking-wide'>Year</span>
                            <span className="text-[1rem] font-bold uppercase tracking-widest mt-2 block text-[#009e60]">I.o.T</span>
                        </div>
                    </div>
                </div>
                <br /> <br />

            </section> */}



                {/* <div className="relative z-10 my-10 flex items-center justify-center">

                <ul className="cyberpunk italic">
                    <li>
                        <TextReveal
                            text="I connect software, devices, and networks to build useful digital experiences."
                            className="about-intro__title"
                            slow
                        />
                    </li>
                    <li>
                        <TextReveal
                            text="I connect software, devices, and networks to build useful digital experiences."
                            className="about-intro__title"
                            slow
                        />
                    </li>
                    <li>
                        <TextReveal
                            text="I connect software, devices, and networks to build useful digital experiences."
                            className="about-intro__title"
                            slow
                        />
                    </li>
                    <li>
                        <TextReveal
                            text="I connect software, devices, and networks to build useful digital experiences."
                            className="about-intro__title"
                            slow
                        />
                    </li>
                </ul>
            </div> */}
                {/* <Line /> */}

            </section>

        </>
    );
}





//    <section className="section">
//                     <div className="title two">
//                         <ul className="cyberpunk">
//                             <li className=''>
//                                 {/* <CircleDot /> */}
//                                 Practical experience with full stack development in Fintech web apps, IoT Apps, telecommunication, web interfaces.
//                             </li>
//                             <br />
//                             <li className=''>
//                                 {/* <CircleDot /> */}
//                                 {/* Networks: connectivity troubleshooting, router configuration, and core networking concepts. */}
//                                 {/* IoT: Hands-on experience with embedded systems, IoT connectivity, devices and platforms, web interfaces. */}
//                                 Practical experience in supporting ISP networks voice/data and VoiP implementations.


//                             </li>

//                         </ul>
//                     </div>
//                 </section>
//                 <section className="section">
//                     <div className="title three">
//                         <ul className="cyberpunk">
//                             {/* <li className=''> */}
//                             {/* <CircleDot />
//                 Hardware: electronics diagnostics, microcontroller exposure, and embedded-system training. */}
//                             {/* </li> */}

//                             <li className=''>
//                                 {/* <CircleDot /> */}
//                                 {/* Networks: practical experience in ISP networks voice/data support, voip implementations. */}
//                                 IoT: Hands-on experience with embedded systems, IoT connectivity, devices and enablement platforms.
//                                 <br />
//                                 - ( Edge computing, Event driven, visualization, and cloud integration ).

//                             </li>
//                             <br />
//                             <li>
//                                 Integration direction: applying these foundations to device-to-application workflows and IoT systems.

//                             </li>
//                         </ul>
//                     </div>
//                 </section>