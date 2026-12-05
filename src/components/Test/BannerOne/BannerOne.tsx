import './banner-one.css'

export default function BannerOne() {
    return (
        <>
            <section className="hero">
                <div className="hero-image">
                    <svg viewBox="0 0 600 530" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <clipPath id="stripeMask" clipPathUnits="userSpaceOnUse">
                                <path d="M0,0 H260 a40,40 0 0 1 40,40 a40,40 0 0 1 -40,40 H0 Z" />
                                <path d="M0,90 H410 a40,40 0 0 1 40,40 a40,40 0 0 1 -40,40 H0 Z" />
                                <path d="M0,180 H560 a40,40 0 0 1 40,40 a40,40 0 0 1 -40,40 H0 Z" />
                                <path d="M0,270 H460 a40,40 0 0 1 40,40 a40,40 0 0 1 -40,40 H0 Z" />
                                <path d="M0,360 H510 a40,40 0 0 1 40,40 a40,40 0 0 1 -40,40 H0 Z" />
                                <path d="M0,450 H360 a40,40 0 0 1 40,40 a40,40 0 0 1 -40,40 H0 Z" />
                            </clipPath>
                        </defs>

                        <image
                            href="https://cdn.pixabay.com/photo/2020/02/15/18/30/lady-4851699_1280.jpg"
                            width="600"
                            height="530"
                            clip-path="url(#stripeMask)"
                            preserveAspectRatio="xMidYMid slice"
                        />
                    </svg>
                </div>

                <div className="hero-content">
                    <h2>Meet</h2>
                    <h1>Jennifer Doe</h1>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis at velit
                        maximus, molestie est a, tempor magna.
                    </p>
                </div>
            </section>


        </>
    )
}