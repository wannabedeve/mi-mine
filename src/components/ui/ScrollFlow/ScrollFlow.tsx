// 'use client';

// import { useEffect } from 'react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import './scroll-flow.css';

// gsap.registerPlugin(ScrollTrigger);

// export default function ScrollFlow() {


//     useEffect(() => {

//         /* ---------------- GSAP ---------------- */
//         const lines = gsap.utils.toArray<HTMLElement>('.text-drop__line');
//         const images = gsap.utils.toArray<HTMLElement>('.text-drop__img-box');
//         const prlxElements = gsap.utils.toArray<HTMLElement>('.has-prlx');

//         lines.forEach((line, index) => {
//             // Text drop animation
//             gsap.fromTo(
//                 line,
//                 { rotateX: -120 },
//                 {
//                     rotateX: 0,
//                     duration: 1.2,
//                     ease: 'power2.out',
//                     scrollTrigger: {
//                         trigger: line,
//                         start: 'bottom bottom',
//                         end: 'bottom top',
//                         scrub: true,
//                     },
//                 }
//             );

//             // Image reveal
//             if (images[index]) {
//                 const opacity =
//                     Number(images[index].dataset.opacity) || 1;

//                 const startOffset =
//                     window.innerWidth < 1024 ? '-=200' : '-=500';

//                 gsap.to(images[index], {
//                     opacity,
//                     duration: 0.5,
//                     ease: 'power2.out',
//                     scrollTrigger: {
//                         trigger: line,
//                         start: `bottom bottom${startOffset}`,
//                         end: 'bottom top',
//                         scrub: true,
//                     },
//                 });
//             }
//         });

//         // Parallax effect
//         prlxElements.forEach((el) => {
//             const speed = Number(el.dataset.speed) || 0.5;

//             gsap.to(el, {
//                 y: () => -(1 - speed) * 150,
//                 ease: 'none',
//                 scrollTrigger: {
//                     trigger: el,
//                     start: 'top bottom',
//                     end: 'bottom top',
//                     scrub: 0.5,
//                 },
//             });
//         });

//         const handleResize = () => ScrollTrigger.refresh();
//         window.addEventListener('resize', handleResize);

//         return () => {
//             window.removeEventListener('resize', handleResize);
//             ScrollTrigger.getAll().forEach((t) => t.kill());
//         };
//     }, []);

//     return (
//         <>



//             {/* Text Drop */}
//             <section className="text-drop">
//                 {[
//                     { src: 'img1.png', opacity: 1, w: 608, h: 576 },
//                     { src: 'img2.png', opacity: 0.75, w: 608, h: 804 },
//                     { src: 'img3.png', opacity: 1, w: 658, h: 576 },
//                     { src: 'img4.png', opacity: 0.75, w: 608, h: 576 },
//                 ].map((img, i) => (
//                     <div
//                         key={i}
//                         className="text-drop__img-box has-prlx"
//                         data-speed="0.0001"
//                         data-opacity={img.opacity}
//                     >
//                         <img
//                             className="text-drop__img"
//                             src={`https://bato-web-agency.github.io/bato-shared/img/text-drop/${img.src}`}
//                             alt={`Image ${i + 1}`}
//                             loading="lazy"
//                             width={img.w}
//                             height={img.h}
//                         />
//                     </div>
//                 ))}

//                 {[
//                     'Art is not only',
//                     'a form of',
//                     'expression -',
//                     'it is a way of',
//                     'discovering',
//                     'oneself',
//                 ].map((line, i) => (
//                     <div key={i} className="text-drop__line">
//                         {line}
//                     </div>
//                 ))}
//             </section>
//         </>
//     );
// }




// "use client";

// import { useEffect } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import "./scroll-flow.css";

// gsap.registerPlugin(ScrollTrigger);

// const experiences = [
//     {
//         id: "01",
//         years: "+4 YEARS",
//         role: "Full Stack Developer",
//         period: "2022 - 2026",
//     },
//     {
//         id: "02",
//         years: "+2 YEARS",
//         role: "NETWORK & VoiP SUPPORT",
//         period: "2020 - 2022",
//     },
//     {
//         id: "03",
//         years: "+4 YEARS",
//         role: "Electronics Technician",
//         period: "2016 - 2020",
//     },
// ];

