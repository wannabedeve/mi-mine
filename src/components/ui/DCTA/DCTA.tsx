import SectionTitle from '../Heading/SectionTitle';
import './d-cta.scss';


export default function DCTA() {
    return (
        <>

            <div className="d-cta">
                <div className="d-shape"></div>
                <h2 className='text-[#c8ad78]'>
                    <SectionTitle title='DOWNLOADS' />
                </h2>
                {/* <p>
                    PDF Files to download.
                </p> */}
                <button>Learn More</button>
                <br />
                <br />
                <button>Learn More</button>
            </div>


        </>
    )
}