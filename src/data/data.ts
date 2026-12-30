// Projects

export type Project = {
  id: string;
  title: string;
  category: string;
  problem: string;
  solution: string;
  outcome: string[];
  technologies: string[];
  color: string;
  image: string;
  videos?: string[];
  imgs?: string[];
};

// export const projectsList = [
//   {
//     id: "proposal-management-system",
//     title: "Proposal Management System — UAE",
//     category: "Full-Stack Platform",
//     problem:
//       "Manual proposal creation and tracking caused delays, data duplication, and lack of visibility across teams.",
//     solution:
//       "Designed and built a full-stack proposal management platform with authentication, role-based access control, and a custom drag-and-drop form builder. The system generates structured proposals, stores submissions centrally, and supports automated workflows.",
//     outcome: [
//       "Centralized proposal data",
//       "Reduced processing time",
//       "Improved internal visibility and control",
//     ],
//     technologies: [
//       "TypeScript",
//       "Node.js",
//       "React.js",
//       "Redux Toolkit",
//       "NestJS",
//       "MongoDB",
//       "JWT Authentication",
//     ],
//     color: "#fee2e2cc",
//     image: "/images/projects/web/prop1.webp",
//     videos: [
//       "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7320279267458580481?compact=1",
//     ],
//   },

//   {
//     id: "cms-driven-websites",
//     title: "CMS-Driven Business Websites",
//     category: "Web Platforms",
//     problem:
//       "Clients required fast, scalable websites that non-technical staff could manage without developer involvement.",
//     solution:
//       "Built CMS-driven platforms using Next.js with Payload CMS and Strapi, enabling content, media, SEO, and localization management through a secure admin interface.",
//     outcome: [
//       "Reduced content update dependency on developers",
//       "Improved performance and SEO",
//       "Scalable, maintainable architecture",
//     ],
//     technologies: ["Next.js", "React", "Payload CMS", "Strapi", "TypeScript"],

//     color: "#dcfce7cc",
//     image: "/images/projects/web/cms2.jpg",
//     videos: ["/images/projects/web/str.png", "/images/projects/web/pay.webp"],
//   },

//   {
//     id: "ecommerce-platform",
//     title: "E-Commerce Platform",
//     category: "Online Sales System",
//     problem:
//       "Need for a complete online sales system with inventory management, payments, and administration.",
//     solution:
//       "Developed a full-stack e-commerce platform including product catalog, cart, payments, admin dashboard, order management, and role-based authentication.",
//     outcome: [
//       "End-to-end digital sales workflow",
//       "Centralized order and inventory management",
//     ],
//     technologies: [
//       "Node.js",
//       "React",
//       "MongoDB",
//       "Redux Toolkit",
//       "PayPal Integration",
//     ],

//     color: "#fef3c7cc",
//     image: "/images/projects/web/ecom5.jpg",
//     videos: [
//       "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7193920374693052417?compact=1",
//     ],
//   },
//   {
//     id: "blogging-system",
//     title: "Blogging & Content Publishing System",
//     category: "Full-Stack Web Application",
//     problem:
//       "Content platforms required a scalable blogging system with user management, media handling, and administrative control beyond what off-the-shelf CMS solutions provide.",
//     solution:
//       "Designed and developed a full-stack blogging system with a custom Node.js backend and REST APIs. The platform includes an admin dashboard for content moderation, user management, and analytics, user profiles with author-specific content, and third-party Cloudinary integration for secure and optimized media storage and delivery.",
//     outcome: [
//       "Centralized content and user management through an admin dashboard",
//       "Scalable media handling with cloud-based image optimization",
//       "Improved publishing control and content quality",
//     ],
//     technologies: [
//       "Node.js",
//       "Express.js",
//       "React",
//       "Redux Toolkit",
//       "MongoDB",
//       "Cloudinary",
//       "JWT Authentication",
//       "Role-Based Access Control",
//       "Email Verification",
//     ],

