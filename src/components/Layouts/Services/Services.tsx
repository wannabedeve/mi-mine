// 'use client';

// import Header from '../ui/Header/Header';
// import './services.scss'
// const headlines: string[] = [
//     'Explore our world',
//     'View all its beauty',
//     'Take lots of photos',
//     'Each one of them pretty',
// ];

// export default function Services() {
//     return (
//         <>
//             <Header
//                 textPage='About'
//                 textHead='I Build Software That Businesses Actually Use Daily'
//             />
//             {/* HERO SECTIONS */}
//             {headlines.map((headline, index) => (
//                 <>
//                     <section className="service-hero" key={index}>
//                         <div className="service-hero-inner" id={`section-${index}`}>
//                             <figure className='service-figure' />
//                             <h2 className="service-hero__title">{headline}</h2>
//                         </div>
//                     </section>

//                     {/* CONTENT SECTION */}
//                     <section className="service-content">
//                         <article className="service-content__inner">
//                             <h1 className="service-content__title">Some Happy Little Text</h1>
//                             <h3 className="service-content__author">By Bob Ross</h3>

//                             <p>
//                                 A thin paint will stick to a thick paint. The shadows are just like
//                                 the highlights, but we're going in the opposite direction. When you
//                                 do it your way you can go anywhere you choose.
//                             </p>

//                             <p>
//                                 You have to make almighty decisions when you're the creator. When
//                                 you buy that first tube of paint it gives you an artist license.
//                                 There we go. The little tiny Tim easels will let you down. Let's just
//                                 drop a little Evergreen right here.
//                             </p>

//                             <p>
//                                 Trees grow in all kinds of ways. They're not all perfectly straight.
//                                 Not every limb is perfect. I really believe that if you practice
//                                 enough you could paint the 'Mona Lisa' with a two-inch brush. Just
//                                 pretend you are a whisper floating across a mountain. This is your
//                                 world, whatever makes you happy you can put in it. Go crazy.
//                             </p>

//                             <p>
//                                 The first step to doing anything is to believe you can do it. See it
//                                 finished in your mind before you ever start. We'll play with clouds
//                                 today. Every single thing in the world has its own personality - and
//                                 it is up to you to make friends with the little rascals. Don't kill
//                                 all your dark areas - you need them to show the light. We don't want
//                                 to set these clouds on fire. Every day I learn.
//                             </p>

//                             <blockquote className='service-blockquote'>
//                                 When you do it your way you can go anywhere you choose.
//                             </blockquote>

//                             <p>
//                                 Let's get wild today. Once you learn the technique, ohhh! Turn you
//                                 loose on the world; you become a tiger. This is probably the
//                                 greatest thing to happen in my life - to be able to share this with
//                                 you.
//                             </p>

//                             <p>
//                                 I'm a water fanatic. I love water. This is gonna be a happy little
//                                 seascape. Put light against light - you have nothing. Put dark
//                                 against dark - you have nothing. It's the contrast of light and
//                                 dark that each give the other one meaning. Let's put a touch more of
//                                 the magic here. I'm going to mix up a little color. We’ll use Van
//                                 Dyke Brown, Permanent Red, and a little bit of Prussian Blue.
//                             </p>

//                             <p>
//                                 And that's when it becomes fun - you don't have to spend your time
//                                 thinking about what's happening - you just let it happen. Let all
//                                 these things just sort of happen. Don't fight it, use what happens.
//                                 Let's put some happy little bushes on the other side now.
//                             </p>

//                             <blockquote className='service-blockquote'>Don't fight it, use what happens.</blockquote>

//                             <p>
//                                 If we're going to have animals around we all have to be concerned
//                                 about them and take care of them. I'll go over the colors one more
//                                 time that we use: Titanium white, Thalo green, Prussian blue, Van
//                                 Dyke brown, Alizarin crimson, Sap green, Cad yellow, and Permanent
//                                 red. Anytime you learn something your time and energy are not
//                                 wasted. This is your world. We want to use a lot pressure while
//                                 using no pressure at all. Just let go - and fall like a little
//                                 waterfall.
//                             </p>

