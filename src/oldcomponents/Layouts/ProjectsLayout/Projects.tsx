// 'use client';

// import { useRef } from 'react';
// import gsap from 'gsap';
// import './style.scss';

// type Project = {
//     title: string;
//     image: string;
//     excerpt: string;
//     content: string;
//     color: string;
// };

// const projects: Project[] = [
//     {
//         title: 'Building a Modern E-Commerce Platform',
//         image: 'https://dummyimage.com/1200x700/000/fff',
//         excerpt: 'How we designed and built a scalable e-commerce system.',
//         content: `
//       <p>This project focused on scalability, performance, and UX.</p>
//       <p>We implemented payments, admin dashboards, and inventory tracking.</p>
//       <p>The backend was built with Node.js and MongoDB.</p>
//     `,
//         color: '#EB5160',
//     },
//     {
//         title: 'Marketing Website for a SaaS Startup',
//         image: 'https://dummyimage.com/1200x700/222/fff',
//         excerpt: 'A conversion-focused marketing experience.',
//         content: `
//       <p>The goal was to increase signups and engagement.</p>
//       <p>Animations were subtle and performance-friendly.</p>
//       <p>SEO and accessibility were core priorities.</p>
//     `,
//         color: '#8F3985',
//     },
// ];

// export default function ProjectCards() {
//     const coverRef = useRef<HTMLDivElement>(null);
//     const modalRef = useRef<HTMLDivElement>(null);
//     const modalContentRef = useRef<HTMLDivElement>(null);

//     const getSharedCoverRect = () => {
//         const width = 360;
//         const height = 220;

//         return {
//             width,
//             height,
//             left: window.innerWidth / 2 - width / 2,
//             top: window.innerHeight / 2 - height / 2,
//         };
//     };

//     const openCard = (project: Project) => {
//         const rect = getSharedCoverRect();

//         document.body.style.overflow = 'hidden';

//         modalContentRef.current!.innerHTML = `
//       <img src="${project.image}" />
//       <article>
//         <h1>${project.title}</h1>
//         ${project.content}
//       </article>
//     `;

//         gsap.set(modalContentRef.current, { scrollTop: 0 });

//         gsap.set(coverRef.current, {
//             left: rect.left,
//             top: rect.top,
//             width: rect.width,
//             height: rect.height,
//             backgroundColor: project.color,
//             scaleX: 1,
//             scaleY: 1,
//             x: 0,
//             y: 0,
//         });

//         const scaleX = window.innerWidth / rect.width;
//         const scaleY = window.innerHeight / rect.height;

//         const x =
//             (window.innerWidth / 2 - rect.width / 2 - rect.left) / scaleX;
//         const y =
//             (window.innerHeight / 2 - rect.height / 2 - rect.top) / scaleY;

//         gsap.timeline()
//             .set(modalRef.current, { pointerEvents: 'auto' })
//             .to(coverRef.current, {
//                 scaleX,
//                 scaleY,
//                 x,
//                 y,
//                 duration: 0.7,
//                 ease: 'power3.inOut',
//             })
//             .to(
//                 modalRef.current,
//                 { opacity: 1, duration: 0.3 },
//                 '-=0.3'
//             )
//             .fromTo(
//                 modalContentRef.current,
//                 { y: 40, opacity: 0 },
//                 { y: 0, opacity: 1, duration: 0.4 },
//                 '-=0.2'
//             );
//     };

//     const closeCard = () => {
//         document.body.style.overflow = '';

//         gsap.timeline({
//             onComplete: () => {
//                 modalRef.current!.style.pointerEvents = 'none';
//                 modalContentRef.current!.innerHTML = '';
//                 gsap.set(coverRef.current, { width: 0, height: 0 });
//             },
//         })
//             .to(modalRef.current, {
//                 opacity: 0,
//                 duration: 0.25,
//             })
//             .to(
//                 coverRef.current,
//                 {
//                     scaleX: 1,
//                     scaleY: 1,
//                     x: 0,
//                     y: 0,
//                     duration: 0.6,
//                     ease: 'power3.inOut',
//                 },
//                 '<'
//             );
//     };

//     return (
//         <section className="project-cards">
//             {projects.map((project, i) => (
//                 <div
//                     key={i}
//                     className="card"
//                     style={{ backgroundColor: project.color }}
//                     onClick={() => openCard(project)}
//                 >
//                     <div className="card-media">
//                         <img src={project.image} />
//                     </div>

