// 'use client';

// import { useEffect, useRef } from 'react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import './experience.scss'
// import { sectionsData } from '@/data/data';
// // import Header from '@/components/ui/Header/Header';
// // import HomeBanner from '@/components/Test/HomeBanner/HomeBanner';
// import PLoader from '@/components/ui/PLoader/PLoader';
// // import SectionTitle from '@/components/ui/Heading/SectionTitle';
// import HandsOnTraining from '@/components/elements/ExpTra/ExpTra';
// // import Line from '@/components/ui/Line/Line';
// // import HeadThree from '@/components/Test/Headlines/HeadThree/HeadThree';
// import VoIPTraining from '@/components/elements/ExpTraV/ExpTraV';
// import SectionHeading from '@/components/ui/SectionHead/SectionHead';
// // import { BuildMomentum } from '@/components/ui/feature/Feature';


// gsap.registerPlugin(ScrollTrigger);



// export default function ExperienceLayout() {
//     // const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
//     // const titleRefs = useRef<(HTMLDivElement | null)[]>([]);
//     const sectionRefs = useRef<(HTMLElement | null)[]>([]);
//     const titleRefs = useRef<(HTMLElement | null)[]>([]);



//     useEffect(() => {
//         const mm = gsap.matchMedia();

//         sectionRefs.current.forEach((section, i) => {
//             const title = titleRefs.current[i];
//             // const progressFill = title.querySelector<HTMLDivElement>('.progress-fill');
//             // const progressFill = title!.querySelector<HTMLDivElement>('.progress-fill');

//             const q = gsap.utils.selector(title); // Scoped selector for this title

//             const progressFill = q('.progress-fill')[0] as HTMLElement;


//             if (!progressFill) return;


//             if (!section || !title) return;
//             const cards = section.querySelectorAll('.excard');


//             sectionRefs.current.forEach((section, i) => {
//                 const title = titleRefs.current[i];
//                 if (!section || !title) return;

//                 const q = gsap.utils.selector(title); // Scoped selector for this title
//                 const progressFill = q('.progress-fill')[0] as HTMLElement;
//                 const connector = q('.connector-line')[0] as HTMLElement;

//                 if (!progressFill || !connector) return;

//                 // Calculate section-specific start/end
//                 const start = () => section.getBoundingClientRect().top + window.scrollY - 100;
//                 const end = () => section.getBoundingClientRect().top + window.scrollY + section.offsetHeight - title.offsetHeight - 50;

//                 // Animate progress fill
//                 gsap.to(progressFill, {
//                     width: '100%',
//                     ease: 'none',
//                     scrollTrigger: {
//                         trigger: section,
//                         start,
//                         end,
//                         scrub: true,
//                     },
//                 });

//                 // Animate connector
//                 gsap.fromTo(
//                     connector,
//                     { scaleY: 0, transformOrigin: 'top' },
//                     {
//                         scaleY: 1,
//                         scrollTrigger: {
//                             trigger: section,
//                             start,
//                             end,
//                             scrub: true,
//                         },
//                     }
//                 );

//                 // Heading color
//                 gsap.to(title, {
//                     color: '#fff',
//                     scrollTrigger: {
//                         trigger: section,
//                         start,
//                         end,
//                         scrub: true,

//                     },
//                 });
//             });




//             cards.forEach((card, index) => {
//                 gsap.fromTo(
//                     card,
//                     { opacity: 0.5, scale: 0.9 },
//                     {
//                         opacity: 1,
//                         scale: 1,
//                         y: 0,
//                         duration: 1.2,
//                         ease: "power2.out",
//                         scrollTrigger: {
//                             trigger: card,
//                             start: "top 50%",
//                             toggleActions: "play none none reverse"
//                         }
//                     }
//                 );
//             });



//             ScrollTrigger.create({
//                 trigger: section,
//                 start: 'top center',
//                 end: 'bottom center',
//                 onEnter: () => activateTitle(title),
//                 onEnterBack: () => activateTitle(title),
//                 onLeave: () => deactivateTitle(title),
//                 onLeaveBack: () => deactivateTitle(title),
//             });

//             // const start = () => section.getBoundingClientRect().top + window.scrollY - 100;
//             // const end = () => section.getBoundingClientRect().top + window.scrollY + section.offsetHeight - title.offsetHeight - 50;


//             const connector = title.querySelector('.connector-line') as HTMLElement;


//             gsap.to(connector, {
//                 scaleY: 1,
//                 transformOrigin: 'top',
//                 scrollTrigger: {
//                     trigger: section,
//                     start: 'top top+=140',
//                     end: () => section.scrollHeight - title.offsetHeight - 260,
//                     scrub: true,
//                 },
//             });