//     color: "#cffafecc",
//     image: "/images/projects/web/blog1.jpg",
//     videos: [
//       "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187781906229280769?compact=1",
//       "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187783260096131072?compact=1",
//       "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187785484025155584?compact=1",
//       "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187786248000856064?compact=1",
//     ],
//   },
//   {
//     id: "conference-av-app",
//     title: "Conference Audio / Video Web Application",
//     category: "Real-Time Communication",
//     problem:
//       "Requirement for real-time communication platform supporting meetings, chat, and scheduling.",
//     solution:
//       "Built a real-time web application supporting audio/video calls, authentication, chat, meeting scheduling, and connection monitoring.",
//     outcome: [
//       "Real-time communication with modern UI",
//       "Secure authentication and session management",
//     ],
//     technologies: [
//       "Next.js",
//       "React",
//       "WebRTC",
//       "MongoDB",
//       "Clerk Authentication",
//     ],

//     color: "#e0e7ffcc",
//     image: "/images/projects/web/av3.jpg",
//     videos: [
//       "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7193859513685311489?compact=1",
//     ],
//   },

//   {
//     id: "iot-monitoring-dashboards",
//     title: "IoT Monitoring Dashboards",
//     category: "IoT & Data Visualization",
//     problem:
//       "Need to monitor real-time sensor data and device status from distributed IoT systems.",
//     solution:
//       "Developed dashboards integrating IoT devices with cloud platforms, displaying live sensor data and system status through web interfaces.",
//     outcome: [
//       "Real-time visibility into device behavior",
//       "Improved monitoring and system insight",
//     ],
//     technologies: [
//       "React/Next.js",
//       "Node.js",
//       "WebSockets",
//       "MQTT",
//       "Cloud IoT Platforms",
//     ],

//     color: "#fde68acc",
//     image: "/images/projects/iot/iotdash.jpg",
//     videos: [],
//     imgs: [
//       "/images/projects/iot/accel.png",
//       "/images/projects/iot/bag.png",
//       "/images/projects/iot/iotdash.jpg",
//       "/images/projects/iot/lighting.png",
//       "/images/projects/iot/location2.png",
//       "/images/projects/iot/parking.png",
//     ],
//   },
// ];

// // Experience
// export const sectionsData = [
//   {
//     title: "Full-Stack Web Developer",
//     subTitle: "Tax Consultancy - UAE, Dubai | 2024 - 2026 · On-site",
//     descr:"Worked on web application development in a tax consultancy environment, contributing to application interfaces and backend functionality.",
//     content: [
//       "Worked in a full-stack web development role in a tax consultancy environment, contributing to my professional experience with web applications and software development.",
//       "Developed responsive frontend, SEO-optimized, CMS, using modern JavaScript technologies.",
//       "Application logic and API-oriented development.",
//       "Built secure RESTful APIs and integrated MongoDB or MySQL for scalable database management and application data.",
//       "Debugging and functional testing during development.",
//       "Building software features with attention to usability and maintainability.",
//       "Deployed projects, managing environment variables and production readiness.",
//       "Technologies and related skills: JavaScript · TypeScript · React · Redux · Next.js · Node.js · NestJS · Express.js · REST APIs · PostgreSQL · MySQL · MongoDB",
//     ],
//     source: "http://gameofthronesipsum.richfinelli.com/",
//   },
//   {
//     title: "Freelance & Independent Software Development",
//     subTitle: "Project-Based Development | Independent Projects · | · Remote",
//     content: [
//       "Developed and experimented with Bash scripts and small applications in sandboxed development environments.",
//       "Tested scripts and application functionality, checked execution results, and investigated errors to improve code reliability.",
//       "Used code-testing or code-assistance tools to check implementations and troubleshoot potential issues.",
//       "Explored practical solutions for scripting, application development, and debugging across independent projects.",
//       "Technical Focus: Bash scripting, Linux environments, application testing, debugging, and remote development tools.",
//     ],
//     source: "http://gameofthronesipsum.richfinelli.com/",
//   },
//   {
//     title: "Network Support Engineer",
//     subTitle: "Egypt Telecom (WE ISP) / Xceed - Egypt | 2022 - 2024 . On-site",
//     content: [
//       "Provided technical network support in a telecommunications environment, investigating connectivity issues and supporting the resolution of network and service problems.",
//       "Investigated logical and physical voice and data connectivity faults.",
//       "Worked with networking concepts and technologies including TCP/IP, DHCP, VLAN, NAT, and PPPoE.",
//       "Worked in a customer-facing technical support environment with service-level and performance expectations.",
//       "Documented issues and escalations to support resolution workflows.",
//     ],
//     source: "http://gameofthronesipsum.richfinelli.com/",
//   },
//   {
//     title: "Electronics Technician",
//     subTitle: "Al-Araby Group Authorized Centers - Egypt | 2016 - 2020",
//     content: [
//       "Worked in electronics troubleshooting and repair, developing practical familiarity with electronic devices, diagnostic procedures, and fault isolation.",
//       "Dealing with Analog/Digital Circuits AC/DC.",
//       "Measurement and Soldering Electronics Components Pinned / SMD.",
//       "Used diagnostic tools such as multimeters and oscilloscopes.",
//       "Consulted circuit schematics where applicable during troubleshooting.",
//     ],
//     source: "http://gameofthronesipsum.richfinelli.com/",
//   },
// ];

