'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './card.css'
import { SelectiveFocusSection } from './SelectiveFocusSection';


const sections = [
  {
    key: "about",
    title: "About Me",
    image: "/images/other/about.jpg",
    src: "/about",
    text: "Explore who I am",
  },
  {
    key: "experience",
    title: "Experience",
    image: "/images/other/exp.webp",
    src: "/experience",
    text: "Explore my professional work",
  },
  {
    key: "skills",
    title: "Skills",
    image: "/images/other/skills.webp",
    src: "/skills",
    text: "Explore my technical skills",
  },
  {
    key: "projects",
    title: "Projects",
    image: "/images/other/projects.jpg",
    src: "/projects",
    text: "Explore my projects",
  },
];

gsap.registerPlugin(ScrollTrigger);


export type SectionData = {
  key: 'about' | 'experience' | 'skills' | 'projects';
  title: string;
  image: string;
  src: string;
  text: string;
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
          text={section.text}
        />
      ))}
    </div>
  );
};


export default SelectiveFocus;





// /* *{
// 	/* margin: 0;
// 	box-sizing: border-box; */
// /* text-decoration: none;
// 	list-style-type: none;
// 	letter-spacing: 1.2px ; */
// /* 	-webkit-font-smoothing: antialiased; */
// /* }

// body{
// 	font-family: 'Poppins', sans-serif ; */
// /* background-color: #121212 ; */
// /* overflow-x: hidden;
// 	overflow-y: scroll;
// 	color: #fff ;
// }

// .maiin {
//   padding: clamp(24px, 5vw, 60px);
//   height: 100vh;
//   position: relative;
//   width: 100%;
//   margin-left: 10%; */
// /* overflow: hidden; */
// /* } */

// /* Text */
// /* .filled-text,
// .outline-text {
//   position: absolute;
//   top: 25%; */
// /* left: -10%; */
// /* font-size: clamp(48px, 10vw, 100px);
//   font-weight: 600;
//   white-space: nowrap;
// }

// .outline-text {
//   z-index: 3;
//   -webkit-text-stroke: 3px ghostwhite;
//   color: transparent;
// }

// .filled-text {
//   z-index: 1;
// } */

// /* Image */
// /* .oimg {
//   position: absolute;
//   top: 15%;
//   left: 50%;
//   transform: translateX(0);
//   height: clamp(220px, 40vw, 400px);
//   width: auto;
//   z-index: 2;
// }

// @media (max-width: 1024px) {
//   .filled-text,
//   .outline-text {
//     left: 5%;
//     top: 30%;
//     font-size: clamp(42px, 9vw, 80px);
//   }

//   .oimg {
//     left: 45%;
//     height: clamp(200px, 35vw, 320px);
//   }
//   .maiin{
//   margin-left: -25%;

//   }
// }


// @media (max-width: 768px) {
//   .maiin {
//     display: flex;
//     align-items: center;
//     justify-content: center;
//   margin-left: 0;

//   }

//   .contaiiner {
//     position: relative;
//     display: flex;
//     flex-direction: column;
//     align-items: center;
//     gap: 24px;
//   }

//   .filled-text,
//   .outline-text {
//     position: relative;
//     top: auto;
//     left: auto;
//     font-size: clamp(32px, 10vw, 56px);
//     text-align: center;
//   }

//   .oimg {
//     position: relative;
//     top: auto;
//     left: auto;
//     transform: none;
//     height: clamp(180px, 60vw, 260px);
//   }
// }
// .th1 {
//   text-align: center; */
// /* font-size: clamp(28px, 8vw, 60px);
//   padding: clamp(32px, 6vw, 80px); */
// /* }  */

// /*

// * {
//   box-sizing: border-box;
//   text-decoration: none;
//   list-style: none;
//   letter-spacing: 1.2px;
// } */

// .sel-body {
//   font-family: "Poppins", sans-serif;
//   overflow-x: hidden;
//   overflow-y: auto;
//   color: #fff;
//   margin-left: 5%;
// }

