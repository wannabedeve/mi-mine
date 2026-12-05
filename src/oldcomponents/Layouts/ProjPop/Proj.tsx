
'use client';

import { useEffect, useMemo, useState } from 'react';
import './proj.scss';

type Category = 'All' | 'Full-Stack' | 'IoT' | 'Embedded' | 'Creative';

type Project = {
    id: string;
    title: string;
    category: Exclude<Category, 'All'>;
    description: string;
    technologies: string[];
    highlights: string[];
    image?: string;
    demo?: string;
    source?: string;
    video?: string;
    featured?: boolean;
};

const categories: Category[] = [
    'All',
    'Full-Stack',
    'IoT',
    'Embedded',
    'Creative',
];

const projects: Project[] = [
    {
        id: 'proposal',
        title: 'Proposal Management System',
        category: 'Full-Stack',
        description:
            'A MERN application for creating configurable client forms, collecting submissions, and generating dynamic PDF proposals.',
        technologies: [
            'React',
            'TypeScript',
            'Node.js',
            'Express',
            'MongoDB',
            'JWT',
        ],
        highlights: [
            'Dynamic forms and drag-and-drop editing',
            'Submission management and conditional responses',
            'PDF generation and email workflows',
            'Authentication and profile management',
        ],
        featured: true,
        // Add your real screenshot and demo URL here.
        image: '/images/projects/proposal-system.webp',
    },
    {
        id: 'tracking',
        title: 'IoT Location Tracking',
        category: 'IoT',
        description:
            'An IoT monitoring concept for visualizing location data, reviewing tracking history, and triggering events based on geofencing conditions.',
        technologies: [
            'IoT',
            'MQTT',
            'HTTP',
            'Node.js',
            'Python',
            'Google Maps API',
        ],
        highlights: [
            'Location visualization on a map',
            'Geofencing and location-based conditions',
            'Timestamped tracking history',
            'Email and webhook alert workflows',
        ],
        featured: true,
        image: '/images/projects/iot-tracking.webp',
    },
    {
        id: 'ecommerce',
        title: 'E-Commerce Platform',
        category: 'Full-Stack',
        description:
            'A MERN-based shopping application with product management, user accounts, order workflows, and an administrative dashboard.',
        technologies: [
            'React',
            'Redux Toolkit',
            'Node.js',
            'Express',
            'MongoDB',
        ],
        highlights: [
            'Product catalog and search filters',
            'Cart and order management',
            'Administrative dashboard and analytics',
            'Reviews and user authentication',
        ],
        featured: true,
        image: '/images/projects/ecommerce.webp',
    },
    {
        id: 'blog',
        title: 'Blogging & Content Management',
        category: 'Full-Stack',
        description:
            'A content management application for publishing articles, organizing categories, and managing user interactions.',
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
            'Cloud-based media storage',
        ],
        image: '/images/projects/blogging.webp',
    },
    {
        id: 'chat',
        title: 'Audio/Video Conference & Chat',
        category: 'Full-Stack',
        description:
            'A meeting application featuring scheduling, recorded meetings, connection-status information, and interactive call features.',
        technologies: ['Next.js', 'Clerk'],
        highlights: [
            'Meeting scheduling and history',
            'Connection status and latency display',
            'Meeting recording management',
            'Interactive meeting reactions',
        ],
        image: '/images/projects/conference.webp',
    },
    {
        id: 'parking',
        title: 'Smart Parking System',
        category: 'IoT',
        description:
            'A connected parking concept using proximity sensors to report parking-space occupancy to a centralized monitoring dashboard.',
        technologies: ['Proximity Sensors', 'MQTT', 'HTTP', 'IoT Platform'],
        highlights: [
            'Occupied and available space monitoring',
            'Parking status visualization',
            'Centralized device monitoring',
            'Support for multiple parking areas',
        ],
        image: '/images/projects/smart-parking.webp',
    },
    {
        id: 'lighting',
        title: 'Smart Lighting System',
        category: 'IoT',
        description:
            'An automated lighting concept that uses ambient-light measurements and configurable thresholds to control lighting behavior.',
        technologies: ['LDR / Light Sensor', 'Arduino / ESP32', 'MQTT', 'HTTP'],
        highlights: [
            'Ambient-light monitoring',
            'Threshold-based lighting control',
            'Configurable operating conditions',
            'Device status monitoring',
        ],
        image: '/images/projects/smart-lighting.webp',
    },
    {
        id: 'smart-bag',
        title: 'IoT Smart Bag',
        category: 'IoT',
        description:
            'A connected-bag concept combining location data with light-sensor-based open/closed status monitoring and event history.',
        technologies: ['Light Sensor', 'GPS', 'MQTT', 'HTTP', 'IoT Platform'],
        highlights: [
            'Location and bag-status monitoring',
            'Open-state event alerts',
            'Timestamped event history',
            'Centralized status visualization',
        ],
        image: '/images/projects/smart-bag.webp',
    },
    {
        id: 'motion',
        title: 'Motion & Acceleration Simulation',
        category: 'Embedded',
        description:
            'An IoT-oriented motion simulation exploring acceleration-sensor data, motion states, and remote visualization.',
        technologies: ['Accelerometer', 'MQTT', 'HTTP', 'IoT Platform'],
        highlights: [
            'Acceleration-data monitoring',
            'Motion-state visualization',
            'Connected data transmission',
            'Foundation for further motion analysis',
        ],
        image: '/images/projects/motion-simulation.webp',
    },
    {
        id: 'c-library',
        title: 'Library Management in C',
        category: 'Embedded',
        description:
            'A console-based library application using role-based access, file persistence, and modular C programming.',
        technologies: ['C', 'File I/O', 'GCC', 'Console UI'],
        highlights: [
            'Guest, user, and admin roles',
            'Book and user CRUD operations',
            'File-based data persistence',
            'Input validation and modular logic',
        ],
        image: '/images/projects/c-library.webp',
    },
    {
        id: 'java-library',
        title: 'Library Management with Spring Boot',
        category: 'Full-Stack',
        description:
            'A Java application for managing library users and books, with borrowing-period and fee-related functionality.',
        technologies: ['Java', 'Spring Boot', 'Maven', 'MySQL', 'Bootstrap'],
        highlights: [
            'User management',
            'Book management',
            'Borrowing-period calculations',
        ],
        image: '/images/projects/java-library.webp',
    },
    {
        id: '3d',
        title: 'Interactive 3D Web Experience',
        category: 'Creative',
        description:
            'A responsive web experience exploring 3D scenes, model rendering, and animation in a Next.js environment.',
        technologies: ['Next.js', 'Three.js', 'Framer Motion'],
        highlights: [
            '3D model rendering',
            'Animated visual elements',
            'Responsive presentation',
        ],
        image: '/images/projects/3d-experience.webp',
    },
];


