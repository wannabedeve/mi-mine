
// import "./home-icon.scss";

// const capabilities = [
//   "Software Engineering",
//   "IoT & Embedded Systems",
//   "Networking & Infrastructure",
//   "System Integration",
// ];

// const technologies = [
//   "React",
//   "Next.js",
//   "TypeScript",
//   "Node.js",
//   "C# / .NET",
//   "MQTT",
//   "Linux",
//   "TCP/IP",
// ];

// function SystemVisualization() {
//   return (
//     <div className="system-visual">
//       <div className="system-visual__top">
//         <span className="system-visual__label">
//           <span className="status-dot" />
//           SYSTEM ARCHITECTURE
//         </span>
//         <span className="system-visual__version">FIG. 001</span>
//       </div>

//       <svg
//         className="system-visual__svg"
//         viewBox="0 0 620 540"
//         fill="none"
//         xmlns="http://www.w3.org/2000/svg"
//         aria-label="Connected technology systems visualization"
//       >
//         <defs>
//           <linearGradient id="network-line" x1="0" y1="0" x2="1" y2="1">
//             <stop stopColor="#2589FF" />
//             <stop offset="1" stopColor="#61E5DF" />
//           </linearGradient>

//           <radialGradient id="network-center">
//             <stop stopColor="#277BDB" stopOpacity=".3" />
//             <stop offset="1" stopColor="#277BDB" stopOpacity="0" />
//           </radialGradient>

//           <filter id="network-glow" x="-100%" y="-100%" width="300%" height="300%">
//             <feGaussianBlur stdDeviation="7" />
//           </filter>

//           <filter id="network-blur" x="-100%" y="-100%" width="300%" height="300%">
//             <feGaussianBlur stdDeviation="18" />
//           </filter>
//         </defs>

//         {/* Background geometry */}
//         <circle cx="310" cy="270" r="205" fill="url(#network-center)" />

//         <g stroke="#34516F" strokeWidth=".7" opacity=".3">
//           {Array.from({ length: 13 }).map((_, i) => (
//             <path key={`v-${i}`} d={`M${55 + i * 43} 30 V510`} />
//           ))}
//           {Array.from({ length: 11 }).map((_, i) => (
//             <path key={`h-${i}`} d={`M35 ${45 + i * 45} H585`} />
//           ))}
//         </g>

//         {/* Technical orbit paths */}
//         <g
//           stroke="#3D729F"
//           strokeWidth="1"
//           strokeDasharray="3 8"
//           opacity=".5"
//           fill="none"
//         >
//           <ellipse cx="310" cy="270" rx="245" ry="115" transform="rotate(-35 310 270)" />
//           <ellipse cx="310" cy="270" rx="245" ry="115" transform="rotate(35 310 270)" />
//           <circle cx="310" cy="270" r="175" />
//         </g>

//         {/* Connection network */}
//         <g
//           stroke="url(#network-line)"
//           strokeWidth="1.5"
//           opacity=".8"
//         >
//           <path d="M310 270 L135 130 L80 220" />
//           <path d="M310 270 L485 125 L545 200" />
//           <path d="M310 270 L130 410 L75 340" />
//           <path d="M310 270 L485 410 L550 335" />
//           <path d="M310 270 L310 75" />
//           <path d="M310 270 L310 470" />
//           <path d="M135 130 L310 75 L485 125" opacity=".35" />
//           <path d="M130 410 L310 470 L485 410" opacity=".35" />
//           <path d="M80 220 L75 340 M545 200 L550 335" opacity=".4" />
//         </g>

//         {/* Moving connection particles */}
//         <g className="network-particles">
//           <circle r="3.5" fill="#72DFFF">
//             <animateMotion dur="4s" repeatCount="indefinite" path="M310 270 L135 130 L80 220" />
//           </circle>
//           <circle r="3.5" fill="#72DFFF">
//             <animateMotion dur="5s" repeatCount="indefinite" path="M310 270 L485 125 L545 200" />
//           </circle>
//           <circle r="3.5" fill="#72DFFF">
//             <animateMotion dur="4.5s" repeatCount="indefinite" path="M310 270 L130 410 L75 340" />
//           </circle>
//           <circle r="3.5" fill="#72DFFF">
//             <animateMotion dur="5.5s" repeatCount="indefinite" path="M310 270 L485 410 L550 335" />
//           </circle>
//         </g>