export const projectsList = [
  {
    id: "proposal-management-system",
    title: "Proposal Management System — UAE",
    category: "Full-Stack Platform",
    problem:
      "Proposal creation and submission workflows can become difficult to manage when information, forms, and responses are handled across disconnected processes.",
    solution:
      "Developed a full-stack proposal management platform with authentication, role-based access control, and a custom drag-and-drop form builder. The application supports configurable forms, centralized submissions, and structured proposal workflows.",
    outcome: [
      "Centralized proposal and submission data",
      "Configurable form-building workflow",
      "Improved visibility into proposal information",
    ],
    technologies: [
      "TypeScript",
      "React",
      "Redux Toolkit",
      "Node.js",
      "NestJS",
      "MongoDB",
      "JWT Authentication",
      "Role-Based Access Control",
    ],
    color: "#fee2e2cc",
    image: "/images/projects/web/prop1.webp",
    videos: [
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7320279267458580481?compact=1",
    ],
  },

  {
    id: "iot-location-tracking",
    title: "IoT Location Tracking System",
    category: "IoT & Connected Systems",
    problem:
      "Tracking multiple locations requires a way to collect location-related data, monitor activity, and review historical information from a centralized interface.",
    solution:
      "An IoT tracking project focused on multi-location tracking, dashboard visualization, tracking history, and alerts. The project explores communication between connected devices and applications using MQTT and HTTP.",
    outcome: [
      "Multi-location tracking concept",
      "Centralized tracking dashboard",
      "Tracking history and alert functionality",
    ],
    technologies: [
      "Arduino",
      "PIC16F87XA",
      "MQTT",
      "HTTP",
      "FreeRTOS",
      "IoT Integration",
    ],
    color: "#dbeafecc",
    image: "/images/projects/iot/location2.png",
    videos: [],
  },

  {
    id: "cms-driven-websites",
    title: "CMS-Driven Business Websites",
    category: "Web Platforms",
    problem:
      "Business websites need maintainable content workflows that allow authorized staff to manage website content without editing application code for every update.",
    solution:
      "Developed CMS-driven website solutions using Next.js with Payload CMS and Strapi. These projects explore content management, media handling, SEO-related configuration, and localization through administrative interfaces.",
    outcome: [
      "Structured website content management",
      "More maintainable content workflows",
      "Support for media and SEO configuration",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Payload CMS", "Strapi"],
    color: "#dcfce7cc",
    image: "/images/projects/web/cms2.jpg",
    videos: ["/images/projects/web/str.png", "/images/projects/web/pay.webp"],
  },

  {
    id: "blogging-system",
    title: "Blogging & Content Publishing System",
    category: "Full-Stack Web Application",
    problem:
      "A content publishing application requires coordinated management of articles, user profiles, media, and administrative operations.",
    solution:
      "Designed and developed a full-stack blogging system using a Node.js backend and REST APIs. The application includes content administration, user management, author-specific content, and Cloudinary integration for media storage and delivery.",
    outcome: [
      "Centralized content and user administration",
      "Author-specific content management",
      "Integrated media storage and delivery",
      "Authentication and publishing controls",
    ],
    technologies: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Cloudinary",
      "JWT Authentication",
      "Role-Based Access Control",
      "Email Verification",
    ],
    color: "#cffafecc",
    image: "/images/projects/web/blog1.jpg",
    videos: [
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187781906229280769?compact=1",
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187783260096131072?compact=1",
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187785484025155584?compact=1",
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187786248000856064?compact=1",
    ],
  },

  {
    id: "ecommerce-platform",
    title: "E-Commerce Platform",
    category: "Online Sales System",
    problem:
      "An online sales application needs to organize product browsing, shopping cart operations, order processing, and administrative workflows.",
    solution:
      "Developed a full-stack e-commerce application with a product catalog, shopping cart, payment integration, administrative dashboard, order management, and role-based authentication.",
    outcome: [
      "Integrated product browsing and cart workflows",
      "Order management functionality",
      "Administrative controls for application operations",
    ],
    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "Redux Toolkit",
      "PayPal Integration",
      "Authentication",
    ],
    color: "#fef3c7cc",
    image: "/images/projects/web/ecom5.jpg",
    videos: [
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7193920374693052417?compact=1",
    ],
  },

  {
    id: "conference-av-app",
    title: "Conference Audio / Video Web Application",
    category: "Real-Time Communication",
    problem:
      "A meeting application needs to bring communication, scheduling, and user access into a single web interface.",
    solution:
      "Developed a real-time communication web application incorporating audio/video calling, authentication, chat, meeting scheduling, and connection monitoring.",
    outcome: [
      "Integrated meeting and communication interface",
      "Authentication and session management",
      "Meeting scheduling and connection monitoring",
    ],
    technologies: [
      "Next.js",
      "React",
      "WebRTC",
      "MongoDB",
      "Clerk Authentication",
    ],
    color: "#e0e7ffcc",
    image: "/images/projects/web/av3.jpg",
    videos: [
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7193859513685311489?compact=1",
    ],
  },

  {
    id: "iot-monitoring-dashboards",
    title: "IoT Monitoring & Sensor Dashboards",
    category: "IoT & Data Visualization",
    problem:
      "Connected-device projects need a user interface for viewing sensor data, device information, and monitoring-related information.",
    solution:
      "IoT dashboard and application work focused on presenting device and sensor information through web interfaces. Related project visuals cover acceleration sensors, smart lighting, smart parking, connected devices, and location tracking.",
    outcome: [
      "Visual presentation of IoT-related data",
      "Dashboard concepts for device monitoring",
      "Exploration of connected-device application interfaces",
    ],
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "MQTT",
      "WebSockets",
      "IoT Platforms",
    ],
    color: "#fde68acc",
    image: "/images/projects/iot/iotdash.jpg",
    videos: [],
    imgs: [
      "/images/projects/iot/accel.png",
      "/images/projects/iot/bag.png",
      "/images/projects/iot/iotdash.jpg",
      "/images/projects/iot/lighting.png",
      "/images/projects/iot/location2.png",
      "/images/projects/iot/parking.png",
    ],
  },
];