//                             <p>
//                                 Let's build some happy little clouds up here. Everyone is going to
//                                 see things differently - and that's the way it should be. Let's do
//                                 that again. A tree needs to be your friend if you're going to paint
//                                 him. That's why I paint - because I can create the kind of world I
//                                 want - and I can make this world as happy as I want it.
//                             </p>
//                         </article>
//                     </section>

//                 </>
//             ))}


//         </>
//     );
// }

'use client';

import { Fragment } from 'react';
// import Header from '../ui/Header/Header';
import './services.scss';
// import Marker from '../Marker/Marker';

const headlines: string[] = [
    'Explore our world',
    'View all its beauty',
    'Take lots of photos',
    'Each one of them pretty',
];

export default function Services() {
    return (
        <>
            {/* <Header
                textPage="About"
                textHead="A Software-Oriented Approach to IoT Integration and Web Development"

            /> */}


            {/* HERO SECTION */}
            <section
                className={'service-hero service-hero--1'}
            >
                <div className="service-hero-inner">
                    <figure
                        className="service-figure"
                        aria-hidden="true"
                    />

                    <h2 className="service-hero__title">
                        Explore Who I Am and What I Do
                    </h2>
                </div>
            </section>

            {/* CONTENT SECTION */}
            <section className="service-content">
                <article className="service-content__inner">
                    <h1 className="service-content__title">
                        Khaled AlKharashi
                        <br />
                        Full-Stack Web Developer and IoT Integration Engineer
                    </h1>

                    <h3 className="service-content__author">
                        About Me
                    </h3>

                    {/* Keep your existing paragraphs and blockquotes here */}
                    <p>
                        I'm Khaled Ahmed ElKharashy,
                        a developer whose professional background spans full-stack web development,
                        network support, and electronics,
                        supported by specialized training in Internet of Things application development
                        through the Information Technology Institute (ITI) in Egypt.
                    </p>

                    <blockquote className="service-blockquote">
                        specialized training in
                        Internet of Things application development through the
                        Information Technology Institute (ITI) in Egypt
                    </blockquote>
                    <p>
                        My expertise encompasses a wide range of technologies, including
                        React, Next.js, Node.js, Express.js, MongoDB, MySQL, and PostgreSQL,
                        as well as proficiency in HTML, CSS, JavaScript, TypeScript, and Python.
                    </p>

                    <p>
                        My main professional direction is IoT Integration.
                        I'm interested in how connected systems work as a whole: how devices communicate,
                        how data moves through networks,
                        how backend services process that data, and how applications turn it into useful information.
                    </p>
                    <p>
                        Rather than approaching IoT only from the hardware side,
                        I bring a software-oriented perspective to connected applications.
                        My full-stack development background gives me a foundation in application logic, APIs, databases,
                        and user interfaces. My network support experience helps me understand connectivity, troubleshooting,
                        and communication between systems. My electronics and embedded-systems
                        background adds context for working with sensors,
                        microcontrollers, and physical devices.
                    </p>
                </article>
            </section>
            {/* HERO SECTION */}
            <section
                className={'service-hero service-hero--1'}
            >
                <div className="service-hero-inner">
                    <figure
                        className="service-figure"
                        aria-hidden="true"
                    />

                    <h2 className="service-hero__title">
                        My Professional Journey
                    </h2>
                </div>
            </section>

            {/* CONTENT SECTION */}
            <section className="service-content">
                <article className="service-content__inner">
                    <h1 className="service-content__title">
                        From electronics to connectivity and software
                    </h1>

                    <h3 className="service-content__author">
                        By Bob Ross
                    </h3>

                    {/* Keep your existing paragraphs and blockquotes here */}
                    <p>
                        My early experience as an Electronics Technician developed my troubleshooting approach
                        and familiarity with electronic devices and diagnostic tools. I then worked in network support,
                        where connectivity, technical investigation,
                        and resolving user-facing issues became central parts of my experience.
                    </p>
                    <p>
                        Later, I moved into full-stack web development, working on software applications
                        in a professional environment.
                        Alongside this progression, my ITI training in Internet of Things application development and
                        my IoT-related
                        portfolio projects helped shape my interest in connecting software, devices, and data.
                    </p>
                    <p>
                        These experiences contribute different perspectives to my current direction:
                        software development for application logic, networking for connectivity,
                        and electronics and embedded systems for understanding the device layer.
                    </p>
                    <blockquote className="service-blockquote">
                        When you do it your way you can go anywhere
                        you choose.
                    </blockquote>
                </article>
            </section>
            {/* HERO SECTION */}
            <section
                className={'service-hero service-hero--1'}
            >
                <div className="service-hero-inner">
                    <figure
                        className="service-figure"
                        aria-hidden="true"
                    />

                    <h2 className="service-hero__title">
                        "headline"
                    </h2>
                </div>
            </section>

            {/* CONTENT SECTION */}
            <section className="service-content">
                <article className="service-content__inner">
                    <h1 className="service-content__title">
                        What Interests Me About IoT
                    </h1>

                    <h3 className="service-content__author">
                        By Bob Ross
                    </h3>

                    {/* Keep your existing paragraphs and blockquotes here */}
                    <p>
                        IoT integration is especially interesting to me because it combines
                        several engineering disciplines. A connected solution is not just a sensor or a dashboard;
                        it involves communication, data handling, application behavior, and dependable interaction between
                        components.
                    </p>

                    <blockquote className="service-blockquote">
                        I'm particularly interested in:
                    </blockquote>
                    <ul className="service-content__list">
                        <li>Device-to-platform communication: Understanding how connected devices exchange data using protocols such as MQTT and HTTP.</li>
                        <li>Backend integration: Building or integrating APIs, databases, and services that receive, process, and expose application data.</li>
                        <li>Monitoring and visualization: Presenting device states, location information, and sensor readings through useful application interfaces.</li>
                        <li>Event handling and alerts: Designing application workflows around thresholds, status changes, and significant events.</li>
                        <li>Connectivity and troubleshooting: Applying networking knowledge to investigate communication issues across connected systems.</li>
                    </ul>

                </article>
            </section>


            {/* HERO SECTION */}
            <section
                className={'service-hero service-hero--1'}
            >
                <div className="service-hero-inner">
                    <figure
                        className="service-figure"
                        aria-hidden="true"
                    />

                    <h2 className="service-hero__title">
                        "headline"
                    </h2>
                </div>
            </section>

            {/* CONTENT SECTION */}
            <section className="service-content">
                <article className="service-content__inner">
                    <h1 className="service-content__title">
                        How I Approach Problems
                    </h1>

                    <h3 className="service-content__author">
                        By Bob Ross
                    </h3>

                    {/* Keep your existing paragraphs and blockquotes here */}
                    <p>
                        I approach technical problems by breaking them into manageable components, identifying where information or communication may be failing, and testing assumptions systematically.
                        <br />
                        My software development experience supports application-level investigation and debugging. My network support background contributes a troubleshooting mindset, while my electronics experience helps me understand that problems can originate at different layers of a connected system.
                        <br />
                        I aim to keep learning, document technical decisions clearly, and distinguish between what has been tested, what is still experimental, and what needs further validation.
                    </p>

                    <blockquote className="service-blockquote">
                        I'm particularly interested in:
                    </blockquote>
                    <ul className="service-content__list">
                        <li>Device-to-platform communication: Understanding how connected devices exchange data using protocols such as MQTT and HTTP.</li>
                        <li>Backend integration: Building or integrating APIs, databases, and services that receive, process, and expose application data.</li>
                        <li>Monitoring and visualization: Presenting device states, location information, and sensor readings through useful application interfaces.</li>
                        <li>Event handling and alerts: Designing application workflows around thresholds, status changes, and significant events.</li>
                        <li>Connectivity and troubleshooting: Applying networking knowledge to investigate communication issues across connected systems.</li>
                    </ul>

                </article>
            </section>

        </>
    );
}
