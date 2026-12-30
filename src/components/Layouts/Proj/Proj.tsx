
// 'use client';

// import { useState } from 'react';
// import './proj.scss';

// type Category = 'All' | 'Full-Stack' | 'IoT' | 'Embedded' | 'Creative';

// type Project = {
//     id: string;
//     title: string;
//     category: Exclude<Category, 'All'>;
//     description: string;
//     technologies: string[];
//     highlights: string[];
//     image?: string;
//     demo?: string;
//     source?: string;
//     featured?: boolean;
// };

// const categories: Category[] = [
//     'All',
//     'Full-Stack',
//     'IoT',
//     'Embedded',
//     'Creative',
// ];

// const projects: Project[] = [
//     {
//         id: 'proposal',
//         title: 'Proposal Management System',
//         category: 'Full-Stack',
//         description:
//             'A MERN application for creating configurable client forms, collecting submissions, and generating dynamic PDF proposals.',
//         technologies: [
//             'React',
//             'TypeScript',
//             'Node.js',
//             'Express',
//             'MongoDB',
//             'JWT',
//         ],
//         highlights: [
//             'Dynamic forms and drag-and-drop editing',
//             'Submission management and conditional responses',
//             'PDF generation and email workflows',
//             'Authentication and profile management',
//         ],
//         featured: true,
//         // Add your real screenshot and demo URL here.
//         image: '/images/projects/proposal-system.webp',
//     },
//     {
//         id: 'tracking',
//         title: 'IoT Location Tracking',
//         category: 'IoT',
//         description:
//             'An IoT monitoring concept for visualizing location data, reviewing tracking history, and triggering events based on geofencing conditions.',
//         technologies: [
//             'IoT',
//             'MQTT',
//             'HTTP',
//             'Node.js',
//             'Python',
//             'Google Maps API',
//         ],
//         highlights: [
//             'Location visualization on a map',
//             'Geofencing and location-based conditions',
//             'Timestamped tracking history',
//             'Email and webhook alert workflows',
//         ],
//         featured: true,
//         image: '/images/projects/iot-tracking.webp',
//     },
//     {
//         id: 'ecommerce',
//         title: 'E-Commerce Platform',
//         category: 'Full-Stack',
//         description:
//             'A MERN-based shopping application with product management, user accounts, order workflows, and an administrative dashboard.',
//         technologies: [
//             'React',
//             'Redux Toolkit',
//             'Node.js',
//             'Express',
//             'MongoDB',
//         ],
//         highlights: [
//             'Product catalog and search filters',
//             'Cart and order management',
//             'Administrative dashboard and analytics',
//             'Reviews and user authentication',
//         ],
//         featured: true,
//         image: '/images/projects/ecommerce.webp',
//     },
//     {
//         id: 'blog',
//         title: 'Blogging & Content Management',
//         category: 'Full-Stack',
//         description:
//             'A content management application for publishing articles, organizing categories, and managing user interactions.',
//         technologies: [
//             'React',
//             'Redux',
//             'Node.js',
//             'Express',
//             'MongoDB',
//             'Cloudinary',
//         ],
//         highlights: [
//             'Article and category management',
//             'Pagination and comments',
//             'Email verification and token-based authentication',
//             'Cloud-based media storage',
//         ],
//         image: '/images/projects/blogging.webp',
//     },
//     {
//         id: 'chat',
//         title: 'Audio/Video Conference & Chat',
//         category: 'Full-Stack',
//         description:
//             'A meeting application featuring scheduling, recorded meetings, connection-status information, and interactive call features.',
//         technologies: ['Next.js', 'Clerk'],
//         highlights: [
//             'Meeting scheduling and history',
//             'Connection status and latency display',
//             'Meeting recording management',
//             'Interactive meeting reactions',
//         ],
//         image: '/images/projects/conference.webp',
//     },
//     {
//         id: 'parking',
//         title: 'Smart Parking System',
//         category: 'IoT',
//         description:
//             'A connected parking concept using proximity sensors to report parking-space occupancy to a centralized monitoring dashboard.',
//         technologies: ['Proximity Sensors', 'MQTT', 'HTTP', 'IoT Platform'],
//         highlights: [
//             'Occupied and available space monitoring',
//             'Parking status visualization',
//             'Centralized device monitoring',
//             'Support for multiple parking areas',
//         ],
//         image: '/images/projects/smart-parking.webp',
//     },
//     {
//         id: 'lighting',
//         title: 'Smart Lighting System',
//         category: 'IoT',
//         description:
//             'An automated lighting concept that uses ambient-light measurements and configurable thresholds to control lighting behavior.',
//         technologies: ['LDR / Light Sensor', 'Arduino / ESP32', 'MQTT', 'HTTP'],
//         highlights: [
//             'Ambient-light monitoring',
//             'Threshold-based lighting control',
//             'Configurable operating conditions',
//             'Device status monitoring',
//         ],
//         image: '/images/projects/smart-lighting.webp',
//     },
//     {
//         id: 'smart-bag',
//         title: 'IoT Smart Bag',
//         category: 'IoT',
//         description:
//             'A connected-bag concept combining location data with light-sensor-based open/closed status monitoring and event history.',
//         technologies: ['Light Sensor', 'GPS', 'MQTT', 'HTTP', 'IoT Platform'],
//         highlights: [
//             'Location and bag-status monitoring',
//             'Open-state event alerts',
//             'Timestamped event history',
//             'Centralized status visualization',
//         ],
//         image: '/images/projects/smart-bag.webp',
//     },
//     {
//         id: 'motion',
//         title: 'Motion & Acceleration Simulation',
//         category: 'Embedded',
//         description:
//             'An IoT-oriented motion simulation exploring acceleration-sensor data, motion states, and remote visualization.',
//         technologies: ['Accelerometer', 'MQTT', 'HTTP', 'IoT Platform'],
//         highlights: [
//             'Acceleration-data monitoring',
//             'Motion-state visualization',
//             'Connected data transmission',
//             'Foundation for further motion analysis',
//         ],
//         image: '/images/projects/motion-simulation.webp',
//     },
//     {
//         id: 'c-library',
//         title: 'Library Management in C',
//         category: 'Embedded',
//         description:
//             'A console-based library application using role-based access, file persistence, and modular C programming.',
//         technologies: ['C', 'File I/O', 'GCC', 'Console UI'],
//         highlights: [
//             'Guest, user, and admin roles',
//             'Book and user CRUD operations',
//             'File-based data persistence',
//             'Input validation and modular logic',
//         ],
//         image: '/images/projects/c-library.webp',
//     },
//     {
//         id: 'java-library',
//         title: 'Library Management with Spring Boot',
//         category: 'Full-Stack',
//         description:
//             'A Java application for managing library users and books, with borrowing-period and fee-related functionality.',
//         technologies: ['Java', 'Spring Boot', 'Maven', 'MySQL', 'Bootstrap'],
//         highlights: [
//             'User management',
//             'Book management',
//             'Borrowing-period calculations',
//         ],
//         image: '/images/projects/java-library.webp',
//     },
//     {
//         id: '3d',
//         title: 'Interactive 3D Web Experience',
//         category: 'Creative',
//         description:
//             'A responsive web experience exploring 3D scenes, model rendering, and animation in a Next.js environment.',
//         technologies: ['Next.js', 'Three.js', 'Framer Motion'],
//         highlights: [
//             '3D model rendering',
//             'Animated visual elements',
//             'Responsive presentation',
//         ],
//         image: '/images/projects/3d-experience.webp',
//     },
// ];

// export default function Proj() {
//     const [activeCategory, setActiveCategory] =
//         useState<Category>('All');

//     // Keep project cards mounted and only toggle visibility.
//     // This avoids repeatedly unmounting/remounting cards and their images.
//     const visibleProjectCount = projects.filter(
//         (project) =>
//             activeCategory === 'All' ||
//             project.category === activeCategory
//     ).length;

//     const featuredProjects = projects.filter(
//         (project) => project.featured
//     );

//     return (
//         <div className="works-page">
//             <section className="works-hero">
//                 <div className="works-hero__content">
//                     <span className="works-eyebrow">
//                         SELECTED WORK / SOFTWARE & CONNECTED SYSTEMS
//                     </span>

//                     <h1>
//                         Turning technical ideas
//                         <br />
//                         into <span>useful solutions.</span>
//                     </h1>

//                     <p>
//                         A collection of web applications, IoT concepts, and
//                         engineering projects focused on solving practical
//                         problems through software and connected technology.
//                     </p>

//                     <div className="works-hero__meta">
//                         <span>Full-Stack Development</span>
//                         <span>IoT Applications</span>
//                         <span>Embedded Systems</span>
//                     </div>
//                 </div>

//                 <div className="works-hero__visual" aria-hidden="true">
//                     <div className="works-orbit works-orbit--one" />
//                     <div className="works-orbit works-orbit--two" />
//                     <div className="works-orbit works-orbit--three" />

//                     <div className="works-core">
//                         <span>BUILD</span>
//                         <strong>IDEAS</strong>
//                         <span>INTO SYSTEMS</span>
//                     </div>

//                     <span className="works-node works-node--one">WEB</span>
//                     <span className="works-node works-node--two">IoT</span>
//                     <span className="works-node works-node--three">API</span>
//                 </div>
//             </section>

//             <section className="works-featured">
//                 <div className="works-section-heading">
//                     <div>
//                         <span className="works-eyebrow">START HERE</span>
//                         <h2>Featured projects</h2>
//                     </div>

//                     <p>
//                         Selected projects that demonstrate application
//                         development, system integration, and practical
//                         engineering.
//                     </p>
//                 </div>

