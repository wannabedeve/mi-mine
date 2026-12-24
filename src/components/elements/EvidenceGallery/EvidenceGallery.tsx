
'use client';

import { useEffect, useId, useState } from 'react';
import Image from 'next/image';
import {
    X,
    ZoomIn,
    ShieldCheck,
    ChartNoAxesCombined,
    MessageSquareHeart,
    FileCheck2,
} from 'lucide-react';

import './evidence-gallery.scss';

type EvidenceItem = {
    id: string;
    title: string;
    description: string;
    image: string;
    category: string;
    alt: string;
    icon: typeof FileCheck2;
};

const evidenceItems: EvidenceItem[] = [
    {
        id: 'network-kpi',
        title: 'Individual Performance',
        description:
            'Performance records from telecommunications technical support.',
        image: '/images/evidence/network-kpi.jpg',
        category: 'NETWORK SUPPORT',
        alt: 'Redacted individual performance KPI record',
        icon: ChartNoAxesCombined,
    },
    {
        id: 'customer-satisfaction',
        title: 'Customer Satisfaction',
        description:
            'Records supporting individual customer-satisfaction results.',
        image: '/images/evidence/customer-satisfaction.jpg',
        category: 'CUSTOMER SERVICE',
        alt: 'Redacted customer-satisfaction record',
        icon: MessageSquareHeart,
    },
];

export default function EvidenceGallery() {
    const [selected, setSelected] = useState<EvidenceItem | null>(null);
    const titleId = useId();

    useEffect(() => {
        if (!selected) return;

        const previousOverflow = document.body.style.overflow;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setSelected(null);
        };

        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', onKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', onKeyDown);
        };
    }, [selected]);

    return (
        <section
            className="evidence-gallery"
            aria-labelledby={`${titleId}-heading`}
        >
            <header className="evidence-gallery__header">
                <div>
                    <span className="evidence-gallery__eyebrow">
                        <span />
                        DOCUMENTED EXPERIENCE
                    </span>

                    <h2 id={`${titleId}-heading`}>
                        Evidence & <span>Recognition.</span>
                    </h2>

                    <p>
                        Selected records supporting my professional performance
                        and customer-focused work.
                    </p>
                </div>

                <div className="evidence-gallery__badge" aria-hidden="true">
                    <ShieldCheck size={27} />
                </div>
            </header>

            <div className="evidence-gallery__grid">
                {evidenceItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <button
                            className="evidence-card"
                            key={item.id}
                            type="button"
                            onClick={() => setSelected(item)}
                            aria-label={`View evidence: ${item.title}`}
                        >
                            <div className="evidence-card__image">
                                <Image
                                    src={item.image}
                                    alt={item.alt}
                                    fill
                                    sizes="(max-width: 640px) 100vw, 50vw"
                                    className="evidence-card__photo"
                                />

                                <span className="evidence-card__zoom">
                                    <ZoomIn size={19} />
                                    <span>View evidence</span>
                                </span>
                            </div>

                            <div className="evidence-card__content">
                                <span className="evidence-card__category">
                                    <Icon size={14} />
                                    {item.category}
                                </span>

                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </div>
                        </button>
                    );
                })}
            </div>

            <p className="evidence-gallery__privacy">
                <ShieldCheck size={15} />
                Shared evidence is redacted to protect confidential information.
            </p>

            {selected && (
                <div
                    className="evidence-modal"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            setSelected(null);
                        }
                    }}
                >
                    <div
                        className="evidence-modal__panel"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby={`${titleId}-modal-title`}
                    >
                        <header className="evidence-modal__header">
                            <div>
                                <span>{selected.category}</span>
                                <h3 id={`${titleId}-modal-title`}>
                                    {selected.title}
                                </h3>
                            </div>

                            <button
                                type="button"
                                className="evidence-modal__close"
                                onClick={() => setSelected(null)}
                                aria-label="Close evidence preview"
                                autoFocus
                            >
                                <X size={21} />
                            </button>
                        </header>

                        <div className="evidence-modal__image">
                            <Image
                                src={selected.image}
                                alt={selected.alt}
                                fill
                                sizes="90vw"
                                className="evidence-modal__photo"
                            />
                        </div>

                        <p>{selected.description}</p>
                    </div>
                </div>
            )}
        </section>
    );
}