// // Experience
// export const sectionsData = [
//   {
//     title: "Full-Stack Web Developer",
//     subTitle: "Tax Consultancy — Dubai, UAE | 2024–2026 · On-site",
//     descr:
//       "Worked on web application development in a tax consultancy environment, contributing to frontend interfaces, backend functionality, and database-driven application features.",
//     content: [
//       "Developed and maintained web application features using modern JavaScript and TypeScript technologies.",
//       "Built responsive frontend interfaces and worked on website content management and SEO-related requirements.",
//       "Implemented application logic and integrated frontend components with backend APIs.",
//       "Developed REST API functionality and worked with relational and document-oriented databases where required by project architecture.",
//       "Worked with technologies including React, Next.js, Node.js, NestJS, Express.js, and Redux.",
//       "Investigated application issues, debugged functionality, and performed development-stage testing.",
//       "Worked with application configuration, environment variables, and deployment-related tasks.",
//       "Technical stack across relevant work: JavaScript, TypeScript, React, Redux Toolkit, Next.js, Node.js, NestJS, Express.js, REST APIs, PostgreSQL, MySQL, and MongoDB.",
//     ],
//   },

//   {
//     title: "Freelance & Independent Software Development",
//     subTitle: "Independent Projects · Project-Based Development",
//     descr:
//       "Independent development and experimentation focused on web applications, scripting, debugging, and practical software problem-solving.",
//     content: [
//       "Developed and explored small applications and scripts in independent development environments.",
//       "Tested application behavior, reviewed execution results, and investigated errors during development.",
//       "Used development and code-assistance tools to investigate implementation issues and improve solutions.",
//       "Explored scripting, Linux-based development workflows, application debugging, and software testing fundamentals.",
//       "Technical focus: JavaScript, web development, Bash scripting, Linux fundamentals, debugging, and API integration where applicable.",
//     ],
//   },