//                 <div className="works-featured__grid">
//                     {featuredProjects.map((project, index) => (
//                         <article
//                             className="featured-card"
//                             key={project.id}
//                         >
//                             <div className="featured-card__top">
//                                 <span>
//                                     FEATURED / 0{index + 1}
//                                 </span>
//                                 <span>{project.category}</span>
//                             </div>

//                             <div className="featured-card__body">
//                                 <h3>{project.title}</h3>
//                                 <p>{project.description}</p>

//                                 <div className="works-tags">
//                                     {project.technologies.map((technology) => (
//                                         <span key={technology}>{technology}</span>
//                                     ))}
//                                 </div>

//                                 <a
//                                     className="works-text-link"
//                                     href={`#project-${project.id}`}
//                                 >
//                                     Explore project <span aria-hidden="true">↗</span>
//                                 </a>
//                             </div>
//                         </article>
//                     ))}
//                 </div>
//             </section>

//             <section className="works-library" id="all-projects">
//                 <div className="works-section-heading">
//                     <div>
//                         <span className="works-eyebrow">PROJECT ARCHIVE</span>
//                         <h2>Explore my work</h2>
//                     </div>

//                     <p>
//                         Browse projects by technical discipline and area
//                         of interest.
//                     </p>
//                 </div>

//                 <div
//                     className="works-filters"
//                     role="group"
//                     aria-label="Filter projects by category"
//                 >
//                     {categories.map((category) => (
//                         <button
//                             type="button"
//                             key={category}
//                             className={
//                                 activeCategory === category
//                                     ? 'works-filter is-active'
//                                     : 'works-filter'
//                             }
//                             aria-pressed={activeCategory === category}
//                             onClick={() => setActiveCategory(category)}
//                         >
//                             {category}
//                         </button>
//                     ))}
//                 </div>

//                 <p className="works-results" aria-live="polite">
//                     {visibleProjectCount}{' '}
//                     {visibleProjectCount === 1 ? 'project' : 'projects'}
//                 </p>

//                 <div className="works-grid">
//                     {projects.map((project, index) => {
//                         const isVisible =
//                             activeCategory === 'All' ||
//                             project.category === activeCategory;

//                         return (
//                             <article
//                                 className="project-card"
//                                 id={`project-${project.id}`}
//                                 key={project.id}
//                                 hidden={!isVisible}
//                             >
//                                 <div className="project-card__visual">
//                                     {project.image ? (
//                                         <img
//                                             src={project.image}
//                                             alt={`${project.title} project preview`}
//                                             loading={index > 2 ? 'lazy' : 'eager'}
//                                         />
//                                     ) : (
//                                         <div className="project-card__placeholder">
//                                             {project.category}
//                                         </div>
//                                     )}

//                                     <span className="project-card__number">
//                                         {String(index + 1).padStart(2, '0')}
//                                     </span>

//                                     <span className="project-card__category">
//                                         {project.category}
//                                     </span>
//                                 </div>

//                                 <div className="project-card__content">
//                                     <h3>{project.title}</h3>
//                                     <p className="project-card__description">
//                                         {project.description}
//                                     </p>

//                                     <div className="project-card__highlights">
//                                         <h4>Key capabilities</h4>
//                                         <ul>
//                                             {project.highlights.map((highlight) => (
//                                                 <li key={highlight}>{highlight}</li>
//                                             ))}
//                                         </ul>
//                                     </div>

//                                     <div className="works-tags">
//                                         {project.technologies.map((technology) => (
//                                             <span key={technology}>{technology}</span>
//                                         ))}
//                                     </div>

//                                     {(project.demo || project.source) && (
//                                         <div className="project-card__links">
//                                             {project.demo && (
//                                                 <a
//                                                     href={project.demo}
//                                                     target="_blank"
//                                                     rel="noreferrer"
//                                                 >
//                                                     Live demo ↗
//                                                 </a>
//                                             )}

//                                             {project.source && (
//                                                 <a
//                                                     href={project.source}
//                                                     target="_blank"
//                                                     rel="noreferrer"
//                                                 >
//                                                     Source code ↗
//                                                 </a>
//                                             )}
//                                         </div>
//                                     )}
//                                 </div>
//                             </article>
//                         );
//                     })}
//                 </div>
//             </section>

//             <section className="works-cta">
//                 <span className="works-eyebrow">LET'S BUILD SOMETHING USEFUL</span>
//                 <h2>
//                     Have a project or a technical challenge?
//                 </h2>
//                 <p>
//                     I am interested in software development and connected
//                     systems that solve real-world problems.
//                 </p>
//                 <a href="/#contact" className="works-cta__link">
//                     Get in touch <span aria-hidden="true">↗</span>
//                 </a>
//             </section>
//         </div>
//     );
// }



// 'use client';

// import { useMemo, useState } from 'react';

// import './proj.scss';

// type Category = 'All' | 'Full-Stack' | 'IoT' | 'Embedded' | 'Creative';

// type ProjectVideo = {
//     title: string;
//     embedUrl: string;
// };

// type Project = {
//     id: string;
//     title: string;
//     category: Exclude<Category, 'All'>;
//     description: string;
//     technologies: string[];
//     highlights: string[];
//     image?: string;
//     demo?: string;
//     source?: string;
//     featured?: boolean;
//     videos?: ProjectVideo[];
// };
// // type Project = {
// //     id: string;
// //     title: string;
// //     category: Exclude<Category, 'All'>;
// //     description: string;
// //     technologies: string[];
// //     highlights: string[];
// //     image?: string;
// //     demo?: string;
// //     source?: string;
// //     featured?: boolean;
// // };


// const categories: Category[] = [
//     'All',
//     'Full-Stack',
//     'IoT',
//     'Embedded',
//     'Creative',
// ];

// const projects: Project[] = [

//     {
//         id: 'proposal',
//         title: 'Proposal Management System',
//         category: 'Full-Stack',
//         description:
//             'A MERN application for creating configurable client forms, collecting submissions, and generating dynamic PDF proposals.',
//         technologies: [
//             'React',
//             'TypeScript',
//             'Node.js',
//             'Express',
//             'MongoDB',
//             'JWT',
//         ],
//         highlights: [
//             'Dynamic forms and drag-and-drop editing',
//             'Submission management and conditional responses',
//             'PDF generation and email workflows',
//             'Authentication and profile management',
//         ],
//         featured: true,
//         image: '/images/projects/proposal-system.webp',

//         // Proposal Management System
//         videos: [
//             {
//                 title: 'Proposal Management System Demo',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7320279267458580481?compact=1',
//             },
//         ],
//     },
//     {
//         id: 'tracking',
//         title: 'IoT Location Tracking',
//         category: 'IoT',
//         description:
//             'An IoT monitoring concept for visualizing location data, reviewing tracking history, and triggering events based on geofencing conditions.',
//         technologies: [
//             'IoT',
//             'MQTT',
//             'HTTP',
//             'Node.js',
//             'Python',
//             'Google Maps API',
//         ],
//         highlights: [
//             'Location visualization on a map',
//             'Geofencing and location-based conditions',
//             'Timestamped tracking history',
//             'Email and webhook alert workflows',
//         ],
//         featured: true,
//         image: '/images/projects/iot-tracking.webp',
//     },
//     {
//         id: 'ecommerce',
//         title: 'E-Commerce Platform',
//         category: 'Full-Stack',
//         description:
//             'A MERN-based shopping application with product management, user accounts, order workflows, and an administrative dashboard.',
//         technologies: [
//             'React',
//             'Redux Toolkit',
//             'Node.js',
//             'Express',
//             'MongoDB',
//         ],
//         highlights: [
//             'Product catalog and search filters',
//             'Cart and order management',
//             'Administrative dashboard and analytics',
//             'Reviews and user authentication',
//         ],
//         featured: true,
//         image: '/images/projects/ecommerce.webp',
//         // E-Commerce Platform
//         videos: [
//             {
//                 title: 'E-Commerce Platform Demo',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7193920374693052417?compact=1',
//             },
//         ],
//     },
//     {
//         id: 'blog',
//         title: 'Blogging & Content Management',
//         category: 'Full-Stack',
//         description:
//             'A content management application for publishing articles, organizing categories, and managing user interactions.',
//         technologies: [
//             'React',
//             'Redux',
//             'Node.js',
//             'Express',
//             'MongoDB',
//             'Cloudinary',
//         ],
//         highlights: [
//             'Article and category management',
//             'Pagination and comments',
//             'Email verification and token-based authentication',
//             'Cloud-based media storage',
//         ],
//         image: '/images/projects/blogging.webp',
//         // Blogging & Content Management
//         videos: [
//             {
//                 title: 'Blogging System - Video 1',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187781906229280769?compact=1',
//             },
//             {
//                 title: 'Blogging System - Video 2',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187783260096131072?compact=1',
//             },
//             {
//                 title: 'Blogging System - Video 3',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187785484025155584?compact=1',
//             },
//             {
//                 title: 'Blogging System - Video 4',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187786248000856064?compact=1',
//             },
//         ],

