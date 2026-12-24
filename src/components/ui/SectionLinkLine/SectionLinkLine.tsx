
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import './section-link-line.scss';

type SectionLinkLineProps = {
    href: string;
    label: string;
    eyebrow?: string;
    className?: string;
};

export default function SectionLinkLine({
    href,
    label,
    eyebrow = 'KEEP EXPLORING',
    className = '',
}: SectionLinkLineProps) {
    return (
        <>
            <nav
                className={`section-link-line ${className}`.trim()}
                aria-label={label}
            >
                <span
                    className="section-link-line__rule section-link-line__rule--left"
                    aria-hidden="true"
                />

                <Link href={href} className="section-link-line__link">
                    <span className="section-link-line__content">
                        <span className="section-link-line__eyebrow">
                            {eyebrow}
                        </span>

                        <span className="section-link-line__label">
                            {label}
                        </span>
                    </span>

                    <span className="section-link-line__icon" aria-hidden="true">
                        <ArrowUpRight size={17} strokeWidth={1.7} />
                    </span>
                </Link>

                <span
                    className="section-link-line__rule section-link-line__rule--right"
                    aria-hidden="true"
                />
            </nav>
            <br />
        </>
    );
}