//         {/* Outer nodes */}
//         {[
//           [135, 130], [485, 125],
//           [130, 410], [485, 410],
//           [80, 220], [545, 200],
//           [75, 340], [550, 335],
//           [310, 75], [310, 470],
//         ].map(([x, y], i) => (
//           <g key={i} className="network-node">
//             <circle cx={x} cy={y} r="15" fill="#278AFF" opacity=".16" filter="url(#network-glow)" />
//             <circle cx={x} cy={y} r="5" fill="#67C9FF" />
//             <circle cx={x} cy={y} r="10" stroke="#60B7FF" strokeWidth="1" opacity=".6" />
//           </g>
//         ))}

//         {/* Central core */}
//         <circle cx="310" cy="270" r="72" fill="#1479DD" opacity=".15" filter="url(#network-blur)" />
//         <circle cx="310" cy="270" r="52" fill="#0B1D33" stroke="#378EDC" strokeWidth="1.3" />
//         <circle cx="310" cy="270" r="42" fill="#102B49" stroke="#5CB7FF" strokeWidth=".8" opacity=".9" />

//         <circle cx="310" cy="270" r="33" fill="#1D6EB8" opacity=".12" />

//         <g stroke="#9DD8FF" strokeWidth="2" strokeLinecap="round">
//           <path d="M295 258 L285 270 L295 282" />
//           <path d="M325 258 L335 270 L325 282" />
//           <path d="M316 253 L304 287" />
//         </g>

//         {/* Core label */}
//         <text
//           x="310"
//           y="322"
//           textAnchor="middle"
//           fill="#9BC9EA"
//           fontSize="9"
//           letterSpacing="2"
//         >
//           CORE SYSTEM
//         </text>

//         {/* Floating data labels */}
//         <g fill="#8EA9C4" fontSize="10" letterSpacing="1.2">
//           <text x="64" y="105">SOFTWARE</text>
//           <text x="455" y="95">IoT / CLOUD</text>
//           <text x="57" y="450">NETWORK</text>
//           <text x="462" y="450">INTEGRATION</text>
//           <text x="329" y="64">DATA</text>
//           <text x="329" y="492">HARDWARE</text>
//         </g>

//         {/* Tiny signal indicators */}
//         <g fill="#59D5D3">
//           <circle cx="65" cy="115" r="2" />
//           <circle cx="450" cy="105" r="2" />
//           <circle cx="58" cy="460" r="2" />
//           <circle cx="455" cy="460" r="2" />
//         </g>
//       </svg>

//       <div className="system-visual__bottom">
//         <div>
//           <span className="system-visual__metric">04</span>
//           <span className="system-visual__metric-label">CORE DOMAINS</span>
//         </div>
//         <div>
//           <span className="system-visual__metric">01</span>
//           <span className="system-visual__metric-label">CONNECTED VISION</span>
//         </div>
//         <span className="system-visual__coordinates">31°12' N / 29°55' E</span>
//       </div>
//     </div>
//   );
// }

// export default function Hero() {
//   return (
//     <section className="hero">
//       <div className="hero__background">
//         <div className="hero__gradient" />
//         <div className="hero__grid" />
//         <div className="hero__glow" />
//       </div>

//       <div className="hero__container">
//         <div className="hero__main">
//           <div className="hero__left">
//             <div className="hero__availability">
//               <span className="hero__availability-dot" />
//               OPEN TO OPPORTUNITIES
//             </div>

//             <div className="hero__intro">
//               <span className="hero__intro-line" />
//               <span>ENGINEERING ACROSS DIGITAL SYSTEMS</span>
//             </div>

//             <h1 className="hero__title">
//               Khaled
//               <span>AlKharashi<span className="hero__period">.</span></span>
//             </h1>

