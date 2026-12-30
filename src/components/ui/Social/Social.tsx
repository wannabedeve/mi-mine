
// "use client";

// import "./social.scss";

// const socials = [
//     {
//         name: "LinkedIn",
//         className: "linkedin",
//         href: "https://www.linkedin.com/in/khaled-al-kharashi-10653b247/",
//         tip: "Connect with me professionally on LinkedIn!",
//         path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
//     },
//     {
//         name: "GitHub",
//         className: "github",
//         href: "https://github.com/KhaledAhmedA",
//         tip: "Explore my code, projects, and development work!",
//         path: "M12 .297a12 12 0 0 0-3.794 23.385c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.304-5.466-1.334-5.466-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.5 11.5 0 0 1 6.006 0c2.292-1.552 3.298-1.23 3.298-1.23.655 1.652.243 2.873.12 3.176.77.84 1.235 1.91 1.235 3.221 0 4.609-2.804 5.624-5.475 5.921.43.372.814 1.103.814 2.222v3.293c0 .319.216.694.825.576A12.002 12.002 0 0 0 12 .297",
//     },
//     {
//         name: "Email",
//         className: "email",
//         href: "https://mail.google.com/mail/?view=cm&fs=1&to=khaled.ahmed.alkharashi%40gmail.com&su=Portfolio%20Inquiry",
//         tip: "Have a project in mind? Send me an email!",
//         path: "M179.7 237.6L179.7 284.2 256.7 284.2C253.6 304.2 233.4 342.9 179.7 342.9 133.4 342.9 95.6 304.4 95.6 257 95.6 209.6 133.4 171.1 179.7 171.1 206.1 171.1 223.7 182.4 233.8 192.1L270.6 156.6C247 134.4 216.4 121 179.7 121 104.7 121 44 181.8 44 257 44 332.2 104.7 393 179.7 393 258 393 310 337.8 310 260.1 310 251.2 309 244.4 307.9 237.6L179.7 237.6 179.7 237.6ZM468 236.7L429.3 236.7 429.3 198 390.7 198 390.7 236.7 352 236.7 352 275.3 390.7 275.3 390.7 314 429.3 314 429.3 275.3 468 275.3        "
//     },
//     {
//         name: "WhatsApp",
//         className: "whatsapp",
//         href: "https://wa.me/201025440707?text=Hello%20Khaled",
//         tip: "Let's talk directly on WhatsApp!",
//         path: "M20.52 3.48A11.87 11.87 0 0 0 12.05 0C5.46 0 .1 5.36.1 11.95c0 2.1.55 4.15 1.59 5.96L0 24l6.25-1.64a11.9 11.9 0 0 0 5.79 1.48h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.48-8.41zM12.05 21.8a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.86 9.86 0 0 1-1.52-5.24c0-5.46 4.44-9.9 9.9-9.9a9.83 9.83 0 0 1 7 2.9 9.83 9.83 0 0 1 2.9 7c0 5.46-4.45 9.9-9.91 9.9zm5.43-7.42c-.3-.15-1.77-.87-2.05-.97-.28-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35z",
//     },
// ];

// export default function Social() {
//     return (
//         <>
//             <h4>Find me on my networks!</h4>
//             <div className="networks" aria-label="Social media links">
//                 <div className="netbox">
//                     {socials.map(({ name, className, href, tip, path }) => (
//                         <a
//                             key={name}
//                             className={`icon ${className}`}
//                             href={href}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             aria-label={name}
//                             data-tip={tip}
//                         >
//                             <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
//                                 <path d={path} />
//                             </svg>
//                         </a>
//                     ))}

//                 </div>

//             </div>
//         </>
//     );
// }

'use client';

import {
    Github,
    Linkedin,
    Mail,
    Phone,
    MessageCircle,
    ArrowUpRight,
    type LucideIcon,
} from 'lucide-react';

import './social.scss';

type SocialLink = {
    label: string;
    href: string;
    icon: LucideIcon;
    handle: string;
    external?: boolean;
};

type SocialLinksProps = {
    className?: string;
    showLabels?: boolean;
    compact?: boolean;
};

const socialLinks: SocialLink[] = [
    {
        label: 'LinkedIn',
        handle: 'Professional profile',
        href: 'https://www.linkedin.com/in/khaled-al-kharashi-10653b247/',
        icon: Linkedin,
        external: true,
    },
    {
        label: 'Email',
        handle: 'Get in touch',
        href: 'https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=khaled.ahmed.alkharashi@gmail.com&su=could%20tell%20name%20please&body=Please%20Feel%20Free%20to%20write%20your%20thoughts%20...',
        icon: Mail,
    },
    {
        label: 'GitHub',
        handle: 'Code & projects',
        href: 'https://github.com/KhaledAhmedA',
        icon: Github,
        external: true,
    },
    {
        label: 'WhatsApp',
        handle: 'Message me',
        href: 'https://wa.me/+201025440707?text=Hello%20Khaled',
        icon: MessageCircle,
        external: true,
    },
    {
        label: 'Phone',
        handle: 'Call me',
        href: 'tel:+201025440707',
        icon: Phone,
    },
];

export default function SocialLinks({
    className = '',
    showLabels = true,
    compact = false,
}: SocialLinksProps) {
    return (
        <nav
            className={[
                'social-links',
                compact && 'social-links--compact',
                !showLabels && 'social-links--icons-only',
                className,
            ]
                .filter(Boolean)
                .join(' ')}
            aria-label="Social and contact links"
        >
            {socialLinks.map((social, index) => {
                const Icon = social.icon;

                return (
                    <a
                        key={social.label}
                        href={social.href}
                        className="social-links__item"
                        aria-label={social.label}
                        title={social.label}
                        target='_blank'
                        rel={social.external ? 'noopener noreferrer' : undefined}
                        style={{
                            '--social-index': index,
                        } as React.CSSProperties}
                    >
                        <span className="social-links__icon">
                            <Icon size={19} strokeWidth={1.7} />
                        </span>

                        {showLabels && (
                            <span className="social-links__content">
                                <span className="social-links__label">
                                    {social.label}
                                </span>

                                <span className="social-links__handle">
                                    {social.handle}
                                </span>
                            </span>
                        )}

                        {showLabels && (
                            <ArrowUpRight
                                className="social-links__arrow"
                                size={15}
                                strokeWidth={1.6}
                                aria-hidden="true"
                            />
                        )}
                    </a>
                );
            })}
        </nav>
    );
}