//   {
//     title: "Network Support Engineer",
//     subTitle: "Xceed / Egypt Telecom (WE ISP) — Egypt | 2022–2024 · On-site",
//     descr:
//       "Provided technical support in a telecommunications environment, investigating network connectivity issues and supporting voice and data service troubleshooting.",
//     content: [
//       "Investigated network connectivity issues and supported the resolution of service-related incidents.",
//       "Troubleshot logical and physical voice and data connectivity faults.",
//       "Worked with networking technologies and concepts including TCP/IP, DHCP, VLANs, NAT, and PPPoE.",
//       "Supported router-related troubleshooting and ISP service investigations.",
//       "Worked within customer-facing technical support and service-level workflows.",
//       "Documented incidents and escalations to support investigation and resolution.",
//       "Worked with CRM and operational support processes in a telecommunications environment.",
//       "Technical focus: network troubleshooting, connectivity diagnostics, incident handling, and VoIP-related systems exposure.",
//     ],
//   },

//   {
//     title: "Electronics Technician",
//     subTitle: "Al-Araby Group Authorized Service Centers — Egypt | 2016–2020",
//     descr:
//       "Worked in electronics troubleshooting and repair, applying diagnostic procedures to investigate faults in electronic equipment and circuits.",
//     content: [
//       "Diagnosed electronic equipment faults and investigated hardware-related problems.",
//       "Worked with analog and digital circuits, including AC and DC circuit fundamentals.",
//       "Performed electronic component measurement, soldering, and repair involving through-hole and surface-mount components.",
//       "Used diagnostic equipment such as multimeters and oscilloscopes.",
//       "Consulted circuit schematics when investigating component-level and circuit-level faults.",
//       "Applied systematic troubleshooting methods to identify and isolate electronic faults.",
//       "Technical focus: electronics diagnostics, circuit troubleshooting, component testing, and repair.",
//     ],
//   },
// ];

// export const sectionsData = [
//   {
//     title: "Full-Stack Web Developer",
//     subTitle:
//       "Tax Consultancy — Dubai, United Arab Emirates | 2024–2026 · On-site",
//     descr:
//       "Worked on web application development in a tax consultancy environment, contributing to application interfaces, backend functionality, database-driven features, and software development workflows.",
//     content: [
//       "Developed and maintained web application features using modern JavaScript and TypeScript technologies.",
//       "Built and refined frontend interfaces using React and related tools.",
//       "Contributed to backend functionality, REST API development, and application data workflows.",
//       "Worked with database technologies including MongoDB and relational databases, depending on project requirements.",
//       "Investigated application issues, debugged functionality, and performed functional checks during development.",
//       "Supported the development of maintainable application components and business-oriented digital solutions.",
//       "Worked with modern web frameworks, content management approaches, and SEO-related requirements where applicable.",
//       "Relevant technologies: JavaScript, TypeScript, React, Next.js, Node.js, NestJS, Express.js, REST APIs, MongoDB, MySQL, and PostgreSQL.",
//     ],
//   },

//   {
//     title: "Freelance & Independent Software Development",
//     subTitle: "Independent Projects · Project-Based Development",
//     descr:
//       "Alongside professional roles, pursued independent software projects focused on application development, scripting, integration, debugging, and practical software problem-solving.",
//     content: [
//       "Built and refined web application features through independent and portfolio-based projects.",
//       "Explored backend development, REST API integration, and application architecture.",
//       "Practiced Linux and Bash-based development workflows.",
//       "Tested application functionality and investigated implementation issues during development.",
//       "Used development and code-assistance tools to investigate errors and refine implementation approaches.",
//       "Technical focus: JavaScript, web development, backend development, API integration, Bash scripting, Linux fundamentals, debugging, and software testing fundamentals.",
//     ],
//   },