type ActiveVideo = {
    title: string;
    url: string;
};

type VideoSource =
    | { type: 'file'; url: string }
    | { type: 'embed'; url: string };

/**
 * Supports YouTube, Vimeo, and direct MP4/WebM/OGG video URLs.
 * Returns null for unsupported or invalid URLs.
 */
function resolveVideoSource(rawUrl: string): VideoSource | null {
    try {
        const parsed = new URL(rawUrl);
        const hostname = parsed.hostname.replace(/^www\./, '').toLowerCase();

        if (['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(hostname)) {
            const videoId =
                parsed.searchParams.get('v') ||
                parsed.pathname.match(/\/(?:embed|shorts)\/([a-zA-Z0-9_-]{11})/)?.[1];

            if (!videoId) return null;

            return {
                type: 'embed',
                url: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`,
            };
        }

        if (hostname === 'youtu.be') {
            const videoId = parsed.pathname.split('/').filter(Boolean)[0];
            if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) return null;

            return {
                type: 'embed',
                url: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`,
            };
        }

        if (hostname === 'vimeo.com' || hostname === 'player.vimeo.com') {
            const videoId = parsed.pathname.match(/\/(?:video\/)?(\d+)/)?.[1];
            if (!videoId) return null;

            return {
                type: 'embed',
                url: `https://player.vimeo.com/video/${videoId}?autoplay=1`,
            };
        }

        if (/\.(mp4|webm|ogg)$/i.test(parsed.pathname)) {
            return { type: 'file', url: parsed.toString() };
        }

        return null;
    } catch {
        return null;
    }
}

export default function Proj() {
    const [activeCategory, setActiveCategory] =
        useState<Category>('All');
    const [activeVideo, setActiveVideo] = useState<ActiveVideo | null>(null);

    useEffect(() => {
        if (!activeVideo) return;

        const previousOverflow = document.body.style.overflow;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setActiveVideo(null);
            }
        };

        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [activeVideo]);

    const openProjectVideo = (project: Project) => {
        if (!project.video) return;

        if (!resolveVideoSource(project.video)) {
            console.warn(
                `Unsupported video URL for "${project.title}". Use YouTube, Vimeo, or a direct MP4/WebM/OGG URL.`
            );
            return;
        }

        setActiveVideo({
            title: project.title,
            url: project.video,
        });
    };

    const filteredProjects = useMemo(() => {
        return projects.filter((project) => {
            const matchesCategory =
                activeCategory === 'All' ||
                project.category === activeCategory;

            return matchesCategory;
        });
    }, [activeCategory]);

    const featuredProjects = projects.filter(
        (project) => project.featured
    );

    return (
        <main className="works-page">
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
                        A collection of web applications, IoT concepts, and
                        engineering projects focused on solving practical
                        problems through software and connected technology.
                    </p>

                    <div className="works-hero__meta">
                        <span>Full-Stack Development</span>
                        <span>IoT Applications</span>
                        <span>Embedded Systems</span>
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

            <section className="works-featured">
                <div className="works-section-heading">
                    <div>
                        <span className="works-eyebrow">START HERE</span>
                        <h2>Featured projects</h2>
                    </div>

                    <p>
                        Selected projects that demonstrate application
                        development, system integration, and practical
                        engineering.
                    </p>
                </div>

                <div className="works-featured__grid">
                    {featuredProjects.map((project, index) => (
                        <article
                            className="featured-card"
                            key={project.id}
                        >
                            <div className="featured-card__top">
                                <span>
                                    FEATURED / 0{index + 1}
                                </span>
                                <span>{project.category}</span>
                            </div>

                            <div className="featured-card__body">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>

                                <div className="works-tags">
                                    {project.technologies.map((technology) => (
                                        <span key={technology}>{technology}</span>
                                    ))}
                                </div>

                                <a
                                    className="works-text-link"
                                    href={`#project-${project.id}`}
                                >
                                    Explore project <span aria-hidden="true">↗</span>
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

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

                <div className="works-grid">
                    {filteredProjects.map((project, index) => (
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
                                        loading={index > 2 ? 'lazy' : 'eager'}
                                    />
                                ) : (
                                    <div className="project-card__placeholder">
                                        {project.category}
                                    </div>
                                )}

                                {project.video && (
                                    <button
                                        type="button"
                                        className="project-card__play"
                                        onClick={() => openProjectVideo(project)}
                                        aria-label={`Watch ${project.title} video`}
                                    >
                                        <span className="project-card__play-icon" aria-hidden="true">
                                            <svg viewBox="0 0 24 24" focusable="false">
                                                <path d="M8 5.8c0-.8.9-1.3 1.6-.9l9.1 5.2a1 1 0 0 1 0 1.8l-9.1 5.2c-.7.4-1.6-.1-1.6-.9V5.8Z" />
                                            </svg>
                                        </span>
                                        <span className="project-card__play-label">Watch video</span>
                                    </button>
                                )}

                                <span className="project-card__number">
                                    {String(index + 1).padStart(2, '0')}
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
                                            <li key={highlight}>{highlight}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="works-tags">
                                    {project.technologies.map((technology) => (
                                        <span key={technology}>{technology}</span>
                                    ))}
                                </div>

                                {(project.demo || project.source) && (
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
                                    </div>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="works-cta">
                <span className="works-eyebrow">LET'S BUILD SOMETHING USEFUL</span>
                <h2>
                    Have a project or a technical challenge?
                </h2>
                <p>
                    I am interested in software development and connected
                    systems that solve real-world problems.
                </p>
                <a href="/#contact" className="works-cta__link">
                    Get in touch <span aria-hidden="true">↗</span>
                </a>
            </section>

            {activeVideo && (
                <div
                    className="video-modal"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            setActiveVideo(null);
                        }
                    }}
                >
                    <div
                        className="video-modal__dialog"
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${activeVideo.title} video`}
                    >
                        <div className="video-modal__header">
                            <div className="video-modal__heading">
                                <span className="works-eyebrow">PROJECT VIDEO</span>
                                <h2>{activeVideo.title}</h2>
                            </div>

                            <button
                                type="button"
                                className="video-modal__close"
                                onClick={() => setActiveVideo(null)}
                                aria-label="Close video"
                                autoFocus
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="m6 6 12 12M18 6 6 18" />
                                </svg>
                            </button>
                        </div>

                        <div className="video-modal__player">
                            {(() => {
                                const source = resolveVideoSource(activeVideo.url);

                                if (!source) {
                                    return (
                                        <div className="video-modal__error">
                                            This video URL is not supported. Please use YouTube, Vimeo, or a direct MP4/WebM/OGG URL.
                                        </div>
                                    );
                                }

                                return source.type === 'file' ? (
                                    <video
                                        key={source.url}
                                        src={source.url}
                                        controls
                                        autoPlay
                                        playsInline
                                        controlsList="nodownload"
                                    >
                                        Your browser does not support HTML video.
                                    </video>
                                ) : (
                                    <iframe
                                        key={source.url}
                                        src={source.url}
                                        title={`${activeVideo.title} demonstration`}
                                        allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                                        allowFullScreen
                                        referrerPolicy="strict-origin-when-cross-origin"
                                    />
                                );
                            })()}
                        </div>

                        <div className="video-modal__footer">
                            <span>Press ESC or click outside to close</span>
                            <span>VIDEO PREVIEW</span>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}