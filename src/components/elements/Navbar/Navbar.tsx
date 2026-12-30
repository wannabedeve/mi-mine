
// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import "./navbar.scss";
// import Line from "@/components/ui/Line/Line";
// import SocialLinks from "@/components/ui/Social/Social";


// const navLinks = [
//     { label: "Home", href: "/" },
//     { label: "About", href: "/about" },
//     { label: "Skills", href: "/skills" },
//     { label: "Experience", href: "/experience" },
//     { label: "Projects", href: "/projects" },
//     { label: "Blog", href: "/blog" },
// ];

// export default function Navbar() {
//     const pathname = usePathname();
//     const [menuOpen, setMenuOpen] = useState(false);
//     const [scrolled, setScrolled] = useState(false);

//     useEffect(() => {
//         const handleScroll = () => {
//             setScrolled(window.scrollY > 30);
//         };

//         const handleKeyDown = (event: KeyboardEvent) => {
//             if (event.key === "Escape") setMenuOpen(false);
//         };

//         handleScroll();

//         window.addEventListener("scroll", handleScroll, {
//             passive: true,
//         });
//         window.addEventListener("keydown", handleKeyDown);

//         return () => {
//             window.removeEventListener("scroll", handleScroll);
//             window.removeEventListener("keydown", handleKeyDown);
//         };
//     }, []);

//     useEffect(() => {
//         setMenuOpen(false);
//     }, [pathname]);

//     const isActive = (href: string) =>
//         href === "/"
//             ? pathname === "/"
//             : pathname === href || pathname.startsWith(`${href}/`);

//     return (
//         <header
//             className={`navbar ${scrolled ? "navbar--scrolled" : ""} ${menuOpen ? "navbar--open" : ""
//                 }`}
//         >
//             <nav className="navbar__container" aria-label="Main navigation">

//                 {/* Brand */}
//                 <Link href="/" className="navbar__brand" aria-label="Khaled AlKharashi home">
//                     <span className="navbar__brand-mark">K.</span>

//                     <span className="navbar__brand-name">
//                         KHALED
//                         <small className="mt-2">Full-Stack & IoT</small>
//                     </span>
//                 </Link>

//                 {/* Desktop navigation */}
//                 <div className="navbar__links">
//                     {navLinks.map((link, index) => (
//                         <Link
//                             key={link.href}
//                             href={link.href}
//                             className={`navbar__link ${isActive(link.href) ? "is-active" : ""
//                                 }`}
//                             aria-current={isActive(link.href) ? "page" : undefined}
//                         >
//                             <span className="navbar__link-number">
//                                 {String(index + 1).padStart(2, "0")}
//                             </span>
//                             {link.label}
//                         </Link>
//                     ))}
//                 </div>

//                 {/* Contact CTA */}
//                 {/* <Link href="/contact" className="navbar__contact">
//                     <span>Let's Talk</span>
//                     <span className="navbar__contact-arrow">↗</span>
//                 </Link> */}
//                 {/* <div
//                     className="navbar__contact"
//                 >
//                 </div> */}
//                 {/* Mobile toggle */}
//                 <button
//                     type="button"
//                     className="navbar__toggle"
//                     onClick={() => setMenuOpen((open) => !open)}
//                     aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
//                     aria-expanded={menuOpen}
//                     aria-controls="mobile-navigation"
//                 >
//                     <span />
//                     <span />
//                 </button>
//             </nav>

//             {/* Mobile navigation */}
//             <div
//                 id="mobile-navigation"
//                 className="navbar__mobile"
//                 aria-hidden={!menuOpen}
//                 inert={!menuOpen}
//             >
//                 <div className="navbar__mobile-inner">
//                     <span className="navbar__mobile-label">
//                         NAVIGATION / MENU
//                     </span>

//                     {navLinks.map((link, index) => (
//                         <Link
//                             key={link.href}
//                             href={link.href}
//                             className={`navbar__mobile-link ${isActive(link.href) ? "is-active" : ""
//                                 }`}
//                             tabIndex={menuOpen ? 0 : -1}
//                         >
//                             <span className="navbar__mobile-number">
//                                 0{index + 1}
//                             </span>
//                             <span>{link.label}</span>
//                             <span className="navbar__mobile-arrow">↗</span>
//                         </Link>
//                     ))}

//                     {/* <Link
//                         href="/contact"
//                         className="navbar__mobile-contact"
//                         tabIndex={menuOpen ? 0 : -1}
//                     >
//                         Start a conversation <span>↗</span>
//                     </Link> */}

//                     {/* <div
//                         className="navbar__mobile-contact mt-7"
//                         tabIndex={menuOpen ? 0 : -1}
//                     >
//                         <ContactButton />
//                     </div> */}
//                     {/* <br /> */}

//                     <div className="mx-auto">
//                         <SocialLinks showLabels={false} />
//                     </div>
//                     <span className="navbar__mobile-footer">
//                         FULL-STACK DEVELOPMENT · IoT INTEGRATION
//                     </span>
//                 </div>
//             </div>
//             <Line />
//         </header>
//     );
// }
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./navbar.scss";
import Line from "@/components/ui/Line/Line";
import SocialLinks from "@/components/ui/Social/Social";
import FloatingButton from "../Floating/Floating";

const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Skills", href: "/skills" },
    { label: "Experience", href: "/experience" },
    { label: "Projects", href: "/projects" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "#contact-id" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setMenuOpen(false);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    const isActive = (href: string) =>
        href === "/"
            ? pathname === "/"
            : pathname === href || pathname.startsWith(`${href}/`);

    return (
        <header
            className={`navbar ${scrolled ? "navbar--scrolled" : ""} ${menuOpen ? "navbar--open" : ""
                }`}
        >
            <nav className="navbar__container" aria-label="Main navigation">
                <Link href="/" className="navbar__brand" aria-label="Khaled AlKharashi home">
                    <span className="navbar__brand-mark">K.</span>
                    <span className="navbar__brand-name">
                        KHALED
                        <small className="mt-2">Full-Stack &amp; IoT</small>
                    </span>
                </Link>

                <div className="navbar__links">
                    {navLinks.map((link, index) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`navbar__link ${isActive(link.href) ? "is-active" : ""}`}
                            aria-current={isActive(link.href) ? "page" : undefined}
                        >
                            <span className="navbar__link-number">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="navbar__actions">
                    <FloatingButton compactOnMobile />

                    <button
                        type="button"
                        className="navbar__toggle"
                        onClick={() => setMenuOpen((open) => !open)}
                        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                    >
                        <span />
                        <span />
                    </button>
                </div>
            </nav>

            <div
                id="mobile-navigation"
                className="navbar__mobile"
                aria-hidden={!menuOpen}
                inert={!menuOpen}
            >
                <div className="navbar__mobile-inner">
                    <span className="navbar__mobile-label">NAVIGATION / MENU</span>

                    {navLinks.map((link, index) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`navbar__mobile-link ${isActive(link.href) ? "is-active" : ""
                                }`}
                            tabIndex={menuOpen ? 0 : -1}
                        >
                            <span className="navbar__mobile-number">0{index + 1}</span>
                            <span>{link.label}</span>
                            <span className="navbar__mobile-arrow">↗</span>
                        </Link>
                    ))}

                    <div className="mx-auto mt-6">
                        <SocialLinks showLabels={false} />
                    </div>

                    <span className="navbar__mobile-footer">
                        FULL-STACK DEVELOPMENT · IoT INTEGRATION
                    </span>
                </div>
            </div>

            <Line />
        </header>
    );
}