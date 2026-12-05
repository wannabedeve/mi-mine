import ReadingHighlight from '@/components/elements/Article/Article'
import './about.css'
// import SectionTitle from '@/components/ui/Heading/SectionTitle'
// import { BuildMomentum } from '@/components/ui/feature/Feature'
import Header from '@/components/ui/Header/Header'
import InteractiveNetowrk from '@/components/elements/ImageViewer/MyNetworkWorks'


export default function AboutLayout() {

    return (
        <>
            <Header
                textPage='About'
                textHead='I Build Software That Businesses Actually Use Daily'
            />
            <div className='text-white mt-[10%]'>
                {/* <SectionTitle title='About' />
                <SectionTitle title='Page' /> */}
            </div>
            <div id="celeste" className=''>
                <div className="top-left" />
                <div className="bottom-right" />

                <div className="celeste2">
                    <div className="celeste3">
                        <div className="celeste4">
                            <ReadingHighlight>
                                <div className="celeste-write md:mb-[20%] mb-[50%]">
                                    <div className="about-me">
                                        <div className="about-section">
                                            <h1>WHO I AM</h1>
                                            {/* <p>
                                                I am a Full-Stack Web Developer specializing in
                                                <span className='hl'> business-critical
                                                    web systems</span> such as <span className='hl'> dashboards </span>,
                                                <span className='hl'> CMS platforms </span>, and
                                                <span className='hl'> internal tools </span>.
                                                <br />
                                                My focus is on building <span className='hl'>reliable, maintainable </span> applications that support
                                                real <span className='hl'> operational workflows </span>.
                                            </p> */}
                                            <p className='hl'>
                                                {/* I’m a Full-Stack Web Developer focused on building business platforms and internal systems that solve real workflow problems.

                                                I help teams replace spreadsheets, emails, and manual processes with secure, scalable web solutions - including dashboards, CMS platforms, and backend APIs.

                                                Previously, I worked with IT infrastructure, networking, and IoT systems, giving me strong practical awareness of production environments and system reliability. */}


                                                I'm a Full-Stack Developer with a background in network support
                                                and specialized training
                                                in Internet of Things application development through ITI, Egypt.
                                                <br />
                                                My focus is on IoT integration-connecting devices,
                                                communication protocols, backend services, and user-facing applications into cohesive systems.
                                                <br />
                                                My software development experience provides a foundation for building APIs,
                                                processing application data, developing dashboards, and integrating services.
                                                <br />
                                                My networking background helps me understand connectivity and communication issues,
                                                <br />
                                                while my IoT training and project work introduce me to
                                                sensor-based applications, microcontrollers, and connected-device workflows.
                                                <br />
                                                My portfolio explores
                                                <br />
                                                - web applications, auth, ...
                                                <br />
                                                - IoT applications
                                                including location tracking, smart parking, smart lighting,
                                                smart-bag monitoring, and motion simulation.
                                                <br />
                                                I'm interested in IoT Integration, IoT Application Development,
                                                and Software Integration opportunities where I can apply my existing software
                                                and networking experience while continuing to deepen my practical
                                                IoT engineering skills.




                                                Full-Stack Developer and former Network Support Engineer
                                                with hands-on electronics troubleshooting experience
                                                and ITI training in Internet of Things Applications Development.
                                                Background includes backend and API development, networking,
                                                Linux environments, embedded systems fundamentals, and IoT project work.
                                                Seeking to apply this cross-disciplinary foundation to IoT integration,
                                                connected-device applications, and technical implementation roles.
                                                <br />
                                                IoT Integration & Full-Stack Developer
                                                Connecting devices, software, and networks to build practical connected-system applications.
                                                I’m a technology professional with experience in full-stack web development, network support, and electronics troubleshooting, complemented by specialized training in IoT application development through ITI in Egypt. I work across application development, APIs, network connectivity, and electronics fundamentals, and I’m focused on building solutions that connect physical devices with software platforms.

                                            </p>
                                        </div>
                                        {/* <BuildMomentum /><br /><br /><br /><br /> */}

                                        <div className="about-section">
                                            <h1>What I work on</h1>
                                            <p>
                                                {/* I design and implement complete <span className="hl"> web solutions</span>,
                                                from <span className="hl"> frontend interfaces </span> to <span className="hl"> backend APIs </span> and <span className="hl"> databases</span>.
                                                <br />
                                                Most of my work involves transforming manual, fragmented,
                                                or inefficient processes into <span className="hl"> structured</span>, <span className="hl"> secure software platforms</span>. */}
                                                My background combines three areas that support connected-system development:
                                                Software Development: Building web applications, frontend experiences, backend services, REST API integrations, and database-backed workflows using JavaScript, TypeScript, Node.js, React, and Next.js.
                                                Networking & Systems: Network support experience involving connectivity troubleshooting, routers, service configuration, and networking concepts such as TCP/IP, DHCP, VLAN, NAT, and PPPoE.
                                                Electronics & IoT: Practical electronics troubleshooting experience, complemented by ITI IoT training and exposure to microcontrollers, sensors, embedded programming concepts, Linux, and device communication.
                                                I’m interested in roles and projects involving IoT integration, software integration, technical implementation, connected devices, and systems that bridge hardware with applications.

                                            </p>
                                        </div>
                                        {/* <BuildMomentum /><br /><br /><br /><br /> */}

                                        <div className="about-section">
                                            <h1>My technical background</h1>
                                            <p>
                                                {/* Before focusing fully on web development,
                                                I worked extensively with IT infrastructure, networking, <span className='hl'> IoT systems</span>, and electronics.
                                                <br />
                                                This background gives me a <span className="hl"> strong understanding </span> of <span className="hl"> servers</span>, <span className="hl"> networks</span>, <span className="hl"> devices</span>,
                                                and <span className="hl"> real-world constraints</span>, allowing me to build software that <span className="hl"> performs reliably </span>
                                                in production environments. */}
                                                IoT & Embedded: Arduino, PIC16F87XA, sensors and actuators, Embedded C / MikroC exposure, UART, MQTT / HTTP concepts, Proteus, FreeRTOS exposure.
                                                Backend & APIs: JavaScript, TypeScript, Node.js, NestJS, Express.js, REST APIs, API integration.
                                                Frontend: React, Next.js, responsive web application development.
                                                Databases: MongoDB, MySQL, PostgreSQL.
                                                Networking & Systems: TCP/IP, PPPoE, DHCP, VLAN, NAT, router configuration, Ubuntu, Linux fundamentals.
                                                Testing & Troubleshooting: Postman, Jest, debugging, application testing, electronics diagnostics, multimeter and oscilloscope exposure.
                                                Show skills in levels: Professional experience; Project / training experience; Currently developing. Do not label every technology as advanced or production-proven.

                                            </p>
                                        </div>
                                        {/* <BuildMomentum /><br /><br /><br /><br /> */}
                                        <div className="about-section">
                                            <h1>How I work</h1>
                                            <p>
                                                {/* I value clarity, <span className="hl"> long-term maintainability</span>, and measurable outcomes.
                                                <br />
                                                I am comfortable working <span className="hl"> remotely </span> with <span className="hl"> international teams </span> and <span className="hl"> clients </span>
                                                and prefer systems that scale cleanly rather than short-term <span className="hl"> technical fixes</span>. */}
                                                ITI — Internet of Things Apps Developer, Information Technology Institute, Egypt. Add verified training dates and curriculum details.
                                                Bachelor’s Degree — 2014. Add exact official degree title and institution.
                                                Higher Diploma in Education — 2016. Add exact official qualification title and institution.

                                            </p>
                                        </div>

                                        <div className="about-section">
                                            <h1>How I work</h1>
                                            <p>
                                                {/* I value clarity, <span className="hl"> long-term maintainability</span>, and measurable outcomes.
                                                <br />
                                                I am comfortable working <span className="hl"> remotely </span> with <span className="hl"> international teams </span> and <span className="hl"> clients </span>
                                                and prefer systems that scale cleanly rather than short-term <span className="hl"> technical fixes</span>. */}

                                                I’m interested in opportunities involving IoT integration, software integration, technical implementation, connected systems, and full-stack application development.
                                                Email: khaled.ahmed.alkharashi@gmail.com
                                                Phone / WhatsApp: +20 102 544 0707
                                                LinkedIn: https://www.linkedin.com/in/khaled-al-kharashi-106583b247/
                                                Projects: https://khaled-iota.vercel.app/works
                                            </p>
                                        </div>
                                    </div>

                                    {/* <h1>WHO I AM</h1>
                                    <p>
                                        I am a Full-Stack Web Developer specializing in business-critical
                                        web systems such as dashboards, CMS platforms, and internal tools.
                                        <br />
                                        My focus is on building reliable, maintainable applications that support
                                        real operational workflows.
                                    </p>
                                    <hr />
                                    <h1>What I work on</h1>
                                    <p>
                                        I design and implement complete web solutions,
                                        from frontend interfaces to backend APIs and databases.
                                        <br />
                                        Most of my work involves transforming manual, fragmented,
                                        or inefficient processes into structured, secure software platforms.
                                    </p>
                                    <hr />
                                    <h1>My technical background</h1>
                                    <p>
                                        Before focusing fully on web development,
                                        I worked extensively with IT infrastructure, networking, IoT systems, and electronics.
                                        <br />
                                        This background gives me a strong understanding of servers, networks, devices,
                                        and real-world constraints, allowing me to build software that performs reliably
                                        in production environments.
                                    </p>
                                    <hr />
                                    <h1>How I work</h1>
                                    <p>
                                        I value clarity, long-term maintainability, and measurable outcomes.
                                        <br />
                                        I am comfortable working remotely with international teams and clients
                                        and prefer systems that scale cleanly rather than short-term technical fixes.

                                    </p> */}

                                </div>
                            </ReadingHighlight>

                            <div className="celeste5">
                                <div className="celeste-iconn">
                                    <div
                                        className="celeste-iconnn"
                                        style={{
                                            backgroundImage:
                                                "url(/images/me/me3.jpg)",
                                        }}
                                    >
                                        <div className="celeste-iconnnn" />
                                        <div className="celeste-ball1" />
                                    </div>
                                </div>

                                <div className="celeste-lyrics">

                                    <sup>i've got that lightning inside me</sup>
                                    <h1>i'm like a titan that's rising</h1>
                                    <sub>
                                        this is how <b>legends</b> are made.
                                    </sub>

                                </div>

                            </div>
                            {/* <BuildMomentum /><br /><br /><br /><br /> */}

                        </div>
                    </div>
                </div>
            </div>
            <InteractiveNetowrk />


        </>
    )





}