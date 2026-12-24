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



"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./scroll-flow.css";
import SectionHeading from "../SectionHead/SectionHead";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
    {
        id: "01",
        years: "2024–2026",
        role: "Full-Stack Web Developer",
        period: "Jan 2024 – Mar 2026 · UAE",
    },
    {
        id: "02",
        years: "FREELANCE",
        role: "Freelance Web Development",
        period: "Client websites & applications · Next.js · CMS",
    },
    {
        id: "03",
        years: "2021–2023",
        role: "Network Support Engineer",
        period: "Sep 2021 – Nov 2023 · Xceed / WE ISP",
    },
    {
        id: "04",
        years: "2016–2020",
        role: "Electronics Technician",
        period: "Al-Araby Group · Authorized Service Centers",
    },
];

export default function ScrollFlow() {
    useEffect(() => {
        const lines = gsap.utils.toArray<HTMLElement>(".text-drop__line");
        const images = gsap.utils.toArray<HTMLElement>(".text-drop__img-box");
        const prlxElements = gsap.utils.toArray<HTMLElement>(".has-prlx");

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
                const opacity = Number(images[index].dataset.opacity) || 1;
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
                description="Commercial Software Development · Freelance Projects · Network Support · Electronics"
                align="center"
            />

            <section
                className="text-drop mt-44"
                aria-label="Career and technical experience"
            >
                {[
                    { src: "img1.png", opacity: 1, w: 608, h: 576 },
                    { src: "img2.png", opacity: 0.75, w: 608, h: 804 },
                    { src: "img3.png", opacity: 1, w: 658, h: 576 },
                    { src: "img4.png", opacity: 0.75, w: 608, h: 576 },
                ].map((img, i) => (
                    <div
                        key={i}
                        className="text-drop__img-box has-prlx"
                        data-speed="0.0001"
                        data-opacity={img.opacity}
                    >
                        <img
                            className="text-drop__img"
                            src={`https://bato-web-agency.github.io/bato-shared/img/text-drop/${img.src}`}
                            alt=""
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
                                </span>
                            </div>

                            <div className="text-drop__line text-drop__line--role">
                                <span className="text-drop__role">
                                    {experience.role}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}