// export default function ScrollFlow() {
//     useEffect(() => {
//         const lines = gsap.utils.toArray<HTMLElement>(".text-drop__line");
//         const images = gsap.utils.toArray<HTMLElement>(".text-drop__img-box");
//         const prlxElements = gsap.utils.toArray<HTMLElement>(".has-prlx");

//         lines.forEach((line, index) => {
//             // Original text-drop animation
//             gsap.fromTo(
//                 line,
//                 { rotateX: -120 },
//                 {
//                     rotateX: 0,
//                     duration: 1.2,
//                     ease: "power2.out",
//                     scrollTrigger: {
//                         trigger: line,
//                         start: "bottom bottom",
//                         end: "bottom top",
//                         scrub: true,
//                     },
//                 }
//             );

//             // Original image reveal
//             if (images[index]) {
//                 const opacity = Number(images[index].dataset.opacity) || 1;
//                 const startOffset =
//                     window.innerWidth < 1024 ? "-=200" : "-=500";

//                 gsap.to(images[index], {
//                     opacity,
//                     duration: 0.5,
//                     ease: "power2.out",
//                     scrollTrigger: {
//                         trigger: line,
//                         start: `bottom bottom${startOffset}`,
//                         end: "bottom top",
//                         scrub: true,
//                     },
//                 });
//             }
//         });

//         // Original parallax effect
//         prlxElements.forEach((el) => {
//             const speed = Number(el.dataset.speed) || 0.5;

//             gsap.to(el, {
//                 y: () => -(1 - speed) * 150,
//                 ease: "none",
//                 scrollTrigger: {
//                     trigger: el,
//                     start: "top bottom",
//                     end: "bottom top",
//                     scrub: 0.5,
//                 },
//             });
//         });

//         const handleResize = () => ScrollTrigger.refresh();

//         window.addEventListener("resize", handleResize);

//         return () => {
//             window.removeEventListener("resize", handleResize);
//             ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
//         };
//     }, []);

//     return (
//         <section className="text-drop mt-44" aria-label="Professional experience">
//             {/* Original images */}
//             {[
//                 { src: "img1.png", opacity: 1, w: 608, h: 576 },
//                 { src: "img2.png", opacity: 0.75, w: 608, h: 804 },
//                 { src: "img3.png", opacity: 1, w: 658, h: 576 },
//                 { src: "img4.png", opacity: 0.75, w: 608, h: 576 },
//             ].map((img, i) => (
//                 <div
//                     key={i}
//                     className="text-drop__img-box has-prlx"
//                     data-speed="0.0001"
//                     data-opacity={img.opacity}
//                 >
//                     <img
//                         className="text-drop__img"
//                         src={`https://bato-web-agency.github.io/bato-shared/img/text-drop/${img.src}`}
//                         alt=""
//                         loading="lazy"
//                         width={img.w}
//                         height={img.h}
//                     />
//                 </div>
//             ))}

//             {/* Animated experience text */}
//             <div className="text-drop__content">
//                 {experiences.map((experience) => (
//                     <div className="text-drop__group" key={experience.id}>
//                         {/* Duration line */}
//                         <div className="text-drop__line text-drop__line--duration">
//                             <span className="text-drop__number">
//                                 {experience.years}
//                             </span>

//                             <span className="text-drop__period">
//                                 {experience.period}
//                             </span>
//                         </div>

//                         {/* Job title line */}
//                         <div className="text-drop__line text-drop__line--role">
//                             <span className="text-drop__role">
//                                 {experience.role}
//                             </span>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     );
// }

// "use client";

// import { useEffect } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import "./scroll-flow.css";
// import SectionHeading from "../SectionHead/SectionHead";

// gsap.registerPlugin(ScrollTrigger);

// const experiences = [
//     {
//         id: "01",
//         years: "2+ YEARS",
//         role: "Full Stack Web Developer",
//         period: "Jan 2024 – Mar 2026 · Dubai, UAE",
//     },
//     {
//         id: "02",
//         years: "2+ YEARS",
//         role: "Network Support Engineer",
//         period: "Sep 2021 – Nov 2023 · Xceed / WE ISP",
//     },
//     {
//         id: "03",
//         years: "4 YEARS",
//         role: "Electronics Technician",
//         period: "2016 – 2020 · Al-Araby Group",
//     },
// ];