//   {
//     title: "Network Support Engineer",
//     subTitle: "Xceed / Egypt Telecom (WE ISP) — Egypt | 2022–2024 · On-site",
//     descr:
//       "Provided technical support in a telecommunications environment, investigating connectivity issues and helping resolve network and voice and data service problems.",
//     content: [
//       "Investigated voice and data connectivity issues involving network services and customer equipment.",
//       "Troubleshot network problems using knowledge of TCP/IP, DHCP, VLANs, NAT, and PPPoE.",
//       "Worked with router configuration and network connectivity diagnostics.",
//       "Investigated technical incidents and followed troubleshooting and escalation workflows.",
//       "Documented issues and supported resolution processes within service-level and performance expectations.",
//       "Worked with CRM and operational support processes in a telecommunications environment.",
//       "Applied systematic problem-solving and technical communication in a service-oriented environment.",
//       "Relevant technologies: TCP/IP, DHCP, VLANs, NAT, PPPoE, router troubleshooting, Linux fundamentals, and VoIP/SIP technologies.",
//     ],
//   },

//   {
//     title: "Electronics Technician",
//     subTitle: "Al-Araby Group Authorized Service Centers — Egypt | 2016–2020",
//     descr:
//       "Worked in electronics troubleshooting and repair, developing practical experience in device diagnostics, electronic components, circuit fundamentals, and fault isolation.",
//     content: [
//       "Diagnosed electronic device faults using systematic troubleshooting procedures.",
//       "Worked with analog and digital circuit fundamentals, including AC and DC circuits.",
//       "Used diagnostic instruments, including multimeters and oscilloscopes.",
//       "Worked with electronic components, soldering, and component replacement.",
//       "Consulted circuit schematics where applicable during fault investigation.",
//       "Applied structured diagnostic methods to identify and isolate hardware faults.",
//       "Relevant skills: electronics troubleshooting, circuit fundamentals, component diagnosis, soldering, measurement instruments, and technical fault isolation.",
//     ],
//   },
// ];

// export const sectionsData = [
//   {
//     title: "Full-Stack Web Developer",
//     subTitle: "Tax Consultancy · UAE | Jan 2024 – Mar 2026 · On-site",
//     descr:
//       "Developed and maintained web application features in a tax consultancy environment, working across frontend interfaces, backend functionality, API integration, and database-backed business workflows.",
//     content: [
//       "Developed and refined application features using JavaScript, TypeScript, and React.",
//       "Built and maintained frontend components supporting business requirements and application workflows.",
//       "Worked on backend functionality and API-related features connecting application interfaces with server-side logic and data.",
//       "Worked with MongoDB and other relevant database technologies to support application data workflows.",
//       "Integrated Strapi CMS into relevant web development workflows.",
//       "Maintained and troubleshot existing Laravel applications, supporting ongoing functionality and issue resolution.",
//       "Investigated implementation issues, debugged application behavior, and performed functional checks during development.",
//       "Contributed to a proposal management application involving configurable forms, submissions, dynamic responses, and PDF generation.",
//       "Focused on maintainable application components, practical implementation, and alignment with business requirements.",
//       "Core technologies: JavaScript, TypeScript, React, Node.js, MongoDB, Strapi, Laravel maintenance, APIs, and application debugging.",
//     ],
//   },

//   {
//     title: "Independent Web Developer",
//     subTitle: "Freelance, Agency & Personal Projects · Dates vary",
//     descr:
//       "Developed software skills through independent learning, personal projects, and freelance/client work. This work began before my electronics technician employment and continued during selected periods alongside other professional commitments; it was not a continuous full-time position.",
//     content: [
//       "Started with responsive web design and website development, alongside early backend development using Python and Django.",
//       "Completed freelance web development work for individual clients.",
//       "Built CMS-driven websites and worked with Next.js, Payload CMS, and Strapi through freelance and agency-related projects.",
//       "Contributed to and troubleshot existing client applications involving transaction-related workflows, reservations, and learning management system (LMS) functionality.",
//       "Worked with existing WordPress websites, including maintenance and troubleshooting where required.",
//       "Expanded project experience into JavaScript, React, and Node.js while developing frontend and backend application skills.",
//       "Worked across implementation, debugging, content management integration, and website maintenance according to individual project requirements.",
//       "Client and agency work included projects associated with Egyptian Media Production City (EMPC); this describes client/project work, not direct employment by EMPC.",
//       "Technical focus across different periods: responsive web design, Python, Django, JavaScript, React, Node.js, Next.js, Payload CMS, Strapi, and WordPress.",
//     ],
//   },

