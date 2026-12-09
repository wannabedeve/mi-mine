import './hero-header.scss';

// --- SVG Icons ---
const LogoIcon = () => (
    <svg width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 4V36H14V24L26 36H34L18 16L32 4H24L14 16V4H8Z" fill="url(#paint0_linear)" />
        <defs>
            <linearGradient id="paint0_linear" x1="8" y1="4" x2="34" y2="36" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FDE08B" />
                <stop offset="1" stopColor="#C99B2A" />
            </linearGradient>
        </defs>
    </svg>
);

const HomeIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
    </svg>
);

const DownloadIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
    </svg>
);

const CodeIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
    </svg>
);

const ChipIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
        <rect x="9" y="9" width="6" height="6"></rect>
        <line x1="9" y1="1" x2="9" y2="4"></line>
        <line x1="15" y1="1" x2="15" y2="4"></line>
        <line x1="9" y1="20" x2="9" y2="23"></line>
        <line x1="15" y1="20" x2="15" y2="23"></line>
        <line x1="20" y1="9" x2="23" y2="9"></line>
        <line x1="20" y1="14" x2="23" y2="14"></line>
        <line x1="1" y1="9" x2="4" y2="9"></line>
        <line x1="1" y1="14" x2="4" y2="14"></line>
    </svg>
);

const NetworkIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="5" r="3"></circle>
        <circle cx="6" cy="12" r="3"></circle>
        <circle cx="18" cy="19" r="3"></circle>
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
    </svg>
);

const CloudIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
    </svg>
);

const ArrowRight = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="5" y1="12" x2="19" y2="12"></line>
        <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
);

const PlayIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <polygon points="5 3 19 12 5 21 5 3"></polygon>
    </svg>
);

const ScrollIcon = () => (
    <svg width="18" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="7"></rect>
        <line x1="12" y1="6" x2="12" y2="10"></line>
        <path d="M12 14l2 2-2 2-2-2 2-2z" fill="currentColor" stroke="none" />
    </svg>
);

