// 'use client'

// import { Handshake } from "lucide-react";

// // app/not-found.tsx
// export default function NotFound() {
//     return (
//         <div
//             style={{
//                 position: 'relative', // make sure it's above the background
//                 zIndex: 10,           // higher than animation
//                 minHeight: '100vh',
//                 display: 'flex',
//                 flexDirection: 'column',
//                 justifyContent: 'center',
//                 alignItems: 'center',
//                 color: '#fff',
//                 textAlign: 'center',
//                 padding: '2rem',
//             }}
//         >
//             <div>Khaled AlKharashi's Profile Greeting You <Handshake /> </div>
//             <h1 style={{ fontSize: '5rem', marginBottom: '1rem' }}>404</h1>
//             <p style={{ marginBottom: '2rem' }}>Page not found</p>
//             <a
//                 href="/"
//                 style={{
//                     padding: '0.75rem 1.5rem',
//                     backgroundColor: '#38bdf8',
//                     borderRadius: '8px',
//                     color: '#020617',
//                     textDecoration: 'none',
//                     fontWeight: 600,
//                 }}
//             >
//                 Go Home
//             </a>
//         </div>
//     );
// }

import { Handshake } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
    return (
        <>
            <main className="oh-not-found">
                <div className="oh-not-found__ambient" aria-hidden="true" />
                <div className="oh-not-found__grid" aria-hidden="true" />

                <section
                    className="oh-not-found__content"
                    aria-labelledby="not-found-title"
                >
                    <Link
                        href="/"
                        className="oh-not-found__brand"
                        aria-label="Return to homepage"
                    >
                        <span className="oh-not-found__brand-mark">K.</span>
                        <span className="oh-not-found__brand-name">
                            KHALED <span>ALKHARASHI</span>
                        </span>
                    </Link>

                    <div className="oh-not-found__art" aria-hidden="true">
                        <span className="oh-not-found__orbit oh-not-found__orbit--one" />
                        <span className="oh-not-found__orbit oh-not-found__orbit--two" />

                        <span className="oh-not-found__coordinate oh-not-found__coordinate--top">
                            ERROR / 404
                        </span>

                        <span className="oh-not-found__digit">4</span>

                        <div className="oh-not-found__core">
                            <svg
                                viewBox="0 0 100 100"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <circle
                                    cx="50"
                                    cy="50"
                                    r="37"
                                    stroke="currentColor"
                                    strokeWidth="0.8"
                                    strokeDasharray="3 5"
                                />
                                <path
                                    d="M35 38L44 47L35 56M48 56H65"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <circle cx="50" cy="50" r="45" stroke="currentColor" opacity=".15" />
                            </svg>
                        </div>

                        <span className="oh-not-found__digit">4</span>

                        <span className="oh-not-found__coordinate oh-not-found__coordinate--bottom">
                            ROUTE NOT FOUND
                        </span>

                        <span className="oh-not-found__cross oh-not-found__cross--one" />
                        <span className="oh-not-found__cross oh-not-found__cross--two" />
                    </div>

                    <div className="oh-not-found__message">
                        <span className="oh-not-found__eyebrow">
                            <span className="oh-not-found__status-dot" />
                            Khaled AlKharashi's Profile Greeting You <Handshake />
                        </span>

                        <h1 id="not-found-title">
                            This page took
                            <br />
                            an <span>unexpected turn.</span>
                        </h1>

                        <p className="oh-not-found__description">
                            The page you’re looking for may have moved, been removed,
                            or never existed. Let’s get you back on track.
                        </p>

                        <div className="oh-not-found__actions">
                            <Link href="/" className="oh-not-found__home">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M3.5 10.5L12 3.5L20.5 10.5M5.5 9.5V20H18.5V9.5M9.5 20V13.5H14.5V20"
                                        stroke="currentColor"
                                        strokeWidth="1.6"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                                Back to Homepage
                                <span aria-hidden="true">↗</span>
                            </Link>

                            <Link href="/" className="oh-not-found__secondary">
                                Explore my portfolio
                            </Link>
                        </div>
                    </div>

                    <footer className="oh-not-found__footer">
                        <span>404 — PAGE NOT FOUND</span>
                        <span className="oh-not-found__footer-divider" />
                        <span>LET’S FIND A BETTER DIRECTION</span>
                    </footer>
                </section>
            </main>

            <style>{`
        .oh-not-found {
          --nf-bg: #101722;
          --nf-surface: #151f2c;
          --nf-gold: #d4af69;
          --nf-gold-light: #ead7ae;
          --nf-text: #f1f3f5;
          --nf-muted: #a6b2c0;
          --nf-dim: #758395;
          --nf-border: rgba(212, 175, 105, 0.2);

          position: relative;
          isolation: isolate;
          display: grid;
          min-height: 100svh;
          overflow: hidden;
          place-items: center;
          padding: clamp(1.25rem, 4vw, 3.5rem);
          background:
            radial-gradient(
              ellipse at 50% 44%,
              rgba(32, 44, 59, 0.46),
              transparent 55%
            ),
            var(--nf-bg);
          color: var(--nf-text);
          font-family: var(--font-sans), Arial, sans-serif;
        }

        .oh-not-found *,
        .oh-not-found *::before,
        .oh-not-found *::after {
          box-sizing: border-box;
        }

        .oh-not-found__ambient {
          position: absolute;
          z-index: -2;
          top: 50%;
          left: 50%;
          width: min(80vw, 850px);
          aspect-ratio: 1;
          border: 1px solid rgba(212, 175, 105, 0.055);
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(212, 175, 105, 0.055),
            transparent 68%
          );
          transform: translate(-50%, -50%);
          pointer-events: none;
        }

        .oh-not-found__grid {
          position: absolute;
          z-index: -1;
          inset: 0;
          background-image:
            linear-gradient(rgba(182, 192, 204, 0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(182, 192, 204, 0.025) 1px, transparent 1px);
          background-size: 64px 64px;
          mask-image: linear-gradient(
            to bottom,
            transparent,
            black 22%,
            black 78%,
            transparent
          );
          pointer-events: none;
        }

        .oh-not-found__content {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          max-width: 1050px;
          margin-inline: auto;
        }

        .oh-not-found__brand {
          display: inline-flex;
          align-items: center;
          align-self: flex-start;
          gap: 0.85rem;
          color: var(--nf-text);
          text-decoration: none;
        }

        .oh-not-found__brand-mark {
          display: grid;
          width: 43px;
          height: 43px;
          place-items: center;
          border: 1px solid rgba(212, 175, 105, 0.55);
          color: var(--nf-gold-light);
          font-family: var(--font-heading), Georgia, serif;
          font-size: 1.45rem;
          line-height: 1;
        }

        .oh-not-found__brand-name {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.14em;
        }

        .oh-not-found__brand-name span {
          color: var(--nf-muted);
          font-size: 0.61rem;
          font-weight: 500;
          letter-spacing: 0.2em;
        }

        .oh-not-found__art {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: min(100%, 580px);
          height: clamp(190px, 27vw, 290px);
          margin: clamp(1.5rem, 4vw, 3rem) 0 0;
          color: var(--nf-gold);
        }

        .oh-not-found__digit {
          position: relative;
          z-index: 1;
          font-family: var(--font-heading), Georgia, serif;
          font-size: clamp(8.5rem, 24vw, 15rem);
          font-weight: 300;
          line-height: 0.9;
          letter-spacing: -0.09em;
          color: transparent;
          background: linear-gradient(
            145deg,
            #f3e5c5 5%,
            #d4af69 43%,
            #806039 100%
          );
          background-clip: text;
          -webkit-background-clip: text;
          filter: drop-shadow(0 12px 35px rgba(212, 175, 105, 0.08));
        }

        .oh-not-found__core {
          position: relative;
          z-index: 2;
          display: grid;
          flex: 0 0 auto;
          width: clamp(72px, 13vw, 112px);
          aspect-ratio: 1;
          margin-inline: clamp(0.5rem, 2vw, 1.25rem);
          place-items: center;
          border: 1px solid rgba(212, 175, 105, 0.4);
          border-radius: 50%;
          background: rgba(16, 23, 34, 0.94);
          box-shadow:
            0 0 0 8px rgba(212, 175, 105, 0.035),
            0 0 50px rgba(212, 175, 105, 0.08);
          color: var(--nf-gold-light);
        }

        .oh-not-found__core svg {
          width: 78%;
          height: 78%;
        }

        .oh-not-found__orbit {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 80%;
          height: 70%;
          border: 1px solid rgba(212, 175, 105, 0.12);
          border-radius: 50%;
          transform: translate(-50%, -50%) rotate(-23deg);
          pointer-events: none;
        }

        .oh-not-found__orbit--two {
          width: 62%;
          height: 100%;
          border-color: rgba(182, 192, 204, 0.08);
          transform: translate(-50%, -50%) rotate(32deg);
        }

        .oh-not-found__coordinate {
          position: absolute;
          color: var(--nf-dim);
          font-family: "SFMono-Regular", Consolas, monospace;
          font-size: 0.62rem;
          letter-spacing: 0.16em;
        }

        .oh-not-found__coordinate--top {
          top: 5%;
          right: 7%;
        }

        .oh-not-found__coordinate--bottom {
          bottom: 4%;
          left: 6%;
        }

        .oh-not-found__cross {
          position: absolute;
          width: 11px;
          height: 11px;
          opacity: 0.65;
        }

        .oh-not-found__cross::before,
        .oh-not-found__cross::after {
          position: absolute;
          top: 50%;
          left: 50%;
          content: "";
          background: var(--nf-gold);
          transform: translate(-50%, -50%);
        }

        .oh-not-found__cross::before {
          width: 11px;
          height: 1px;
        }

        .oh-not-found__cross::after {
          width: 1px;
          height: 11px;
        }

        .oh-not-found__cross--one {
          top: 22%;
          left: 13%;
        }

        .oh-not-found__cross--two {
          right: 15%;
          bottom: 19%;
        }

        .oh-not-found__message {
          display: flex;
          flex-direction: column;
          align-items: center;
          max-width: 650px;
          margin-top: clamp(0.75rem, 2vw, 1.5rem);
          text-align: center;
        }

        .oh-not-found__eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.65rem;
          color: var(--nf-gold);
          font-size: 0.66rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          line-height: 1.6;
        }

        .oh-not-found__status-dot {
          width: 6px;
          height: 6px;
          flex: 0 0 auto;
          border-radius: 50%;
          background: var(--nf-gold);
          box-shadow: 0 0 12px rgba(212, 175, 105, 0.5);
        }

        .oh-not-found__message h1 {
          margin: 1.2rem 0 0;
          color: var(--nf-text);
          font-family: var(--font-heading), Georgia, serif;
          font-size: clamp(2.6rem, 6vw, 4.6rem);
          font-weight: 400;
          letter-spacing: -0.045em;
          line-height: 1.08;
          text-wrap: balance;
        }

        .oh-not-found__message h1 span {
          color: var(--nf-gold-light);
          font-style: italic;
        }

        .oh-not-found__description {
          max-width: 490px;
          margin: 1.15rem 0 0;
          color: var(--nf-muted);
          font-size: clamp(0.9rem, 1.5vw, 1rem);
          line-height: 1.85;
          text-wrap: pretty;
        }

        .oh-not-found__actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 1rem 1.6rem;
          margin-top: 2rem;
        }

        .oh-not-found__home {
          display: inline-flex;
          min-height: 52px;
          align-items: center;
          justify-content: center;
          gap: 0.8rem;
          padding: 0.9rem 1.25rem;
          border: 1px solid var(--nf-gold);
          background: linear-gradient(
            135deg,
            #ead7ae,
            #d4af69
          );
          color: #101722;
          font-size: 0.83rem;
          font-weight: 800;
          text-decoration: none;
          transition:
            background 250ms ease,
            border-color 250ms ease,
            box-shadow 250ms ease,
            transform 250ms ease;
        }

        .oh-not-found__home svg {
          width: 19px;
          height: 19px;
          flex: 0 0 auto;
        }

        .oh-not-found__home > span {
          margin-left: 0.2rem;
          font-size: 1rem;
          transition: transform 250ms ease;
        }

        .oh-not-found__secondary {
          padding: 0.6rem 0;
          border-bottom: 1px solid var(--nf-border);
          color: var(--nf-muted);
          font-size: 0.82rem;
          font-weight: 600;
          text-decoration: none;
          transition:
            color 250ms ease,
            border-color 250ms ease;
        }

        .oh-not-found__footer {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          width: 100%;
          margin-top: clamp(2.5rem, 6vw, 4.5rem);
          padding-top: 1.2rem;
          border-top: 1px solid rgba(182, 192, 204, 0.1);
          color: var(--nf-dim);
          font-family: "SFMono-Regular", Consolas, monospace;
          font-size: 0.59rem;
          letter-spacing: 0.12em;
          text-align: center;
        }

        .oh-not-found__footer-divider {
          width: 3px;
          height: 3px;
          border-radius: 50%;
          background: var(--nf-gold);
        }

        .oh-not-found a:focus-visible {
          outline: 2px solid var(--nf-gold-light);
          outline-offset: 5px;
        }

        @media (hover: hover) {
          .oh-not-found__home:hover {
            border-color: var(--nf-gold-light);
            box-shadow: 0 8px 30px rgba(212, 175, 105, 0.16);
            transform: translateY(-2px);
          }

          .oh-not-found__home:hover > span {
            transform: translate(2px, -2px);
          }

          .oh-not-found__secondary:hover {
            border-color: var(--nf-gold);
            color: var(--nf-gold-light);
          }

          .oh-not-found__brand:hover .oh-not-found__brand-mark {
            background: rgba(212, 175, 105, 0.08);
          }
        }

        @media (max-width: 600px) {
          .oh-not-found {
            padding: 1.25rem 1.1rem;
          }

          .oh-not-found__brand-mark {
            width: 38px;
            height: 38px;
          }

          .oh-not-found__art {
            height: clamp(170px, 47vw, 230px);
            margin-top: 2.2rem;
          }

          .oh-not-found__digit {
            font-size: clamp(7rem, 29vw, 10rem);
          }

          .oh-not-found__core {
            width: clamp(65px, 19vw, 85px);
            margin-inline: 0.45rem;
          }

          .oh-not-found__coordinate {
            font-size: 0.52rem;
            letter-spacing: 0.1em;
          }

          .oh-not-found__coordinate--top {
            right: 0;
          }

          .oh-not-found__coordinate--bottom {
            left: 0;
          }

          .oh-not-found__message {
            margin-top: 1rem;
          }

          .oh-not-found__eyebrow {
            font-size: 0.58rem;
            letter-spacing: 0.14em;
          }

          .oh-not-found__message h1 {
            margin-top: 1rem;
            font-size: clamp(2.5rem, 10vw, 3.5rem);
            letter-spacing: -0.035em;
          }

          .oh-not-found__description {
            max-width: 390px;
            margin-top: 1rem;
            font-size: 0.9rem;
            line-height: 1.75;
          }

          .oh-not-found__actions {
            gap: 1.15rem;
            margin-top: 1.6rem;
          }

          .oh-not-found__home {
            min-height: 49px;
            padding: 0.8rem 1rem;
            font-size: 0.78rem;
          }

          .oh-not-found__footer {
            margin-top: 2.5rem;
            font-size: 0.52rem;
          }
        }

        @media (max-width: 360px) {
          .oh-not-found__brand-name {
            font-size: 0.68rem;
          }

          .oh-not-found__brand-name span {
            font-size: 0.55rem;
          }

          .oh-not-found__art {
            height: 165px;
          }

          .oh-not-found__digit {
            font-size: 6.7rem;
          }

          .oh-not-found__core {
            width: 58px;
            margin-inline: 0.3rem;
          }

          .oh-not-found__actions {
            flex-direction: column;
            gap: 0.8rem;
          }

          .oh-not-found__home {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .oh-not-found *,
          .oh-not-found *::before,
          .oh-not-found *::after {
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
        </>
    );
}