// export default function ScrollFlow() {
//     useEffect(() => {
//         const lines = gsap.utils.toArray<HTMLElement>(".text-drop__line");
//         const images = gsap.utils.toArray<HTMLElement>(".text-drop__img-box");
//         const prlxElements = gsap.utils.toArray<HTMLElement>(".has-prlx");

//         lines.forEach((line, index) => {
//             // Original text-drop animation
//             gsap.fromTo(
//                 line,
//                 { rotateX: -120 },
//                 {
//                     rotateX: 0,
//                     duration: 1.2,
//                     ease: "power2.out",
//                     scrollTrigger: {
//                         trigger: line,
//                         start: "bottom bottom",
//                         end: "bottom top",
//                         scrub: true,
//                     },
//                 }
//             );

//             // Original image reveal
//             if (images[index]) {
//                 const opacity = Number(images[index].dataset.opacity) || 1;
//                 const startOffset =
//                     window.innerWidth < 1024 ? "-=200" : "-=500";

//                 gsap.to(images[index], {
//                     opacity,
//                     duration: 0.5,
//                     ease: "power2.out",
//                     scrollTrigger: {
//                         trigger: line,
//                         start: `bottom bottom${startOffset}`,
//                         end: "bottom top",
//                         scrub: true,
//                     },
//                 });
//             }
//         });

//         // Original parallax effect
//         prlxElements.forEach((el) => {
//             const speed = Number(el.dataset.speed) || 0.5;

//             gsap.to(el, {
//                 y: () => -(1 - speed) * 150,
//                 ease: "none",
//                 scrollTrigger: {
//                     trigger: el,
//                     start: "top bottom",
//                     end: "bottom top",
//                     scrub: 0.5,
//                 },
//             });
//         });

//         const handleResize = () => ScrollTrigger.refresh();

//         window.addEventListener("resize", handleResize);

//         return () => {
//             window.removeEventListener("resize", handleResize);
//             ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
//         };
//     }, []);

//     return (
//         <>
//             <SectionHeading
//                 number="02"
//                 eyebrow="Technical Expertise"
//                 title="TOTAL"
//                 highlight="EXPERIENCE."
//                 description="Software Development · IoT Systems · Networking."
//                 align="center"
//             />
//             <section className="text-drop mt-44" aria-label="Professional experience">
//                 {/* Original images */}
//                 {[
//                     { src: "img1.png", opacity: 1, w: 608, h: 576 },
//                     { src: "img2.png", opacity: 0.75, w: 608, h: 804 },
//                     { src: "img3.png", opacity: 1, w: 658, h: 576 },
//                     { src: "img4.png", opacity: 0.75, w: 608, h: 576 },
//                 ].map((img, i) => (
//                     <div
//                         key={i}
//                         className="text-drop__img-box has-prlx"
//                         data-speed="0.0001"
//                         data-opacity={img.opacity}
//                     >
//                         <img
//                             className="text-drop__img"
//                             src={`https://bato-web-agency.github.io/bato-shared/img/text-drop/${img.src}`}
//                             alt=""
//                             loading="lazy"
//                             width={img.w}
//                             height={img.h}
//                         />
//                     </div>
//                 ))}

//                 {/* Animated experience text */}
//                 <div className="text-drop__content">
//                     {experiences.map((experience) => (
//                         <div className="text-drop__group" key={experience.id}>
//                             {/* Duration line */}
//                             <div className="text-drop__line text-drop__line--duration">
//                                 <span className="text-drop__number">
//                                     {experience.years}
//                                 </span>

//                                 <span className="text-drop__period">
//                                     {experience.period}
//                                 </span>
//                             </div>

//                             {/* Job title line */}
//                             <div className="text-drop__line text-drop__line--role">
//                                 <span className="text-drop__role">
//                                     {experience.role}
//                                 </span>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </section>
//         </>
//     );
// }



// "use client";

// import { useEffect } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import "./scroll-flow.css";
// import SectionHeading from "../SectionHead/SectionHead";
// import Line from "../Line/Line";
// import SectionLinkLine from "../SectionLinkLine/SectionLinkLine";

