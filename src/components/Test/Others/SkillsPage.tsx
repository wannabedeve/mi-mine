import Link from "next/link";
import PortfolioLayout from "./PortfolioLayout";

const skillGroups = [
  { number: "01", title: "Frontend Development", description: "Building responsive, accessible interfaces and structured component-based experiences.", skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS / SCSS", "Responsive UI", "SEO"] },
  { number: "02", title: "Backend & APIs", description: "Developing application logic, API endpoints, authentication flows, and integrations.", skills: ["Node.js", "NestJS", "Express", "REST APIs", "JWT / OAuth", "RBAC", "C# / .NET Core", "PHP / Laravel"] },
  { number: "03", title: "Databases & Data", description: "Working with relational and document databases to support application requirements.", skills: ["PostgreSQL", "MySQL", "Microsoft SQL Server", "MongoDB", "Prisma", "Data modelling"] },
  { number: "04", title: "IoT & Connected Systems", description: "Training and project exposure across device connectivity, telemetry, and IoT platforms.", skills: ["MQTT", "HTTP", "Sensors & actuators", "Arduino", "Embedded C", "ThingsBoard", "AWS IoT concepts", "Azure IoT Hub familiarity"] },
  { number: "05", title: "Networking & Systems", description: "Practical support and troubleshooting experience across networks, Linux, and VoIP environments.", skills: ["TCP/IP fundamentals", "DHCP", "DNS", "VLAN", "NAT", "Linux / Ubuntu", "VoIP", "Router configuration"] },
  { number: "06", title: "Tools & Delivery", description: "Tools and practices used to develop, inspect, and deliver applications.", skills: ["Git", "GitHub", "Postman", "Jest basics", "Cloudinary", "CMS integration", "Docker basics", "CI/CD basics"] },
];

export default function SkillsPage() {
  return (
    <PortfolioLayout active="Skills">
      <main id="top" className="inner-page skills-page">
        <section className="inner-hero inner-hero--compact">
          <div className="inner-container">
            <div className="inner-eyebrow"><span>01</span><i /> TECHNICAL TOOLKIT</div>
            <h1>Tools are useful.<br /><em>Knowing how to connect them is better.</em></h1>
            <p className="inner-hero__lead">A practical mix of frontend, backend, data, IoT, networking, and systems skills—built through professional work, hands-on projects, and technical training.</p>
            <div className="skills-hero__metrics"><div><strong>06</strong><span>SKILL DOMAINS</span></div><div><strong>FULL-STACK</strong><span>PRIMARY FOCUS</span></div><div><strong>IoT</strong><span>INTEGRATION FOCUS</span></div></div>
          </div>
        </section>

        <section className="inner-section skills-overview">
          <div className="inner-container">
            <div className="inner-section__heading"><div><div className="inner-eyebrow"><span>02</span><i /> CAPABILITIES</div><h2>A connected<br /><em>technical toolkit.</em></h2></div><p>These categories reflect the technologies and areas I have worked with or studied. Familiarity varies by tool and project; I don&apos;t treat every technology as an expert-level skill.</p></div>
            <div className="skills-grid">{skillGroups.map((group) => <article className="skill-card" key={group.number}><div className="skill-card__top"><span>{group.number} / 06</span><span className="skill-card__glyph">✳</span></div><h3>{group.title}</h3><p>{group.description}</p><div className="skill-card__tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}</div>
          </div>
        </section>

        <section className="inner-section inner-section--soft">
          <div className="inner-container skills-approach">
            <div><div className="inner-eyebrow"><span>03</span><i /> HOW THE PIECES FIT</div><h2>From interface<br />to <em>infrastructure.</em></h2><p>My strongest professional focus is full-stack web development. IoT, networking, and Linux add useful context when applications need to exchange data with services, devices, or existing systems.</p><Link href="/works" className="inner-button inner-button--gold">See projects <span>↗</span></Link></div>
            <div className="skills-stack" aria-label="Connected technology layers"><div><span>04</span><strong>Connected systems</strong><small>Devices · Networks · Telemetry</small></div><div><span>03</span><strong>Backend & data</strong><small>APIs · Authentication · Databases</small></div><div><span>02</span><strong>Application layer</strong><small>Business logic · Integrations</small></div><div><span>01</span><strong>User experience</strong><small>React · Next.js · Responsive UI</small></div></div>
          </div>
        </section>

        <section className="inner-cta"><div className="inner-container inner-cta__inner"><div><span className="inner-cta__label">PUT THE SKILLS TO WORK</span><h2>Explore the projects<br /><em>behind the toolkit.</em></h2></div><Link href="/works" className="inner-button inner-button--dark">View projects <span>↗</span></Link></div></section>
      </main>
    </PortfolioLayout>
  );
}
