// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import "./floating.scss";
// // Sample contact data – replace with your own


// export default function FloatingButton() {

//     return (
//         <>
//             <div className='form-parent'>
//                 <form name="contact-form" className="cc-float-form">
//                     <p></p>
//                     Name:<br />
//                     <input className="contact-form-area" id="ContactForm1_contact-form-name" name="name" value="" type="text" />
//                     <p></p>
//                     Email:
//                     {/* <span style="color:red;">*</span><br /> */}
//                     <input className="contact-form-area" id="ContactForm1_contact-form-email" name="email" value="" type="text" />
//                     <p></p>
//                     {/* Message: <span style="color:red;">*</span><br /> */}
//                     <textarea className="contact-form-area" id="ContactForm1_contact-form-email-message" name="email-message" cols={25} rows={5}></textarea>
//                     <p></p>
//                     <input className="contact-form-button contact-form-button-submit" id="ContactForm1_contact-form-submit" value="Send" type="button" />
//                     <p></p>
//                     <div style={{ textAlign: "center", maxWidth: "222px", width: "100%" }}>
//                         <p className="contact-form-error-message" id="ContactForm1_contact-form-error-message"></p>
//                         <p className="contact-form-success-message" id="ContactForm1_contact-form-success-message"></p>
//                     </div>

//                 </form>
//             </div>
//         </>
//     );
// }


"use client";

import { useState } from "react";
import "./floating.scss";

export default function FloatingButton() {
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [status, setStatus] = useState<{
        error?: string;
        success?: string;
    }>({});

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        setStatus({});

        if (!form.name || !form.email || !form.message) {
            setStatus({ error: "All fields are required." });
            return;
        }

        if (!/\S+@\S+\.\S+/.test(form.email)) {
            setStatus({ error: "Invalid email format." });
            return;
        }

        // TODO: integrate API (fetch /api/contact)
        console.log("Form Data:", form);

        setStatus({ success: "Message sent successfully!" });
        setForm({ name: "", email: "", message: "" });
    };

    return (
        <div className={`float-wrapper ${open ? "open" : ""}`}>
            {/* Toggle Button */}
            <button
                className="float-toggle"
                onClick={() => setOpen(!open)}
                aria-label="Toggle contact form"
            >
                ✉️
            </button>

            {/* Form */}
            <form className="float-form" onSubmit={(e) => e.preventDefault()}>
                <h4>Contact Us</h4>

                <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={handleChange}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={form.email}
                    onChange={handleChange}
                />

                <textarea
                    name="message"
                    placeholder="Your Message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                />

                <button type="button" onClick={handleSubmit}>
                    Send
                </button>

                {status.error && <p className="error">{status.error}</p>}
                {status.success && <p className="success">{status.success}</p>}
            </form>
        </div>
    );
}