import './section-head.scss'

type SectionHeadingProps = {
    eyebrow: string;
    title: string;
    highlight?: string;
    description?: string;
    number?: string;
    align?: "left" | "center";
    className?: string;
};

export default function SectionHeading({
    eyebrow,
    title,
    highlight,
    description,
    number,
    align = "left",
    className = "",
}: SectionHeadingProps) {
    return (
        <header
            className={`section-heading section-heading--${align} ${className} z-50`}
        >
            <div className="section-heading__eyebrow">
                <span className="section-heading__rule" />
                {number && (
                    <span className="section-heading__number">{number}</span>
                )}
                <span>{eyebrow}</span>
                <span className="section-heading__rule" />
            </div>

            <h2 className="section-heading__title">
                {title}
                {highlight && (
                    <>
                        {" "}
                        <span className="section-heading__highlight">
                            {highlight}
                        </span>
                    </>
                )}
            </h2>

            {description && (
                <p className="section-heading__description">{description}</p>
            )}

            <span className="section-heading__accent" aria-hidden="true" />
        </header>
    );
}