// --- The Highly Detailed Right-Side SVG ---
const HeroIllustration = () => (
    <svg className="hero-svg" viewBox="0 0 1000 800" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            {/* Background Glow */}
            <radialGradient id="bgGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#E5B842" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#050505" stopOpacity="0" />
            </radialGradient>

            {/* Globe Gradients */}
            <radialGradient id="globeBase" cx="40%" cy="30%" r="60%">
                <stop offset="0%" stopColor="#3b2e18" />
                <stop offset="50%" stopColor="#151009" />
                <stop offset="100%" stopColor="#050505" />
            </radialGradient>
            <linearGradient id="globeGridLine" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FDE08B" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#C99B2A" stopOpacity="0.05" />
            </linearGradient>

            {/* Gold Accents */}
            <linearGradient id="goldSolid" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FDE08B" />
                <stop offset="100%" stopColor="#C99B2A" />
            </linearGradient>

            {/* Laptop Gradients */}
            <linearGradient id="laptopBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#444" />
                <stop offset="100%" stopColor="#111" />
            </linearGradient>
            <linearGradient id="screenBg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1a1a1a" />
                <stop offset="100%" stopColor="#000000" />
            </linearGradient>

            {/* Server Gradients */}
            <linearGradient id="serverBody" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#2a2a2a" />
                <stop offset="20%" stopColor="#444" />
                <stop offset="80%" stopColor="#222" />
                <stop offset="100%" stopColor="#0a0a0a" />
            </linearGradient>

            {/* Floor Gradients */}
            <linearGradient id="floorRing" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#E5B842" stopOpacity="0" />
                <stop offset="50%" stopColor="#FDE08B" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#E5B842" stopOpacity="0" />
            </linearGradient>

            {/* Glow Filters */}
            <filter id="glowLight" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="glowStrong" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="12" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="glowNode" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
        </defs>

        {/* Ambient Background Glow */}
        <circle cx="600" cy="350" r="400" fill="url(#bgGlow)" />

        {/* --- EARTH GLOBE --- */}
        <g id="globe">
            {/* Base Sphere */}
            <circle cx="650" cy="280" r="280" fill="url(#globeBase)" stroke="#2a1f10" strokeWidth="2" />

            {/* Lat/Long Grids (Clipped to sphere) */}
            <clipPath id="globeClip">
                <circle cx="650" cy="280" r="280" />
            </clipPath>
            <g clipPath="url(#globeClip)">
                {/* Longitude lines */}
                <ellipse cx="650" cy="280" rx="70" ry="280" stroke="url(#globeGridLine)" strokeWidth="1.5" transform="rotate(15 650 280)" />
                <ellipse cx="650" cy="280" rx="140" ry="280" stroke="url(#globeGridLine)" strokeWidth="1.5" transform="rotate(15 650 280)" />
                <ellipse cx="650" cy="280" rx="210" ry="280" stroke="url(#globeGridLine)" strokeWidth="1.5" transform="rotate(15 650 280)" />
                <ellipse cx="650" cy="280" rx="280" ry="280" stroke="url(#globeGridLine)" strokeWidth="1.5" transform="rotate(15 650 280)" />

                {/* Latitude lines */}
                <ellipse cx="650" cy="280" rx="280" ry="70" stroke="url(#globeGridLine)" strokeWidth="1.5" transform="rotate(-15 650 280)" />
                <ellipse cx="650" cy="280" rx="280" ry="140" stroke="url(#globeGridLine)" strokeWidth="1.5" transform="rotate(-15 650 280)" />
                <ellipse cx="650" cy="280" rx="280" ry="210" stroke="url(#globeGridLine)" strokeWidth="1.5" transform="rotate(-15 650 280)" />
            </g>

            {/* Stylized Continent Outlines (Faint Gold) */}
            <g fill="none" stroke="#E5B842" strokeWidth="1.5" opacity="0.4" clipPath="url(#globeClip)">
                {/* North America */}
                <path d="M450 150 Q 500 120 550 140 Q 580 180 520 240 Q 480 280 450 200 Z" fill="#2a1f10" />
                {/* South America */}
                <path d="M550 320 Q 600 300 620 400 Q 580 500 550 450 Z" fill="#2a1f10" />
                {/* Europe/Africa */}
                <path d="M700 150 Q 800 120 850 200 Q 850 350 750 450 Q 700 300 680 200 Z" fill="#2a1f10" />
            </g>

            {/* Network Lines & Nodes */}
            <g id="network">
                {/* Arcs */}
                <path d="M400 200 Q 600 100 800 300" fill="none" stroke="url(#goldSolid)" strokeWidth="1.5" filter="url(#glowLight)" />
                <path d="M450 400 Q 650 450 850 250" fill="none" stroke="url(#goldSolid)" strokeWidth="1.5" filter="url(#glowLight)" />
                <path d="M350 300 Q 550 350 700 500" fill="none" stroke="url(#goldSolid)" strokeWidth="1.5" filter="url(#glowLight)" />

                {/* Glowing Nodes */}
                {[
                    { x: 400, y: 200, s: 4 }, { x: 800, y: 300, s: 6 }, { x: 450, y: 400, s: 5 },
                    { x: 850, y: 250, s: 4 }, { x: 350, y: 300, s: 3 }, { x: 700, y: 500, s: 5 },
                    { x: 550, y: 130, s: 4 }, { x: 750, y: 150, s: 3 }, { x: 600, y: 480, s: 4 }
                ].map((node, i) => (
                    <g key={i}>
                        <circle cx={node.x} cy={node.y} r={node.s * 2} fill="#FDE08B" filter="url(#glowStrong)" opacity="0.6" />
                        <circle cx={node.x} cy={node.y} r={node.s} fill="#FFF" filter="url(#glowNode)" />
                    </g>
                ))}
            </g>
        </g>

        {/* --- FLOOR / BASE --- */}
        <g id="floor">
            {/* Deep shadow */}
            <ellipse cx="500" cy="720" rx="400" ry="80" fill="#000" opacity="0.8" filter="url(#glowStrong)" />

            {/* Glowing concentric rings */}
            <ellipse cx="500" cy="680" rx="380" ry="90" fill="none" stroke="url(#floorRing)" strokeWidth="2" filter="url(#glowLight)" />
            <ellipse cx="500" cy="680" rx="280" ry="60" fill="none" stroke="url(#floorRing)" strokeWidth="1.5" filter="url(#glowLight)" />
            <ellipse cx="500" cy="680" rx="150" ry="30" fill="none" stroke="url(#floorRing)" strokeWidth="3" filter="url(#glowStrong)" />

            {/* Surface Reflections */}
            <path d="M200 680 Q 500 750 800 680" fill="none" stroke="url(#goldSolid)" strokeWidth="1" filter="url(#glowLight)" opacity="0.5" />
        </g>

        {/* --- RIGHT OBJECTS (Servers & Cloud) --- */}
        <g id="right-objects">
            {/* Server 1 (Left) */}
            <g transform="translate(850, 450)">
                <rect x="0" y="0" width="60" height="160" fill="url(#serverBody)" stroke="#111" strokeWidth="2" rx="2" />
                {/* LED Strips */}
                <rect x="10" y="15" width="40" height="4" fill="#00aaff" filter="url(#glowLight)" />
                <rect x="10" y="30" width="40" height="4" fill="#00aaff" filter="url(#glowLight)" />
                <rect x="10" y="45" width="40" height="4" fill="#00aaff" filter="url(#glowLight)" />
                <rect x="10" y="80" width="40" height="2" fill="#444" />
                <rect x="10" y="95" width="40" height="2" fill="#444" />
                <rect x="10" y="110" width="40" height="2" fill="#444" />
            </g>

            {/* Server 2 (Right) */}
            <g transform="translate(930, 420)">
                <rect x="0" y="0" width="60" height="190" fill="url(#serverBody)" stroke="#111" strokeWidth="2" rx="2" />
                {/* LED Strips */}
                <rect x="10" y="20" width="40" height="4" fill="#00aaff" filter="url(#glowLight)" />
                <rect x="10" y="40" width="40" height="4" fill="#00aaff" filter="url(#glowLight)" />
                <rect x="10" y="60" width="40" height="4" fill="#00aaff" filter="url(#glowLight)" />
                <rect x="10" y="100" width="40" height="2" fill="#444" />
                <rect x="10" y="120" width="40" height="2" fill="#444" />
                <rect x="10" y="140" width="40" height="2" fill="#444" />
            </g>

            {/* Floating Cloud Icon */}
            <g transform="translate(890, 280)">
                {/* Cloud Body */}
                <path d="M60 30 A25 25 0 0 1 60 80 L20 80 A20 20 0 0 1 20 40 A20 20 0 0 1 40 30 A20 20 0 0 1 60 30 Z" fill="none" stroke="url(#goldSolid)" strokeWidth="3" filter="url(#glowLight)" />
                {/* Up/Down Arrows */}
                <path d="M40 50 L40 70 M40 50 L32 58 M40 50 L48 58 M40 70 L40 50 M40 70 L32 62 M40 70 L48 62" stroke="#FDE08B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" filter="url(#glowLight)" />
            </g>
        </g>

        {/* --- LEFT OBJECTS (Router & Pi) --- */}
        <g id="left-objects">
            {/* Router Base */}
            <g transform="translate(450, 580)">
                <rect x="0" y="0" width="120" height="40" fill="#151515" stroke="#333" strokeWidth="2" rx="6" />
                <rect x="10" y="10" width="100" height="2" fill="#2a2a2a" />
                {/* Antennas */}
                <rect x="20" y="-60" width="8" height="60" fill="#222" rx="4" />
                <rect x="92" y="-60" width="8" height="60" fill="#222" rx="4" />
                {/* Wi-Fi Signal */}
                <g transform="translate(40, -30)">
                    <path d="M10 10 Q 20 -10 30 10" fill="none" stroke="url(#goldSolid)" strokeWidth="3" filter="url(#glowLight)" />
                    <path d="M5 15 Q 20 -15 35 15" fill="none" stroke="url(#goldSolid)" strokeWidth="2" filter="url(#glowLight)" />
                    <circle cx="20" cy="5" r="3" fill="#FDE08B" filter="url(#glowNode)" />
                </g>
            </g>

            {/* Raspberry Pi / IoT Board */}
            <g transform="translate(750, 680)">
                {/* Board Base */}
                <path d="M0 20 L120 0 L140 30 L20 50 Z" fill="#0d3315" stroke="#1a5e27" strokeWidth="2" />
                {/* Components */}
                <path d="M20 15 L60 8 L65 20 L25 27 Z" fill="#222" />
                <path d="M80 5 L100 2 L105 15 L85 18 Z" fill="#888" />
                <path d="M40 30 L70 25 L75 35 L45 40 Z" fill="#111" />
                {/* Gold Traces */}
                <path d="M30 20 L80 10" stroke="url(#goldSolid)" strokeWidth="1" filter="url(#glowLight)" />
            </g>
        </g>

        {/* --- CENTER OBJECT (Laptop) --- */}
        <g id="laptop" transform="translate(520, 520)">
            {/* Screen Back */}
            <path d="M0 0 L200 20 L220 140 L20 120 Z" fill="#1a1a1a" stroke="#444" strokeWidth="2" />

            {/* Screen Front/Display */}
            <path d="M10 10 L190 28 L205 130 L25 112 Z" fill="url(#screenBg)" stroke="#222" strokeWidth="2" />

            {/* Glowing Screen Content */}
            <g transform="translate(90, 65)">
                {/* Code Bracket */}
                <text x="0" y="0" fill="url(#goldSolid)" fontSize="42" fontWeight="bold" fontFamily="monospace" textAnchor="middle" filter="url(#glowStrong)">&lt;/&gt;</text>
                {/* Faint Code Lines */}
                <path d="M-60 -40 L-20 -40 M-60 -30 L0 -30 M-60 -20 L-30 -20" stroke="#E5B842" strokeWidth="2" opacity="0.3" strokeLinecap="round" />
                <path d="M10 40 L60 40 M10 50 L40 50 M10 60 L80 60" stroke="#E5B842" strokeWidth="2" opacity="0.3" strokeLinecap="round" />
            </g>

            {/* Keyboard Base */}
            <path d="M-20 120 L220 140 L260 170 L-10 150 Z" fill="url(#laptopBody)" stroke="#555" strokeWidth="2" />
            {/* Keyboard Edge Highlight */}
            <path d="M-10 150 L260 170 L260 180 L-10 160 Z" fill="#111" />

            {/* Laptop Reflection Base */}
            <ellipse cx="120" cy="170" rx="150" ry="20" fill="#E5B842" opacity="0.1" filter="url(#glowStrong)" />
        </g>

        {/* --- OVERLAY LIGHT TRAILS (Foreground) --- */}
        <g id="light-trails">
            <path d="M200 700 Q 500 650 800 720" fill="none" stroke="url(#goldSolid)" strokeWidth="1.5" filter="url(#glowLight)" opacity="0.6" />
            <path d="M350 650 Q 550 600 750 680" fill="none" stroke="url(#goldSolid)" strokeWidth="1.5" filter="url(#glowLight)" opacity="0.4" />
        </g>
    </svg>
);


