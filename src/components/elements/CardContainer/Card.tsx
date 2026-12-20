'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './card.css'
import { SelectiveFocusSection } from './SelectiveFocusSection';


const sections = [
  {
    key: 'about',
    title: 'About Me',
    image:
      '/images/other/about.jpg',
    src: `/about`,
    note: "Explore Who I AM"
  },
  {
    key: 'experience',
    title: 'Experience',
    image: '/images/other/exp.webp',

    src: `/experience`,
    note: "Explore my journey"

  },
  {
    key: 'skills',
    title: 'SKILLS',
    image: '/images/other/skills.webp',

    src: `/skills`,
    note: "Explore my skills"

  },
  {
    key: 'projects',
    title: 'Projects',
    image: '/images/other/projects.jpg',
    src: `/projects`,
    note: "Explore my works and projects"

  },
];

gsap.registerPlugin(ScrollTrigger);


export type SectionData = {
  key: 'about' | 'experience' | 'skills' | 'projects';
  title: string;
  image: string;
  src: string;
  note: string;
};


const SelectiveFocus = () => {


  if (!sections.length) return null;

  return (
    <div className='sel-body'>
      {sections.map((section, index) => (
        <SelectiveFocusSection
          key={index}
          image={`${section.image}`}
          link={section.src}
          title={section.title}
          src={section.src}
          note={section.note}
        />
      ))}
    </div>
  );
};


export default SelectiveFocus;
