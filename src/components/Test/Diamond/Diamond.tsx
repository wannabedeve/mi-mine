import './diamond.scss'
export default function Diamond() {
    return (
        <>
            <div id="wrapper">
                <div id="outline" className="centering">
                    <div id="diamond" className="base">
                        <svg id="defs" className='ssvg'>
                            <defs>
                                <polygon points="32.5,79 48.5,49 79,32 114,32 143,50 159.5,79 159.5,113.5 142,143 112.5,159.5 79,159.5 50,143 32.5,112.5 " id="t" fill="url(#grad_top)"></polygon>
                                <polygon points="0,54 0,3 45,12" id="m2" fill="url(#grad_a)"></polygon>
                                <polygon points="45,12 46,46 0,54" id="m1" fill="url(#grad_a2)"></polygon>
                                <polygon points="144,54 0.5,29 144,3" id="b" fill="url(#grad_b)"></polygon>
                                <polygon points="144,54 0.5,29 144,3" id="s" fill="url(#grad_s)"></polygon>
                                <linearGradient id="grad_top" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="192" y2="192">
                                    <stop offset="0" className="grad_top_1"></stop>
                                    <stop offset="1" className="grad_top_2"></stop>
                                </linearGradient>
                                <linearGradient id="grad_a" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
                                    <stop offset="0.1" style={{ stopColor: "#FFFFFF", stopOpacity: 0.5 }}></stop>
                                    <stop offset="1" style={{ stopColor: "#27344C" }}></stop>
                                    <stop offset="0" style={{ stopColor: "#B3C0D2" }}></stop>
                                </linearGradient>
                                <linearGradient id="grad_a2" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
                                    <stop offset="0" style={{ stopColor: "#B3C0D2" }}></stop>
                                    <stop offset="0.5" style={{ stopColor: "#FFFFFF", stopOpacity: 0.1 }}></stop>
                                    <stop offset="1" style={{ stopColor: "#27344C" }}></stop>
                                </linearGradient>
                                <linearGradient id="grad_b" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="50" y2="90">
                                    <stop offset="0" className="grad_b1"></stop>
                                    <stop offset="0.5" className="grad_b2"></stop>
                                    <stop offset="1" className="grad_b3"></stop>
                                </linearGradient>
                                <linearGradient id="grad_s" gradientUnits="userSpaceOnUse">
                                    <stop offset="0" className="grad_s1"></stop>
                                    <stop offset="0.5" className="grad_s2"></stop>
                                    <stop offset="1" className="grad_s3"></stop>
                                </linearGradient>
                            </defs>
                        </svg>
                        <svg id="top" width="192px" height="192px">
                            <use xlinkHref="#t"></use>
                        </svg>
                        <div className="faces">
                            <div id="a1">
                                <div className="face1">
                                    <svg className="m" width="45px" height="57px">
                                        <use xlinkHref="#m1"></use>
                                        <use xlinkHref="#m2"></use>
                                    </svg>
                                    <svg className="b" width="144px" height="54px">
                                        <use xlinkHref="#b"></use>
                                    </svg>
                                    <svg className="s" width="144px" height="54px">
                                        <use xlinkHref="#s"></use>
                                    </svg>
                                </div>
                                <div className="face2">
                                    <svg className="m" width="45px" height="57px">
                                        <use xlinkHref="#m1"></use>
                                        <use xlinkHref="#m2"></use>
                                    </svg>
                                    <svg className="b" width="144px" height="54px">
                                        <use xlinkHref="#b"></use>
                                    </svg>
                                    <svg className="s" width="144px" height="54px">
                                        <use xlinkHref="#s"></use>
                                    </svg>
                                </div>
                            </div>
                            <div id="a2" className="anim">
                                <div className="face1">
                                    <svg className="m" width="45px" height="57px">
                                        <use xlinkHref="#m1"></use>
                                        <use xlinkHref="#m2"></use>
                                    </svg>
                                    <svg className="b" width="144px" height="54px">
                                        <use xlinkHref="#b"></use>
                                    </svg>
                                    <svg className="s" width="144px" height="54px">
                                        <use xlinkHref="#s"></use>
                                    </svg>
                                </div>
                                <div className="face2">
                                    <svg className="m" width="45px" height="57px">
                                        <use xlinkHref="#m1"></use>
                                        <use xlinkHref="#m2"></use>
                                    </svg>
                                    <svg className="b" width="144px" height="54px">
                                        <use xlinkHref="#b"></use>
                                    </svg>
                                    <svg className="s" width="144px" height="54px">
                                        <use xlinkHref="#s"></use>
                                    </svg>
                                </div>
                            </div>
                            <div id="a3" className="anim">
                                <div className="face1">
                                    <svg className="m" width="45px" height="57px">
                                        <use xlinkHref="#m1"></use>
                                        <use xlinkHref="#m2"></use>
                                    </svg>
                                    <svg className="b" width="144px" height="54px">
                                        <use xlinkHref="#b"></use>
                                    </svg>
                                    <svg className="s" width="144px" height="54px">
                                        <use xlinkHref="#s"></use>
                                    </svg>
                                </div>
                                <div className="face2">
                                    <svg className="m" width="45px" height="57px">
                                        <use xlinkHref="#m1"></use>
                                        <use xlinkHref="#m2"></use>
                                    </svg>
                                    <svg className="b" width="144px" height="54px">
                                        <use xlinkHref="#b"></use>
                                    </svg>
                                    <svg className="s" width="144px" height="54px">
                                        <use xlinkHref="#s"></use>
                                    </svg>
                                </div>
                            </div>
                            <div id="a4" className="anim">
                                <div className="face1">
                                    <svg className="m" width="45px" height="57px">
                                        <use xlinkHref="#m1"></use>
                                        <use xlinkHref="#m2"></use>
                                    </svg>
                                    <svg className="b" width="144px" height="54px">
                                        <use xlinkHref="#b"></use>
                                    </svg>
                                    <svg className="s" width="144px" height="54px">
                                        <use xlinkHref="#s"></use>
                                    </svg>
                                </div>
                                <div className="face2">
                                    <svg className="m" width="45px" height="57px">
                                        <use xlinkHref="#m1"></use>
                                        <use xlinkHref="#m2"></use>
                                    </svg>
                                    <svg className="b" width="144px" height="54px">
                                        <use xlinkHref="#b"></use>
                                    </svg>
                                    <svg className="s" width="144px" height="54px">
                                        <use xlinkHref="#s"></use>
                                    </svg>
                                </div>
                            </div>
                            <div id="a5" className="anim">
                                <div className="face1">
                                    <svg className="m" width="45px" height="57px">
                                        <use xlinkHref="#m1"></use>
                                        <use xlinkHref="#m2"></use>
                                    </svg>
                                    <svg className="b" width="144px" height="54px">
                                        <use xlinkHref="#b"></use>
                                    </svg>
                                    <svg className="s" width="144px" height="54px">
                                        <use xlinkHref="#s"></use>
                                    </svg>
                                </div>
                                <div className="face2">
                                    <svg className="m" width="45px" height="57px">
                                        <use xlinkHref="#m1"></use>
                                        <use xlinkHref="#m2"></use>
                                    </svg>
                                    <svg className="b" width="144px" height="54px">
                                        <use xlinkHref="#b"></use>
                                    </svg>
                                    <svg className="s" width="144px" height="54px">
                                        <use xlinkHref="#s"></use>
                                    </svg>
                                </div>
                            </div>
                            <div id="a6" className="anim">
                                <div className="face1">
                                    <svg className="m" width="45px" height="57px">
                                        <use xlinkHref="#m1"></use>
                                        <use xlinkHref="#m2"></use>
                                    </svg>
                                    <svg className="b" width="144px" height="54px">
                                        <use xlinkHref="#b"></use>
                                    </svg>
                                    <svg className="s" width="144px" height="54px">
                                        <use xlinkHref="#s"></use>
                                    </svg>
                                </div>
                                <div className="face2">
                                    <svg className="m" width="45px" height="57px">
                                        <use xlinkHref="#m1"></use>
                                        <use xlinkHref="#m2"></use>
                                    </svg>
                                    <svg className="b" width="144px" height="54px">
                                        <use xlinkHref="#b"></use>
                                    </svg>
                                    <svg className="s" width="144px" height="54px">
                                        <use xlinkHref="#s"></use>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}