//             // Desktop: fully stick the title






//             mm.add('(min-width: 769px)', () => {
//                 ScrollTrigger.create({
//                     trigger: section,
//                     start: 'top top+=130',
//                     end: () => `+=${section.scrollHeight - 50}`,
//                     pin: title,
//                     pinSpacing: false,
//                     anticipatePin: 1,
//                 });
//             });

//             // Mobile: fully stick the title at top
//             mm.add('(max-width: 768px)', () => {
//                 ScrollTrigger.create({
//                     trigger: section,
//                     start: 'top top',
//                     end: () => `+=${section.scrollHeight - 70}`,
//                     pin: title,
//                     // pinSpacing: true,

//                     pinSpacing: false,
//                     anticipatePin: 1,
//                 });
//             });
//         });


//         function activateTitle(el: HTMLElement) {
//             gsap.to(el, {
//                 background: 'linear-gradient(135deg, #0b0f19, #d4c5a399)',
//                 color: '#fff',
//                 duration: 0.9,
//                 ease: 'power2.out',
//             });
//         }

//         function deactivateTitle(el: HTMLElement) {
//             gsap.to(el, {
//                 background: 'linear-gradient(135deg, #1f1f1b, #2a2a25)',
//                 color: '#fff',
//                 duration: 1.2,
//                 ease: 'power2.out',
//             });
//         }

//         return () => {
//             mm.revert();
//             ScrollTrigger.getAll().forEach((t) => t.kill());
//         };
//     }, []);

//     return (
//         <>
//             <div className='my-52 ml-7'>

//                 <SectionHeading
//                     number="01"
//                     eyebrow="Experience Page"
//                     title=" Professional "
//                     highlight="Experience."
//                     description="My experience combines full-stack web development, telecommunications network support, and electronics troubleshooting. Together with separate IoT training and project work, these roles provide a foundation for software engineering and connected-system integration."
//                     align="left"
//                 />

//             </div>





//             <main className='exmain'>


//                 {sectionsData.map((section, i) => (
//                     <section
//                         key={i}
//                         // ref={(el) => (sectionRefs.current[i] = el)}
//                         ref={(el) => (sectionRefs.current[i] = el) as any}
//                         className="x-section-container"
//                     >
//                         <div
//                             className="x-section-heading"
//                             // ref={(el) => (titleRefs.current[i] = el)}
//                             ref={(el) => (titleRefs.current[i] = el) as any}

//                         >
//                             <h2 className='text-3xl'>
//                                 {section.title}
//                             </h2>
//                             {/* <span>{i + 1}</span> */}
//                             <p></p>
//                             <h3>{section.subTitle}</h3>
//                             <span className="connector-line" />
//                             <div className="progress-bar">
//                                 <div className="progress-fill" />
//                             </div>

//                         </div>
//                         {section.content?.map((cont, index) => (
//                             <div
//                                 key={index}
//                                 className="excard"
//                             >

//                                 <p>
//                                     {cont}
//                                 </p>
//                                 {/* 
//                                 <p className="text-source">
//                                     Text generated from{' '}
//                                     <a href={section.source} target="_blank" rel="noopener noreferrer">
//                                         source
//                                     </a>
//                                     .
//                                 </p> */}
//                             </div>
//                         ))}

//                     </section>
//                 ))}
//                 <p>
//                 </p>
//             </main>





//             <div className='my-52 ml-7'>

//                 <SectionHeading
//                     number="01"
//                     eyebrow="SELECTED WORK"
//                     title=" Explore applications and technical "
//                     highlight="projects."
//                     description="demonstrating my work across software development and connected systems."
//                     align="left"
//                 />

//             </div>

//             {/* heading exp */}
//             <div className=''>



//                 <br />
//                 <div className="mt-10 md:mt-16 p-4 sm:p-6 md:p-7 md:ml-28
//                 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
//                 gap-5 sm:gap-6
//                 text-lg sm:text-xl md:text-2xl
//                 font-bold italic">

//                     <p className="flex items-center gap-4">
//                         &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
//                         <PLoader />
//                         <span>Hands-On Labs.</span>
//                     </p>

//                     <p className="flex items-center gap-4">
//                         &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
//                         <PLoader />
//                         <span>Real-world projects.</span>
//                     </p>

//                     <p className="flex items-center gap-4">
//                         &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
//                         <PLoader />
//                         <span>Collaborative work teams.</span>
//                     </p>

//                 </div>
//                 <br /><br /><br />
//                 {/* <Line /> */}
//                 {/* <BuildMomentum /> */}
//                 <br /><br /><br />