// gsap.registerPlugin(ScrollTrigger);

// const experiences = [
//     {
//         id: "01",
//         years: "+2 years",
//         role: "Full-Stack Web Developer",
//         period: "Jan 2024 - Mar 2026 · Full-Time",
//         later: "United Arab Emirates (UAE) · TAX Consultancy",


//     },
//     {
//         id: "02",
//         years: "FREELANCE",
//         role: "Freelance Web Development",
//         period: "Client websites & applications · Next.js · CMS",
//         later: "Digital Marketing Agency · Indvidual Customers",


//     },
//     {
//         id: "03",
//         years: "+2 years",
//         role: "Network Support Engineer",
//         period: "Sep 2021 - Nov 2023",
//         later: "Egypt Telecom · Xceed / WE ISP",


//     },
//     {
//         id: "04",
//         years: "+4 years",
//         role: "Electronics Technician",
//         period: "Sep 2016 - Nov 2020",
//         later: "Al-Araby Group · Authorized Service Centers",


//     },
//     {
//         id: "05",
//         years: "On-Going",
//         role: "Freelance Web Development",
//         period: "Client websites · UI/UX · SEO",
//         later: "Self-Employed · Indvidual Customers",


//     },
// ];

// export default function ScrollFlow() {
//     useEffect(() => {
//         const lines = gsap.utils.toArray<HTMLElement>(".text-drop__line");
//         const images = gsap.utils.toArray<HTMLElement>(".text-drop__img-box");
//         const prlxElements = gsap.utils.toArray<HTMLElement>(".has-prlx");

//         lines.forEach((line, index) => {
//             gsap.fromTo(
//                 line,
//                 { rotateX: -120 },
//                 {
//                     rotateX: 0,
//                     duration: 1.2,
//                     ease: "power2.out",
//                     scrollTrigger: {
//                         trigger: line,
//                         start: "bottom bottom",
//                         end: "bottom top",
//                         scrub: true,
//                     },
//                 }
//             );

//             if (images[index]) {
//                 const opacity = Number(images[index].dataset.opacity) || 1;
//                 const startOffset =
//                     window.innerWidth < 1024 ? "-=200" : "-=500";

//                 gsap.to(images[index], {
//                     opacity,
//                     duration: 0.5,
//                     ease: "power2.out",
//                     scrollTrigger: {
//                         trigger: line,
//                         start: `bottom bottom${startOffset}`,
//                         end: "bottom top",
//                         scrub: true,
//                     },
//                 });
//             }
//         });

//         prlxElements.forEach((el) => {
//             const speed = Number(el.dataset.speed) || 0.5;

//             gsap.to(el, {
//                 y: () => -(1 - speed) * 150,
//                 ease: "none",
//                 scrollTrigger: {
//                     trigger: el,
//                     start: "top bottom",
//                     end: "bottom top",
//                     scrub: 0.5,
//                 },
//             });
//         });

//         const handleResize = () => ScrollTrigger.refresh();

//         window.addEventListener("resize", handleResize);

//         return () => {
//             window.removeEventListener("resize", handleResize);
//             ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
//         };
//     }, []);

//     return (
//         <>
//             <SectionHeading
//                 number="02"
//                 eyebrow="Career Experience"
//                 title="SOFTWARE"
//                 highlight="& TECHNICAL EXPERIENCE."
//                 description="Commercial Software Development · Freelance Projects · Network Support · Electronics"
//                 align="center"
//             />

//             <section
//                 className="text-drop mt-44"
//                 aria-label="Career and technical experience"
//             >
//                 {[
//                     { src: "img1.png", opacity: 1, w: 608, h: 576 },
//                     { src: "img2.png", opacity: 0.75, w: 608, h: 804 },
//                     { src: "img3.png", opacity: 1, w: 658, h: 576 },
//                     { src: "img4.png", opacity: 0.75, w: 608, h: 576 },
//                 ].map((img, i) => (
//                     <div
//                         key={i}
//                         className="text-drop__img-box has-prlx"
//                         data-speed="0.0001"
//                         data-opacity={img.opacity}
//                     >
//                         <img
//                             className="text-drop__img"
//                             src={`https://bato-web-agency.github.io/bato-shared/img/text-drop/${img.src}`}
//                             alt=""
//                             loading="lazy"
//                             width={img.w}
//                             height={img.h}
//                         />
//                     </div>
//                 ))}