//   {
//     title: "Network Support Engineer",
//     subTitle:
//       "Xceed · Egypt Telecom (WE ISP) · Egypt | Employment dates to confirm · On-site",
//     descr:
//       "Provided technical support in a telecommunications and internet service environment, investigating connectivity issues, troubleshooting network services, and following operational support and escalation procedures.",
//     content: [
//       "Investigated voice and data connectivity issues involving network services and customer equipment.",
//       "Troubleshot connectivity problems using knowledge of TCP/IP, DHCP, VLANs, NAT, and PPPoE.",
//       "Worked with router configuration and network connectivity diagnostics.",
//       "Investigated technical incidents and followed structured troubleshooting and escalation workflows.",
//       "Documented issues and supported resolution processes within service-level and operational performance expectations.",
//       "Used CRM systems and followed established operational support processes in a telecommunications environment.",
//       "Applied systematic problem-solving and clear technical communication when handling service issues.",
//       "Supported colleagues across technician queues when additional assistance was needed.",
//       "Achieved individual performance and customer-satisfaction results documented in personal KPI records.",
//       "Relevant technical knowledge: TCP/IP, DHCP, VLANs, NAT, PPPoE, router troubleshooting, and telecommunications support. VoIP/SIP technologies represent additional technical familiarity rather than a separate specialist role.",
//     ],
//   },

//   {
//     title: "Electronics Technician",
//     subTitle: "Al-Araby Group Authorized Service Centers · Egypt | 2016 – 2020",
//     descr:
//       "Worked in electronics diagnostics and repair, developing hands-on experience in fault isolation, electronic components, circuit fundamentals, and systematic hardware troubleshooting.",
//     content: [
//       "Diagnosed electronic device faults using structured troubleshooting procedures.",
//       "Applied knowledge of analog and digital electronics, including AC and DC circuit fundamentals.",
//       "Used diagnostic instruments, including multimeters and oscilloscopes, where required for fault investigation.",
//       "Worked with electronic components, soldering, and component replacement during repair tasks.",
//       "Consulted circuit schematics where available and relevant to the diagnostic process.",
//       "Applied systematic testing and fault-isolation methods to investigate hardware problems.",
//       "Developed customer-facing troubleshooting experience through authorized service-center work and later independent repair work.",
//       "Relevant skills: electronics troubleshooting, circuit fundamentals, component diagnosis, soldering, measurement instruments, and hardware fault isolation.",
//     ],
//   },

//   {
//     title: "IoT Applications Development",
//     subTitle: "Information Technology Institute (ITI) · Egypt | Training",
//     descr:
//       "Completed technical training in Internet of Things applications development, covering web technologies, connected-device concepts, messaging, and IoT platforms. This was training and project-based learning, not paid IoT engineering employment.",
//     content: [
//       "Studied web technologies relevant to IoT applications, including ReactJS, Node.js, and MongoDB.",
//       "Explored IoT platforms, development kits, and connected-system integration concepts.",
//       "Studied MQTT messaging, device telemetry, and application-to-device communication workflows.",
//       "Explored cloud and data-service concepts relevant to processing and visualizing IoT data.",
//       "Developed foundational knowledge of how applications, messaging systems, platforms, and connected devices can work together.",
//       "Applied IoT concepts through hands-on learning and project work involving device communication and application integration.",
//       "Training focus: IoT application development, web technologies, MQTT, telemetry, IoT platforms, and connected-system concepts.",
//     ],
//   },
// ];

