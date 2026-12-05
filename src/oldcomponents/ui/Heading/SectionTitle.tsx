'use client';
import { useRef } from "react";
import RevealText from "./RevealText";
import './sectiontitle.scss'

const SectionTitle = ({
    title,
}: {
    title: string;
    progressBgClass?: string;
}) => {
    const ref = useRef(null);

    // motion
    return (
        <div
            className="text-wo twelve relative overflow-hidden"
            ref={ref}
        >
            <h1>
                <RevealText word={title} animationType="whileInView" />
            </h1>
        </div>
    );
};

export default SectionTitle;