//                 <div className="text-drop__content">
//                     {experiences.map((experience) => (
//                         <div
//                             className="text-drop__group"
//                             key={experience.id}
//                         >
//                             <div className="text-drop__line text-drop__line--duration">
//                                 <span className="text-drop__number">
//                                     {experience.years}
//                                 </span>

//                                 <span className="text-drop__period">
//                                     {experience.period}
//                                     <br /><br />
//                                     <Line />
//                                     <br />
//                                     {experience.later}
//                                 </span>
//                             </div>

//                             <div className="text-drop__line text-drop__line--role">
//                                 <span className="text-drop__role">
//                                     {experience.role}

//                                 </span>

//                             </div>
//                             <br />
//                             <SectionLinkLine
//                                 href="/about"
//                                 label="View Evidence"
//                                 eyebrow="BACK IT UP"
//                             />
//                         </div>
//                     ))}
//                 </div>
//             </section>
//         </>
//     );
// }

"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./scroll-flow.css";
import SectionHeading from "../SectionHead/SectionHead";
import Line from "../Line/Line";
import SectionLinkLine from "../SectionLinkLine/SectionLinkLine";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
    {
        id: "01",
        years: "2+ YEARS",
        role: "Full-Stack Web Developer",
        period: "Jan 2024 – Mar 2026 · Full-Time",
        later: "UAE · Tax Consultancy",
        description:
            "Commercial web application development involving frontend features, backend functionality, APIs, and database-driven workflows.",
    },
    {
        id: "02",
        years: "Dates vary",
        role: "Freelance Web Development",
        period: "Independent client projects · Project-based",
        later: "Digital Marketing Agency & Individual Clients",
        description:
            "CMS websites using Next.js, Payload CMS, and Strapi, plus contributions to and troubleshooting of existing transaction, reservation, and LMS applications.",
    },
    {
        id: "03",
        years: "2+ YEARS",
        role: "Network Support Engineer",
        period: "Sep 2021 – Nov 2023 · Full-Time",
        later: "Xceed · Egypt Telecom (WE ISP)",
        description:
            "Telecommunications support, incident handling, network troubleshooting, router configuration, and service-level performance.",
    },
    {
        id: "04",
        years: "4+ YEARS",
        role: "Electronics Technician",
        period: "Sep 2016 – Nov 2020 · Full-Time",
        later: "Al-Araby Group · Authorized Service Centers",
        description:
            "Electronics troubleshooting, fault isolation, component diagnosis, and equipment repair.",
    },
];

