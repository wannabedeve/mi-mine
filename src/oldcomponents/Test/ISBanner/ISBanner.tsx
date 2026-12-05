// import StatsOne from '@/components/ui/Stats/StatsOne/StatsOne'
// import './is-banner.scss'
// import Social from '@/components/ui/Svgs/Social/Social';

// const ITEMS_COUNT = 7;

// export default function ISBanner() {
//     const items = Array.from({ length: ITEMS_COUNT });
//     return (
//         <div className="is-banner-body" dir="rtl">
//             <div className="c-media-wrapper">
//                 <div className="c-media js-video-wrapper" />
//             </div>

//             <div className="c-nav-wrapper">
//                 <div className="o-circle o-circle--left" />
//                 <div className="o-circle o-circle--right" />

//                 <ul className="c-nav c-nav--left">
//                     <li className="c-nav__item"><i /><a className="is-banner-a" href="#">C_two</a></li>
//                     <li className="c-nav__item"><i /><a className="is-banner-a" href="#">Technology</a></li>
//                     <li className="c-nav__item"><i /><a className="is-banner-a" href="#">About us</a></li>
//                 </ul>

//                 <div className="is-html">

//                     <div className="is-body">

//                         <h1 className="is-h1">
//                             <span className="theweb">Digital</span>
//                             {/* <span className="stripes-top" aria-hidden /> */}
//                             <span className="stripes-top">
//                                 <span className="wrapper">
//                                     <span className="wrapper-item">
//                                         <span data-before="😘ok lets try CSS to 🤩" className="demo" data-after="🙃 my HTML 🤓">
//                                             ❤️ You Are 😍
//                                         </span>
//                                     </span>
//                                 </span>
//                             </span>

//                             <span className="artisan">Artisan</span>
//                             <span className="stripes-bottom" aria-hidden>
//                                 <Social />
//                             </span>

//                             <span className="society">Society</span>
//                         </h1>
//                     </div>
//                 </div>

//                 <ul className="c-nav c-nav--right">
//                     <li className="c-nav__item"><i /><a className="is-banner-a" href="#">Previous</a></li>
//                     <li className="c-nav__item"><i /><a className="is-banner-a" href="#">Next</a></li>
//                 </ul>
//             </div>

//             <i className="c-overlay" />
//         </div>
//     )
// }
import './is-banner.scss'

const ITEMS_COUNT = 7;

export default function ISBanner() {
    const items = Array.from({ length: ITEMS_COUNT });
    return (
        <div className="is-banner-body" dir="rtl">
            <div className="c-media-wrapper">
                <div className="c-media js-video-wrapper" />
            </div>

            <div className="c-nav-wrapper">
                <div className="o-circle o-circle--left" />
                <div className="o-circle o-circle--right" />

                <ul className="c-nav c-nav--left">
                    <li className="c-nav__item"><i /><a className="is-banner-a" href="#">C_two</a></li>
                    <li className="c-nav__item"><i /><a className="is-banner-a" href="#">Technology</a></li>
                    <li className="c-nav__item"><i /><a className="is-banner-a" href="#">About us</a></li>
                </ul>

                <div className="is-html">

                    <div className="is-body">

                        <h1 className="is-h1">
                            <span className="theweb">Digital</span>
                            {/* <span className="stripes-top" aria-hidden /> */}
                            <span className="stripes-top">
                                <span className="wrapper">
                                    <span className="wrapper-item">
                                        <span data-before="😘ok lets try CSS to 🤩" className="demo" data-after="🙃 my HTML 🤓">
                                            ❤️ You Are 😍
                                        </span>
                                    </span>
                                </span>
                            </span>

                            <span className="artisan">ISTREAM</span>
                            <span className="stripes-bottom" aria-hidden>
                                hi
                            </span>

                            <span className="society">Society</span>
                        </h1>
                    </div>
                </div>

                {/* <ul className="c-nav c-nav--right">
                    <li className="c-nav__item"><i /><a className="is-banner-a" href="#">Previous</a></li>
                    <li className="c-nav__item"><i /><a className="is-banner-a" href="#">Next</a></li>
                </ul> */}
            </div>

            <i className="c-overlay" />
        </div>
    )
}
