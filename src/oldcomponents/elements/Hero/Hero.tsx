'use client';
import SectionTitle from '@/components/ui/Heading/SectionTitle';
import Social from '../Social/Social';
import './hero.scss'
import { ArrowDown, CircleDot } from 'lucide-react';
import AgencyLinks from '@/components/LinkBtn/LinkBtn';
import Line from '@/components/ui/Line/Line';
import { BuildMomentum } from '@/components/ui/feature/features';
import HomeIcon from '@/components/Test/HomeIcon/HomeIcon';

export default function Hero() {

  return (
    <div className='mt-[50%] md:mt-[10%]'>

      <div className='relative z-10 overflow-hidden'>

        <div>
          <div className='text-center italic text-[#009e60] tracking-[0.5em] text-[1.3rem]'>

            <SectionTitle title='Portfolio' />
          </div>


          <div className="items-center">

            <h1 className="shimmer">Khaled AlKharashi</h1>
            {/* <div className="container">
              <div className="text-slice top"></div>
              <div className="text-slice bottom"></div>
            </div> */}
            {/* <Line /> */}
            <BuildMomentum />
            {/* <div className="reflectw shimmer">Khaled AlKharashi</div> */}
            {/* <div className="home-art" aria-label="Abstract illustration of connected technology">
              <div className="home-art__orbit home-art__orbit--outer" />
              <div className="home-art__orbit home-art__orbit--middle" />
              <div className="home-art__orbit home-art__orbit--inner" />

              <div className="home-art__cross home-art__cross--one" />
              <div className="home-art__cross home-art__cross--two" />

              <div className="home-art__core">
                <div className="home-art__core-ring">
                  <span>K</span>
                </div>
                <div className="home-art__core-caption">CONNECT / BUILD / INTEGRATE</div>
              </div>

              <div className="home-art__node home-art__node--top">
                <span className="home-art__node-icon">{"</>"}</span>
                <span>SOFTWARE</span>
              </div>

              <div className="home-art__node home-art__node--right">
                <span className="home-art__pulse" />
                <span>CONNECTED</span>
              </div>

              <div className="home-art__node home-art__node--bottom">
                <span className="home-art__node-icon">⌁</span>
                <span>IoT SYSTEMS</span>
              </div>

              <div className="home-art__node home-art__node--left">
                <span className="home-art__node-icon">◎</span>
                <span>NETWORKS</span>
              </div>

              <div className="home-art__coordinate home-art__coordinate--top">
                SYSTEMS THINKING
                <br />
                DIGITAL ENGINEERING
              </div>

              <div className="home-art__coordinate home-art__coordinate--bottom">
                <span>FIG. 001</span>
                <span>IDEAS INTO SYSTEMS</span>
              </div>
            </div> */}

            <HomeIcon />
            <BuildMomentum />

            <div className="text-center text-white text-3xl cyberpunk-title">

              <p className="service-btn"><span>IoT Integration Engineering</span></p>
              <br />
              <p className="service-btn-2"><span>Full Stack Web Developer</span></p>
            </div>


            <BuildMomentum />


            <div className="relative z-10 flex items-center justify-center">
              {/* <h2 className="logo headhe ml-[20%]" data-text="AlKharashi">AlKharashi</h2> */}
              {/* <h2 className="logo headhe" data-text="Khaled AlKharashi">Khaled AlKharashi</h2> */}
              {/* <h1 className="text-center text-white text-3xl">Full-Stack Web Developer</h1> */}

              <br />

            </div>
            <br />
            <div className="relative z-10 flex items-center justify-center">
              {/* <h1 className='w-[70%] text-[#d4c5a3] text-2xl text-center'>
                I work across software development, networking, and IoT Technologies.
                building my career toward IoT integration and connected systems.
                <br /><br />
                building and support web applications, Frontend, APIs, backend services, and databases.
              </h1> */}
              <ul className="cyberpunk italic">
                <li>I work across software development, networking, and IoT Technologies.</li>
                <br />
                <li>building my career toward IoT integration and connected systems.</li>
                <br />
                <li> building and support web applications, Frontend, APIs, backend services, and databases.</li>
              </ul>
            </div>

            {/* <h2 className="logo headhe -ml-[20%]" data-text="Khaled">Khaled</h2> */}
            {/* <h2 className="logo headhe" data-text="Khaled AlKharashi">Khaled AlKharashi</h2> */}
          </div>

          <br />
          <br />
          <Social />
          <div className='text-center text-4xl'>
            <SectionTitle title='+201025440707' />
          </div>
          <br />
          <section
            className="relative py-32 bg-fixed bg-center bg-cover "
            style={{ backgroundImage: "url('/images/other/bgg.jpg')" }}
            aria-label="Quote"
          >
            <div className="absolute inset-0 bg-black/40"></div>

            <div className="absolute inset-0 bg-black/60"></div>
            <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
              <h2 className="text-4xl md:text-6xl font-serif italic text-white tracking-wide mb-8">
                “TOTAL EXPERIENCE.”
              </h2>

              <div className="flex justify-center space-x-12 mt-12">
                <div className="text-center">
                  <span className="block text-4xl md:text-5xl font-serif text-[#009e60] text-brand-gold" data-count="25">+4</span><span className='tracking-wide'>Years</span>
                  <span className="text-[1rem] font-bold uppercase tracking-widest mt-2 block text-[#009e60]">Web</span>
                </div>
                <div className="text-center">
                  <span className="block text-4xl md:text-5xl font-serif text-[#009e60] text-brand-gold" data-count="7">+2</span><span className='tracking-wide'>Years</span>
                  <span className="text-[1rem] font-bold uppercase tracking-widest mt-2 block text-[#009e60]">Network</span>
                </div>
                <div className="text-center">
                  <span className="block text-4xl md:text-5xl font-serif text-[#009e60] text-brand-gold" data-count="100">+1</span><span className='tracking-wide'>Year</span>
                  <span className="text-[1rem] font-bold uppercase tracking-widest mt-2 block text-[#009e60]">I.o.T</span>
                </div>
              </div>
            </div>
            <br /> <br />
            <AgencyLinks />
          </section>


        </div>












        {/* <ReadingHighlight>
          <article className="prose max-w-3xl mx-auto text-center px-[2%]">
            <p>
              I design and develop production-ready web applications, dashboards, CMS platforms, and workflow systems.
              <br />
              focused on reliability, security, and real operational value.
            </p>


          </article>
        </ReadingHighlight> */}

        {/* <div className='effeect-body mx-auto'>
        <h1 className="shimmer ">Khaled AlKharashi</h1>

      </div> */}
      </div>


      {/* <div className="start">Sticky Cards</div>

      <div className="one">Front-end</div>
      <div className="two">Back-end</div>
      <div className="three">Webdesign</div>

      <div className="end">Loïck</div> */}
      <div className='mt-[20%]'>
        <section className="section">
          <div className="title one">
            <figure className="quote mx-auto">
              <blockquote cite="" aria-hidden>
                <p className="colored-text">
                  <span>
                    Experience
                  </span>
                </p>

                <div className="cut-text-container">
                  <p className="cut-text">
                    <span>
                      Experience
                    </span>
                    <span>
                      hi hi Overview hi hi
                    </span>
                  </p>
                </div>

                <p className="colored-text second">
                  <span>
                    hi hi Overview hi hi
                  </span>
                </p>
              </blockquote>
              <figcaption aria-hidden><cite className='text-[#009e60]'> <span className='text-[#009e60]'>What i do</span> <br />  <ArrowDown size={20} color='#009e60' /></cite></figcaption>

            </figure></div>
        </section>

        <section className="section">
          <div className="title two">
            <ul className="cyberpunk">
              <li className=''>
                {/* <CircleDot /> */}
                Practical experience with full stack development in Fintech web apps, IoT Apps, telecommunication, web interfaces.
              </li>
              <br />
              <li className=''>
                {/* <CircleDot /> */}
                {/* Networks: connectivity troubleshooting, router configuration, and core networking concepts. */}
                {/* IoT: Hands-on experience with embedded systems, IoT connectivity, devices and platforms, web interfaces. */}
                Practical experience in supporting ISP networks voice/data and VoiP implementations.


              </li>

            </ul>
          </div>
        </section>
        <section className="section">
          <div className="title three">
            <ul className="cyberpunk">
              {/* <li className=''> */}
              {/* <CircleDot />
                Hardware: electronics diagnostics, microcontroller exposure, and embedded-system training. */}
              {/* </li> */}

              <li className=''>
                {/* <CircleDot /> */}
                {/* Networks: practical experience in ISP networks voice/data support, voip implementations. */}
                IoT: Hands-on experience with embedded systems, IoT connectivity, devices and enablement platforms.
                <br />
                - ( Edge computing, Event driven, visualization, and cloud integration ).

              </li>
              <br />
              <li>
                Integration direction: applying these foundations to device-to-application workflows and IoT systems.

              </li>
            </ul>
          </div>
        </section>
      </div>


    </div>
  )

}