export default function ScrollFlow() {
    useEffect(() => {
        const lines = gsap.utils.toArray<HTMLElement>(
            ".text-drop__line"
        );
        const images = gsap.utils.toArray<HTMLElement>(
            ".text-drop__img-box"
        );
        const prlxElements = gsap.utils.toArray<HTMLElement>(
            ".has-prlx"
        );

        lines.forEach((line, index) => {
            gsap.fromTo(
                line,
                { rotateX: -120 },
                {
                    rotateX: 0,
                    duration: 1.2,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: line,
                        start: "bottom bottom",
                        end: "bottom top",
                        scrub: true,
                    },
                }
            );

            if (images[index]) {
                const opacity =
                    Number(images[index].dataset.opacity) || 1;
                const startOffset =
                    window.innerWidth < 1024 ? "-=200" : "-=500";

                gsap.to(images[index], {
                    opacity,
                    duration: 0.5,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: line,
                        start: `bottom bottom${startOffset}`,
                        end: "bottom top",
                        scrub: true,
                    },
                });
            }
        });

        prlxElements.forEach((el) => {
            const speed = Number(el.dataset.speed) || 0.5;

            gsap.to(el, {
                y: () => -(1 - speed) * 150,
                ease: "none",
                scrollTrigger: {
                    trigger: el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.5,
                },
            });
        });

        const handleResize = () => ScrollTrigger.refresh();

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, []);

    return (
        <>
            <SectionHeading
                number="02"
                eyebrow="Career Experience"
                title="SOFTWARE"
                highlight="& TECHNICAL EXPERIENCE."
                description="2+ Years in Commercial Software Development · Freelance Projects · Network Support · Electronics"
                align="center"
            />

            <section
                className="text-drop mt-44"
                aria-label="Career and technical experience"
            >
                {[
                    {
                        src: "/images/experience/expstack.png",
                        opacity: 0.2,
                        w: 608,
                        h: 576,
                    },
                    {
                        src: "/images/experience/freel.png",
                        opacity: 0.2,
                        w: 608,
                        h: 804,
                    },
                    {
                        src: "/images/experience/ioot.avif",
                        opacity: 0.2,
                        w: 658,
                        h: 576,
                    },
                    {
                        src: "/images/experience/net.webp",
                        opacity: 0.2,
                        w: 608,
                        h: 576,
                    },
                    {
                        src: "/images/experience/emb1.webp",
                        opacity: 0.2,
                        w: 608,
                        h: 576,
                    },
                ].map((img, i) => (
                    <div
                        key={i}
                        className="text-drop__img-box has-prlx"
                        data-speed="0.0001"
                        data-opacity={img.opacity}
                    >
                        <img
                            className="text-drop__img"
                            src={`${img.src}`}
                            alt="flow"
                            loading="lazy"
                            width={img.w}
                            height={img.h}
                        />
                    </div>
                ))}

                <div className="text-drop__content">
                    {experiences.map((experience) => (
                        <div
                            className="text-drop__group"
                            key={experience.id}
                        >
                            <div className="text-drop__line text-drop__line--duration">
                                <span className="text-drop__number">
                                    {experience.years}
                                </span>

                                <span className="text-drop__period">
                                    {experience.period}
                                    <br />
                                    <br />
                                    <Line />
                                    <br />
                                    {experience.later}
                                </span>
                            </div>

                            <div className="text-drop__line text-drop__line--role">
                                <span className="text-drop__role">
                                    {experience.role}
                                </span>
                            </div>

                            <p className="text-sm leading-relaxed text-center text-neutral-600 dark:text-neutral-400">
                                {experience.description}
                            </p>
                        </div>
                    ))}

                    <SectionLinkLine
                        href="/experience"
                        label="Explore My Experience"
                        eyebrow="CAREER HISTORY & RESPONSIBILITIES"
                    />
                </div>
            </section>
        </>
    );
}


// .events-page {
//   min-height: 200vh;
// }

// .overflow-hidden {
//   overflow: hidden;
// }

// .scroll-marker {
//   position: absolute;
//   top: calc(100% + 80px);
//   left: calc(50% - 10px);
//   margin-top: auto;
//   width: 20px;
//   animation: scroll 2.5s ease infinite;
// }

// .scroll-marker img {
//   display: block;
//   width: 100%;
//   height: auto;
// }

// /* Text Drop */

// .text-drop {
//   position: relative;
//   overflow: hidden;
//   padding: 5.75rem 0 12rem;
//   perspective: 2000px;
// }

// .text-drop::after {
//   content: "";
//   position: absolute;
//   top: 40%;
//   left: 5%;
//   z-index: -1;
//   width: 300px;
//   height: 300px;
//   border-radius: 50%;
//   background: radial-gradient(
//     circle,
//     rgba(6, 255, 255, 1) 33%,
//     rgba(3, 239, 255, 1) 54%,
//     rgba(0, 219, 255, 1) 75%,
//     rgba(0, 203, 244, 1) 83%,
//     rgba(0, 162, 215, 1) 98%,
//     rgba(0, 158, 212, 1) 100%
//   );
//   filter: blur(160px);
// }

// .text-drop::before {
//   content: "";
//   position: absolute;
//   top: 20%;
//   right: 15%;
//   z-index: -1;
//   width: 175px;
//   height: 175px;
//   border-radius: 50%;
//   background: radial-gradient(
//     circle,
//     rgba(6, 255, 255, 1) 33%,
//     rgba(3, 239, 255, 1) 54%,
//     rgba(0, 219, 255, 1) 75%,
//     rgba(0, 203, 244, 1) 83%,
//     rgba(0, 162, 215, 1) 98%,
//     rgba(0, 158, 212, 1) 100%
//   );
//   filter: blur(100px);
// }

