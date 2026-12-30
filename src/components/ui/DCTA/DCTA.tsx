import { Download } from 'lucide-react';
import SectionTitle from '../Heading/SectionTitle';
import SectionLinkLine from '../SectionLinkLine/SectionLinkLine';
import './d-cta.scss';


export default function DCTA() {
    return (
        <>

            <div className="d-cta pb-3">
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
                    href="/resumes/resume_software_engineering_iot_khaled.pdf"
                    label="Resume | CV"
                    eyebrow="Download ( PDF )"
                    icon={Download}
                    downloads='resume_software_engineering_iot_khaled.pdf'
                />

                {/* <button>Learn More</button> */}

                <SectionLinkLine
                    href="/resumes/letter_software_engineering_iot_khaled.pdf"
                    label="Motivation Statement"
                    eyebrow="Download ( PDF )"
                    icon={Download}
                    downloads='letter_software_engineering_iot_khaled.pdf'
                />

                <SectionLinkLine
                    href="/resumes/Khaled_Professional_Certificates_and_Evidence.pdf"
                    label="Certificates & Evidence"
                    eyebrow="Download ( PDF )"
                    icon={Download}
                    downloads='khaled_professional_certificates_and_evidence.pdf'
                />
            </div>

        </>
    )
}