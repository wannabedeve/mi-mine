
// 'use client';

// import {
//     Award,
//     ChartNoAxesCombined,
//     Code2,
//     Handshake,
//     UsersRound,
//     Wrench,
//     Workflow,
//     type LucideIcon,
// } from 'lucide-react';

// import './professional-impact.scss';

// type Achievement = {
//     id: string;
//     number: string;
//     title: string;
//     description: string;
//     keywords: string;
//     icon: LucideIcon;
//     featured?: boolean;
// };

// type ProfessionalImpactProps = {
//     variant?: 'default' | 'compact';
//     title?: string;
//     subtitle?: string;
//     showEyebrow?: boolean;
// };

// const achievements: Achievement[] = [
//     {
//         id: 'software-delivery',
//         number: '01',
//         title: 'Software Delivery & Validation',
//         description:
//             'Collaborated on software projects in remote and onsite environments, using sandbox environments and validation tools to test changes and support delivery.',
//         keywords: 'DEVELOP · TEST · VALIDATE',
//         icon: Code2,
//     },
//     {
//         id: 'performance-quality',
//         number: '02',
//         title: 'Performance & Service Quality',
//         description:
//             'Achieved documented individual performance and customer-satisfaction results during telecommunications support, supported by personal KPI records.',
//         keywords: 'PERFORMANCE · QUALITY',
//         icon: ChartNoAxesCombined,
//     },
//     {
//         id: 'teamwork',
//         number: '03',
//         title: 'Teamwork & Technical Support',
//         description:
//             'Supported colleagues across technician queues, helping coordinate troubleshooting and customer issue resolution in a service-focused environment.',
//         keywords: 'COORDINATE · SUPPORT',
//         icon: UsersRound,
//     },
//     {
//         id: 'customer-service',
//         number: '04',
//         title: 'Customer Service & Troubleshooting',
//         description:
//             'Served hundreds of customers through electronics troubleshooting and repair at authorized service centers and later through an independently operated repair shop.',
//         keywords: 'DIAGNOSE · RESOLVE',
//         icon: Wrench,
//     },
//     {
//         id: 'business-alignment',
//         number: '05',
//         title: 'Cross-Functional Collaboration',
//         description:
//             'Worked in a multinational professional environment with technical colleagues and business functions, including sales and marketing, to understand requirements and support software solutions.',
//         keywords: 'UNDERSTAND · ALIGN · DELIVER',
//         icon: Workflow,
//         featured: true,
//     },
// ];

// export default function ProfessionalImpact({
//     variant = 'default',
//     title = 'Professional Impact',
//     subtitle = 'The experience behind the technical skills: reliable delivery, measurable service quality, collaboration, and customer-focused problem-solving.',
//     showEyebrow = true,
// }: ProfessionalImpactProps) {
//     return (
//         <section
//             className={`professional-impact professional-impact--${variant}`}
//             aria-labelledby="professional-impact-title"
//         >
//             <div className="professional-impact__container">
//                 <header className="professional-impact__header">
//                     <div className="professional-impact__heading">
//                         {showEyebrow && (
//                             <span className="professional-impact__eyebrow">
//                                 <span className="professional-impact__eyebrow-line" />
//                                 BEYOND THE CODE
//                             </span>
//                         )}

//                         <h2
//                             className="professional-impact__title"
//                             id="professional-impact-title"
//                         >
//                             {title}
//                             <span className="professional-impact__title-dot">.</span>
//                         </h2>

//                         <p className="professional-impact__subtitle">{subtitle}</p>
//                     </div>

//                     <div
//                         className="professional-impact__header-mark"
//                         aria-hidden="true"
//                     >
//                         <Award size={30} strokeWidth={1.4} />
//                     </div>
//                 </header>

//                 <div className="professional-impact__grid">
//                     {achievements.map((achievement) => {
//                         const Icon = achievement.icon;

//                         return (
//                             <article
//                                 className={[
//                                     'impact-card',
//                                     achievement.featured ? 'impact-card--featured' : '',
//                                 ]
//                                     .filter(Boolean)
//                                     .join(' ')}
//                                 key={achievement.id}
//                             >
//                                 <div className="impact-card__top">
//                                     <span className="impact-card__number">
//                                         {achievement.number}
//                                     </span>

//                                     <span className="impact-card__icon" aria-hidden="true">
//                                         <Icon size={23} strokeWidth={1.6} />
//                                     </span>
//                                 </div>

//                                 <h3 className="impact-card__title">
//                                     {achievement.title}
//                                 </h3>

//                                 <p className="impact-card__description">
//                                     {achievement.description}
//                                 </p>

//                                 <div className="impact-card__footer">
//                                     <span className="impact-card__accent" />
//                                     <span className="impact-card__keywords">
//                                         {achievement.keywords}
//                                     </span>
//                                 </div>
//                             </article>
//                         );
//                     })}
//                 </div>
//             </div>
//         </section>
//     );
// }

'use client';

import {
    Award,
    Code2,
    Download,
    Handshake,
    Network,
    Wrench,
    type LucideIcon,
} from 'lucide-react';

import './professional-impact.scss';
import SectionLinkLine from '@/components/ui/SectionLinkLine/SectionLinkLine';

type Achievement = {
    id: string;
    number: string;
    title: string;
    description: string;
    keywords: string;
    icon: LucideIcon;
    featured?: boolean;
};

type ProfessionalImpactProps = {
    variant?: 'default' | 'compact';
    title?: string;
    subtitle?: string;
    showEyebrow?: boolean;
};

