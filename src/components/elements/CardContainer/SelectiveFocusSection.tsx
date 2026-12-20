
import HomeLinks from "@/components/ui/HomeLinks/HomeLinks";
import { useSelectiveFocusGsap } from "@/hooks/useSelectiveFocusGsap";
import { useRef } from "react";

type Props = {
  image: string;
  link: string;
  title: string;
  src: string;
  text: string;
};

export const SelectiveFocusSection = ({
  image,
  link,
  title,
  src,
  text,
}: Props) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useSelectiveFocusGsap(sectionRef, true);

  return (
    <div ref={sectionRef} className="sel-body">
      <section className="maiin">
        <div className="contaiiner">
          <h2 className="filled-text">
            {title}
            <a href="/contact" className="inline-link" aria-label="Contact">
              ↗
            </a>
          </h2>

          <div className="home-btn">
            <HomeLinks text={text} link={link} />
          </div>

          <h2 className="outline-text">
            {title}
            <a href={src} className="inline-link" aria-label={`View ${title}`}>
              ↗
            </a>
          </h2>

          <img className="image oimg" src={image} alt={title} />
        </div>
      </section>
    </div>
  );
};