//                 <HandsOnTraining />
//                 <br /><br /><br />
//                 {/* <Line /> */}
//                 <br /><br /><br />
//                 <VoIPTraining />
//                 {/* content exp */}

//             </div>

//         </>


//         // <section className="exmain">
//         //     {sectionsData.map((section, i) => (

//         //         <div
//         //             key={i}
//         //             className="excontainer"
//         //             ref={(el) => (sectionRefs.current[i] = el) as any}

//         //         >
//         //             <aside className="exsidebar"
//         //                 // ref={sidebarRef}
//         //                 ref={(el) => (titleRefs.current[i] = el) as any}

//         //             >
//         //                 <h2>{section.title}</h2>
//         //                 <p>
//         //                     {section.source}
//         //                 </p>
//         //             </aside>

//         //             <div className="right-list">
//         //                 {section.content.map((cont, ie) => (

//         //                     <div
//         //                         key={ie}
//         //                         className="service-card">
//         //                         {cont}
//         //                     </div>
//         //                 ))}

//         //                 {/* <div className="service-card">
//         //                     <strong>WooCommerce</strong>
//         //                     <p>Lorem ipsum dolor sit amet...</p>
//         //                 </div>

//         //                 <div className="service-card">
//         //                     <strong>PHP and Laravel</strong>
//         //                     <p>Lorem ipsum dolor sit amet...</p>
//         //                 </div>

//         //                 <div className="service-card">
//         //                     <strong>Custom Projects</strong>
//         //                     <p>Lorem ipsum dolor sit amet...</p>
//         //                 </div> */}
//         //             </div>
//         //         </div>
//         //     ))}
//         // </section>
//     );
// }

