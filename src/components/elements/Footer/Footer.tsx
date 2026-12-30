import Link from "next/link";
import "./footer.scss";
import SocialLinks from "@/components/ui/Social/Social";

const navigation = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Experience", href: "/experience" },
    { label: "Projects", href: "/projects" },
    { label: "Blogs", href: "/blog" },
    { label: "Contact", href: "#contact-id" },
];

// const socials = [
//     {
//         label: "LinkedIn",
//         href: "https://www.linkedin.com/in/khaled-al-kharashi-10653b247/",
//         icon: "in",
//     },
//     {
//         label: "GitHub",
//         href: "https://github.com/KhaledAhmedA",
//         icon: "gh",
//     },
//     {
//         label: "Email",
//         href: "https://mail.google.com/mail/?view=cm&fs=1&to=khaled.ahmed.alkharashi%40gmail.com&su=Portfolio%20Inquiry",
//         icon: "@",
//     },
// ];

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="site-footer">
            <div className="site-footer__glow" aria-hidden="true" />

            <div className="site-footer__inner">
                <div className="site-footer__top">
                    <div className="site-footer__brand">
                        <Link href="#home" className="site-footer__logo">
                            K<span>&nbsp;.</span>
                        </Link>

                        <h2>
                            Khaled <span>AlKharashi</span>
                        </h2>

                        <p className="site-footer__role">
                            Full-Stack Developer <span>·</span> IoT Integration
                        </p>

                        <p className="site-footer__description">
                            Connecting devices, software, and networks to build meaningful
                            digital experiences.
                        </p>
                    </div>

                    <div className="site-footer__navigation">
                        <h3>Explore</h3>

                        <nav aria-label="Footer navigation">
                            {navigation.map((item) => (
                                <Link key={item.label} href={item.href} target="_blank">
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <div className="site-footer__connect">
                        <h3>Let&apos;s Connect</h3>

                        <p>
                            Have an idea, a project, or an opportunity? Let&apos;s make
                            something worthwhile.
                        </p>

                        <a
                            className="site-footer__email"
                            href="#contact-id"
                            rel="noopener noreferrer"
                        >
                            Start a conversation
                            <span aria-hidden="true">↗</span>
                        </a>

                        <div className="site-footer__socials">
                            {/* {socials.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    title={social.label}
                                >
                                    {social.icon}
                                </a>
                            ))} */}
                            <SocialLinks showLabels={false} />

                        </div>
                    </div>
                </div>

                <div className="site-footer__bottom">
                    <p>
                        © {year} <span>Khaled AlKharashi</span>. All rights reserved.
                    </p>

                    <p className="site-footer__crafted">
                        Designed with <span aria-label="care">✦</span> and precision.
                    </p>

                    <a className="site-footer__back-top" href="#home">
                        Back to top <span aria-hidden="true">↑</span>
                    </a>
                </div>
            </div>
        </footer>
    );
}