//                     <div className="card-body">
//                         <h2>{project.title}</h2>
//                         <p>{project.excerpt}</p>
//                     </div>
//                 </div>
//             ))}

//             <div ref={coverRef} className="card-cover" />
//             <div ref={modalRef} className="card-modal">
//                 <button className="close" onClick={closeCard}>
//                     ✕
//                 </button>

//                 <div
//                     className="card-modal-scroll"
//                     onWheel={(e) => e.stopPropagation()}
//                 >
//                     <div
//                         ref={modalContentRef}
//                         className="card-modal-content"
//                     />
//                 </div>
//             </div>

//         </section>
//     );
// }




// 'use client';

// import { useRef } from 'react';
// import gsap from 'gsap';
// import './style.scss';

// type Project = {
//     title: string;
//     image: string;
//     excerpt: string;
//     content: string;
//     color: string;
// };

// const projects: Project[] = [
//     {
//         title: 'Building a Modern E-Commerce Platform',
//         image: 'https://dummyimage.com/1200x700/000/fff',
//         excerpt: 'How we designed and built a scalable e-commerce system.',
//         content: `
//       <p>This project focused on scalability, performance, and UX.</p>
//       <p>We implemented payments, admin dashboards, and inventory tracking.</p>
//       <p>The backend was built with Node.js and MongoDB.</p>
//     `,
//         color: '#EB5160',
//     },
//     {
//         title: 'Marketing Website for a SaaS Startup',
//         image: 'https://dummyimage.com/1200x700/222/fff',
//         excerpt: 'A conversion-focused marketing experience.',
//         content: `
//       <p>The goal was to increase signups and engagement.</p>
//       <p>Animations were subtle and performance-friendly.</p>
//       <p>SEO and accessibility were core priorities.</p>
//     `,
//         color: '#8F3985',
//     },
// ];

// export default function ProjectCards() {
//     const coverRef = useRef<HTMLDivElement>(null);
//     const modalRef = useRef<HTMLDivElement>(null);
//     const modalContentRef = useRef<HTMLDivElement>(null);

//     const getSharedCoverRect = () => {
//         const width = 360;
//         const height = 220;
//         return {
//             width,
//             height,
//             left: window.innerWidth / 2 - width / 2,
//             top: window.innerHeight / 2 - height / 2,
//         };
//     };

//     const openCard = (project: Project) => {
//         if (!coverRef.current || !modalRef.current || !modalContentRef.current) return;

//         const rect = getSharedCoverRect();
//         document.body.style.overflow = 'hidden';

//         modalContentRef.current.innerHTML = `
//       <img src="${project.image}" />
//       <article>
//         <h1>${project.title}</h1>
//         ${project.content}
//       </article>
//     `;

//         gsap.set(modalContentRef.current, { scrollTop: 0 });

//         gsap.set(coverRef.current, {
//             left: rect.left,
//             top: rect.top,
//             width: rect.width,
//             height: rect.height,
//             backgroundColor: project.color,
//             scaleX: 1,
//             scaleY: 1,
//             x: 0,
//             y: 0,
//             transformOrigin: 'center center',
//         });

//         const scaleX = window.innerWidth / rect.width;
//         const scaleY = window.innerHeight / rect.height;

//         const x = (window.innerWidth / 2 - rect.width / 2 - rect.left) / scaleX;
//         const y = (window.innerHeight / 2 - rect.height / 2 - rect.top) / scaleY;

//         gsap.timeline()
//             .set(modalRef.current, { pointerEvents: 'auto' })
//             .to(coverRef.current, {
//                 scaleX,
//                 scaleY,
//                 x,
//                 y,
//                 duration: 0.7,
//                 ease: 'power3.inOut',
//             })
//             .to(
//                 modalRef.current,
//                 { opacity: 1, duration: 0.3 },
//                 '-=0.3'
//             )
//             .fromTo(
//                 modalContentRef.current,
//                 { y: 40, opacity: 0 },
//                 { y: 0, opacity: 1, duration: 0.4 },
//                 '-=0.2'
//             );
//     };

//     const closeCard = () => {
//         if (!coverRef.current || !modalRef.current || !modalContentRef.current) return;

//         document.body.style.overflow = '';

