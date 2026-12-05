import './link-btn.scss';
export default function AgencyLinks() {
    const links = [
        { text: "Discover the Agency", href: "https://google.com" },
        // { text: "View Projects", href: "https://google.com" },
        // { text: "Get in Touch", href: "https://google.com" },
    ];

    return (
        <span className="lbt-container">
            <ul className="lbt-ul">
                {links.map((link) => (
                    <li key={link.text}>
                        <a className="animated-arrow" href={link.href}>
                            <span className="the-arrow -left">
                                <span className="shaft" />
                            </span>

                            <span className="lbt-main">
                                <span className="lbt-text">{link.text}</span>

                                <span className="the-arrow -right">
                                    <span className="shaft" />
                                </span>
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
        </span>
    );
}