//             <div className="hero__role">
//               <span className="hero__role-accent" />
//               SOFTWARE ENGINEER
//               <span className="hero__role-divider">/</span>
//               IoT & SYSTEMS INTEGRATION
//             </div>

//             <p className="hero__description">
//               I build digital experiences and connected systems,
//               bringing together software engineering, embedded
//               technology, and network infrastructure to solve
//               real-world problems.
//             </p>

//             <div className="hero__capabilities">
//               {capabilities.map((item, index) => (
//                 <div className="hero__capability" key={item}>
//                   <span>0{index + 1}</span>
//                   {item}
//                 </div>
//               ))}
//             </div>

//             <div className="hero__buttons">
//               <a href="#projects" className="hero__button hero__button--primary">
//                 Explore my work
//                 <span>↗</span>
//               </a>

//               <a href="#contact" className="hero__button hero__button--outline">
//                 Get in touch
//                 <span>→</span>
//               </a>
//             </div>

//             <div className="hero__scroll">
//               <span className="hero__scroll-line" />
//               SCROLL TO EXPLORE
//             </div>
//           </div>

//           <div className="hero__right">
//             <SystemVisualization />
//           </div>
//         </div>

//         <div className="hero__tech">
//           <div className="hero__tech-heading">
//             <span>TECHNOLOGY STACK</span>
//             <span>TOOLS & TECHNOLOGIES</span>
//           </div>

//           <div className="hero__tech-list">
//             {technologies.map((tech) => (
//               <span key={tech}>{tech}</span>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import "./home-icon.scss";