//     },
//     {
//         id: 'chat',
//         title: 'Audio/Video Conference & Chat',
//         category: 'Full-Stack',
//         description:
//             'A meeting application featuring scheduling, recorded meetings, connection-status information, and interactive call features.',
//         technologies: ['Next.js', 'Clerk'],
//         highlights: [
//             'Meeting scheduling and history',
//             'Connection status and latency display',
//             'Meeting recording management',
//             'Interactive meeting reactions',
//         ],
//         image: '/images/projects/conference.webp',
//         // Audio/Video Conference & Chat
//         videos: [
//             {
//                 title: 'Audio/Video Conference Demo',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7193859513685311489?compact=1',
//             },
//         ],
//     },
//     {
//         id: 'parking',
//         title: 'Smart Parking System',
//         category: 'IoT',
//         description:
//             'A connected parking concept using proximity sensors to report parking-space occupancy to a centralized monitoring dashboard.',
//         technologies: ['Proximity Sensors', 'MQTT', 'HTTP', 'IoT Platform'],
//         highlights: [
//             'Occupied and available space monitoring',
//             'Parking status visualization',
//             'Centralized device monitoring',
//             'Support for multiple parking areas',
//         ],
//         image: '/images/projects/smart-parking.webp',
//     },
//     {
//         id: 'lighting',
//         title: 'Smart Lighting System',
//         category: 'IoT',
//         description:
//             'An automated lighting concept that uses ambient-light measurements and configurable thresholds to control lighting behavior.',
//         technologies: ['LDR / Light Sensor', 'Arduino / ESP32', 'MQTT', 'HTTP'],
//         highlights: [
//             'Ambient-light monitoring',
//             'Threshold-based lighting control',
//             'Configurable operating conditions',
//             'Device status monitoring',
//         ],
//         image: '/images/projects/smart-lighting.webp',
//     },
//     {
//         id: 'smart-bag',
//         title: 'IoT Smart Bag',
//         category: 'IoT',
//         description:
//             'A connected-bag concept combining location data with light-sensor-based open/closed status monitoring and event history.',
//         technologies: ['Light Sensor', 'GPS', 'MQTT', 'HTTP', 'IoT Platform'],
//         highlights: [
//             'Location and bag-status monitoring',
//             'Open-state event alerts',
//             'Timestamped event history',
//             'Centralized status visualization',
//         ],
//         image: '/images/projects/smart-bag.webp',
//     },
//     {
//         id: 'motion',
//         title: 'Motion & Acceleration Simulation',
//         category: 'Embedded',
//         description:
//             'An IoT-oriented motion simulation exploring acceleration-sensor data, motion states, and remote visualization.',
//         technologies: ['Accelerometer', 'MQTT', 'HTTP', 'IoT Platform'],
//         highlights: [
//             'Acceleration-data monitoring',
//             'Motion-state visualization',
//             'Connected data transmission',
//             'Foundation for further motion analysis',
//         ],
//         image: '/images/projects/motion-simulation.webp',
//     },
//     {
//         id: 'c-library',
//         title: 'Library Management in C',
//         category: 'Embedded',
//         description:
//             'A console-based library application using role-based access, file persistence, and modular C programming.',
//         technologies: ['C', 'File I/O', 'GCC', 'Console UI'],
//         highlights: [
//             'Guest, user, and admin roles',
//             'Book and user CRUD operations',
//             'File-based data persistence',
//             'Input validation and modular logic',
//         ],
//         image: '/images/projects/c-library.webp',
//         // C Library Management
//         videos: [
//             {
//                 title: 'C Library Management Demo',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187970862841532416?compact=1',
//             },
//         ],
//     },
//     {
//         id: 'java-library',
//         title: 'Library Management with Spring Boot',
//         category: 'Full-Stack',
//         description:
//             'A Java application for managing library users and books, with borrowing-period and fee-related functionality.',
//         technologies: ['Java', 'Spring Boot', 'Maven', 'MySQL', 'Bootstrap'],
//         highlights: [
//             'User management',
//             'Book management',
//             'Borrowing-period calculations',
//         ],
//         image: '/images/projects/java-library.webp',
//         // Java / Spring Boot Library
//         videos: [
//             {
//                 title: 'Library Management System Demo',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7320287393176035328?compact=1',
//             },
//         ],
//     },
//     {
//         id: '3d',
//         title: 'Interactive 3D Web Experience',
//         category: 'Creative',
//         description:
//             'A responsive web experience exploring 3D scenes, model rendering, and animation in a Next.js environment.',
//         technologies: ['Next.js', 'Three.js', 'Framer Motion'],
//         highlights: [
//             '3D model rendering',
//             'Animated visual elements',
//             'Responsive presentation',
//         ],
//         image: '/images/projects/3d-experience.webp',
//         // Interactive 3D Web Experience
//         videos: [
//             {
//                 title: '3D Web Experience Demo',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7188155651024445441?compact=1',
//             },
//         ],
//     },
// ];

// export default function Proj() {
//     const [activeCategory, setActiveCategory] = useState<Category>('All');

//     const featuredProjects = useMemo(
//         () => projects.filter((project) => project.featured),
//         []
//     );

//     const filteredProjects = useMemo(
//         () =>
//             activeCategory === 'All'
//                 ? projects
//                 : projects.filter(
//                     (project) => project.category === activeCategory
//                 ),
//         [activeCategory]
//     );

//     const pageStyle = {
//         position: 'relative' as const,
//         isolation: 'isolate' as const,
//         width: '100%',
//         minWidth: 0,
//         boxSizing: 'border-box' as const,
//         padding: 'clamp(1rem, 4vw, 4rem)',
//         color: '#f4f2ec',
//         // background: `
//         //     radial-gradient(
//         //         ellipse at 85% 5%,
//         //         rgba(212, 175, 105, 0.1),
//         //         transparent 32rem
//         //     ),
//         //     #090d14
//         // `,
//     };

//     return (
//         <div className="works-page" style={pageStyle}>
//             {/* HERO */}
//             <section className="works-hero">
//                 <div className="works-hero__content">
//                     <span className="works-eyebrow">
//                         SELECTED WORK / SOFTWARE & CONNECTED SYSTEMS
//                     </span>

//                     <h1>
//                         Turning technical ideas
//                         <br />
//                         into <span>useful solutions.</span>
//                     </h1>

//                     <p>
//                         A collection of web applications, IoT concepts, and
//                         engineering projects focused on solving practical
//                         problems through software and connected technology.
//                     </p>

//                     <div className="works-hero__meta">
//                         <span>Full-Stack Development</span>
//                         <span>IoT Applications</span>
//                         <span>Embedded Systems</span>
//                     </div>
//                 </div>

//                 <div className="works-hero__visual" aria-hidden="true">
//                     <div className="works-orbit works-orbit--one" />
//                     <div className="works-orbit works-orbit--two" />
//                     <div className="works-orbit works-orbit--three" />

//                     <div className="works-core">
//                         <span>BUILD</span>
//                         <strong>IDEAS</strong>
//                         <span>INTO SYSTEMS</span>
//                     </div>

//                     <span className="works-node works-node--one">WEB</span>
//                     <span className="works-node works-node--two">IoT</span>
//                     <span className="works-node works-node--three">API</span>
//                 </div>
//             </section>

//             {/* FEATURED PROJECTS */}
//             <section className="works-featured">
//                 <div className="works-section-heading">
//                     <div>
//                         <span className="works-eyebrow">START HERE</span>
//                         <h2>Featured projects</h2>
//                     </div>

//                     <p>
//                         Selected projects that demonstrate application
//                         development, system integration, and practical
//                         engineering.
//                     </p>
//                 </div>

//                 <div className="works-featured__grid">
//                     {featuredProjects.map((project, index) => (
//                         <article className="featured-card" key={project.id}>
//                             <div className="featured-card__top">
//                                 <span>FEATURED / 0{index + 1}</span>
//                                 <span>{project.category}</span>
//                             </div>

//                             <div className="featured-card__body">
//                                 <h3>{project.title}</h3>
//                                 <p>{project.description}</p>

//                                 <div className="works-tags">
//                                     {project.technologies.map((technology) => (
//                                         <span key={technology}>
//                                             {technology}
//                                         </span>
//                                     ))}
//                                 </div>

//                                 <a
//                                     className="works-text-link"
//                                     href={`#project-${project.id}`}
//                                 >
//                                     Explore project{' '}
//                                     <span aria-hidden="true">↗</span>
//                                 </a>
//                             </div>
//                         </article>
//                     ))}
//                 </div>
//             </section>

//             {/* PROJECT LIBRARY */}
//             <section className="works-library" id="all-projects">
//                 <div className="works-section-heading">
//                     <div>
//                         <span className="works-eyebrow">PROJECT ARCHIVE</span>
//                         <h2>Explore my work</h2>
//                     </div>

//                     <p>
//                         Browse projects by technical discipline and area
//                         of interest.
//                     </p>
//                 </div>

//                 <div
//                     className="works-filters"
//                     role="group"
//                     aria-label="Filter projects by category"
//                 >
//                     {categories.map((category) => (
//                         <button
//                             type="button"
//                             key={category}
//                             className={
//                                 activeCategory === category
//                                     ? 'works-filter is-active'
//                                     : 'works-filter'
//                             }
//                             aria-pressed={activeCategory === category}
//                             onClick={() => setActiveCategory(category)}
//                         >
//                             {category}
//                         </button>
//                     ))}
//                 </div>

//                 <p className="works-results" aria-live="polite">
//                     {filteredProjects.length}{' '}
//                     {filteredProjects.length === 1 ? 'project' : 'projects'}
//                 </p>

//                 <div className="works-grid">
//                     {filteredProjects.map((project) => {
//                         const originalIndex = projects.findIndex(
//                             (item) => item.id === project.id
//                         );

//                         return (
//                             <article
//                                 className="project-card"
//                                 id={`project-${project.id}`}
//                                 key={project.id}
//                             >
//                                 <div className="project-card__visual">
//                                     {project.image ? (
//                                         <img
//                                             src={project.image}
//                                             alt={`${project.title} project preview`}
//                                             loading={
//                                                 originalIndex > 2
//                                                     ? 'lazy'
//                                                     : 'eager'
//                                             }
//                                         />
//                                     ) : (
//                                         <div className="project-card__placeholder">
//                                             {project.category}
//                                         </div>
//                                     )}

//                                     <span className="project-card__number">
//                                         {String(originalIndex + 1).padStart(
//                                             2,
//                                             '0'
//                                         )}
//                                     </span>

//                                     <span className="project-card__category">
//                                         {project.category}
//                                     </span>
//                                 </div>

