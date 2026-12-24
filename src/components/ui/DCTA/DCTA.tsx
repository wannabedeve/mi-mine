import SectionTitle from '../Heading/SectionTitle';
import SectionLinkLine from '../SectionLinkLine/SectionLinkLine';
import './d-cta.scss';


export default function DCTA() {
    return (
        <>

            <div className="d-cta">
                <div className="d-shape"></div>
                <h4 className='text-[#c8ad78] flex'>
                    <SectionTitle title='DOWNLOADS' />
                </h4>
                <br />
                {/* <p>
                    PDF Files to download.
                </p> */}
                {/* <button>Learn More</button> */}

                <SectionLinkLine
                    href="/about"
                    label="View Evidence"
                    eyebrow="BACK IT UP"
                />

                {/* <button>Learn More</button> */}

                <SectionLinkLine
                    href="/about"
                    label="View Evidence"
                    eyebrow="BACK IT UP"
                />
            </div>

        </>
    )
}