'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './experience.scss';
import { sectionsData } from '@/data/data';
import PLoader from '@/components/ui/PLoader/PLoader';
import HandsOnTraining from '@/components/elements/ExpTra/ExpTra';
// import VoIPTraining from '@/components/elements/ExpTraV/ExpTraV';
import SectionHeading from '@/components/ui/SectionHead/SectionHead';
import Line from '@/components/ui/Line/Line';
import { GraduationCap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceLayout() {
    const sectionRefs = useRef<(HTMLElement | null)[]>([]);
    const titleRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const mm = gsap.matchMedia();

        const activateTitle = (element: HTMLElement) => {
            gsap.to(element, {
                background:
                    'linear-gradient(135deg, #1c2635cc 0%, #28251ecc 100%)',
                borderColor: 'rgba(212, 175, 105, 0.6)',
                color: '#ffffff',
                duration: 0.5,
                ease: 'power2.out',
                overwrite: 'auto',
            });
        };

        const deactivateTitle = (element: HTMLElement) => {
            gsap.to(element, {
                background:
                    'linear-gradient(135deg, #151d29 0%, #10151e 100%)',
                borderColor: 'rgba(212, 175, 105, 0.22)',
                color: '#ffffff',
                duration: 0.6,
                ease: 'power2.out',
                overwrite: 'auto',
            });
        };

        const cleanup = gsap.context(() => {
            sectionRefs.current.forEach((section, index) => {
                const title = titleRefs.current[index];

                if (!section || !title) return;

                const progressFill =
                    title.querySelector<HTMLElement>('.progress-fill');
                const connector =
                    title.querySelector<HTMLElement>('.connector-line');

                if (!progressFill || !connector) return;

                const start = () =>
                    section.getBoundingClientRect().top +
                    window.scrollY -
                    100;

                const end = () =>
                    Math.max(
                        start() + 1,
                        section.getBoundingClientRect().top +
                        window.scrollY +
                        section.offsetHeight -
                        title.offsetHeight -
                        50
                    );

                // Scroll-linked progress bar.
                gsap.to(progressFill, {
                    width: '100%',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: section,
                        start,
                        end,
                        scrub: true,
                        invalidateOnRefresh: true,
                    },
                });

                // Scroll-linked vertical connector.
                gsap.fromTo(
                    connector,
                    { scaleY: 0 },
                    {
                        scaleY: 1,
                        transformOrigin: 'top',
                        ease: 'none',
                        scrollTrigger: {
                            trigger: section,
                            start,
                            end,
                            scrub: true,
                            invalidateOnRefresh: true,
                        },
                    }
                );

                // Preserve the heading's active/inactive behavior.
                ScrollTrigger.create({
                    trigger: section,
                    start: 'top center',
                    end: 'bottom center',
                    onEnter: () => activateTitle(title),
                    onEnterBack: () => activateTitle(title),
                    onLeave: () => deactivateTitle(title),
                    onLeaveBack: () => deactivateTitle(title),
                });

                // Preserve card reveal and reverse-on-scroll behavior.
                const cards = section.querySelectorAll<HTMLElement>('.excard');

                cards.forEach((card) => {
                    gsap.fromTo(
                        card,
                        {
                            opacity: 0.5,
                            scale: 0.9,
                            y: 20,
                        },
                        {
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            duration: 1.2,
                            ease: 'power2.out',
                            scrollTrigger: {
                                trigger: card,
                                start: 'top 50%',
                                toggleActions: 'play none none reverse',
                            },
                        }
                    );
                });

                // Preserve responsive pinned headings.
                mm.add('(min-width: 769px)', () => {
                    ScrollTrigger.create({
                        trigger: section,
                        start: 'top top+=270',
                        end: () => `+=${Math.max(100, section.scrollHeight - 100)}`,
                        pin: title,
                        pinSpacing: false,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                    });
                });

                mm.add('(max-width: 768px)', () => {
                    ScrollTrigger.create({
                        trigger: section,
                        start: 'top top',
                        end: () => `+=${Math.max(100, section.scrollHeight - 170)}`,
                        pin: title,
                        pinSpacing: false,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                    });
                });
            });

            // Recalculate trigger positions after initial layout.
            requestAnimationFrame(() => ScrollTrigger.refresh());
        });

        return () => {
            mm.revert();
            cleanup.revert();
        };
    }, []);

    return (
        <>
            <div className="mt-24">
                <header className="experience-intro">
                    <SectionHeading
                        number="01"
                        eyebrow="EXPERIENCE PAGE"
                        title="Professional"
                        highlight="Experience."
                        description="My experience combines full-stack web development, telecommunications network support, and electronics troubleshooting. Together with separate IoT training and project work, these roles provide a foundation for software engineering and connected-system integration."
                        align="left"
                    />
                </header>

                <main className="exmain">
                    {sectionsData.map((section, index) => (
                        <section
                            key={index}
                            ref={(element) => {
                                sectionRefs.current[index] = element;
                            }}
                            className="x-section-container"
                        >
                            <div
                                ref={(element) => {
                                    titleRefs.current[index] = element;
                                }}
                                className="x-section-heading"
                            >
                                <span className="x-section-heading__eyebrow">
                                    ROLE / {String(index + 1).padStart(2, '0')}
                                </span>

                                <h2>{section.title}</h2>

                                {section.subTitle && <h3>{section.subTitle}</h3>}

                                <span className="connector-line" aria-hidden="true" />

                                <div className="progress-bar" aria-hidden="true">
                                    <div className="progress-fill" />
                                </div>
                            </div>

                            <div className="x-section-content">
                                <div>
                                    <span
                                        aria-hidden="true"
                                        className="mt-1.5 inline-block h-[1.2rem] w-[1.2rem] shrink-0 bg-[#009E60] dark:bg-white [clip-path:polygon(0%_10%,100%_70%,40%_100%,50%_70%)]"
                                    />
                                    &nbsp;&nbsp;&nbsp;
                                    {section.descr}
                                </div>
                                {section.content?.map((content, contentIndex) => (

                                    <article
                                        key={contentIndex}
                                        className="excard"
                                    >
                                        <span className="excard__marker" aria-hidden="true" />
                                        <p>{content}</p>
                                    </article>
                                ))}
                                <br />
                            </div>
                        </section>
                    ))}
                </main>
                <br /><br /><br /><br />
                <br /><br /><br /><br />
                <Line />
                <br /><br /><br /><br />

                <section className="experience-training">
                    <div className="experience-training__heading">
                        <div className='ml-10'>
                            <GraduationCap size={70} />
                            <br />
                        </div>
                        <SectionHeading
                            number=""
                            eyebrow="Scholarships"
                            title="Hands-On Training"
                            highlight="Experience."
                            description="Internet Of Thinsgs Applications Development & VoiP Implementations."
                            align="left"
                        />
                    </div>

                    <div className="experience-pillars">
                        <div className="experience-pillar text-white">
                            {/* <span className="experience-pillar__number">01</span> */}
                            <PLoader />
                            <span className='ml-10'>Hands-On Labs</span>
                        </div>

                        <div className="experience-pillar">
                            {/* <span className="experience-pillar__number">02</span> */}
                            <PLoader />
                            <span className='ml-10'>Real-World Projects</span>
                        </div>

                        <div className="experience-pillar">
                            {/* <span className="experience-pillar__number">03</span> */}
                            <PLoader />
                            <span className='ml-10'>Collaborative Work Teams</span>
                        </div>
                    </div>

                    <div className="experience-training__content">
                        <HandsOnTraining />
                        {/* <Line />
                        <VoIPTraining /> */}
                    </div>
                </section>
            </div>
        </>
    );
}