export default function Home() {
    return (
        <main className="home-page">
            <div className="bg-glow-top"></div>
            <div className="bg-glow-bottom"></div>

            {/* Header */}
            <header className="header">
                <div className="logo-container">
                    <LogoIcon />
                    <span className="logo-text">Khaled <span>AlKharashi</span></span>
                </div>

                <nav className="nav">
                    <a href="#" className="active"><HomeIcon /> Home</a>
                    <a href="#">About</a>
                    <a href="#">Skills</a>
                    <a href="#">Experience</a>
                    <a href="#">Projects</a>
                    <a href="#">Blog</a>
                    <a href="#">Contact</a>
                </nav>

                <button className="download-btn">
                    <DownloadIcon /> Download CV
                </button>
            </header>

            {/* Main Content */}
            <div className="content-wrapper">

                {/* Left Column - Text */}
                <div className="left-column">
                    <div className="badge">
                        <span className="dot"></span>
                        AVAILABLE FOR OPPORTUNITIES
                    </div>

                    <h1 className="title">
                        Khaled <span className="gold-text">AlKharashi</span>
                    </h1>

                    <h2 className="subtitle">
                        Software Engineer & <span className="gold-text">IoT Systems</span> Integrator
                    </h2>

                    <p className="description">
                        I build full-stack web applications and explore connected-system solutions that bring software, data, devices, and networks together. My focus is on creating smart, scalable, and reliable digital solutions.
                    </p>

                    <div className="features">
                        <div className="feature-item">
                            <div className="icon-wrapper"><CodeIcon /></div>
                            <span>Software<br />Development</span>
                        </div>
                        <div className="feature-divider"></div>
                        <div className="feature-item">
                            <div className="icon-wrapper"><ChipIcon /></div>
                            <span>IoT Systems<br />& Integration</span>
                        </div>
                        <div className="feature-divider"></div>
                        <div className="feature-item">
                            <div className="icon-wrapper"><NetworkIcon /></div>
                            <span>Networks &<br />Connectivity</span>
                        </div>
                        <div className="feature-divider"></div>
                        <div className="feature-item">
                            <div className="icon-wrapper"><CloudIcon /></div>
                            <span>Smart<br />Solutions</span>
                        </div>
                    </div>

                    <div className="actions">
                        <button className="primary-btn">
                            Explore My Work <ArrowRight />
                        </button>
                        <button className="secondary-btn">
                            <div className="play-circle"><PlayIcon /></div>
                            Watch Intro
                        </button>
                    </div>
                </div>

                {/* Right Column - The Illustration */}
                <div className="right-column">
                    <HeroIllustration />
                </div>
            </div>

            {/* Footer */}
            <footer className="footer">
                <div className="scroll-line"></div>
                <div className="scroll-indicator">
                    <ScrollIcon />
                    <span>Scroll to explore</span>
                </div>
                <div className="scroll-line"></div>
            </footer>
        </main>
    );
}