const domains = [
  { id: "software", number: "01", title: "Software", subtitle: "Development", x: 105, y: 185 },
  { id: "iot", number: "02", title: "IoT Systems", subtitle: "& Integration", x: 1095, y: 185 },
  { id: "network", number: "03", title: "Networks", subtitle: "& Infrastructure", x: 105, y: 525 },
  { id: "smart", number: "04", title: "Smart Solutions", subtitle: "& Innovation", x: 1095, y: 525 },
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

export default function CenteredHero() {
  return (
    <section className="centered-hero">
      <div className="centered-hero__background">
        <div className="centered-hero__glow" />
        <div className="centered-hero__grid" />
        <div className="centered-hero__noise" />
      </div>

      <div className="centered-hero__top">
        <span className="centered-hero__brand">
          <span className="centered-hero__brand-mark">K.</span>
          PERSONAL PORTFOLIO
        </span>
        <span className="centered-hero__status">
          <span />
          AVAILABLE FOR OPPORTUNITIES
        </span>
      </div>

      <div className="centered-hero__stage">
        <svg
          className="centered-hero__diagram"
          viewBox="0 0 1200 700"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="connection-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#287CFF" stopOpacity=".1" />
              <stop offset=".5" stopColor="#4CAEFF" />
              <stop offset="1" stopColor="#4CE0DB" stopOpacity=".1" />
            </linearGradient>

            <radialGradient id="core-glow">
              <stop stopColor="#318DFF" stopOpacity=".22" />
              <stop offset="1" stopColor="#318DFF" stopOpacity="0" />
            </radialGradient>

            <filter id="core-blur">
              <feGaussianBlur stdDeviation="22" />
            </filter>
          </defs>

          {/* Large central atmosphere */}
          <circle cx="600" cy="350" r="290" fill="url(#core-glow)" />

          {/* Outer technical geometry */}
          <g className="centered-hero__orbit" transform-origin="600px 350px">
            <circle cx="600" cy="350" r="270" stroke="#6B9BC8" strokeOpacity=".16" strokeDasharray="2 9" />
            <circle cx="600" cy="350" r="246" stroke="#6B9BC8" strokeOpacity=".2" />
            <circle cx="600" cy="350" r="222" stroke="#6B9BC8" strokeOpacity=".12" strokeDasharray="4 10" />
          </g>

          <circle cx="600" cy="350" r="195" stroke="#4C91D7" strokeOpacity=".2" />
          <circle cx="600" cy="350" r="180" stroke="#4C91D7" strokeOpacity=".12" strokeDasharray="1 8" />

          {/* Four main connection paths */}
          <g stroke="url(#connection-gradient)" strokeWidth="1.4">
            <path d="M105 185 H290 Q330 185 365 220 L430 285" />
            <path d="M1095 185 H910 Q870 185 835 220 L770 285" />
            <path d="M105 525 H290 Q330 525 365 480 L430 415" />
            <path d="M1095 525 H910 Q870 525 835 480 L770 415" />
          </g>

          {/* Secondary paths */}
          <g stroke="#5F9DCE" strokeOpacity=".22" strokeWidth=".8">
            <path d="M105 185 H230 V110 H410" />
            <path d="M1095 185 H970 V110 H790" />
            <path d="M105 525 H230 V590 H410" />
            <path d="M1095 525 H970 V590 H790" />
            <path d="M600 55 V150 M600 550 V645" />
            <path d="M355 350 H405 M795 350 H845" />
          </g>

          {/* Central decorative lines */}
          <g stroke="#5E9BD0" strokeOpacity=".18">
            <path d="M600 65 V165 M600 535 V635" />
            <path d="M350 350 H435 M765 350 H850" />
            <path d="M420 170 L475 225 M780 475 L835 530" />
          </g>

          {/* Domain icons and nodes */}
          {domains.map((domain) => (
            <g
              key={domain.id}
              className="centered-hero__domain"
              transform={`translate(${domain.x} ${domain.y})`}
            >
              <circle r="48" fill="#10233A" fillOpacity=".8" stroke="#4E92D4" strokeOpacity=".5" />
              <circle r="39" stroke="#6CB6EE" strokeOpacity=".2" strokeDasharray="2 5" />
              <g stroke="#80C7FF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <DomainIcon type={domain.id} />
              </g>
              <circle r="4" fill="#64D8E8" filter="url(#core-blur)" />
            </g>
          ))}

          {/* Small connection nodes */}
          {[
            [290, 185], [910, 185], [290, 525], [910, 525],
            [430, 285], [770, 285], [430, 415], [770, 415],
            [600, 150], [600, 550],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="8" fill="#319CFF" opacity=".17" />
              <circle cx={x} cy={y} r="2.5" fill="#8DCEFF" />
            </g>
          ))}

          {/* Animated data signals */}
          <g>
            <circle r="3" fill="#A1E7FF">
              <animateMotion dur="5s" repeatCount="indefinite" path="M105 185 H290 Q330 185 365 220 L430 285" />
            </circle>
            <circle r="3" fill="#A1E7FF">
              <animateMotion dur="5.8s" repeatCount="indefinite" path="M1095 185 H910 Q870 185 835 220 L770 285" />
            </circle>
            <circle r="3" fill="#A1E7FF">
              <animateMotion dur="5.4s" repeatCount="indefinite" path="M105 525 H290 Q330 525 365 480 L430 415" />
            </circle>
            <circle r="3" fill="#A1E7FF">
              <animateMotion dur="6s" repeatCount="indefinite" path="M1095 525 H910 Q870 525 835 480 L770 415" />
            </circle>
          </g>

          {/* Center light points */}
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
              <span className="centered-hero__number">{domain.number}</span>
              <span className="centered-hero__label-title">{domain.title}</span>
              <span className="centered-hero__label-subtitle">{domain.subtitle}</span>
            </div>
          ))}
        </div>

        {/* Center identity */}
        <div className="centered-hero__identity">
          <span className="centered-hero__identity-top">
            ENGINEERING / TECHNOLOGY / INNOVATION
          </span>

          <h1>
            Khaled
            <span>AlKharashi<span className="centered-hero__dot">.</span></span>
          </h1>

          <div className="centered-hero__identity-divider">
            <span />
            <i />
            <span />
          </div>

          <p>Software Engineer & IoT Systems Integrator</p>
        </div>
      </div>

      <div className="centered-hero__footer">
        <span>BUILDING DIGITAL EXPERIENCES</span>
        <span className="centered-hero__footer-line" />
        <a href="#projects">EXPLORE MY WORK <span>↗</span></a>
      </div>
    </section>
  );
}