// /* .text-drop__line {
//   display: block;
//   text-align: center;
//   width: 100%;
//   font-size: 9.75vw;
//   line-height: 1.3;
//   font-weight: 500;
//   white-space: nowrap;
//   color: white;
//   transform-origin: 50% 0;
//   will-change: transform;
//   backface-visibility: hidden;
//   transform: rotateX(-120deg);
//   mix-blend-mode: difference;
//   transform-style: preserve-3d;
// } */

// /* Experience text layout */

// .text-drop__content {
//   position: relative;
//   z-index: 2;
//   width: 100%;
// }

// .text-drop__group {
//   position: relative;
//   width: 100%;
//   margin-bottom: clamp(5rem, 12vw, 10rem);
// }

// /* Preserve original 3D text animation */

// .text-drop__line {
//   position: relative;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   width: 100%;
//   text-align: center;
//   transform-origin: 50% 0;
//   will-change: transform;
//   backface-visibility: hidden;
//   transform: rotateX(-120deg);
//   transform-style: preserve-3d;
// }

// /* Duration */

// .text-drop__line--duration {
//   flex-wrap: wrap;
//   gap: 12px 30px;
//   line-height: 1;
//   padding: 0.2em 1rem;
// }

// .text-drop__number {
//   color: #d4af37;
//   font-size: clamp(3.5rem, 9.75vw, 9rem);
//   font-weight: 600;
//   letter-spacing: -0.075em;
//   white-space: nowrap;
//   text-shadow: 0 0 35px rgba(212, 175, 55, 0.12);
// }

// .text-drop__period {
//   align-self: center;
//   color: #999;
//   font-family: var(--font-mono, monospace);
//   font-size: clamp(0.65rem, 1vw, 0.9rem);
//   font-weight: 400;
//   letter-spacing: 0.12em;
//   white-space: nowrap;
// }

// /* Professional title */

// .text-drop__line--role {
//   padding: 0.15em 1rem 0.3em;
//   line-height: 1.15;
// }

// .text-drop__role {
//   color: #f5f5f5;
//   font-size: clamp(1.8rem, 6.2vw, 6.5rem);
//   font-weight: 500;
//   letter-spacing: -0.055em;
//   white-space: nowrap;
//   transition: color 0.3s ease;
// }

// /* Different visual treatment for each experience */

// .text-drop__group:nth-child(1) .text-drop__role {
//   color: #e5e5e5;
// }

// .text-drop__group:nth-child(2) .text-drop__role {
//   color: #c5c5c5;
// }

// .text-drop__group:nth-child(3) .text-drop__role {
//   color: #f5f5f5;
// }

// /* Subtle separator */

// .text-drop__group::after {
//   content: "";
//   display: block;
//   width: min(120px, 15%);
//   height: 1px;
//   margin: clamp(2rem, 4vw, 4rem) auto 0;
//   background: linear-gradient(
//     90deg,
//     transparent,
//     rgba(212, 175, 55, 0.7),
//     transparent
//   );
// }

// /* Responsive */

// @media screen and (max-width: 1024px) {
//   .text-drop__group {
//     margin-bottom: 9rem;
//   }

//   .text-drop__number {
//     font-size: 13vw;
//   }

//   .text-drop__role {
//     font-size: 7.5vw;
//   }
// }

// @media screen and (max-width: 768px) {
//   .text-drop__group {
//     margin-bottom: 7rem;
//   }

//   .text-drop__line--duration {
//     gap: 10px 18px;
//   }

//   .text-drop__number {
//     font-size: 15vw;
//   }

//   .text-drop__role {
//     font-size: 7.5vw;
//     white-space: normal;
//     max-width: 95%;
//   }

//   .text-drop__period {
//     font-size: 0.65rem;
//   }
// }

// @media screen and (max-width: 480px) {
//   .text-drop__group {
//     margin-bottom: 6rem;
//   }

//   .text-drop__line--duration {
//     flex-direction: column;
//     gap: 12px;
//   }

//   .text-drop__number {
//     font-size: 17vw;
//   }

//   .text-drop__role {
//     font-size: 8vw;
//     line-height: 1.3;
//   }

//   .text-drop__period {
//     font-size: 0.6rem;
//   }
// }