export const sectionsData = [
  {
    title: "Full-Stack Web Developer",
    subTitle:
      "Tax Consultancy · UAE | Jan 2024 – Mar 2026 · On-site · Full-Time",
    descr:
      "Developed and maintained business web applications in a tax consultancy environment, contributing to frontend features, backend functionality, API integration, and database-driven workflows.",
    content: [
      "Contributed to a proposal management application featuring configurable forms, submissions, dynamic responses, and PDF generation.",
      "Integrated Strapi CMS into relevant website and content-management workflows.",
      "Developed application features and frontend components using JavaScript, TypeScript, and React.",
      "Worked across frontend interfaces, backend logic, APIs, and application data workflows to support business requirements.",
      "Worked with MongoDB and relevant database technologies to support application functionality and data handling.",
      "Maintained and troubleshot existing Laravel applications, helping resolve issues and preserve existing functionality.",
      "Debugged application behavior, investigated implementation issues, and performed functional checks during development.",
      "Emphasized maintainable components, practical implementation, and alignment with business workflows.",
    ],
  },

  {
    title: "Independent Web Developer",
    subTitle: "Freelance, Agency & Personal Projects · Various periods",
    descr:
      "Built web development experience through freelance client work, personal projects, and independent learning. This work began before my electronics technician employment and continued during selected periods alongside other commitments; it was not a continuous full-time position.",
    content: [
      "Started with responsive web design and website development, including early backend projects using Python and Django.",
      "Completed independent web development projects for individual clients.",
      "Built CMS-driven websites using Next.js, Payload CMS, and Strapi through freelance and agency-related projects.",
      "Contributed to and troubleshot existing client applications involving transaction-related workflows, reservations, and learning management system (LMS) functionality.",
      "Maintained and troubleshot existing WordPress websites where required.",
      "Expanded practical experience across JavaScript, React, and Node.js while developing frontend and backend application skills.",
      "Handled implementation, debugging, CMS integration, and website maintenance according to project requirements.",
      "Worked on client projects associated with Egyptian Media Production City (EMPC); this was project/client work, not direct employment by EMPC.",
    ],
  },

  {
    title: "Network Support Engineer",
    subTitle:
      "Xceed · Egypt Telecom (WE ISP) · Egypt | Employment dates to confirm · On-site · Full-Time",
    descr:
      "Supported telecommunications and internet services by investigating connectivity issues, troubleshooting network configurations, and following incident-handling and escalation procedures.",
    content: [
      "Investigated voice and data connectivity issues involving network services and customer equipment.",
      "Troubleshot network connectivity using TCP/IP, DHCP, VLANs, NAT, and PPPoE concepts.",
      "Worked with router configuration and network diagnostics to identify service issues.",
      "Handled technical incidents, documented issues, and followed structured troubleshooting and escalation workflows.",
      "Used CRM systems and established operational processes in a telecommunications support environment.",
      "Supported colleagues across technician queues when additional assistance was required.",
      "Achieved individual performance and customer-satisfaction results documented in personal KPI records.",
      "Additional technical familiarity includes VoIP/SIP technologies; these were not a separate specialist role.",
    ],
  },

  {
    title: "Electronics Technician",
    subTitle:
      "Al-Araby Group Authorized Service Centers · Egypt | 2016 – 2020 · On-site · Full-Time",
    descr:
      "Performed electronics troubleshooting and repair, building practical skills in fault isolation, circuit fundamentals, component diagnosis, and hardware testing.",
    content: [
      "Diagnosed electronic device faults through systematic testing and troubleshooting.",
      "Applied analog and digital electronics knowledge, including AC and DC circuit fundamentals.",
      "Used diagnostic instruments such as multimeters and oscilloscopes where required.",
      "Performed soldering and component replacement as part of repair tasks.",
      "Consulted circuit schematics when available and relevant to fault diagnosis.",
      "Developed additional customer-facing troubleshooting experience through independent repair work outside authorized-center employment.",
    ],
  },

  {
    title: "IoT Applications Development",
    subTitle: "Information Technology Institute (ITI) · Egypt | Training",
    descr:
      "Completed training in IoT application development, covering web technologies, connected-device concepts, messaging, telemetry, and IoT platforms. This was training and project-based learning, not professional IoT engineering employment.",
    content: [
      "Studied web technologies relevant to IoT applications, including ReactJS, Node.js, and MongoDB.",
      "Explored IoT platforms, development kits, and connected-system integration.",
      "Studied MQTT messaging, device telemetry, and application-to-device communication workflows.",
      "Explored cloud and data-service concepts for processing and visualizing IoT data.",
      "Applied connected-system concepts through hands-on learning and project work involving device communication and application integration.",
    ],
  },
];