//                                 <div className="project-card__content">
//                                     <h3>{project.title}</h3>

//                                     <p className="project-card__description">
//                                         {project.description}
//                                     </p>

//                                     <div className="project-card__highlights">
//                                         <h4>Key capabilities</h4>

//                                         <ul>
//                                             {project.highlights.map(
//                                                 (highlight) => (
//                                                     <li key={highlight}>
//                                                         {highlight}
//                                                     </li>
//                                                 )
//                                             )}
//                                         </ul>
//                                     </div>

//                                     <div className="works-tags">
//                                         {project.technologies.map(
//                                             (technology) => (
//                                                 <span key={technology}>
//                                                     {technology}
//                                                 </span>
//                                             )
//                                         )}
//                                     </div>

//                                     {(project.demo || project.source) && (
//                                         <div className="project-card__links">
//                                             {project.demo && (
//                                                 <a
//                                                     href={project.demo}
//                                                     target="_blank"
//                                                     rel="noreferrer"
//                                                 >
//                                                     Live demo ↗
//                                                 </a>
//                                             )}

//                                             {project.source && (
//                                                 <a
//                                                     href={project.source}
//                                                     target="_blank"
//                                                     rel="noreferrer"
//                                                 >
//                                                     Source code ↗
//                                                 </a>
//                                             )}
//                                         </div>
//                                     )}
//                                 </div>
//                             </article>
//                         );
//                     })}
//                 </div>
//             </section>

//             {/* CONTACT CTA */}
//             <section className="works-cta">
//                 <span className="works-eyebrow">
//                     LET'S BUILD SOMETHING USEFUL
//                 </span>

//                 <h2>Have a project or a technical challenge?</h2>

//                 <p>
//                     I am interested in software development and connected
//                     systems that solve real-world problems.
//                 </p>

//                 <a href="/#contact" className="works-cta__link">
//                     Get in touch <span aria-hidden="true">↗</span>
//                 </a>
//             </section>
//         </div>
//     );
// }







// 'use client';

// import { useEffect, useMemo, useState } from 'react';
// import { createPortal } from 'react-dom';
// import './proj.scss';

// const categories = [
//     'All',
//     'Full-Stack',
//     'IoT',
//     'Embedded',
//     'Creative',
// ];

// const projects = [
//     {
//         id: 'proposal',
//         title: 'Proposal Management System',
//         category: 'Full-Stack',
//         description:
//             'A MERN application for creating configurable client forms, collecting submissions, and generating dynamic PDF proposals.',
//         technologies: [
//             'React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'JWT',
//         ],
//         highlights: [
//             'Dynamic forms and drag-and-drop editing',
//             'Submission management and conditional responses',
//             'PDF generation and email workflows',
//             'Authentication and profile management',
//         ],
//         featured: true,
//         image: '/images/projects/proposal-system.webp',
//         videos: [
//             {
//                 title: 'Proposal Management System Demo',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7320279267458580481?compact=1',
//             },
//         ],
//     },
//     {
//         id: 'tracking',
//         title: 'IoT Location Tracking',
//         category: 'IoT',
//         description:
//             'An IoT monitoring concept for visualizing location data, reviewing tracking history, and triggering events based on geofencing conditions.',
//         technologies: [
//             'IoT', 'MQTT', 'HTTP', 'Node.js', 'Python', 'Google Maps API',
//         ],
//         highlights: [
//             'Location visualization on a map',
//             'Geofencing and location-based conditions',
//             'Timestamped tracking history',
//             'Email and webhook alert workflows',
//         ],
//         featured: true,
//         image: '/images/projects/iot-tracking.webp',
//     },
//     {
//         id: 'ecommerce',
//         title: 'E-Commerce Platform',
//         category: 'Full-Stack',
//         description:
//             'A MERN-based shopping application with product management, user accounts, order workflows, and an administrative dashboard.',
//         technologies: [
//             'React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB',
//         ],
//         highlights: [
//             'Product catalog and search filters',
//             'Cart and order management',
//             'Administrative dashboard and analytics',
//             'Reviews and user authentication',
//         ],
//         featured: true,
//         image: '/images/projects/ecommerce.webp',
//         videos: [
//             {
//                 title: 'E-Commerce Platform Demo',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7193920374693052417?compact=1',
//             },
//         ],
//     },
//     {
//         id: 'blog',
//         title: 'Blogging & Content Management',
//         category: 'Full-Stack',
//         description:
//             'A content management application for publishing articles, organizing categories, and managing user interactions.',
//         technologies: [
//             'React', 'Redux', 'Node.js', 'Express', 'MongoDB', 'Cloudinary',
//         ],
//         highlights: [
//             'Article and category management',
//             'Pagination and comments',
//             'Email verification and token-based authentication',
//             'Cloud-based media storage',
//         ],
//         image: '/images/projects/blogging.webp',
//         videos: [
//             {
//                 title: 'Blogging System - Video 1',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187781906229280769?compact=1',
//             },
//             {
//                 title: 'Blogging System - Video 2',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187783260096131072?compact=1',
//             },
//             {
//                 title: 'Blogging System - Video 3',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187785484025155584?compact=1',
//             },
//             {
//                 title: 'Blogging System - Video 4',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187786248000856064?compact=1',
//             },
//         ],
//     },
//     {
//         id: 'chat',
//         title: 'Audio/Video Conference & Chat',
//         category: 'Full-Stack',
//         description:
//             'A meeting application featuring scheduling, recorded meetings, connection-status information, and interactive call features.',
//         technologies: ['Next.js', 'Clerk'],
//         highlights: [
//             'Meeting scheduling and history',
//             'Connection status and latency display',
//             'Meeting recording management',
//             'Interactive meeting reactions',
//         ],
//         image: '/images/projects/conference.webp',
//         videos: [
//             {
//                 title: 'Audio/Video Conference Demo',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7193859513685311489?compact=1',
//             },
//         ],
//     },
//     {
//         id: 'parking',
//         title: 'Smart Parking System',
//         category: 'IoT',
//         description:
//             'A connected parking concept using proximity sensors to report parking-space occupancy to a centralized monitoring dashboard.',
//         technologies: [
//             'Proximity Sensors', 'MQTT', 'HTTP', 'IoT Platform',
//         ],
//         highlights: [
//             'Occupied and available space monitoring',
//             'Parking status visualization',
//             'Centralized device monitoring',
//             'Support for multiple parking areas',
//         ],
//         image: '/images/projects/smart-parking.webp',
//     },
//     {
//         id: 'lighting',
//         title: 'Smart Lighting System',
//         category: 'IoT',
//         description:
//             'An automated lighting concept that uses ambient-light measurements and configurable thresholds to control lighting behavior.',
//         technologies: [
//             'LDR / Light Sensor', 'Arduino / ESP32', 'MQTT', 'HTTP',
//         ],
//         highlights: [
//             'Ambient-light monitoring',
//             'Threshold-based lighting control',
//             'Configurable operating conditions',
//             'Device status monitoring',
//         ],
//         image: '/images/projects/smart-lighting.webp',
//     },
//     {
//         id: 'smart-bag',
//         title: 'IoT Smart Bag',
//         category: 'IoT',
//         description:
//             'A connected-bag concept combining location data with light-sensor-based open/closed status monitoring and event history.',
//         technologies: [
//             'Light Sensor', 'GPS', 'MQTT', 'HTTP', 'IoT Platform',
//         ],
//         highlights: [
//             'Location and bag-status monitoring',
//             'Open-state event alerts',
//             'Timestamped event history',
//             'Centralized status visualization',
//         ],
//         image: '/images/projects/smart-bag.webp',
//     },
//     {
//         id: 'motion',
//         title: 'Motion & Acceleration Simulation',
//         category: 'Embedded',
//         description:
//             'An IoT-oriented motion simulation exploring acceleration-sensor data, motion states, and remote visualization.',
//         technologies: [
//             'Accelerometer', 'MQTT', 'HTTP', 'IoT Platform',
//         ],
//         highlights: [
//             'Acceleration-data monitoring',
//             'Motion-state visualization',
//             'Connected data transmission',
//             'Foundation for further motion analysis',
//         ],
//         image: '/images/projects/motion-simulation.webp',
//     },
//     {
//         id: 'c-library',
//         title: 'Library Management in C',
//         category: 'Embedded',
//         description:
//             'A console-based library application using role-based access, file persistence, and modular C programming.',
//         technologies: ['C', 'File I/O', 'GCC', 'Console UI'],
//         highlights: [
//             'Guest, user, and admin roles',
//             'Book and user CRUD operations',
//             'File-based data persistence',
//             'Input validation and modular logic',
//         ],
//         image: '/images/projects/c-library.webp',
//         videos: [
//             {
//                 title: 'C Library Management Demo',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187970862841532416?compact=1',
//             },
//         ],
//     },
//     {
//         id: 'java-library',
//         title: 'Library Management with Spring Boot',
//         category: 'Full-Stack',
//         description:
//             'A Java application for managing library users and books, with borrowing-period and fee-related functionality.',
//         technologies: [
//             'Java', 'Spring Boot', 'Maven', 'MySQL', 'Bootstrap',
//         ],
//         highlights: [
//             'User management',
//             'Book management',
//             'Borrowing-period calculations',
//         ],
//         image: '/images/projects/java-library.webp',
//         videos: [
//             {
//                 title: 'Library Management System Demo',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7320287393176035328?compact=1',
//             },
//         ],
//     },
//     {
//         id: '3d',
//         title: 'Interactive 3D Web Experience',
//         category: 'Creative',
//         description:
//             'A responsive web experience exploring 3D scenes, model rendering, and animation in a Next.js environment.',
//         technologies: ['Next.js', 'Three.js', 'Framer Motion'],
//         highlights: [
//             '3D model rendering',
//             'Animated visual elements',
//             'Responsive presentation',
//         ],
//         image: '/images/projects/3d-experience.webp',
//         videos: [
//             {
//                 title: '3D Web Experience Demo',
//                 embedUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7188155651024445441?compact=1',
//             },
//         ],
//     },
// ];

