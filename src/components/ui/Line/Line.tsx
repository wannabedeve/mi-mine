
// "use client";

// import { useEffect, useRef, useState } from "react";
// import classNames from "classnames";

// type FeaturesProps = {
//   children: React.ReactNode;
//   color: string;
//   colorDark: string;
// };

// export const Features = ({
//   children,
//   color,
//   colorDark,
// }: FeaturesProps) => {
//   const sectionRef = useRef<HTMLElement | null>(null);
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const section = sectionRef.current;

//     if (!section) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         setIsVisible(
//           entry.isIntersecting && entry.intersectionRatio >= 0.2
//         );
//       },
//       {
//         threshold: 0.2,
//       }
//     );

//     observer.observe(section);

//     return () => {
//       observer.disconnect();
//     };
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       className={classNames(
//         "relative flex flex-col items-center overflow-x-clip",
//         "before:pointer-events-none before:absolute before:h-[10rem] before:w-full",
//         "before:bg-[conic-gradient(from_90deg_at_80%_50%,#000212,rgb(var(--feature-color-dark))),conic-gradient(from_270deg_at_20%_50%,rgb(var(--feature-color-dark)),#000212)]",
//         "before:bg-no-repeat before:transition-[transform,opacity]",
//         "before:duration-1000 before:ease-in",
//         "before:[mask:radial-gradient(100%_50%_at_center_center,_black,_transparent)]",
//         "before:[background-size:50%_100%,50%_100%]",
//         "before:[background-position:1%_0%,99%_0%]",
//         "after:pointer-events-none after:absolute after:inset-0",
//         "after:bg-[radial-gradient(ellipse_100%_40%_at_50%_60%,rgba(var(--feature-color),0.1),transparent)]",
//         "before:rotate-180",
//         isVisible
//           ? "is-visible before:opacity-100 before:[transform:scale(2)]"
//           : "before:opacity-70"
//       )}
//       style={
//         {
//           "--feature-color": color,
//           "--feature-color-dark": colorDark,
//         } as React.CSSProperties
//       }
//     >
//       <div className="relative z-10 mt-[12.8rem] mb-[15rem] w-full md:mt-[25.2rem] md:mb-[12.8rem]">
//         {children}
//       </div>
//       <style jsx>{`
//         .features-section::before {
//           opacity: 0.4;
//           transform: scale(1);
//           transition:
//             opacity 1s ease,
//             transform 1s ease;
//           animation: gradient-flow 9s ease-in-out infinite;
//           will-change: transform;
//         }

//         .features-section.is-visible::before {
//           opacity: 1;
//           transform: scale(2);
//         }

//         .features-section.is-hidden::before {
//           opacity: 0.4;
//         }

//         .features-section::after {
//           animation: glow-flow 8s ease-in-out infinite alternate;
//         }

//         @keyframes gradient-flow {
//           0%, 100% {
//             transform: scale(1);
//           }
//           50% {
//             transform: scale(1.18);
//           }
//         }

//         .features-section.is-visible::before {
//           animation-name: gradient-flow-visible;
//         }

//         @keyframes gradient-flow-visible {
//           0%, 100% {
//             transform: scale(2);
//           }
//           50% {
//             transform: scale(2.2);
//           }
//         }

//         @keyframes glow-flow {
//           from {
//             opacity: 0.5;
//           }
//           to {
//             opacity: 1;
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .features-section::before,
//           .features-section::after {
//             animation: none !important;
//             transition: none !important;
//           }
//         }
//       `}</style>
//     </section >
//   );
// };

// type MainFeatureProps = {
//   image: string;
//   text: string;
//   title: React.ReactNode;
//   imageSize?: "small" | "large";
// };

// const MainFeature = ({
//   image,
//   text,
//   title,
//   imageSize = "small",
// }: MainFeatureProps) => {
//   return (
//     <div
//       className="relative before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_50%_50%_at_center,rgba(var(--feature-color),0.1),transparent)]"
//     >
//       {/* Add your main feature content here */}
//     </div>
//   );
// };

// "use client";

// import { useEffect, useRef, useState } from "react";

// export const Line = () => {
//   const sectionRef = useRef<HTMLElement | null>(null);
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const section = sectionRef.current;
//     if (!section) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => setIsVisible(entry.isIntersecting),
//       { threshold: 0.1 }
//     );

//     observer.observe(section);

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       // ${isVisible ? "is-visible" : "is-visible"}
//       className={`build-momentum mx-auto is-visible`}
//       aria-hidden="true"
//     >
//       <div className="build-momentum__ambient" />

//       <div className="build-momentum__line">
//         <span className="build-momentum__beam" />
//         <span className="build-momentum__core" />
//       </div>

//       <style jsx>{`
//         .build-momentum {
//           --silver: 220, 224, 230;
//           --silver-dark: 115, 125, 140;

//           position: relative;
//           isolation: isolate;
//           width: 100%;
//           height: 1px;
//           margin-block: 0;
//           background: transparent;
//         }

//         .build-momentum__ambient {
//           position: absolute;
//           z-index: -1;
//           top: 0;
//           left: 50%;
//           width: min(100%, 900px);
//           height: 90px;
//           transform: translateX(-50%);
//           pointer-events: none;

//           background: radial-gradient(
//             ellipse at 50% 0%,
//             rgba(var(--silver), 0.09) 0%,
//             rgba(var(--silver-dark), 0.035) 30%,
//             transparent 65%
//           );

//           filter: blur(6px);
//           opacity: 0.45;
//           transition: opacity 1s ease;
//         }

//         .build-momentum__line {
//           position: absolute;
//           inset: 0;
//           width: 100%;
//           height: 1px;
//           pointer-events: none;

//           background: linear-gradient(
//             90deg,
//             transparent 0%,
//             rgba(var(--silver-dark), 0.12) 15%,
//             rgba(var(--silver), 0.55) 35%,
//             #f8fafc 50%,
//             rgba(var(--silver), 0.55) 65%,
//             rgba(var(--silver-dark), 0.12) 85%,
//             transparent 100%
//           );

//           box-shadow: 0 0 5px rgba(var(--silver), 0.12);
//         }

//         .build-momentum__beam {
//           position: absolute;
//           top: -1px;
//           left: -20%;
//           width: 20%;
//           height: 2px;
//           opacity: 0;
//           pointer-events: none;

//           background: linear-gradient(
//             90deg,
//             transparent,
//             rgba(255, 255, 255, 0.5) 25%,
//             #fff 50%,
//             rgba(255, 255, 255, 0.5) 75%,
//             transparent
//           );

//           box-shadow: 0 0 8px rgba(var(--silver), 0.3);
//         }

//         .build-momentum__core {
//           position: absolute;
//           top: 0;
//           left: 50%;
//           width: clamp(40px, 7vw, 90px);
//           height: 2px;
//           transform: translateX(-50%);
//           border-radius: 50%;
//           pointer-events: none;

//           background: linear-gradient(
//             90deg,
//             transparent,
//             rgba(255, 255, 255, 0.85),
//             #fff,
//             rgba(255, 255, 255, 0.85),
//             transparent
//           );

//           box-shadow:
//             0 0 4px rgba(255, 255, 255, 0.3),
//             0 0 10px rgba(var(--silver), 0.2);
//           animation: core-pulse 4s ease-in-out infinite;
//         }

//         .build-momentum.is-visible .build-momentum__ambient {
//           opacity: 1;
//         }

//         .build-momentum.is-visible .build-momentum__beam {
//           animation: light-sweep 6s ease-in-out 0.3s infinite;
//         }

//         @keyframes light-sweep {
//           0% {
//             left: -20%;
//             opacity: 0;
//           }

//           10% {
//             opacity: 0.9;
//           }

//           45% {
//             opacity: 1;
//           }

//           65% {
//             opacity: 0;
//           }

//           100% {
//             left: 110%;
//             opacity: 0;
//           }
//         }

//         @keyframes core-pulse {
//           0%,
//           100% {
//             opacity: 0.65;
//             box-shadow:
//               0 0 4px rgba(255, 255, 255, 0.3),
//               0 0 10px rgba(var(--silver), 0.15);
//           }

//           50% {
//             opacity: 1;
//             box-shadow:
//               0 0 6px rgba(255, 255, 255, 0.55),
//               0 0 16px rgba(var(--silver), 0.3);
//           }
//         }

//         @media (max-width: 640px) {
//           .build-momentum__ambient {
//             height: 65px;
//           }

//           .build-momentum__beam {
//             width: 28%;
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .build-momentum__beam,
//           .build-momentum__core {
//             animation: none !important;
//           }

//           .build-momentum__ambient {
//             transition: none;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// "use client";

// import "./line.scss";

// export const Line = () => {
//   return (
//     <section
//       className="build-momentum is-visible"
//       aria-hidden="true"
//     >
//       <div className="build-momentum__ambient" />

//       <div className="build-momentum__line">
//         <span className="build-momentum__beam" />
//         <span className="build-momentum__core" />
//       </div>
//     </section>
//   );
// };
import './line.scss';

export default function Line() {
  return (
    <>


      <section
        className="build-momentum is-visible"
        aria-hidden="true"
      >
        <div className="build-momentum__ambient" />

        <div className="build-momentum__line">
          <span className="build-momentum__beam" />
          <span className="build-momentum__core" />
        </div>
      </section>
    </>
  )
}