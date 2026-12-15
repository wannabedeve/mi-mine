
"use client";

import { useEffect, useState } from "react";
import "./bnav.scss";

const socialLinks = [
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/",
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5.2 8.5H2V22h3.2V8.5ZM3.6 2a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM22 13.9c0-4.1-2.2-6-5.1-6a4.4 4.4 0 0 0-3.9 2.1V8.5H9.8V22H13v-7.1c0-1.9.4-3.7 2.7-3.7s2.3 2.1 2.3 3.8V22h3.2l.8-8.1Z" />
            </svg>
        ),
    },
    {
        name: "GitHub",
        href: "https://github.com/",
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.6-1.3-1.6-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.4-5.5-6.1 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.7-2.8 5.8-5.5 6.1.4.3.7 1 .7 2v3.3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
        ),
    },
    {
        name: "Email",
        href: "mailto:YOUR_EMAIL@example.com",
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
                <path d="m3.5 6 8.5 7 8.5-7" />
            </svg>
        ),
    },
    {
        name: "WhatsApp",
        href: "https://wa.me/YOUR_PHONE_NUMBER",
        icon: (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.5 11.8a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.4-4.9a8.4 8.4 0 1 1 16.1-3.8Z" />
                <path d="M8.2 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4 0 .6l-.6.8c-.2.2-.2.4 0 .7.5.9 1.3 1.6 2.2 2.1.3.2.5.2.7-.1l.9-1c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.3.4.5 0 .3-.2 1.4-1 1.9-.7.5-1.5.6-2.5.2-1-.3-2.3-.9-3.7-2.2-1.1-1-1.9-2.4-2.1-3.4-.3-1 .1-2 .8-2.7Z" />
            </svg>
        ),
    },
];

export default function BNav() {
    const [scrollPercent, setScrollPercent] = useState(0);
    const [showTop, setShowTop] = useState(false);

    useEffect(() => {
        let frame = 0;

        const updateScroll = () => {
            cancelAnimationFrame(frame);

            frame = requestAnimationFrame(() => {
                const root = document.documentElement;
                const maxScroll = root.scrollHeight - window.innerHeight;

                const percentage =
                    maxScroll > 0
                        ? Math.round((window.scrollY / maxScroll) * 100)
                        : 0;

                setScrollPercent(Math.min(100, Math.max(0, percentage)));
                setShowTop(window.scrollY > 250);
            });
        };

        updateScroll();

        window.addEventListener("scroll", updateScroll, {
            passive: true,
        });
        window.addEventListener("resize", updateScroll);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", updateScroll);
            window.removeEventListener("resize", updateScroll);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
                ? "auto"
                : "smooth",
        });
    };

    return (
        <nav className="bottom-nav" aria-label="Social links and page progress">
            <div className="bottom-nav__socials">
                {socialLinks.map((link) => (
                    <a
                        key={link.name}
                        className="bottom-nav__social"
                        href={link.href}
                        aria-label={link.name}
                        title={link.name}
                        target={
                            link.name === "Email" ? undefined : "_blank"
                        }
                        rel={
                            link.name === "Email"
                                ? undefined
                                : "noopener noreferrer"
                        }
                    >
                        {link.icon}
                    </a>
                ))}
            </div>



            <div className="bottom-nav__progress">
                <a
                    className="bottom-nav__cv"
                    href="/Khaled-AlKharashi-CV.pdf"
                    download="Khaled-AlKharashi-CV.pdf"
                    aria-label="Download my CV as a PDF"
                    title="Download CV"
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 3v12m-5-5 5 5 5-5" />
                        <path d="M5 16v4h14v-4" />
                    </svg>
                    <span>CV</span>
                </a>
                {/* <div
                    className="bottom-nav__progress-track"
                    role="progressbar"
                    aria-label="Page scroll progress"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={scrollPercent}
                >
                    <span
                        className="bottom-nav__progress-fill"
                        style={{ width: `${scrollPercent}%` }}
                    />
                </div> */}

                <span className="bottom-nav__percentage" aria-live="off">
                    {scrollPercent}%
                </span>
            </div>

            <button
                type="button"
                className={`bottom-nav__top ${showTop ? "is-visible" : ""
                    }`}
                onClick={scrollToTop}
                aria-label="Scroll to top"
                title="Back to top"
                tabIndex={showTop ? 0 : -1}
                aria-hidden={!showTop}
            >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
                </svg>
            </button>
        </nav>
    );
}