// export default function Proj() {
//     const [activeCategory, setActiveCategory] = useState('All');
//     const [activeVideoProject, setActiveVideoProject] = useState(null);
//     const [activeVideoIndex, setActiveVideoIndex] = useState(0);

//     const featuredProjects = useMemo(
//         () => projects.filter((project) => project.featured),
//         []
//     );

//     const filteredProjects = useMemo(
//         () =>
//             activeCategory === 'All'
//                 ? projects
//                 : projects.filter(
//                     (project) => project.category === activeCategory
//                 ),
//         [activeCategory]
//     );

//     const pageStyle = {
//         position: 'relative',
//         width: '100%',
//         minWidth: 0,
//         boxSizing: 'border-box',
//         padding: 'clamp(1rem, 4vw, 4rem)',
//         color: '#f4f2ec',
//     };

//     // Open video popup
//     const openVideo = (project) => {
//         if (!project.videos?.length) return;

//         setActiveVideoProject(project);
//         setActiveVideoIndex(0);
//     };

//     // Close video popup
//     const closeVideo = () => {
//         setActiveVideoProject(null);
//         setActiveVideoIndex(0);
//     };

//     // Close popup with Escape key
//     useEffect(() => {
//         if (!activeVideoProject) return;

//         const handleKeyDown = (event:any) => {
//             if (event.key === 'Escape') {
//                 closeVideo();
//             }
//         };

//         window.addEventListener('keydown', handleKeyDown);

//         // Prevent background scrolling while popup is open
//         const previousOverflow = document.body.style.overflow;
//         document.body.style.overflow = 'hidden';

//         return () => {
//             window.removeEventListener('keydown', handleKeyDown);
//             document.body.style.overflow = previousOverflow;
//         };
//     }, [activeVideoProject]);

//     return (
//         <>
//             <div className="works-page" style={pageStyle}>

//                 {/* HERO */}
//                 <section className="works-hero">
//                     <div className="works-hero__content">
//                         <span className="works-eyebrow">
//                             SELECTED WORK / SOFTWARE & CONNECTED SYSTEMS
//                         </span>

//                         <h1>
//                             Turning technical ideas
//                             <br />
//                             into <span>useful solutions.</span>
//                         </h1>

//                         <p>
//                             A collection of web applications, IoT concepts, and
//                             engineering projects focused on solving practical
//                             problems through software and connected technology.
//                         </p>

//                         <div className="works-hero__meta">
//                             <span>Full-Stack Development</span>
//                             <span>IoT Applications</span>
//                             <span>Embedded Systems</span>
//                         </div>
//                     </div>

//                     <div className="works-hero__visual" aria-hidden="true">
//                         <div className="works-orbit works-orbit--one" />
//                         <div className="works-orbit works-orbit--two" />
//                         <div className="works-orbit works-orbit--three" />

//                         <div className="works-core">
//                             <span>BUILD</span>
//                             <strong>IDEAS</strong>
//                             <span>INTO SYSTEMS</span>
//                         </div>

//                         <span className="works-node works-node--one">WEB</span>
//                         <span className="works-node works-node--two">IoT</span>
//                         <span className="works-node works-node--three">API</span>
//                     </div>
//                 </section>

//                 {/* FEATURED PROJECTS */}
//                 <section className="works-featured">
//                     <div className="works-section-heading">
//                         <div>
//                             <span className="works-eyebrow">START HERE</span>
//                             <h2>Featured projects</h2>
//                         </div>

//                         <p>
//                             Selected projects that demonstrate application
//                             development, system integration, and practical
//                             engineering.
//                         </p>
//                     </div>

//                     <div className="works-featured__grid">
//                         {featuredProjects.map((project, index) => (
//                             <article className="featured-card" key={project.id}>
//                                 <div className="featured-card__top">
//                                     <span>FEATURED / 0{index + 1}</span>
//                                     <span>{project.category}</span>
//                                 </div>

//                                 <div className="featured-card__body">
//                                     <h3>{project.title}</h3>
//                                     <p>{project.description}</p>

//                                     <div className="works-tags">
//                                         {project.technologies.map((technology) => (
//                                             <span key={technology}>
//                                                 {technology}
//                                             </span>
//                                         ))}
//                                     </div>

//                                     <div className="featured-card__actions">
//                                         <a
//                                             className="works-text-link"
//                                             href={`#project-${project.id}`}
//                                         >
//                                             Explore project{' '}
//                                             <span aria-hidden="true">↗</span>
//                                         </a>

//                                         {project.videos?.length > 0 && (
//                                             <button
//                                                 type="button"
//                                                 className="project-video-trigger"
//                                                 onClick={() => openVideo(project)}
//                                             >
//                                                 Watch video
//                                                 <span aria-hidden="true">▶</span>
//                                             </button>
//                                         )}
//                                     </div>
//                                 </div>
//                             </article>
//                         ))}
//                     </div>
//                 </section>

//                 {/* PROJECT LIBRARY */}
//                 <section className="works-library" id="all-projects">
//                     <div className="works-section-heading">
//                         <div>
//                             <span className="works-eyebrow">PROJECT ARCHIVE</span>
//                             <h2>Explore my work</h2>
//                         </div>

//                         <p>
//                             Browse projects by technical discipline and area
//                             of interest.
//                         </p>
//                     </div>

//                     {/* CATEGORY FILTERS */}
//                     <div
//                         className="works-filters"
//                         role="group"
//                         aria-label="Filter projects by category"
//                     >
//                         {categories.map((category) => (
//                             <button
//                                 type="button"
//                                 key={category}
//                                 className={
//                                     activeCategory === category
//                                         ? 'works-filter is-active'
//                                         : 'works-filter'
//                                 }
//                                 aria-pressed={activeCategory === category}
//                                 onClick={() => setActiveCategory(category)}
//                             >
//                                 {category}
//                             </button>
//                         ))}
//                     </div>

//                     <p className="works-results" aria-live="polite">
//                         {filteredProjects.length}{' '}
//                         {filteredProjects.length === 1 ? 'project' : 'projects'}
//                     </p>

//                     {/* PROJECT GRID */}
//                     <div className="works-grid">
//                         {filteredProjects.map((project) => {
//                             const originalIndex = projects.findIndex(
//                                 (item) => item.id === project.id
//                             );

//                             return (
//                                 <article
//                                     className="project-card"
//                                     id={`project-${project.id}`}
//                                     key={project.id}
//                                 >
//                                     <div className="project-card__visual">
//                                         {project.image ? (
//                                             <img
//                                                 src={project.image}
//                                                 alt={`${project.title} project preview`}
//                                                 loading={
//                                                     originalIndex > 2
//                                                         ? 'lazy'
//                                                         : 'eager'
//                                                 }
//                                             />
//                                         ) : (
//                                             <div className="project-card__placeholder">
//                                                 {project.category}
//                                             </div>
//                                         )}

//                                         <span className="project-card__number">
//                                             {String(originalIndex + 1).padStart(2, '0')}
//                                         </span>

//                                         <span className="project-card__category">
//                                             {project.category}
//                                         </span>
//                                     </div>

//                                     <div className="project-card__content">
//                                         <h3>{project.title}</h3>

//                                         <p className="project-card__description">
//                                             {project.description}
//                                         </p>

//                                         <div className="project-card__highlights">
//                                             <h4>Key capabilities</h4>

//                                             <ul>
//                                                 {project.highlights.map((highlight) => (
//                                                     <li key={highlight}>
//                                                         {highlight}
//                                                     </li>
//                                                 ))}
//                                             </ul>
//                                         </div>

//                                         <div className="works-tags">
//                                             {project.technologies.map((technology) => (
//                                                 <span key={technology}>
//                                                     {technology}
//                                                 </span>
//                                             ))}
//                                         </div>

//                                         {(project.demo ||
//                                             project.source ||
//                                             project.videos?.length > 0) && (
//                                                 <div className="project-card__links">
//                                                     {project.demo && (
//                                                         <a
//                                                             href={project.demo}
//                                                             target="_blank"
//                                                             rel="noreferrer"
//                                                         >
//                                                             Live demo ↗
//                                                         </a>
//                                                     )}

//                                                     {project.source && (
//                                                         <a
//                                                             href={project.source}
//                                                             target="_blank"
//                                                             rel="noreferrer"
//                                                         >
//                                                             Source code ↗
//                                                         </a>
//                                                     )}

//                                                     {project.videos?.length > 0 && (
//                                                         <button
//                                                             type="button"
//                                                             className="project-video-trigger"
//                                                             onClick={() => openVideo(project)}
//                                                         >
//                                                             Watch {project.videos.length > 1
//                                                                 ? `videos (${project.videos.length})`
//                                                                 : 'video'}
//                                                             <span aria-hidden="true">▶</span>
//                                                         </button>
//                                                     )}
//                                                 </div>
//                                             )}
//                                     </div>
//                                 </article>
//                             );
//                         })}
//                     </div>
//                 </section>

//                 {/* CONTACT CTA */}
//                 <section className="works-cta">
//                     <span className="works-eyebrow">
//                         LET'S BUILD SOMETHING USEFUL
//                     </span>

//                     <h2>Have a project or a technical challenge?</h2>

//                     <p>
//                         I am interested in software development and connected
//                         systems that solve real-world problems.
//                     </p>

//                     <a href="/#contact" className="works-cta__link">
//                         Get in touch <span aria-hidden="true">↗</span>
//                     </a>
//                 </section>
//             </div>