// /* =========================
//    MAIN WRAPPER
// ========================= */
// .maiin {
//   position: relative;
//   width: 100%;
//   min-height: 100vh;
//   padding: clamp(24px, 5vw, 60px);

//   display: flex;
//   align-items: center;
//   justify-content: flex-start;
// }

// /* =========================
//    CONTENT CONTAINER
// ========================= */
// .contaiiner {
//   position: relative;
//   width: 100%;
//   max-width: 1400px;
//   margin: 0 auto;
// }

// /* =========================
//    TEXT
// ========================= */
// .filled-text,
// .outline-text {
//   position: absolute;
//   top: 25%;
//   left: 0;

//   font-size: clamp(48px, 9vw, 100px);
//   /* font-weight: 600; */
//   letter-spacing: 0.2rem;
//   white-space: nowrap;
//   /* line-height: 1; */
// }

// .outline-text {
//   z-index: 3;
//   color: transparent;
//   -webkit-text-stroke: 3px ghostwhite;
// }

// .filled-text {
//   z-index: 1;
// }

// /* =========================
//    IMAGE
// ========================= */
// .oimg {
//   position: absolute;
//   top: 15%;
//   left: 50%;
//   transform: translateX(-10%);
//   height: clamp(220px, 38vw, 420px);
//   width: auto;
//   z-index: 2;
//   opacity: 0.8;
// }

// .inline-link {
//   display: inline-flex;
//   align-items: center;
//   justify-content: center;

//   margin-left: clamp(8px, 1.5vw, 20px);

//   font-size: 0.4em;
//   font-weight: 600;

//   color: #9dc3f7;
//   text-decoration: none;

//   opacity: 0.8;
//   transition:
//     opacity 0.2s ease,
//     transform 0.2s ease;
// }

// .inline-link:hover {
//   opacity: 1;
//   transform: translateY(-2px);
// }

// /* Outline version */
// .outline-text .inline-link {
//   color: transparent;
//   -webkit-text-stroke: 2px ghostwhite;
// }

// .home-btn {
//   margin-top: 20%;
//   margin-left: 15%;
// }

// /* Mobile adjustment */
// @media (max-width: 768px) {
//   .inline-link {
//     font-size: 0.5em;
//   }
// }

// /* =========================
//    TABLET (≤1024px)
// ========================= */
// @media (max-width: 1024px) {
//   .filled-text,
//   .outline-text {
//     top: 30%;
//     font-size: clamp(42px, 8vw, 80px);
//   }

//   .home-btn {
//     margin-top: -20%;
//     margin-left: 35%;
//   }

//   .oimg {
//     top: 20%;
//     transform: translateX(-20%);
//     height: clamp(200px, 34vw, 320px);
//   }
// }

// /* =========================
//    MOBILE (≤768px)
// ========================= */
// @media (max-width: 768px) {
//   .maiin {
//     align-items: center;
//     justify-content: center;
//   }

//   .home-btn {
//     margin-top: -70%;
//     margin-left: -3%;
//   }

//   .sel-body {
//     margin-left: 0;
//   }

//   .contaiiner {
//     display: flex;
//     flex-direction: column;
//     align-items: center;
//     gap: 24px;
//   }

//   .filled-text,
//   .outline-text {
//     position: relative;
//     inset: auto;
//     text-align: center;
//     font-size: clamp(32px, 10vw, 56px);
//   }

//   .oimg {
//     position: relative;
//     inset: auto;
//     transform: none;
//     height: clamp(180px, 60vw, 260px);
//   }
// }

// @media (max-width: 550px) {
//   .outline-text {
//     z-index: 3;
//     color: white;
//     /* -webkit-text-stroke: 3px ghostwhite; */
//   }
// }

// /* =========================
//    OPTIONAL TITLE
// ========================= */
// .th1 {
//   text-align: center;
// }






