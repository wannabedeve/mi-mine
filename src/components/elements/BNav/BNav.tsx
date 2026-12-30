'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    Home,
    ArrowUp,
    Download,
    FileText,
    Award,
    ChevronUp,
} from 'lucide-react';

import './bnav.scss';
import SocialLinks from '@/components/ui/Social/Social';

type DownloadItem = {
    label: string;
    href: string;
    icon: typeof Download;
    filename: string;
};

const documents: DownloadItem[] = [
    {
        label: 'Download CV',
        href: '/resumes/resume_software_engineering_iot_khaled.pdf',
        icon: FileText,
        filename: 'resume_software_engineering_iot_khaled.pdf',
    },
    {
        label: 'Cover Letter',
        href: '/resumes/letter_software_engineering_iot_khaled.pdf',
        icon: Download,
        filename: 'letter_software_engineering_iot_khaled.pdf',
    },
    {
        label: 'Certificates & Evidence',
        href: '/resumes/khaled_professional_certificates_and_evidence.pdf',
        icon: Award,
        filename: 'khaled_professional_certificates_and_evidence.pdf',
    },
];

export default function BNav() {
    const pathname = usePathname();

    const [scrollProgress, setScrollProgress] = useState(0);
    const [showDock, setShowDock] = useState(false);

    useEffect(() => {
        let ticking = false;

        const updateScroll = () => {
            if (ticking) return;

            ticking = true;

            window.requestAnimationFrame(() => {
                const scrollableHeight =
                    document.documentElement.scrollHeight -
                    window.innerHeight;

                const progress =
                    scrollableHeight > 0
                        ? (window.scrollY / scrollableHeight) * 100
                        : 0;

                setScrollProgress(Math.min(100, Math.max(0, progress)));
                setShowDock(window.scrollY > 80);

                ticking = false;
            });
        };

        updateScroll();

        window.addEventListener('scroll', updateScroll, { passive: true });
        window.addEventListener('resize', updateScroll);

        return () => {
            window.removeEventListener('scroll', updateScroll);
            window.removeEventListener('resize', updateScroll);
        };
    }, [pathname]);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <aside
            // className={`bottom-dock ${showDock ? 'bottom-dock--visible' : ''}`}
            className='bottom-dock bottom-dock--visible'
            aria-label="Quick navigation and contact"
        >
            <div className="bottom-dock__shell">
                {/* Navigation */}
                <div className="bottom-dock__group bottom-dock__navigation">
                    {pathname !== '/' && (
                        <Link
                            href="/"
                            className="bottom-dock__action bottom-dock__home"
                            aria-label="Go to homepage"
                            title="Home"
                        >
                            <Home size={19} strokeWidth={1.7} />
                        </Link>
                    )}

                    <div className="bottom-dock__downloads">
                        {documents.map((document) => {
                            const Icon = document.icon;

                            return (
                                <a
                                    key={document.label}
                                    href={document.href}
                                    download={document.filename}
                                    className="bottom-dock__action"
                                    aria-label={document.label}
                                    title={document.label}
                                >
                                    <Icon
                                        size={18}
                                        strokeWidth={1.7}
                                    />
                                </a>
                            );
                        })}
                    </div>
                </div>

                {/* Scroll progress */}
                <div
                    className="bottom-dock__progress"
                    role="progressbar"
                    aria-label="Page scroll progress"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(scrollProgress)}
                    title={`${Math.round(scrollProgress)}% page progress`}
                >
                    <svg
                        className="bottom-dock__progress-ring"
                        viewBox="0 0 44 44"
                        aria-hidden="true"
                    >
                        <circle
                            className="bottom-dock__progress-track"
                            cx="22"
                            cy="22"
                            r="19"
                        />
                        <circle
                            className="bottom-dock__progress-value"
                            cx="22"
                            cy="22"
                            r="19"
                            style={{
                                strokeDashoffset:
                                    119.38 -
                                    (119.38 * scrollProgress) / 100,
                            }}
                        />
                    </svg>

                    <span className="bottom-dock__percentage">
                        {Math.round(scrollProgress)}
                        <span>%</span>
                    </span>
                </div>

                {/* Social links */}
                <div className="bottom-dock__group bottom-dock__social">
                    <SocialLinks showLabels={false} />
                </div>

                {/* Back to top */}
                <button
                    type="button"
                    // className="bottom-dock__action bottom-dock__top"
                    className={`${showDock ? 'bottom-dock__action bottom-dock__top opacity-100' : 'opacity-0'}`}
                    onClick={scrollToTop}
                    aria-label="Back to top"
                    title="Back to top"
                >
                    <ArrowUp size={19} strokeWidth={1.8} />
                </button>
            </div>
        </aside>
    );
}