//         gsap.timeline({
//             onComplete: () => {
//                 modalRef.current!.style.pointerEvents = 'none';
//                 modalContentRef.current!.innerHTML = '';
//                 gsap.set(coverRef.current, { width: 0, height: 0 });
//             },
//         })
//             .to(modalRef.current, {
//                 opacity: 0,
//                 duration: 0.25,
//             })
//             .to(
//                 coverRef.current,
//                 {
//                     scaleX: 1,
//                     scaleY: 1,
//                     x: 0,
//                     y: 0,
//                     duration: 0.6,
//                     ease: 'power3.inOut',
//                 },
//                 '<'
//             );
//     };

//     return (
//         <section className="project-cards">
//             {projects.map((project, i) => (
//                 <div
//                     key={i}
//                     className="card"
//                     style={{ backgroundColor: project.color }}
//                     onClick={() => openCard(project)}
//                 >
//                     <div className="card-media">
//                         <img src={project.image} />
//                     </div>

//                     <div className="card-body">
//                         <h2>{project.title}</h2>
//                         <p>{project.excerpt}</p>
//                     </div>
//                 </div>
//             ))}

//             <div ref={coverRef} className="card-cover" />

//             <div ref={modalRef} className="card-modal">
//                 <button className="close" onClick={closeCard}>✕</button>

//                 <div className="card-modal-scroll" onWheel={(e) => e.stopPropagation()}>
//                     <div ref={modalContentRef} className="card-modal-content" />
//                 </div>
//             </div>
//         </section>
//     );
// }



'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { Project, projectsList } from '@/data/data';
import Image from 'next/image';
// import Header from '@/components/ui/Header/Header';
import './projects.scss';



