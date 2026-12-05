'use client';

import { useEffect } from 'react';
import Image from 'next/image';
// import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './scroll-flow.css';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollFlow() {


    useEffect(() => {
        /* ---------------- Lenis ---------------- */
        // const lenis = new Lenis({
        //     smoothWheel: true,
        //     smoothTouch: true,
        //     lerp: 0.05,
        //     duration: 1.2,
        //     easing: (t: number) => t * (2 - t),
        // });

        // const raf = (time: number) => {
        //     lenis.raf(time);
        //     requestAnimationFrame(raf);
        // };

        // requestAnimationFrame(raf);

        // ScrollTrigger.normalizeScroll(true);

        /* ---------------- GSAP ---------------- */
        const lines = gsap.utils.toArray<HTMLElement>('.flow-text-drop__line');
        const images = gsap.utils.toArray<HTMLElement>('.flow-text-drop__img-box');
        const prlxElements = gsap.utils.toArray<HTMLElement>('.flow-has-prlx');

        lines.forEach((line, index) => {
            // Text drop animation
            gsap.fromTo(
                line,
                { rotateX: -120 },
                {
                    rotateX: 0,
                    duration: 1.2,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: line,
                        start: 'bottom bottom',
                        end: 'bottom top',
                        scrub: true,
                    },
                }
            );

            // Image reveal
            if (images[index]) {
                const opacity =
                    Number(images[index].dataset.opacity) || 1;

                const startOffset =
                    window.innerWidth < 1024 ? '-=200' : '-=500';

                gsap.to(images[index], {
                    opacity,
                    duration: 0.5,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: line,
                        start: `bottom bottom${startOffset}`,
                        end: 'bottom top',
                        scrub: true,
                    },
                });
            }
        });

        // Parallax effect
        prlxElements.forEach((el) => {
            const speed = Number(el.dataset.speed) || 0.5;

            gsap.to(el, {
                y: () => -(1 - speed) * 150,
                ease: 'none',
                scrollTrigger: {
                    trigger: el,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.5,
                },
            });
        });

        const handleResize = () => ScrollTrigger.refresh();
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            ScrollTrigger.getAll().forEach((t) => t.kill());
            // lenis.destroy();
        };
    }, []);

    return (
        <>



            {/* Text Drop */}
            <section className="flow-text-drop">
                {[
                    { src: 'img1.png', opacity: 1, w: 608, h: 576 },
                    { src: 'img2.png', opacity: 0.75, w: 608, h: 804 },
                    { src: 'img3.png', opacity: 1, w: 658, h: 576 },
                    { src: 'img4.png', opacity: 0.75, w: 608, h: 576 },
                ].map((img, i) => (
                    <div
                        key={i}
                        className="flow-text-drop__img-box flow-has-prlx"
                        data-speed="0.0001"
                        data-opacity={img.opacity}
                    >
                        <img
                            className="flow-text-drop__img"
                            src={`https://bato-web-agency.github.io/bato-shared/img/text-drop/${img.src}`}
                            alt={`Image ${i + 1}`}
                            loading="lazy"
                            width={img.w}
                            height={img.h}
                        />
                    </div>
                ))}

                {[
                    'Art is not only',
                    'a form of',
                    'expression -',
                    'it is a way of',
                    'discovering',
                    'oneself',
                ].map((line, i) => (
                    <h1 key={i} className="flow-text-drop__line">
                        {line}
                    </h1>
                ))}
            </section>
        </>
    );
}