// @media (prefers-reduced-motion: reduce) {
//   .text-drop__line {
//     transform: none !important;
//     will-change: auto;
//   }
// }

// .text-drop__img-box {
//   position: absolute;
//   overflow: hidden;
//   opacity: 0.1;
//   border-radius: 0.5rem;
//   transition: opacity 0.5s;
// }

// .text-drop__img {
//   display: block;
//   width: 100%;
//   height: 100%;
//   object-fit: cover;
//   object-position: center center;
// }

// .text-drop__img-box:nth-child(1) {
//   top: 12%;
//   left: 4%;
//   max-width: 26.5vw;
// }

// .text-drop__img-box:nth-child(2) {
//   top: 29%;
//   right: 40%;
//   max-width: 26.5vw;
// }

// .text-drop__img-box:nth-child(3) {
//   top: 68%;
//   right: 9.5%;
//   max-width: 29vw;
// }

// .text-drop__img-box:nth-child(4) {
//   top: 72%;
//   left: 12%;
//   z-index: 100;
//   max-width: 26.5vw;
// }

// @media screen and (max-width: 1024px) {
//   .text-drop {
//     padding: 5.75rem 0 15rem;
//   }

//   .text-drop__line {
//     font-size: 13.75vw;
//     line-height: 1.4;
//   }

//   .text-drop__img-box {
//     max-width: 40vw;
//   }

//   .text-drop__img-box:nth-child(1) {
//     top: 20%;
//   }

//   .text-drop__img-box:nth-child(2) {
//     top: 40%;
//   }

//   .text-drop__img-box:nth-child(3) {
//     top: 55%;
//   }

//   .text-drop__img-box:nth-child(4) {
//     top: 64%;
//   }
// }

// @media screen and (max-width: 768px) {
//   .start::after {
//     width: 200px;
//     height: 200px;
//     filter: blur(100px);
//   }

//   .text-drop::after {
//     width: 200px;
//     height: 200px;
//     filter: blur(110px);
//   }

//   .text-drop::before {
//     width: 100px;
//     height: 100px;
//     filter: blur(75px);
//   }
// }

// @media screen and (max-width: 575px) {
//   .start::after {
//     width: 125px;
//     height: 125px;
//     filter: blur(75px);
//   }

//   .text-drop::after {
//     top: 50%;
//     width: 125px;
//     height: 125px;
//     filter: blur(75px);
//   }

//   .text-drop::before {
//     width: 100px;
//     height: 100px;
//     filter: blur(75px);
//   }

//   .start__box {
//     max-width: 100%;
//   }

//   .start__heading {
//     font-size: 2.5rem;
//   }

//   .start__text {
//     font-size: 1rem;
//   }
// }

// @media screen and (min-height: 900px) {
//   .text-drop {
//     padding: 5.75rem 0 30rem;
//   }
// }

// /* .hero-title {
//   display: grid;
//   place-items: center;
//   width: 100%;
//   height: 450px;
//   background-image: url("https://assets.codepen.io/4787486/rainforest.png");
//   background-size: cover;
//   background-repeat: no-repeat;
//   background-position: center;
//   border-radius: 0.5rem;
//   box-shadow: 1rem 1rem 5rem #373e12;
//   transition: 2s ease;
//   overflow: hidden;
// }
// .hero-title > * {
//   grid-area: 1 / 1;
// }
// .hero-img {
//   width: 100%;
//   height: 450px;
//   clip-path: inset(15% 47% 15% 47% round 0rem 0rem);
//   transition: 1.5s ease;
// }
// .hero-title:hover .hero-img {
//   clip-path: inset(0% 0% 0% 0% round 0.5rem 0.5rem);
// }

// .hero-h2 {
//   font-size: 4.5rem;
//   color: #c4d570;
//   transition: 3s ease;
//   font-family: "Aref Ruqaa Ink", serif;
//   z-index: 10;
// }
// .hero-h2:nth-child(2) {
//   font-family: "IBM Plex Mono", monospace;
//   font-weight: 400;
//   opacity: 0;
// }
// .hero-title:hover .hero-h2:nth-child(1) {
//   opacity: 0;
// }
// .hero-title:hover .hero-h2:nth-child(2) {
//   color: #999;
//   transition-delay: 1.5s;
//   opacity: 1;
// } */
