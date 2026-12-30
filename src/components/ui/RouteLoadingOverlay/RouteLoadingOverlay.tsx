
"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function RouteLoadingOverlay() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        setVisible(false);
    }, [pathname, searchParams]);

    useEffect(() => {
        let fallbackTimer: ReturnType<typeof setTimeout> | undefined;

        const handleNavigation = (event: MouseEvent) => {
            if (
                event.defaultPrevented ||
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
            ) {
                return;
            }

            const target = event.target;
            if (!(target instanceof Element)) return;

            const link = target.closest("a[href]");
            if (!(link instanceof HTMLAnchorElement)) return;

            if (
                link.target === "_blank" ||
                link.hasAttribute("download") ||
                link.getAttribute("aria-disabled") === "true"
            ) {
                return;
            }

            const url = new URL(link.href, window.location.href);

            if (url.origin !== window.location.origin) return;

            const currentUrl = new URL(window.location.href);

            if (
                url.pathname === currentUrl.pathname &&
                url.search === currentUrl.search &&
                url.hash !== "" &&
                url.hash !== currentUrl.hash
            ) {
                return;
            }

            if (
                url.pathname === currentUrl.pathname &&
                url.search === currentUrl.search &&
                url.hash === currentUrl.hash
            ) {
                return;
            }

            setVisible(true);

            if (fallbackTimer) clearTimeout(fallbackTimer);

            // Prevent a stuck overlay if navigation never completes.
            fallbackTimer = setTimeout(() => {
                setVisible(false);
            }, 10000);
        };

        document.addEventListener("click", handleNavigation, true);

        return () => {
            document.removeEventListener("click", handleNavigation, true);
            if (fallbackTimer) clearTimeout(fallbackTimer);
        };
    }, []);

    useEffect(() => {
        if (visible) {
            document.documentElement.dataset.routeLoading = "true";
        } else {
            delete document.documentElement.dataset.routeLoading;
        }

        return () => {
            delete document.documentElement.dataset.routeLoading;
        };
    }, [visible]);

    if (!visible) return null;

    return (
        <div
            className="route-loading"
            role="status"
            aria-label="Loading page"
        >
            <div className="route-loading__content">
                <div className="route-loading__monogram" aria-hidden="true">
                    K<span>.</span>
                </div>

                <p className="route-loading__brand">
                    KHALED <span>ALKHARASHI</span>
                </p>

                <div className="route-loading__track" aria-hidden="true">
                    <span />
                </div>

                <p className="route-loading__message">
                    Preparing your experience
                </p>
            </div>

            <style>{`
        .route-loading {
          position: fixed;
          z-index: 99999;
          inset: 0;
          display: grid;
          place-items: center;
          padding: 1.5rem;
          background: #101722;
          color: #f1f3f5;
          font-family: var(--font-sans), Arial, sans-serif;
          animation: route-loading-enter 150ms ease-out both;
        }

        .route-loading__content {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .route-loading__monogram {
          display: grid;
          width: 68px;
          height: 68px;
          place-items: center;
          border: 1px solid rgba(212, 175, 105, 0.55);
          color: #ead7ae;
          font-family: var(--font-heading), Georgia, serif;
          font-size: 2.5rem;
        }

        .route-loading__monogram span {
          color: #d4af69;
        }

        .route-loading__brand {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          margin: 1.15rem 0 0;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.2em;
        }

        .route-loading__brand span {
          color: #8491a1;
          font-size: 0.6rem;
          font-weight: 500;
          letter-spacing: 0.28em;
        }

        .route-loading__track {
          position: relative;
          width: 170px;
          height: 2px;
          margin-top: 2.5rem;
          overflow: hidden;
          background: rgba(212, 175, 105, 0.16);
        }

        .route-loading__track span {
          position: absolute;
          inset: 0 auto 0 0;
          width: 40%;
          background: linear-gradient(
            90deg,
            transparent,
            #ead7ae,
            #d4af69
          );
          animation: route-loading-progress 1.1s ease-in-out infinite;
        }

        .route-loading__message {
          margin: 1rem 0 0;
          color: #b6c0cc;
          font-family: var(--font-heading), Georgia, serif;
          font-size: 1.05rem;
        }

        @keyframes route-loading-enter {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes route-loading-progress {
          from { transform: translateX(-110%); }
          to { transform: translateX(350%); }
        }

        @media (prefers-reduced-motion: reduce) {
          .route-loading,
          .route-loading__track span {
            animation: none;
          }

          .route-loading__track span {
            width: 100%;
            opacity: 0.7;
          }
        }
      `}</style>
        </div>
    );
}
