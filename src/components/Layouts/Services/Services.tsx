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
import Line from '@/components/ui/Line/Line';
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
                        About Me
                    </h2>
                </div>
            </section>

            {/* CONTENT SECTION */}
            <section className="service-content">
                <article className="service-content__inner">
                    <h1 className="service-content__title">
                        Connecting Software, Devices, and Networks
                    </h1>

                    <h3 className="service-content__author">
                        Khaled Al-Kharashi
                    </h3>

                    {/* Keep your existing paragraphs and blockquotes here */}
                    <p>
                        I'm a software developer with professional experience in full-stack web development and an earlier background in network support and electronics troubleshooting. My technical interests span application development, backend services, databases, networking, and the integration of connected systems.
                    </p>

                    <p>
                        My career has developed across different areas of technology. Working with electronics strengthened my hardware troubleshooting foundation. Network support developed my understanding of connectivity, infrastructure, and technical problem-solving. Full-stack development expanded my experience in building web applications and working across frontend and backend technologies.
                    </p>
                    <blockquote className="service-blockquote">
                        I also completed intensive training through Egypt's Information Technology Institute (ITI) in Internet of Things Applications Development, covering web technologies, IoT platforms, messaging, telemetry, and cloud-related data services.
                    </blockquote>

                    <p>
                        Today, I'm focused on bringing these areas together through practical software projects and connected-system solutions.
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
                        What I Work On
                    </h2>
                </div>
            </section>

            {/* CONTENT SECTION */}
            <section className="service-content">
                <article className="service-content__inner">
                    <h1 className="service-content__title">
                        What I Work On
                    </h1>

                    <h3 className="service-content__author">
                        Khaled Al-Kharashi
                    </h3>

                    {/* Keep your existing paragraphs and blockquotes here */}
                    <blockquote className="service-blockquote">
                        Full-Stack Development
                    </blockquote>
                    <p>
                        Building web interfaces, backend services, APIs, database-driven applications, and content management solutions.
                    </p>
                    <blockquote className="service-blockquote">
                        IoT & Systems Integration
                    </blockquote>
                    <p>
                        Exploring device-to-platform communication, MQTT-based messaging, telemetry, dashboards, and connected applications.
                    </p>
                    <blockquote className="service-blockquote">
                        Networking & Technical Troubleshooting
                    </blockquote>
                    <p>
                        Applying my background in network support, connectivity troubleshooting, and electronics repair to understand problems across hardware and software boundaries.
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
                        My Professional Approach
                    </h2>
                </div>
            </section>

            {/* CONTENT SECTION */}
            <section className="service-content">
                <article className="service-content__inner">
                    <h1 className="service-content__title">
                        My Professional Approach
                    </h1>

                    <h3 className="service-content__author">
                        Khaled Al-Kharashi
                    </h3>

                    {/* Keep your existing paragraphs and blockquotes here */}
                    <p>
                        I value practical problem-solving, maintainable code, clear technical documentation, and continuous learning. I aim to build solutions that are understandable, useful, and aligned with real requirements.
                    </p>



                </article>
                <br />
                <br />
                <br />
                <br />
                <br />
                <Line />
                <br />
                <br />
                <br />
                <br />
                <br />
                <article className="service-content__inner">
                    <h1 className="service-content__title">
                        Current Direction
                    </h1>

                    <br />

                    {/* Keep your existing paragraphs and blockquotes here */}
                    <p>
                        My goal is to continue developing as a software engineer while growing toward IoT engineering and systems integration, combining application development with networking and connected technologies.
                    </p>


                </article>
            </section>



        </>
    );
}

// {/* HERO SECTION */}
// <section
//     className={'service-hero service-hero--1'}
// >
//     <div className="service-hero-inner">
//         <figure
//             className="service-figure"
//             aria-hidden="true"
//         />

//         <h2 className="service-hero__title">
//             Current Direction
//         </h2>
//     </div>
// </section>

// {/* CONTENT SECTION */}
// <section className="service-content">
//     <article className="service-content__inner">
//         <h1 className="service-content__title">
//             Current Direction
//         </h1>

//         <h3 className="service-content__author">
//             Khaled Al-Kharashi
//         </h3>

//         {/* Keep your existing paragraphs and blockquotes here */}
//         <p>
//             My goal is to continue developing as a software engineer while growing toward IoT engineering and systems integration, combining application development with networking and connected technologies.
//         </p>


//     </article>
// </section>