//             {/* VIDEO MODAL - rendered outside the page stacking context */}
//             {activeVideoProject && typeof document !== 'undefined' &&
//                 createPortal(
//                     <div
//                         className="project-video-modal"
//                         onMouseDown={(event) => {
//                             if (event.target === event.currentTarget) {
//                                 closeVideo();
//                             }
//                         }}
//                     >
//                         <section
//                             className="project-video-modal__dialog"
//                             role="dialog"
//                             aria-modal="true"
//                             aria-labelledby="project-video-modal-title"
//                         >
//                             <header className="project-video-modal__header">
//                                 <div>
//                                     <span className="works-eyebrow">
//                                         PROJECT VIDEO
//                                     </span>

//                                     <h2 id="project-video-modal-title">
//                                         {activeVideoProject.title}
//                                     </h2>

//                                     <p>
//                                         {activeVideoProject.videos[activeVideoIndex].title}
//                                     </p>
//                                 </div>

//                                 <button
//                                     type="button"
//                                     className="project-video-modal__close"
//                                     onClick={closeVideo}
//                                     aria-label="Close video"
//                                 >
//                                     <span aria-hidden="true">×</span>
//                                 </button>
//                             </header>

//                             {/* VIDEO PLAYLIST */}
//                             {activeVideoProject.videos.length > 1 && (
//                                 <div
//                                     className="project-video-modal__playlist"
//                                     role="group"
//                                     aria-label="Choose a project video"
//                                 >
//                                     {activeVideoProject.videos.map((video, index) => (
//                                         <button
//                                             type="button"
//                                             key={video.embedUrl}
//                                             className={
//                                                 index === activeVideoIndex
//                                                     ? 'is-active'
//                                                     : ''
//                                             }
//                                             aria-pressed={index === activeVideoIndex}
//                                             onClick={() => setActiveVideoIndex(index)}
//                                         >
//                                             <span>
//                                                 {String(index + 1).padStart(2, '0')}
//                                             </span>
//                                             {video.title}
//                                         </button>
//                                     ))}
//                                 </div>
//                             )}

//                             {/* LINKEDIN EMBED */}
//                             <div className="project-video-modal__frame">
//                                 <iframe
//                                     key={activeVideoProject.videos[activeVideoIndex].embedUrl}
//                                     src={activeVideoProject.videos[activeVideoIndex].embedUrl}
//                                     title={`${activeVideoProject.title} - ${activeVideoProject.videos[activeVideoIndex].title}`}
//                                     loading="eager"
//                                     allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
//                                     allowFullScreen
//                                     referrerPolicy="strict-origin-when-cross-origin"
//                                 />
//                             </div>
//                         </section>
//                     </div>,
//                     document.body
//                 )}
//         </>
//     );
// }

'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import './proj.scss';

// ============================================
// TYPES
// ============================================

type Category = 'All' | 'Full-Stack' | 'IoT' | 'Embedded' | 'Creative';

type ProjectVideo = {
    title: string;
    embedUrl: string;
};

type Project = {
    id: string;
    title: string;
    category: Exclude<Category, 'All'>;
    description: string;
    technologies: string[];
    highlights: string[];
    featured?: boolean;
    image?: string;
    demo?: string;
    source?: string;
    videos?: ProjectVideo[];
};

// ============================================
// DATA
// ============================================

const categories: Category[] = [
    'All',
    'Full-Stack',
    'IoT',
    'Embedded',
    'Creative',
];

// const projects: Project[] = [
//     {
//         id: 'proposal',
//         title: 'Proposal Management System',
//         category: 'Full-Stack',
//         description:
//             'A MERN application for creating configurable client forms, collecting submissions, and generating dynamic PDF proposals.',
//         technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'JWT'],
//         highlights: [
//             'Dynamic forms and drag-and-drop editing',
//             'Submission management and conditional responses',
//             'PDF generation and email workflows',
//             'Authentication and profile management',
//         ],
//         featured: true,
//         image: '/images/projects/psm.png',
//         videos: [
//             {
//                 title: 'Proposal Management System Demo',
//                 embedUrl:
//                     'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7320279267458580481?compact=1',
//             },
//         ],
//     },
//     {
//         id: 'tracking',
//         title: 'IoT Location Tracking',
//         category: 'IoT',
//         description:
//             'An IoT monitoring concept for visualizing location data, reviewing tracking history, and triggering events based on geofencing conditions.',
//         technologies: ['IoT', 'MQTT', 'HTTP', 'Node.js', 'Python', 'Google Maps API'],
//         highlights: [
//             'Location visualization on a map',
//             'Geofencing and location-based conditions',
//             'Timestamped tracking history',
//             'Email and webhook alert workflows',
//         ],
//         featured: true,
//         image: '/images/projects/locations-tracking.png',
//     },
//     {
//         id: 'ecommerce',
//         title: 'E-Commerce Platform',
//         category: 'Full-Stack',
//         description:
//             'A MERN-based shopping application with product management, user accounts, order workflows, and an administrative dashboard.',
//         technologies: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB'],
//         highlights: [
//             'Product catalog and search filters',
//             'Cart and order management',
//             'Administrative dashboard and analytics',
//             'Reviews and user authentication',
//         ],
//         featured: true,
//         image: '/images/projects/ece.png',
//         videos: [
//             {
//                 title: 'E-Commerce Platform Demo',
//                 embedUrl:
//                     'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7193920374693052417?compact=1',
//             },
//         ],
//     },
//     {
//         id: 'blog',
//         title: 'Blogging & Content Management',
//         category: 'Full-Stack',
//         description:
//             'A content management application for publishing articles, organizing categories, and managing user interactions.',
//         technologies: ['React', 'Redux', 'Node.js', 'Express', 'MongoDB', 'Cloudinary'],
//         highlights: [
//             'Article and category management',
//             'Pagination and comments',
//             'Email verification and token-based authentication',
//             'Cloud-based media storage',
//         ],
//         image: '/images/projects/bsc.png',
//         videos: [
//             {
//                 title: 'Blogging System - Video 1',
//                 embedUrl:
//                     'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187781906229280769?compact=1',
//             },
//             {
//                 title: 'Blogging System - Video 2',
//                 embedUrl:
//                     'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187783260096131072?compact=1',
//             },
//             {
//                 title: 'Blogging System - Video 3',
//                 embedUrl:
//                     'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187785484025155584?compact=1',
//             },
//             {
//                 title: 'Blogging System - Video 4',
//                 embedUrl:
//                     'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187786248000856064?compact=1',
//             },
//         ],
//     },
//     {
//         id: 'chat',
//         title: 'Audio/Video Conference & Chat',
//         category: 'Full-Stack',
//         description:
//             'A meeting application featuring scheduling, recorded meetings, connection-status information, and interactive call features.',
//         technologies: ['Next.js', 'Clerk'],
//         highlights: [
//             'Meeting scheduling and history',
//             'Connection status and latency display',
//             'Meeting recording management',
//             'Interactive meeting reactions',
//         ],
//         image: '/images/projects/video-conference.png',
//         videos: [
//             {
//                 title: 'Audio/Video Conference Demo',
//                 embedUrl:
//                     'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7193859513685311489?compact=1',
//             },
//         ],
//     },
//     {
//         id: 'parking',
//         title: 'Smart Parking System',
//         category: 'IoT',
//         description:
//             'A connected parking concept using proximity sensors to report parking-space occupancy to a centralized monitoring dashboard.',
//         technologies: ['Proximity Sensors', 'MQTT', 'HTTP', 'IoT Platform'],
//         highlights: [
//             'Occupied and available space monitoring',
//             'Parking status visualization',
//             'Centralized device monitoring',
//             'Support for multiple parking areas',
//         ],
//         image: '/images/projects/smart-parking.png',
//     },
//     {
//         id: 'lighting',
//         title: 'Smart Lighting System',
//         category: 'IoT',
//         description:
//             'An automated lighting concept that uses ambient-light measurements and configurable thresholds to control lighting behavior.',
//         technologies: ['LDR / Light Sensor', 'Arduino / ESP32', 'MQTT', 'HTTP'],
//         highlights: [
//             'Ambient-light monitoring',
//             'Threshold-based lighting control',
//             'Configurable operating conditions',
//             'Device status monitoring',
//         ],
//         image: '/images/projects/smi.png',
//     },
//     {
//         id: 'smart-bag',
//         title: 'IoT Smart Bag',
//         category: 'IoT',
//         description:
//             'A connected-bag concept combining location data with light-sensor-based open/closed status monitoring and event history.',
//         technologies: ['Light Sensor', 'GPS', 'MQTT', 'HTTP', 'IoT Platform'],
//         highlights: [
//             'Location and bag-status monitoring',
//             'Open-state event alerts',
//             'Timestamped event history',
//             'Centralized status visualization',
//         ],
//         image: '/images/projects/iot-smart-bag.png',
//     },
//     {
//         id: 'motion',
//         title: 'Motion & Acceleration Simulation',
//         category: 'Embedded',
//         description:
//             'An IoT-oriented motion simulation exploring acceleration-sensor data, motion states, and remote visualization.',
//         technologies: ['Accelerometer', 'MQTT', 'HTTP', 'IoT Platform'],
//         highlights: [
//             'Acceleration-data monitoring',
//             'Motion-state visualization',
//             'Connected data transmission',
//             'Foundation for further motion analysis',
//         ],
//         image: '/images/projects/motion-accelerometer.png',
//     },
//     {
//         id: 'c-library',
//         title: 'Library Management in C',
//         category: 'Embedded',
//         description:
//             'A console-based library application using role-based access, file persistence, and modular C programming.',
//         technologies: ['C', 'File I/O', 'GCC', 'Console UI'],
//         highlights: [
//             'Guest, user, and admin roles',
//             'Book and user CRUD operations',
//             'File-based data persistence',
//             'Input validation and modular logic',
//         ],
//         image: '/images/projects/c-library-terminal.png',
//         videos: [
//             {
//                 title: 'C Library Management Demo',
//                 embedUrl:
//                     'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187970862841532416?compact=1',
//             },
//         ],
//     },
//     {
//         id: 'java-library',
//         title: 'Library Management with Spring Boot',
//         category: 'Full-Stack',
//         description:
//             'A Java application for managing library users and books, with borrowing-period and fee-related functionality.',
//         technologies: ['Java', 'Spring Boot', 'Maven', 'MySQL', 'Bootstrap'],
//         highlights: [
//             'User management',
//             'Book management',
//             'Borrowing-period calculations',
//         ],
//         image: '/images/projects/sbl.png',
//         videos: [
//             {
//                 title: 'Library Management System Demo',
//                 embedUrl:
//                     'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7320287393176035328?compact=1',
//             },
//         ],
//     },
//     {
//         id: '3d',
//         title: 'Interactive 3D Web Experience',
//         category: 'Creative',
//         description:
//             'A responsive web experience exploring 3D scenes, model rendering, and animation in a Next.js environment.',
//         technologies: ['Next.js', 'Three.js', 'Framer Motion'],
//         highlights: [
//             '3D model rendering',
//             'Animated visual elements',
//             'Responsive presentation',
//         ],
//         image: '/images/projects/3d-creative-experience.png',
//         videos: [
//             {
//                 title: '3D Web Experience Demo',
//                 embedUrl:
//                     'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7188155651024445441?compact=1',
//             },
//         ],
//     },
// ];