export default function ProjectCards() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const coverRef = useRef<HTMLDivElement>(null);
    const modalRef = useRef<HTMLDivElement>(null);
    const modalScrollRef = useRef<HTMLDivElement>(null);

    const getSharedCoverRect = () => {
        const width = 360;
        const height = 220;
        return {
            width,
            height,
            left: window.innerWidth / 2 - width / 2,
            top: window.innerHeight / 2 - height / 2,
        };
    };

    const openCard = (project: Project) => {
        setSelectedProject(project);
        const rect = getSharedCoverRect();
        document.body.style.overflow = 'hidden';

        if (!coverRef.current || !modalRef.current) return;

        gsap.set(modalScrollRef.current, { scrollTop: 0 });

        gsap.set(coverRef.current, {
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
            backgroundColor: project.color,
            scaleX: 1,
            scaleY: 1,
            x: 0,
            y: 0,
            transformOrigin: 'center center',
        });

        const scaleX = window.innerWidth / rect.width;
        const scaleY = window.innerHeight / rect.height;

        const x = (window.innerWidth / 2 - rect.width / 2 - rect.left) / scaleX;
        const y = (window.innerHeight / 2 - rect.height / 2 - rect.top) / scaleY;

        gsap.timeline()
            .set(modalRef.current, { pointerEvents: 'auto' })
            .to(coverRef.current, {
                scaleX,
                scaleY,
                x,
                y,
                duration: 0.7,
                ease: 'power3.inOut',
            })
            .to(modalRef.current, { opacity: 1, duration: 0.3 }, '-=0.3');
    };

    const closeCard = () => {
        document.body.style.overflow = '';
        if (!coverRef.current || !modalRef.current) return;

        gsap.timeline({
            onComplete: () => {
                modalRef.current!.style.pointerEvents = 'none';
                setSelectedProject(null);
                gsap.set(coverRef.current, { width: 0, height: 0 });
            },
        })
            .to(modalRef.current, { opacity: 0, duration: 0.25 })
            .to(
                coverRef.current,
                { scaleX: 1, scaleY: 1, x: 0, y: 0, duration: 0.6, ease: 'power3.inOut' },
                '<'
            );
    };

    return (
        <>
            {/* <Header
                textPage='Projects'
                textHead='Projects That Digitize and Automate Business Workflows.'
            /> */}


            <div className="main-h-svg-wrap">
                <svg
                    id="big-shape"
                    viewBox="0 0 1440 985"
                    preserveAspectRatio="xMidYMid slice"

                    xmlns="http://www.w3.org/2000/svg"
                    version="1.1" xmlnsXlink="http://www.w3.org/1999/xlink">
                    <defs>
                        <rect id="path-1" x="0" y="0" width="1440" height="1038"></rect>
                    </defs>
                    <g id="Design-v2" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                        <g id="Group-3-Copy" transform="translate(0.000000, -23.000000)">
                            <mask id="mask-2" fill="white">
                                <use xlinkHref="#path-1"></use>
                            </mask>
                            <g id="Rectangle" fillRule="nonzero"></g>
                            <g id="PATTERN" mask="url(#mask-2)">
                                <g transform="translate(550.519370, 507.641112) scale(-1, 1) rotate(87.000000) translate(-550.519370, -507.641112) translate(-522.980630, -1070.858888)">
                                    <path d="M997.915925,2608.84631 C997.915925,2608.84631 893.327432,2291.35771 893.327432,1989.63323 C893.327432,1916.65587 1329.69824,491.458516 1329.69824,491.458516 C1329.69824,451.492068 1385.43794,348.580709 1391.93787,318.617951 C1425.48013,164.011085 1495.37872,16.8463108 1392.02391,16.8463108" id="Stroke-19" stroke="#617172" strokeWidth="0.01"></path>
                                    <path d="M937.555858,2640.64345 C937.555858,2640.64345 880.035542,2287.90276 880.035542,2003.9454 C880.035542,1935.26329 1367.37941,493.73604 1367.37941,493.73604 C1367.37941,456.123341 1428.71473,347.668521 1434.83877,319.469922 C1466.44055,173.967134 1526.61061,15.6434544 1411.65484,15.6434544" id="Stroke-21" stroke="#687677" strokeWidth="0.038"></path>
                                    <path d="M879.751687,2671.31739 C879.751687,2671.31739 869.404094,2283.32527 869.404094,2017.13424 C869.404094,1952.75008 1407.4422,494.889763 1407.4422,494.889763 C1407.4422,459.630403 1474.33856,345.632654 1480.08187,319.19791 C1509.71702,182.798771 1560.10436,13.3173868 1433.61336,13.3173868" id="Stroke-23" stroke="#6E7C7C" strokeWidth="0.067"></path>
                                    <path d="M820.923065,2703.20692 C820.923065,2703.20692 857.76658,2280.12511 857.76658,2031.78782 C857.76658,1971.72331 1446.37461,498.079909 1446.37461,498.079909 C1446.37461,465.18577 1518.81738,345.690172 1524.17704,321.029339 C1551.83818,193.778661 1592.42459,13.2069209 1454.42676,13.2069209" id="Stroke-25" stroke="#748381" strokeWidth="0.096"></path>
                                    <path d="M760.422098,2735.42245 C760.422098,2735.42245 844.60385,2277.10851 844.60385,2046.52557 C844.60385,1990.75354 1484.87535,500.777737 1484.87535,500.777737 C1484.87535,470.23405 1562.99381,345.199315 1567.9795,322.301033 C1593.71012,204.147278 1624.54575,12.4224467 1474.78847,12.4224467" id="Stroke-27" stroke="#7B8986" strokeWidth="0.125"></path>
                                    <path d="M701.352742,2768.25611 C701.352742,2768.25611 832.685252,2274.71455 832.685252,2061.87996 C832.685252,2010.40209 1522.94305,504.091906 1522.94305,504.091906 C1522.94305,475.900631 1606.53488,345.32489 1611.13294,324.190054 C1634.86125,215.130764 1655.85812,12.256115 1494.73207,12.256115" id="Stroke-29" stroke="#81908C" strokeWidth="0.154"></path>
                                    <path d="M642.951283,2799.8447 C642.951283,2799.8447 821.721524,2271.07892 821.721524,2075.99148 C821.721524,2028.80605 1563.43019,506.163574 1563.43019,506.163574 C1563.43019,480.322099 1652.67122,344.206963 1656.89123,324.834191 C1678.66795,224.869304 1689.86672,10.8447026 1517.03039,10.8447026" id="Stroke-31" stroke="#889691" strokeWidth="0.183"></path>
                                    <path d="M583.931681,2832.8649 C583.931681,2832.8649 810.02404,2268.67857 810.02404,2091.27207 C810.02404,2048.3645 1602.50468,508.842525 1602.50468,508.842525 C1602.50468,485.344534 1697.31392,343.640311 1701.15114,326.023141 C1720.95052,235.119326 1722.32567,9.86490182 1537.93861,9.86490182" id="Stroke-33" stroke="#8E9D97" strokeWidth="0.212"></path>
                                    <path d="M525.839964,2866.06418 C525.839964,2866.06418 799.316169,2266.64918 799.316169,2106.99464 C799.316169,2068.37896 1642.7287,512.524388 1642.7287,512.524388 C1642.7287,491.376531 1743.1225,344.133641 1746.57866,328.279934 C1764.4031,246.470664 1755.95386,10.0641781 1559.97644,10.0641781" id="Stroke-35" stroke="#95A49D" strokeWidth="0.24"></path>
                                    <path d="M469.545466,2896.90396 C469.545466,2896.90396 790.026655,2262.26335 790.026655,2120.35727 C790.026655,2086.03408 1683.26983,513.846079 1683.26983,513.846079 C1683.26983,495.049193 1789.12104,342.266877 1792.18818,328.175248 C1808.01879,255.460467 1789.75808,7.90395832 1582.44634,7.90395832" id="Stroke-37" stroke="#9DABA2" strokeWidth="0.269"></path>
                                    <path d="M408.972383,2930.29856 C408.972383,2930.29856 776.55131,2260.20859 776.55131,2136.00397 C776.55131,2105.96244 1719.98846,516.897195 1719.98846,516.897195 C1719.98846,500.445361 1831.33711,342.069867 1834.02234,329.735879 C1847.86703,266.091533 1819.80092,7.29856122 1601.07247,7.29856122" id="Stroke-39" stroke="#A4B2A8" strokeWidth="0.298"></path>
                                    <path d="M352.856962,2960.21046 C352.856962,2960.21046 767.412236,2254.65373 767.412236,2148.16263 C767.412236,2122.40656 1760.80933,516.46507 1760.80933,516.46507 C1760.80933,502.358583 1877.63208,338.389068 1879.93023,327.813803 C1891.78984,273.246633 1853.93441,3.2104569 1623.84324,3.2104569" id="Stroke-41" stroke="#ABBAAE" strokeWidth="0.327"></path>
                                    <path d="M293.464299,2995.33016 C293.464299,2995.33016 755.17019,2254.78655 755.17019,2166.07869 C755.17019,2144.62494 1799.00054,522.893124 1799.00054,522.893124 C1799.00054,511.142369 1921.35067,341.688893 1923.26702,332.879276 C1933.14791,287.425011 1885.48999,6.33016387 1643.92662,6.33016387" id="Stroke-43" stroke="#B3C1B4" strokeWidth="0.356"></path>
                                    <path d="M234.551658,3027.60156 C234.551658,3027.60156 743.928197,2251.58026 743.928197,2180.5952 C743.928197,2163.42427 1839.31654,524.819727 1839.31654,524.819727 C1839.31654,515.416545 1967.327,340.366234 1968.86072,333.316148 C1976.77162,296.943222 1919.25775,4.60155558 1665.95921,4.60155558" id="Stroke-45" stroke="#BBC9BB" strokeWidth="0.385"></path>
                                    <path d="M176.329276,3057.26226 C176.329276,3057.26226 732.444728,2246.27969 732.444728,2193.06117 C732.444728,2180.18967 1877.39166,525.790564 1877.39166,525.790564 C1877.39166,518.74205 2010.82738,338.211124 2011.97693,332.926176 C2017.90595,305.656442 1950.63739,2.26225872 1686.0676,2.26225872" id="Stroke-47" stroke="#C2D1C1" strokeWidth="0.413"></path>
                                    <path d="M118.222651,3090.70527 C118.222651,3090.70527 722.253844,2244.50731 722.253844,2209.02983 C722.253844,2200.44929 1919.16879,529.716233 1919.16879,529.716233 C1919.16879,525.016711 2058.3119,338.947587 2059.0796,335.425244 C2063.03608,317.246784 1985.87069,2.70527367 1709.47263,2.70527367" id="Stroke-49" stroke="#CADAC8" strokeWidth="0.442"></path>
                                    <path d="M57.3323722,3122.61106 C57.3323722,3122.61106 708.326993,2240.91693 708.326993,2223.17401 C708.326993,2218.8826 1955.28951,531.274877 1955.28951,531.274877 C1955.28951,528.924487 2099.91524,337.25615 2100.29955,335.494507 C2102.27688,326.402269 2015.33377,0.611057349 1727.55104,0.611057349" id="Stroke-51" stroke="#D2E2CE" strokeWidth="0.471"></path>
                                    <path d="M0.225747131,3156.05407 L2146.22575,337.994447 C2146.22575,337.994447 2049.46806,1.0540723 1750.17064,1.0540723" id="Stroke-53" stroke="#DAEAD5" strokeWidth="1.5"></path>
                                </g>

                            </g>
                        </g>
                    </g>
                </svg>
            </div>



            <section className="project-cards">
                {projectsList.map((project, i) => (
                    <>

                        <div
                            key={i}
                            className="card"
                            // style={{ backgroundColor: project.color }}
                            // style={{
                            //     backgroundColor: project.color
                            //         ? `${project.color}66` // hex with alpha (~80%)
                            //         : 'rgba(0,0,0,0.85)',
                            // }}
                            // ff → 100%

                            // cc → 80%

                            // 99 → 60%

                            // 66 → 40%
                            style={{ '--card-color': project.color } as React.CSSProperties}

                            onClick={() => openCard(project)}
                        >
                            <div className="card-media">
                                <img src={project.image} />
                            </div>

                            <div className="card-body">
                                <h2>{project.title}</h2>
                                <p>{project.category}</p>
                            </div>
                        </div>
                    </>
                ))}

                <div ref={coverRef} className="card-cover" />

                <div ref={modalRef} className="card-modal">
                    <button className="close" onClick={closeCard}>✕</button>

                    <div ref={modalScrollRef} className="card-modal-scroll" onWheel={(e) => e.stopPropagation()}>
                        <div className="card-modal-content">
                            {selectedProject && (
                                <div>
                                    {/* <img src={selectedProject.image} />
                                <article>
                                    <h1>{selectedProject.title}</h1>
                                    {selectedProject.outcome.map((p, idx) => (
                                        <p key={idx}>{p}</p>
                                    ))}
                                </article> */}


                                    <div className="blog-container">

                                        <div className="blog-header">
                                            <div
                                                className="blog-cover"
                                                style={{ backgroundImage: `url(${selectedProject.image})` }}
                                            >

                                                <div className="blog-author">
                                                    <h3>{selectedProject.category}</h3>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="blog-body">
                                            <div className="blog-title">
                                                <h1><a href="#">{selectedProject.title}</a></h1>
                                            </div>
                                            <div className="blog-tags">
                                                <ul>
                                                    {selectedProject.technologies.map((tech, index) => (

                                                        <li key={index}>
                                                            <a href="#">{tech}</a>
                                                        </li>

                                                    ))}
                                                </ul>
                                            </div>
                                            <br />
                                            <div className="blog-summary">
                                                <div>
                                                    <h3 className='sec-title'>Problem:</h3>
                                                    {selectedProject.problem}
                                                </div>
                                                <br />
                                                <div>
                                                    <h3 className='sec-title'>Solution:</h3>
                                                    {selectedProject.solution}
                                                </div>
                                                <br />
                                                <h3 className='sec-title'>Outcome:</h3>
                                                <ul>
                                                    {selectedProject.outcome.map((outs, ind) => (
                                                        <li key={ind}>{outs}</li>
                                                    ))}
                                                </ul>
                                                <br />
                                                {/* <h3 className='sec-title'>Resources:</h3>
                                            {selectedProject.videos ? (
                                                <>
                                                    {selectedProject.videos?.map((vid, indx) => (

                                                        <iframe
                                                            key={indx}
                                                            src={vid}
                                                            // className="absolute top-0 left-0 w-full h-full"
                                                            frameBorder="0"
                                                            allowFullScreen
                                                            title="Embedded post"
                                                        ></iframe>
                                                    ))}
                                                </>
                                            ) : (
                                                <>
                                                    {
                                                        selectedProject.imgs?.map((img, id) => (
                                                            <Image
                                                                key={id}
                                                                src={img}
                                                                alt="projects images"
                                                            />
                                                        ))
                                                    }
                                                </>
                                            )} */}


                                                <h3 className='sec-title'>Resources:</h3>

                                                <div className="media-grid">
                                                    {selectedProject.videos?.map((vid, i) => (
                                                        <div className="media-item" key={i}>
                                                            <iframe
                                                                src={vid}
                                                                frameBorder="0"
                                                                allowFullScreen
                                                                title={`video-${i}`}
                                                            />
                                                        </div>
                                                    ))}

                                                    {selectedProject.imgs?.map((img, i) => (
                                                        <div className="media-item" key={i}>
                                                            <Image
                                                                src={img}
                                                                alt="project image"
                                                                fill
                                                                sizes="(max-width: 768px) 100vw, 50vw"
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                                <br /><br />
                                                {/* <iframe
                        src={selectedProject?.link[0] || ""}
                        className="absolute top-0 left-0 w-full h-full"
                        frameBorder="0"
                        allowFullScreen
                        title="Embedded post"
                    ></iframe> */}
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