// const achievements: Achievement[] = [
//     {
//         id: 'software-delivery',
//         number: '01',
//         title: 'Software Development & Validation',
//         description:
//             'Contributed to software projects in remote and onsite team environments, using sandbox environments and validation tools to check changes and support development, testing, and delivery workflows.',
//         keywords: 'DEVELOP · CHECK · IMPROVE',
//         icon: Code2,
//     },
//     {
//         id: 'business-alignment',
//         number: '02',
//         title: 'Business & Technical Collaboration',
//         description:
//             'Collaborated with technical colleagues and business functions, including sales and marketing, in a professional multinational environment to understand requirements and support relevant software solutions.',
//         keywords: 'LISTEN · ALIGN · COLLABORATE',
//         icon: Handshake,
//         featured: true,
//     },
//     {
//         id: 'performance-quality',
//         number: '03',
//         title: 'Performance & Service Quality',
//         description:
//             'Delivered telecommunications support with individual performance and customer-satisfaction results documented in personal KPI records.',
//         keywords: 'PERFORMANCE · QUALITY',
//         icon: ChartNoAxesCombined,
//     },
//     {
//         id: 'teamwork',
//         number: '04',
//         title: 'Teamwork & Issue Resolution',
//         description:
//             'Supported colleagues across technician queues, contributing to coordinated troubleshooting and customer issue resolution in a service-focused telecommunications environment.',
//         keywords: 'SUPPORT · TROUBLESHOOT · RESOLVE',
//         icon: UsersRound,
//     },
//     {
//         id: 'customer-service',
//         number: '05',
//         title: 'Customer-Focused Troubleshooting',
//         description:
//             'Helped hundreds of customers through electronics diagnosis and repair during authorized service-center employment and later through a separately operated independent repair shop.',
//         keywords: 'DIAGNOSE · REPAIR · ASSIST',
//         icon: Wrench,
//     },
// ];
const achievements: Achievement[] = [
    {
        id: 'software-delivery',
        number: '01',
        title: 'Software Development & Delivery',
        description:
            'Contributed to business applications, backend functionality, and database-driven workflows across commercial and freelance projects.',
        keywords: 'DEVELOP · INTEGRATE · DELIVER',
        icon: Code2,
        featured: true,
    },
    {
        id: 'business-collaboration',
        number: '02',
        title: 'Business & Technical Collaboration',
        description:
            'Worked with technical teams and business functions to understand requirements, coordinate solutions, and support application needs.',
        keywords: 'COMMUNICATE · ALIGN · COLLABORATE',
        icon: Handshake,
    },
    {
        id: 'telecom-performance',
        number: '03',
        title: 'Telecom Support & Performance',
        description:
            'Handled network and connectivity issues in a KPI-driven ISP environment, supporting customer service quality and coordinated troubleshooting.',
        keywords: 'NETWORKING · SUPPORT · RESOLVE',
        icon: Network,
    },
    {
        id: 'technical-troubleshooting',
        number: '04',
        title: 'Electronics & Technical Troubleshooting',
        description:
            'Diagnosed and repaired electronic devices at component and circuit level through authorized service-center work and independent repair experience.',
        keywords: 'DIAGNOSE · TEST · REPAIR',
        icon: Wrench,
    },
];
export default function ProfessionalImpact({
    variant = 'default',
    title = 'Professional Impact',
    subtitle = 'Practical contributions across software development, business collaboration, network support, and electronics troubleshooting.',
    showEyebrow = true,
}: ProfessionalImpactProps) {
    return (
        <section
            className={`professional-impact professional-impact--${variant}`}
            aria-labelledby="professional-impact-title"
        >

            <div className="professional-impact__container">
                <div
                    className="professional-impact__header-mark"
                    aria-hidden="true"
                >
                    <Award size={30} strokeWidth={1.4} />
                </div>
                <header className="professional-impact__header">
                    <div className="professional-impact__heading">
                        {showEyebrow && (
                            <span className="professional-impact__eyebrow">
                                <span className="professional-impact__eyebrow-line" />
                                BEYOND THE CODE
                            </span>
                        )}


                        <h2
                            className="professional-impact__title"
                            id="professional-impact-title"
                        >
                            <span className='text-[#c9a96e]'>Achievements & </span>
                            {title}
                            <span className="professional-impact__title-dot">.</span>
                        </h2>

                        <p className="professional-impact__subtitle">
                            {subtitle}
                        </p>

                    </div>
                </header>

                <div className="professional-impact__grid">
                    {achievements.map((achievement) => {
                        const Icon = achievement.icon;

                        return (
                            <article
                                className={[
                                    'impact-card',
                                    achievement.featured
                                        ? 'impact-card--featured'
                                        : '',
                                ]
                                    .filter(Boolean)
                                    .join(' ')}
                                key={achievement.id}
                            >
                                <div className="impact-card__top">
                                    <span className="impact-card__number">
                                        {achievement.number}
                                    </span>

                                    <span
                                        className="impact-card__icon"
                                        aria-hidden="true"
                                    >
                                        <Icon size={23} strokeWidth={1.6} />
                                    </span>
                                </div>

                                <h3 className="impact-card__title">
                                    {achievement.title}
                                </h3>

                                <p className="impact-card__description">
                                    {achievement.description}
                                </p>

                                <div className="impact-card__footer">
                                    <span className="impact-card__accent" />
                                    <span className="impact-card__keywords">
                                        {achievement.keywords}
                                    </span>
                                </div>
                            </article>
                        );
                    })}
                </div>
                <SectionLinkLine
                    href="/resumes/Khaled_Professional_Certificates_and_Evidence.pdf"
                    label="Certificates & Evidence"
                    eyebrow="Download ( PDF )"
                    icon={Download}
                    downloads='khaled_professional_certificates_and_evidence.pdf'
                />
            </div>
        </section>
    );
}