// ============================================
// COMPONENT
// ============================================



const projects: Project[] = [
    {
        id: 'proposal',
        title: 'Proposal Management System',
        category: 'Full-Stack',
        description:
            'A full-stack business application for configuring proposal forms, collecting submissions, managing dynamic responses, and generating PDF documents.',
        technologies: [
            'React',
            'TypeScript',
            'Node.js',
            'Express',
            'MongoDB',
            'JWT',
        ],
        highlights: [
            'Configurable forms with drag-and-drop editing',
            'Submission management and dynamic responses',
            'PDF generation and related email workflows',
            'Authentication and profile management',
        ],
        featured: true,
        image: '/images/projects/psm.png',
        videos: [
            {
                title: 'Proposal Management System Demo',
                embedUrl:
                    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7320279267458580481?compact=1',
            },
        ],
    },
    {
        id: 'tracking',
        title: 'IoT Location Tracking',
        category: 'IoT',
        description:
            'An IoT project exploring location monitoring, tracking history, and location-based conditions through a connected application.',
        technologies: [
            'MQTT',
            'HTTP',
            'Node.js',
            'Python',
            'Google Maps API',
        ],
        highlights: [
            'Location data visualization',
            'Geofencing and location-based conditions',
            'Timestamped tracking history',
            'Alert workflows',
        ],
        featured: true,
        image: '/images/projects/locations-tracking.png',
    },
    {
        id: 'ecommerce',
        title: 'E-Commerce Platform',
        category: 'Full-Stack',
        description:
            'A MERN-based application project covering product browsing, user accounts, shopping-cart workflows, and order management.',
        technologies: [
            'React',
            'Redux Toolkit',
            'Node.js',
            'Express',
            'MongoDB',
        ],
        highlights: [
            'Product catalog and search filters',
            'Shopping-cart and order workflows',
            'Administrative product management',
            'User authentication and reviews',
        ],
        featured: true,
        image: '/images/projects/ece.png',
        videos: [
            {
                title: 'E-Commerce Platform Demo',
                embedUrl:
                    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7193920374693052417?compact=1',
            },
        ],
    },
    {
        id: 'blog',
        title: 'Blogging & Content Management',
        category: 'Full-Stack',
        description:
            'A full-stack content application for publishing articles, organizing content, and supporting user interactions.',
        technologies: [
            'React',
            'Redux',
            'Node.js',
            'Express',
            'MongoDB',
            'Cloudinary',
        ],
        highlights: [
            'Article and category management',
            'Pagination and comments',
            'Email verification and token-based authentication',
            'Cloud-based media storage integration',
        ],
        image: '/images/projects/bsc.png',
        videos: [
            {
                title: 'Blogging System - Video 1',
                embedUrl:
                    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187781906229280769?compact=1',
            },
            {
                title: 'Blogging System - Video 2',
                embedUrl:
                    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187783260096131072?compact=1',
            },
            {
                title: 'Blogging System - Video 3',
                embedUrl:
                    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187785484025155584?compact=1',
            },
            {
                title: 'Blogging System - Video 4',
                embedUrl:
                    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187786248000856064?compact=1',
            },
        ],
    },
    {
        id: 'chat',
        title: 'Audio/Video Conference & Chat',
        category: 'Full-Stack',
        description:
            'A web application project exploring meeting workflows and interactive communication features.',
        technologies: ['Next.js', 'Clerk'],
        highlights: [
            'Meeting scheduling and history',
            'Connection-status information',
            'Meeting-related interface features',
            'Interactive meeting controls',
        ],
        image: '/images/projects/video-conference.png',
        videos: [
            {
                title: 'Audio/Video Conference Demo',
                embedUrl:
                    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7193859513685311489?compact=1',
            },
        ],
    },
    {
        id: 'parking',
        title: 'Smart Parking System',
        category: 'IoT',
        description:
            'An IoT project exploring how proximity-sensor data can represent parking-space occupancy in a centralized monitoring interface.',
        technologies: [
            'Proximity Sensors',
            'MQTT',
            'HTTP',
            'IoT Platform',
        ],
        highlights: [
            'Parking-space occupancy status',
            'Availability visualization',
            'Centralized device monitoring concepts',
            'Multi-area parking scenarios',
        ],
        image: '/images/projects/smart-parking.png',
    },
    {
        id: 'lighting',
        title: 'Smart Lighting System',
        category: 'IoT',
        description:
            'An IoT project exploring ambient-light sensing and threshold-based logic for automated lighting behavior.',
        technologies: [
            'LDR / Light Sensor',
            'Arduino / ESP32',
            'MQTT',
            'HTTP',
        ],
        highlights: [
            'Ambient-light data monitoring',
            'Threshold-based control logic',
            'Configurable operating conditions',
            'Device-status monitoring concepts',
        ],
        image: '/images/projects/smi.png',
    },
    {
        id: 'smart-bag',
        title: 'IoT Smart Bag',
        category: 'IoT',
        description:
            'A connected-device concept combining location information with light-sensor input to explore bag-status monitoring.',
        technologies: [
            'Light Sensor',
            'GPS',
            'MQTT',
            'HTTP',
            'IoT Platform',
        ],
        highlights: [
            'Location and status monitoring concepts',
            'Open-state event detection',
            'Timestamped event-history concepts',
            'Connected-system status visualization',
        ],
        image: '/images/projects/iot-smart-bag.png',
    },
    {
        id: 'motion',
        title: 'Motion & Acceleration Simulation',
        category: 'Embedded',
        description:
            'A simulation-oriented project exploring acceleration-sensor data, motion states, and connected data visualization.',
        technologies: [
            'Accelerometer',
            'MQTT',
            'HTTP',
            'IoT Platform',
        ],
        highlights: [
            'Acceleration-data monitoring concepts',
            'Motion-state visualization',
            'Connected data-transmission concepts',
            'Foundations for further motion analysis',
        ],
        image: '/images/projects/motion-accelerometer.png',
    },
    {
        id: 'c-library',
        title: 'Library Management in C',
        category: 'Embedded',
        description:
            'A console-based library management application demonstrating structured C programming, file persistence, and role-based access.',
        technologies: ['C', 'File I/O', 'GCC', 'Console UI'],
        highlights: [
            'Guest, user, and admin roles',
            'Book and user CRUD operations',
            'File-based data persistence',
            'Input validation and modular program logic',
        ],
        image: '/images/projects/c-library-terminal.png',
        videos: [
            {
                title: 'C Library Management Demo',
                embedUrl:
                    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7187970862841532416?compact=1',
            },
        ],
    },
    {
        id: 'java-library',
        title: 'Library Management with Spring Boot',
        category: 'Full-Stack',
        description:
            'A Java application for managing library users and books, including borrowing-period calculations and fee-related logic.',
        technologies: [
            'Java',
            'Spring Boot',
            'Maven',
            'MySQL',
            'Bootstrap',
        ],
        highlights: [
            'User management',
            'Book management',
            'Borrowing-period calculations',
        ],
        image: '/images/projects/sbl.png',
        videos: [
            {
                title: 'Library Management System Demo',
                embedUrl:
                    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7320287393176035328?compact=1',
            },
        ],
    },
    {
        id: '3d',
        title: 'Interactive 3D Web Experience',
        category: 'Creative',
        description:
            'A web experience exploring 3D scene rendering and animation in a Next.js environment.',
        technologies: ['Next.js', 'Three.js', 'Framer Motion'],
        highlights: [
            '3D model rendering',
            'Animated visual elements',
            'Responsive presentation',
        ],
        image: '/images/projects/3d-creative-experience.png',
        videos: [
            {
                title: '3D Web Experience Demo',
                embedUrl:
                    'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7188155651024445441?compact=1',
            },
        ],
    },
];



