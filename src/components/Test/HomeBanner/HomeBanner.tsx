'use client';

import "./home-banner.scss";

export default function HomeBanner() {


    return (
        <>

            <div className="hbanner-body">


                <div className="d3-atmosphere" />
                <div className="d3-scene">
                    {/* === 3D TITLES === */}
                    <div className="d3-wedge-wrapper">

                        <div className="d3-height-setter" />


                        {/* LEFT */}
                        <div className="d3-face d3-left-face">
                            <div className="d3-title">TRAINNING</div>

                            <div className="d3-reflection" aria-hidden="true">
                                <div className="d3-title">TRAINNING</div>
                            </div>
                        </div>

                        {/* RIGHT */}
                        <div className="d3-face d3-right-face">
                            <div className="d3-title">EXPERIENCE</div>

                            <div className="d3-reflection" aria-hidden="true">
                                <div className="d3-title">EXPERIENCE</div>
                            </div>
                        </div>
                    </div>


                </div>




            </div>





        </>
    );
}