export default function Proj() {
    const [activeCategory, setActiveCategory] = useState<Category>('All');

    const [activeVideoProject, setActiveVideoProject] =
        useState<Project | null>(null);

    const [activeVideoIndex, setActiveVideoIndex] = useState<number>(0);

    // Current video, safely handling projects without videos
    const activeVideo = activeVideoProject?.videos?.[activeVideoIndex];

    // Inline page styles
    const pageStyle: CSSProperties = {
        position: 'relative',
        width: '100%',
        minWidth: 0,
        boxSizing: 'border-box',
        padding: 'clamp(1rem, 4vw, 4rem)',
        color: '#f4f2ec',
    };

    // Featured projects
    const featuredProjects = useMemo(
        () => projects.filter((project) => project.featured),
        []
    );

    // Category filtering
    const filteredProjects = useMemo(
        () =>
            activeCategory === 'All'
                ? projects
                : projects.filter(
                    (project) => project.category === activeCategory
                ),
        [activeCategory]
    );

    // Open video popup
    const openVideo = useCallback((project: Project) => {
        if (!project.videos?.length) return;

        setActiveVideoIndex(0);
        setActiveVideoProject(project);
    }, []);

    // Close video popup
    const closeVideo = useCallback(() => {
        setActiveVideoProject(null);
        setActiveVideoIndex(0);
    }, []);

    // Keyboard handling and background scroll lock
    useEffect(() => {
        if (!activeVideoProject) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                closeVideo();
            }
        };

        const previousOverflow = document.body.style.overflow;

        window.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [activeVideoProject, closeVideo]);

    return (
        <>
            <div className="works-page" style={pageStyle}>
                {/* HERO */}
                <section className="works-hero">
                    <div className="works-hero__content">
                        <span className="works-eyebrow">
                            SELECTED WORK / SOFTWARE & CONNECTED SYSTEMS
                        </span>

                        <h1>
                            Turning technical ideas
                            <br />
                            into <span>useful solutions.</span>
                        </h1>

                        <p>
                            A portfolio of full-stack applications, backend workflows, API
                            integrations, and connected-system projects, showing how I approach
                            practical software and engineering problems.
                        </p>

                        <div className="works-hero__meta">
                            <span>Backend & API Development</span>
                            <span>Full-Stack Applications</span>
                            <span>IoT & Embedded Projects</span>
                        </div>
                    </div>

                    <div className="works-hero__visual" aria-hidden="true">
                        <div className="works-orbit works-orbit--one" />
                        <div className="works-orbit works-orbit--two" />
                        <div className="works-orbit works-orbit--three" />

                        <div className="works-core">
                            <span>BUILD</span>
                            <strong>IDEAS</strong>
                            <span>INTO SYSTEMS</span>
                        </div>

                        <span className="works-node works-node--one">WEB</span>
                        <span className="works-node works-node--two">IoT</span>
                        <span className="works-node works-node--three">API</span>
                    </div>
                </section>

                {/* FEATURED PROJECTS */}
                <section className="works-featured">
                    <div className="works-section-heading">
                        <div>
                            <span className="works-eyebrow">START HERE</span>
                            <h2>Featured projects</h2>
                        </div>

                        <p>
                            Explore selected work in application development, data workflows,
                            API integration, and connected systems.
                        </p>
                    </div>

                    <div className="works-featured__grid">
                        {featuredProjects.map((project, index) => (
                            <article className="featured-card" key={project.id}>
                                <div className="featured-card__top">
                                    <span>FEATURED / 0{index + 1}</span>
                                    <span>{project.category}</span>
                                </div>

                                <div className="featured-card__body">
                                    <h3>{project.title}</h3>
                                    <p>{project.description}</p>

                                    <div className="works-tags">
                                        {project.technologies.map((technology) => (
                                            <span key={technology}>
                                                {technology}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="featured-card__actions">
                                        <a
                                            className="works-text-link"
                                            href={`#project-${project.id}`}
                                        >
                                            Explore project{' '}
                                            <span aria-hidden="true">↗</span>
                                        </a>

                                        {(project.videos?.length ?? 0) > 0 && (
                                            <button
                                                type="button"
                                                className="project-video-trigger"
                                                onClick={() => openVideo(project)}
                                            >
                                                Watch video
                                                <span aria-hidden="true">▶</span>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* PROJECT LIBRARY */}
                <section className="works-library" id="all-projects">
                    <div className="works-section-heading">
                        <div>
                            <span className="works-eyebrow">PROJECT ARCHIVE</span>
                            <h2>Explore my work</h2>
                        </div>

                        <p>
                            Browse projects by technical discipline and area
                            of interest.
                        </p>
                    </div>

                    {/* CATEGORY FILTERS */}
                    <div
                        className="works-filters"
                        role="group"
                        aria-label="Filter projects by category"
                    >
                        {categories.map((category) => (
                            <button
                                type="button"
                                key={category}
                                className={
                                    activeCategory === category
                                        ? 'works-filter is-active'
                                        : 'works-filter'
                                }
                                aria-pressed={activeCategory === category}
                                onClick={() => setActiveCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <p className="works-results" aria-live="polite">
                        {filteredProjects.length}{' '}
                        {filteredProjects.length === 1 ? 'project' : 'projects'}
                    </p>

                    {/* PROJECT GRID */}
                    <div className="works-grid">
                        {filteredProjects.map((project) => {
                            const originalIndex = projects.findIndex(
                                (item) => item.id === project.id
                            );

                            return (
                                <article
                                    className="project-card"
                                    id={`project-${project.id}`}
                                    key={project.id}
                                >
                                    <div className="project-card__visual">
                                        {project.image ? (
                                            <img
                                                src={project.image}
                                                alt={`${project.title} project preview`}
                                                loading={
                                                    originalIndex > 2
                                                        ? 'lazy'
                                                        : 'eager'
                                                }
                                                className="project-card-image"

                                            />
                                        ) : (
                                            <div className="project-card__placeholder">
                                                {project.category}
                                            </div>
                                        )}

                                        <span className="project-card__number">
                                            {String(originalIndex + 1).padStart(2, '0')}
                                        </span>

                                        <span className="project-card__category">
                                            {project.category}
                                        </span>
                                    </div>

                                    <div className="project-card__content">
                                        <h3>{project.title}</h3>

                                        <p className="project-card__description">
                                            {project.description}
                                        </p>

                                        <div className="project-card__highlights">
                                            <h4>Key capabilities</h4>

                                            <ul>
                                                {project.highlights.map((highlight) => (
                                                    <li key={highlight}>
                                                        {highlight}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="works-tags">
                                            {project.technologies.map((technology) => (
                                                <span key={technology}>
                                                    {technology}
                                                </span>
                                            ))}
                                        </div>

                                        {(project.demo ||
                                            project.source ||
                                            (project.videos?.length ?? 0) > 0) && (
                                                <div className="project-card__links">
                                                    {project.demo && (
                                                        <a
                                                            href={project.demo}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                        >
                                                            Live demo ↗
                                                        </a>
                                                    )}

                                                    {project.source && (
                                                        <a
                                                            href={project.source}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                        >
                                                            Source code ↗
                                                        </a>
                                                    )}

                                                    {(project.videos?.length ?? 0) > 0 && (
                                                        <button
                                                            type="button"
                                                            className="project-video-trigger"
                                                            onClick={() => openVideo(project)}
                                                        >
                                                            Watch{' '}
                                                            {project.videos!.length > 1
                                                                ? `videos (${project.videos!.length})`
                                                                : 'video'}
                                                            <span aria-hidden="true">▶</span>
                                                        </button>
                                                    )}
                                                </div>
                                            )}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </section>

                {/* CONTACT CTA */}
                <section className="works-cta">
                    <span className="works-eyebrow">
                        LET'S BUILD SOMETHING USEFUL
                    </span>

                    <h2>Have a project or a technical challenge?</h2>

                    <p>
                        I am interested in backend-focused full-stack development,
                        application integration, and practical software engineering challenges.
                    </p>

                    <a href="#contact-id" className="works-cta__link">
                        Get in touch <span aria-hidden="true">↗</span>
                    </a>
                </section>
            </div>

            {/* VIDEO MODAL */}
            {activeVideoProject && activeVideo && typeof document !== 'undefined' &&
                createPortal(
                    <div
                        className="project-video-modal"
                        onMouseDown={(event) => {
                            if (event.target === event.currentTarget) {
                                closeVideo();
                            }
                        }}
                    >
                        <section
                            className="project-video-modal__dialog"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="project-video-modal-title"
                        >
                            <header className="project-video-modal__header">
                                <div>
                                    <span className="works-eyebrow">
                                        PROJECT VIDEO
                                    </span>

                                    <h2 id="project-video-modal-title">
                                        {activeVideoProject.title}
                                    </h2>

                                    <p>{activeVideo.title}</p>
                                </div>

                                <button
                                    type="button"
                                    className="project-video-modal__close"
                                    onClick={closeVideo}
                                    aria-label="Close video"
                                >
                                    <span aria-hidden="true">×</span>
                                </button>
                            </header>

                            {/* VIDEO PLAYLIST */}
                            {(activeVideoProject.videos?.length ?? 0) > 1 && (
                                <div
                                    className="project-video-modal__playlist"
                                    role="group"
                                    aria-label="Choose a project video"
                                >
                                    {activeVideoProject.videos!.map((video, index) => (
                                        <button
                                            type="button"
                                            key={video.embedUrl}
                                            className={
                                                index === activeVideoIndex
                                                    ? 'is-active'
                                                    : ''
                                            }
                                            aria-pressed={index === activeVideoIndex}
                                            onClick={() => setActiveVideoIndex(index)}
                                        >
                                            <span>
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                            {video.title}
                                        </button>
                                    ))}
                                </div>
                            )}

                            {/* LINKEDIN EMBED */}
                            <div className="project-video-modal__frame">
                                <iframe
                                    key={activeVideo.embedUrl}
                                    src={activeVideo.embedUrl}
                                    title={`${activeVideoProject.title} - ${activeVideo.title}`}
                                    loading="eager"
                                    allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                                    allowFullScreen
                                    referrerPolicy="strict-origin-when-cross-origin"
                                />
                            </div>
                        </section>
                    </div>,
                    document.body
                )}
        </>
    );
}
