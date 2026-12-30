
// // "use client";

// // import { useEffect, useId, useState } from "react";
// // import { createPortal } from "react-dom";
// // import type { ChangeEvent, FormEvent } from "react";
// // import {
// //     AlertCircle,
// //     CheckCircle2,
// //     MessageCircle,
// //     MessageCircleMore,
// //     Send,
// //     ShieldCheck,
// //     X,
// // } from "lucide-react";

// // import "./floating.scss";

// // const CONTACT_EMAIL = "khaled.ahmed.alkharashi@gmail.com";
// // const MAX_MESSAGE_LENGTH = 5000;

// // type ContactForm = {
// //     name: string;
// //     email: string;
// //     message: string;
// // };

// // type FormStatus = {
// //     type: "error" | "success";
// //     message: string;
// // } | null;

// // const INITIAL_FORM: ContactForm = {
// //     name: "",
// //     email: "",
// //     message: "",
// // };

// // export default function FloatingButton() {
// //     const [mounted, setMounted] = useState(false);
// //     const [open, setOpen] = useState(false);
// //     const [form, setForm] = useState<ContactForm>(INITIAL_FORM);
// //     const [status, setStatus] = useState<FormStatus>(null);

// //     const panelId = useId();
// //     const nameId = useId();
// //     const emailId = useId();
// //     const messageId = useId();

// //     useEffect(() => {
// //         setMounted(true);
// //     }, []);

// //     useEffect(() => {
// //         if (!open) return;

// //         const handleKeyDown = (event: KeyboardEvent) => {
// //             if (event.key === "Escape") setOpen(false);
// //         };

// //         document.addEventListener("keydown", handleKeyDown);

// //         return () => {
// //             document.removeEventListener("keydown", handleKeyDown);
// //         };
// //     }, [open]);

// //     const handleChange = (
// //         event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
// //     ) => {
// //         const { name, value } = event.currentTarget;

// //         setForm((current) => ({
// //             ...current,
// //             [name]: value,
// //         }));

// //         setStatus(null);
// //     };

// //     const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
// //         event.preventDefault();
// //         setStatus(null);

// //         const name = form.name.trim();
// //         const email = form.email.trim();
// //         const message = form.message.trim();

// //         if (!name || !email || !message) {
// //             setStatus({
// //                 type: "error",
// //                 message: "Please complete all fields.",
// //             });
// //             return;
// //         }

// //         if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
// //             setStatus({
// //                 type: "error",
// //                 message: "Please enter a valid email address.",
// //             });
// //             return;
// //         }

// //         if (message.length > MAX_MESSAGE_LENGTH) {
// //             setStatus({
// //                 type: "error",
// //                 message: `Your message must not exceed ${MAX_MESSAGE_LENGTH} characters.`,
// //             });
// //             return;
// //         }

// //         const subject = `Portfolio inquiry from ${name}`;
// //         const body = [
// //             `Name: ${name}`,
// //             `Email: ${email}`,
// //             "",
// //             "Message:",
// //             message,
// //         ].join("\n");

// //         const mailto = new URL(`mailto:${CONTACT_EMAIL}`);
// //         mailto.searchParams.set("subject", subject);
// //         mailto.searchParams.set("body", body);

// //         setStatus({
// //             type: "success",
// //             message:
// //                 "Your email app should open with your message prepared. Press Send in your email app to deliver it.",
// //         });

// //         window.location.href = mailto.toString();
// //     };

// //     // Avoid rendering document-dependent UI before mounting.
// //     if (!mounted) return null;

// //     return createPortal(
// //         <div className={`chatbot${open ? " chatbot--open" : ""}`}>
// //             {open && (
// //                 <button
// //                     className="chatbot__backdrop"
// //                     type="button"
// //                     aria-label="Close contact form"
// //                     onClick={() => setOpen(false)}
// //                     tabIndex={-1}
// //                 />
// //             )}

// //             <section
// //                 id={panelId}
// //                 className="chatbot__panel"
// //                 aria-label="Contact Khaled"
// //                 aria-hidden={!open}
// //                 inert={!open}
// //             >
// //                 <header className="chatbot__header">
// //                     <div className="chatbot__avatar" aria-hidden="true">
// //                         <MessageCircle size={22} />
// //                     </div>

// //                     <div className="chatbot__identity">
// //                         <h2>Get in touch</h2>
// //                         <p>
// //                             <span className="chatbot__online-dot" />
// //                             Let&apos;s discuss your next idea
// //                         </p>
// //                     </div>

// //                     <button
// //                         className="chatbot__close"
// //                         type="button"
// //                         onClick={() => setOpen(false)}
// //                         aria-label="Close contact form"
// //                     >
// //                         <X size={21} />
// //                     </button>
// //                 </header>

// //                 <div className="chatbot__content">
// //                     <form
// //                         className="chatbot__form"
// //                         onSubmit={handleSubmit}
// //                         noValidate
// //                     >
// //                         <label className="chatbot__field" htmlFor={nameId}>
// //                             <span>Your name</span>
// //                             <input
// //                                 id={nameId}
// //                                 name="name"
// //                                 type="text"
// //                                 placeholder="How should I address you?"
// //                                 value={form.name}
// //                                 onChange={handleChange}
// //                                 autoComplete="name"
// //                                 maxLength={120}
// //                                 required
// //                             />
// //                         </label>

// //                         <label className="chatbot__field" htmlFor={emailId}>
// //                             <span>Email address</span>
// //                             <input
// //                                 id={emailId}
// //                                 name="email"
// //                                 type="email"
// //                                 placeholder="you@example.com"
// //                                 value={form.email}
// //                                 onChange={handleChange}
// //                                 autoComplete="email"
// //                                 maxLength={254}
// //                                 required
// //                             />
// //                         </label>

// //                         <label
// //                             className="chatbot__field chatbot__message-field"
// //                             htmlFor={messageId}
// //                         >
// //                             <span>Your message</span>
// //                             <textarea
// //                                 id={messageId}
// //                                 name="message"
// //                                 placeholder="Tell me about your project or opportunity..."
// //                                 value={form.message}
// //                                 onChange={handleChange}
// //                                 rows={4}
// //                                 maxLength={MAX_MESSAGE_LENGTH}
// //                                 required
// //                             />

// //                             <span className="chatbot__counter">
// //                                 {form.message.length.toLocaleString()} /{" "}
// //                                 {MAX_MESSAGE_LENGTH.toLocaleString()}
// //                             </span>
// //                         </label>

// //                         {status && (
// //                             <div
// //                                 className={`chatbot__status chatbot__status--${status.type}`}
// //                                 role={status.type === "error" ? "alert" : "status"}
// //                             >
// //                                 {status.type === "error" ? (
// //                                     <AlertCircle size={17} />
// //                                 ) : (
// //                                     <CheckCircle2 size={17} />
// //                                 )}
// //                                 <span>{status.message}</span>
// //                             </div>
// //                         )}

// //                         <button className="chatbot__submit" type="submit">
// //                             <Send size={17} />
// //                             <span>Prepare email</span>
// //                         </button>

// //                         <p className="chatbot__privacy">
// //                             <ShieldCheck size={15} />
// //                             Your email app handles the final delivery.
// //                         </p>
// //                     </form>
// //                 </div>

// //                 <footer className="chatbot__footer">
// //                     <span>FULL-STACK DEVELOPMENT</span>
// //                     <span aria-hidden="true">·</span>
// //                     <span>BACKEND &amp; INTEGRATION</span>
// //                 </footer>
// //             </section>

// //             <button
// //                 className="chatbot__launcher"
// //                 type="button"
// //                 onClick={() => setOpen((current) => !current)}
// //                 aria-label={open ? "Close contact form" : "Open contact form"}
// //                 aria-expanded={open}
// //                 aria-controls={panelId}
// //             >
// //                 {open ? (
// //                     <X size={23} />
// //                 ) : (
// //                     <>
// //                         {/* <span className="flex flex-col items-center"> */}

// //                         <MessageCircleMore size={29} />
// //                         <span>Let&apos;s talk</span>
// //                         <span className="chatbot__launcher-dot" aria-hidden="true" />
// //                         {/* </span> */}
// //                     </>
// //                 )}
// //             </button>
// //         </div>,
// //         document.body
// //     );
// // }
// "use client";

// import { useEffect, useId, useState } from "react";
// import { createPortal } from "react-dom";
// import type { ChangeEvent, FormEvent } from "react";
// import {
//     AlertCircle,
//     CheckCircle2,
//     MessageCircle,
//     MessageCircleMore,
//     Send,
//     ShieldCheck,
//     X,
// } from "lucide-react";

// import "./floating.scss";

// const CONTACT_EMAIL = "khaled.ahmed.alkharashi@gmail.com";
// const MAX_MESSAGE_LENGTH = 5000;

// type ContactForm = {
//     name: string;
//     email: string;
//     message: string;
// };

// type FormStatus = {
//     type: "error" | "success";
//     message: string;
// } | null;

// type FloatingButtonProps = {
//     className?: string;
//     label?: string;
//     compactOnMobile?: boolean;
// };

// const INITIAL_FORM: ContactForm = {
//     name: "",
//     email: "",
//     message: "",
// };

// export default function FloatingButton({
//     className = "",
//     label = "Let's talk",
//     compactOnMobile = true,
// }: FloatingButtonProps) {
//     const [mounted, setMounted] = useState(false);
//     const [open, setOpen] = useState(false);
//     const [form, setForm] = useState<ContactForm>(INITIAL_FORM);
//     const [status, setStatus] = useState<FormStatus>(null);

//     const panelId = useId();
//     const nameId = useId();
//     const emailId = useId();
//     const messageId = useId();

//     useEffect(() => {
//         setMounted(true);
//     }, []);

//     useEffect(() => {
//         if (!open) return;

//         const handleKeyDown = (event: KeyboardEvent) => {
//             if (event.key === "Escape") setOpen(false);
//         };

//         document.addEventListener("keydown", handleKeyDown);
//         return () => {
//             document.removeEventListener("keydown", handleKeyDown);
//         };
//     }, [open]);

//     const handleChange = (
//         event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//     ) => {
//         const { name, value } = event.currentTarget;

//         setForm((current) => ({
//             ...current,
//             [name]: value,
//         }));

//         setStatus(null);
//     };

//     const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
//         event.preventDefault();
//         setStatus(null);

//         const name = form.name.trim();
//         const email = form.email.trim();
//         const message = form.message.trim();

//         if (!name || !email || !message) {
//             setStatus({
//                 type: "error",
//                 message: "Please complete all fields.",
//             });
//             return;
//         }

//         if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//             setStatus({
//                 type: "error",
//                 message: "Please enter a valid email address.",
//             });
//             return;
//         }

//         if (message.length > MAX_MESSAGE_LENGTH) {
//             setStatus({
//                 type: "error",
//                 message: `Your message must not exceed ${MAX_MESSAGE_LENGTH} characters.`,
//             });
//             return;
//         }

//         const subject = `Portfolio inquiry from ${name}`;
//         const body = [
//             `Name: ${name}`,
//             `Email: ${email}`,
//             "",
//             "Message:",
//             message,
//         ].join("\n");

//         const mailto = new URL(`mailto:${CONTACT_EMAIL}`);
//         mailto.searchParams.set("subject", subject);
//         mailto.searchParams.set("body", body);

//         setStatus({
//             type: "success",
//             message:
//                 "Your email app should open with your message prepared. Press Send in your email app to deliver it.",
//         });

//         window.location.href = mailto.toString();
//     };

//     return (
//         <>
//             <button
//                 className={`chatbot-trigger${compactOnMobile ? " chatbot-trigger--compact-mobile" : ""} ${className}`.trim()}
//                 type="button"
//                 onClick={() => setOpen((current) => !current)}
//                 aria-label={open ? "Close contact form" : "Open contact form"}
//                 aria-expanded={open}
//                 aria-controls={panelId}
//             >
//                 {open ? (
//                     <X size={18} />
//                 ) : (
//                     <>
//                         <MessageCircleMore size={18} />
//                         <span className="chatbot-trigger__label">{label}</span>
//                         <span className="chatbot-trigger__dot" aria-hidden="true" />
//                     </>
//                 )}
//             </button>

//             {mounted &&
//                 createPortal(
//                     <div className={`chatbot${open ? " chatbot--open" : ""}`}>
//                         {open && (
//                             <button
//                                 className="chatbot__backdrop"
//                                 type="button"
//                                 aria-label="Close contact form"
//                                 onClick={() => setOpen(false)}
//                                 tabIndex={-1}
//                             />
//                         )}

//                         <section
//                             id={panelId}
//                             className="chatbot__panel"
//                             aria-label="Contact Khaled"
//                             aria-hidden={!open}
//                             inert={!open}
//                         >
//                             <header className="chatbot__header">
//                                 <div className="chatbot__avatar" aria-hidden="true">
//                                     <MessageCircle size={22} />
//                                 </div>

//                                 <div className="chatbot__identity">
//                                     <h2>Get in touch</h2>
//                                     <p>
//                                         <span className="chatbot__online-dot" />
//                                         Let&apos;s discuss your next idea
//                                     </p>
//                                 </div>

//                                 <button
//                                     className="chatbot__close"
//                                     type="button"
//                                     onClick={() => setOpen(false)}
//                                     aria-label="Close contact form"
//                                 >
//                                     <X size={21} />
//                                 </button>
//                             </header>

//                             <div className="chatbot__content">
//                                 <form
//                                     className="chatbot__form"
//                                     onSubmit={handleSubmit}
//                                     noValidate
//                                 >
//                                     <label className="chatbot__field" htmlFor={nameId}>
//                                         <span>Your name</span>
//                                         <input
//                                             id={nameId}
//                                             name="name"
//                                             type="text"
//                                             placeholder="How should I address you?"
//                                             value={form.name}
//                                             onChange={handleChange}
//                                             autoComplete="name"
//                                             maxLength={120}
//                                             required
//                                         />
//                                     </label>

//                                     <label className="chatbot__field" htmlFor={emailId}>
//                                         <span>Email address</span>
//                                         <input
//                                             id={emailId}
//                                             name="email"
//                                             type="email"
//                                             placeholder="you@example.com"
//                                             value={form.email}
//                                             onChange={handleChange}
//                                             autoComplete="email"
//                                             maxLength={254}
//                                             required
//                                         />
//                                     </label>

//                                     <label
//                                         className="chatbot__field chatbot__message-field"
//                                         htmlFor={messageId}
//                                     >
//                                         <span>Your message</span>
//                                         <textarea
//                                             id={messageId}
//                                             name="message"
//                                             placeholder="Tell me about your project or opportunity..."
//                                             value={form.message}
//                                             onChange={handleChange}
//                                             rows={4}
//                                             maxLength={MAX_MESSAGE_LENGTH}
//                                             required
//                                         />

//                                         <span className="chatbot__counter">
//                                             {form.message.length.toLocaleString()} /{" "}
//                                             {MAX_MESSAGE_LENGTH.toLocaleString()}
//                                         </span>
//                                     </label>

//                                     {status && (
//                                         <div
//                                             className={`chatbot__status chatbot__status--${status.type}`}
//                                             role={status.type === "error" ? "alert" : "status"}
//                                         >
//                                             {status.type === "error" ? (
//                                                 <AlertCircle size={17} />
//                                             ) : (
//                                                 <CheckCircle2 size={17} />
//                                             )}
//                                             <span>{status.message}</span>
//                                         </div>
//                                     )}

//                                     <button className="chatbot__submit" type="submit">
//                                         <Send size={17} />
//                                         <span>Prepare email</span>
//                                     </button>

//                                     <p className="chatbot__privacy">
//                                         <ShieldCheck size={15} />
//                                         Your email app handles the final delivery.
//                                     </p>
//                                 </form>
//                             </div>

//                             <footer className="chatbot__footer">
//                                 <span>FULL-STACK DEVELOPMENT</span>
//                                 <span aria-hidden="true">·</span>
//                                 <span>BACKEND &amp; INTEGRATION</span>
//                             </footer>
//                         </section>
//                     </div>,
//                     document.body
//                 )}
//         </>
//     );
// }





// "use client";

// import { useEffect, useId, useState } from "react";
// import { createPortal } from "react-dom";
// import type { ChangeEvent, FormEvent } from "react";
// import {
//     AlertCircle,
//     CheckCircle2,
//     MessageCircle,
//     MessageCircleMore,
//     Send,
//     ShieldCheck,
//     X,
// } from "lucide-react";

// import "./floating.scss";

// const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
// const WEB3FORMS_ACCESS_KEY = "516d5bdc-1265-422d-b00c-48400c623a8b";
// const MAX_MESSAGE_LENGTH = 5000;

// type ContactForm = {
//     name: string;
//     email: string;
//     message: string;
// };

// type FormStatus = {
//     type: "error" | "success";
//     message: string;
// } | null;

// type ContactResponse = {
//     success?: boolean;
//     message?: string;
// };

// type FloatingButtonProps = {
//     className?: string;
//     label?: string;
//     compactOnMobile?: boolean;
// };

// const INITIAL_FORM: ContactForm = {
//     name: "",
//     email: "",
//     message: "",
// };

// export default function FloatingButton({
//     className = "",
//     label = "Let's talk",
//     compactOnMobile = true,
// }: FloatingButtonProps) {
//     const [mounted, setMounted] = useState(false);
//     const [open, setOpen] = useState(false);
//     const [form, setForm] = useState<ContactForm>(INITIAL_FORM);
//     const [status, setStatus] = useState<FormStatus>(null);
//     const [isSubmitting, setIsSubmitting] = useState(false);

//     const panelId = useId();
//     const nameId = useId();
//     const emailId = useId();
//     const messageId = useId();

//     useEffect(() => {
//         setMounted(true);
//     }, []);

//     useEffect(() => {
//         if (!open) return;

//         const handleKeyDown = (event: KeyboardEvent) => {
//             if (event.key === "Escape") {
//                 setOpen(false);
//             }
//         };

//         document.addEventListener("keydown", handleKeyDown);

//         return () => {
//             document.removeEventListener("keydown", handleKeyDown);
//         };
//     }, [open]);

//     const handleChange = (
//         event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//     ) => {
//         const { name, value } = event.currentTarget;

//         setForm((current) => ({
//             ...current,
//             [name]: value,
//         }));

//         setStatus(null);
//     };

//     const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
//         event.preventDefault();

//         if (isSubmitting) return;

//         setStatus(null);

//         const name = form.name.trim();
//         const email = form.email.trim();
//         const message = form.message.trim();

//         if (!name || !email || !message) {
//             setStatus({
//                 type: "error",
//                 message: "Please complete all fields.",
//             });
//             return;
//         }

//         if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//             setStatus({
//                 type: "error",
//                 message: "Please enter a valid email address.",
//             });
//             return;
//         }

//         if (message.length > MAX_MESSAGE_LENGTH) {
//             setStatus({
//                 type: "error",
//                 message: `Your message must not exceed ${MAX_MESSAGE_LENGTH} characters.`,
//             });
//             return;
//         }

//         setIsSubmitting(true);

//         try {
//             const response = await fetch(WEB3FORMS_ENDPOINT, {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                     Accept: "application/json",
//                 },
//                 body: JSON.stringify({
//                     access_key: WEB3FORMS_ACCESS_KEY,
//                     name,
//                     email,
//                     message,
//                     subject: `Portfolio inquiry from ${name}`,
//                 }),
//             });

//             const result = (await response.json()) as ContactResponse;

//             if (!response.ok || !result.success) {
//                 throw new Error(
//                     result.message || "Unable to send your message right now."
//                 );
//             }

//             setForm(INITIAL_FORM);
//             setStatus({
//                 type: "success",
//                 message:
//                     "Your message has been sent successfully. Thank you for reaching out!",
//             });
//         } catch (error) {
//             setStatus({
//                 type: "error",
//                 message:
//                     error instanceof Error
//                         ? error.message
//                         : "Something went wrong. Please try again.",
//             });
//         } finally {
//             setIsSubmitting(false);
//         }
//     };

//     const closePanel = () => setOpen(false);

//     return (
//         <>
//             <button
//                 className={`chatbot-trigger${compactOnMobile ? " chatbot-trigger--compact-mobile" : ""} ${className}`.trim()}
//                 type="button"
//                 onClick={() => setOpen((current) => !current)}
//                 aria-label={open ? "Close contact form" : "Open contact form"}
//                 aria-expanded={open}
//                 aria-controls={panelId}
//             >
//                 {open ? (
//                     <X size={18} />
//                 ) : (
//                     <>
//                         <MessageCircleMore size={18} />
//                         <span className="chatbot-trigger__label">{label}</span>
//                         <span
//                             className="chatbot-trigger__dot"
//                             aria-hidden="true"
//                         />
//                     </>
//                 )}
//             </button>

//             {mounted &&
//                 createPortal(
//                     <div className={`chatbot${open ? " chatbot--open" : ""}`}>
//                         {open && (
//                             <button
//                                 className="chatbot__backdrop"
//                                 type="button"
//                                 aria-label="Close contact form"
//                                 onClick={closePanel}
//                                 tabIndex={-1}
//                             />
//                         )}

//                         <section
//                             id={panelId}
//                             className="chatbot__panel"
//                             aria-label="Contact Khaled"
//                             aria-hidden={!open}
//                             inert={!open}
//                         >
//                             <header className="chatbot__header">
//                                 <div
//                                     className="chatbot__avatar"
//                                     aria-hidden="true"
//                                 >
//                                     <MessageCircle size={22} />
//                                 </div>

//                                 <div className="chatbot__identity">
//                                     <h2>Get in touch</h2>
//                                     <p>
//                                         <span className="chatbot__online-dot" />
//                                         Let's discuss your next idea
//                                     </p>
//                                 </div>

//                                 <button
//                                     className="chatbot__close"
//                                     type="button"
//                                     onClick={closePanel}
//                                     aria-label="Close contact form"
//                                 >
//                                     <X size={21} />
//                                 </button>
//                             </header>

//                             <div className="chatbot__content">
//                                 <form
//                                     className="chatbot__form"
//                                     onSubmit={handleSubmit}
//                                     noValidate
//                                 >
//                                     <label
//                                         className="chatbot__field"
//                                         htmlFor={nameId}
//                                     >
//                                         <span>Your name</span>
//                                         <input
//                                             id={nameId}
//                                             name="name"
//                                             type="text"
//                                             placeholder="How should I address you?"
//                                             value={form.name}
//                                             onChange={handleChange}
//                                             autoComplete="name"
//                                             maxLength={120}
//                                             required
//                                             disabled={isSubmitting}
//                                         />
//                                     </label>

//                                     <label
//                                         className="chatbot__field"
//                                         htmlFor={emailId}
//                                     >
//                                         <span>Email address</span>
//                                         <input
//                                             id={emailId}
//                                             name="email"
//                                             type="email"
//                                             placeholder="you@example.com"
//                                             value={form.email}
//                                             onChange={handleChange}
//                                             autoComplete="email"
//                                             maxLength={254}
//                                             required
//                                             disabled={isSubmitting}
//                                         />
//                                     </label>

//                                     <label
//                                         className="chatbot__field chatbot__message-field"
//                                         htmlFor={messageId}
//                                     >
//                                         <span>Your message</span>
//                                         <textarea
//                                             id={messageId}
//                                             name="message"
//                                             placeholder="Tell me about your project or opportunity..."
//                                             value={form.message}
//                                             onChange={handleChange}
//                                             rows={4}
//                                             maxLength={MAX_MESSAGE_LENGTH}
//                                             required
//                                             disabled={isSubmitting}
//                                         />

//                                         <span className="chatbot__counter">
//                                             {form.message.length.toLocaleString()}{" "}
//                                             /{" "}
//                                             {MAX_MESSAGE_LENGTH.toLocaleString()}
//                                         </span>
//                                     </label>

//                                     {status && (
//                                         <div
//                                             className={`chatbot__status chatbot__status--${status.type}`}
//                                             role={
//                                                 status.type === "error"
//                                                     ? "alert"
//                                                     : "status"
//                                             }
//                                             aria-live="polite"
//                                         >
//                                             {status.type === "error" ? (
//                                                 <AlertCircle size={17} />
//                                             ) : (
//                                                 <CheckCircle2 size={17} />
//                                             )}
//                                             <span>{status.message}</span>
//                                         </div>
//                                     )}

//                                     <button
//                                         className="chatbot__submit"
//                                         type="submit"
//                                         disabled={isSubmitting}
//                                     >
//                                         {isSubmitting ? (
//                                             <>
//                                                 <span
//                                                     className="chatbot__spinner"
//                                                     aria-hidden="true"
//                                                 />
//                                                 <span>Sending message...</span>
//                                             </>
//                                         ) : (
//                                             <>
//                                                 <Send size={17} />
//                                                 <span>Send message</span>
//                                             </>
//                                         )}
//                                     </button>

//                                     <p className="chatbot__privacy">
//                                         <ShieldCheck size={15} />
//                                         Your message is sent securely via Web3Forms.
//                                     </p>
//                                 </form>
//                             </div>

//                             <footer className="chatbot__footer">
//                                 <span>FULL-STACK DEVELOPMENT</span>
//                                 <span aria-hidden="true">·</span>
//                                 <span>BACKEND &amp; INTEGRATION</span>
//                             </footer>
//                         </section>
//                     </div>,
//                     document.body
//                 )}

//             <style>{`
//                 .chatbot__spinner {
//                     display: inline-block;
//                     width: 16px;
//                     height: 16px;
//                     flex: 0 0 auto;
//                     border: 2px solid currentColor;
//                     border-right-color: transparent;
//                     border-radius: 50%;
//                     animation: chatbot-send-spin 700ms linear infinite;
//                 }

//                 .chatbot__submit:disabled {
//                     cursor: wait;
//                     opacity: 0.7;
//                 }

//                 @keyframes chatbot-send-spin {
//                     to {
//                         transform: rotate(360deg);
//                     }
//                 }

//                 @media (prefers-reduced-motion: reduce) {
//                     .chatbot__spinner {
//                         animation-duration: 1.5s;
//                     }
//                 }
//             `}</style>
//         </>
//     );
// }

"use client";

import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import type { ChangeEvent, FormEvent } from "react";
import {
    MessageCircle,
    MessageCircleMore,
    Send,
    ShieldCheck,
    X,
} from "lucide-react";
import Swal from "sweetalert2";

import "./floating.scss";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "516d5bdc-1265-422d-b00c-48400c623a8b";
const MAX_MESSAGE_LENGTH = 5000;

type ContactForm = {
    name: string;
    email: string;
    message: string;
};

type ContactResponse = {
    success?: boolean;
    message?: string;
};

type FloatingButtonProps = {
    className?: string;
    label?: string;
    compactOnMobile?: boolean;
};

const INITIAL_FORM: ContactForm = {
    name: "",
    email: "",
    message: "",
};

export default function FloatingButton({
    className = "",
    label = "Let's talk",
    compactOnMobile = true,
}: FloatingButtonProps) {
    const [mounted, setMounted] = useState(false);
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState<ContactForm>(INITIAL_FORM);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const panelId = useId();
    const nameId = useId();
    const emailId = useId();
    const messageId = useId();

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!open) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false);
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [open]);

    const handleChange = (
        event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = event.currentTarget;

        setForm((current) => ({
            ...current,
            [name]: value,
        }));
    };

    const showAlert = (
        icon: "success" | "error" | "warning",
        title: string,
        text: string
    ) => {
        return Swal.fire({
            icon,
            title,
            text,
            confirmButtonText: "Got it",
            confirmButtonColor: "#d4af69",
            background: "#101722",
            color: "#f1f3f5",
            customClass: {
                popup: "portfolio-swal-popup",
                title: "portfolio-swal-title",
                htmlContainer: "portfolio-swal-content",
                confirmButton: "portfolio-swal-confirm",
            },
        });
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (isSubmitting) return;

        const name = form.name.trim();
        const email = form.email.trim();
        const message = form.message.trim();

        if (!name || !email || !message) {
            await showAlert(
                "warning",
                "Missing information",
                "Please complete all fields before sending your message."
            );
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            await showAlert(
                "warning",
                "Invalid email address",
                "Please enter a valid email address and try again."
            );
            return;
        }

        if (message.length > MAX_MESSAGE_LENGTH) {
            await showAlert(
                "warning",
                "Message too long",
                `Your message must not exceed ${MAX_MESSAGE_LENGTH.toLocaleString()} characters.`
            );
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch(WEB3FORMS_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    access_key: WEB3FORMS_ACCESS_KEY,
                    name,
                    email,
                    message,
                    subject: `Portfolio inquiry from ${name}`,
                }),
            });

            const result = (await response.json()) as ContactResponse;

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Unable to send your message right now."
                );
            }

            setForm(INITIAL_FORM);
            setOpen(false);

            await showAlert(
                "success",
                "Message sent successfully!",
                "Thank you for reaching out. I'll get back to you as soon as possible."
            );
        } catch (error) {
            await showAlert(
                "error",
                "Message not sent",
                error instanceof Error
                    ? error.message
                    : "Something went wrong. Please try again later."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const closePanel = () => setOpen(false);

    return (
        <>
            <button
                className={`chatbot-trigger${compactOnMobile ? " chatbot-trigger--compact-mobile" : ""} ${className}`.trim()}
                type="button"
                onClick={() => setOpen((current) => !current)}
                aria-label={open ? "Close contact form" : "Open contact form"}
                aria-expanded={open}
                aria-controls={panelId}
            >
                {open ? (
                    <X size={18} />
                ) : (
                    <>
                        <MessageCircleMore size={18} />
                        <span className="chatbot-trigger__label">{label}</span>
                        <span
                            className="chatbot-trigger__dot"
                            aria-hidden="true"
                        />
                    </>
                )}
            </button>

            {mounted &&
                createPortal(
                    <div className={`chatbot${open ? " chatbot--open" : ""}`}>
                        {open && (
                            <button
                                className="chatbot__backdrop"
                                type="button"
                                aria-label="Close contact form"
                                onClick={closePanel}
                                tabIndex={-1}
                            />
                        )}

                        <section
                            id={panelId}
                            className="chatbot__panel"
                            aria-label="Contact Khaled"
                            aria-hidden={!open}
                            inert={!open}
                        >
                            <header className="chatbot__header">
                                <div
                                    className="chatbot__avatar"
                                    aria-hidden="true"
                                >
                                    <MessageCircle size={22} />
                                </div>

                                <div className="chatbot__identity">
                                    <h2>Get in touch</h2>
                                    <p>
                                        <span className="chatbot__online-dot" />
                                        Let's discuss your next idea
                                    </p>
                                </div>

                                <button
                                    className="chatbot__close"
                                    type="button"
                                    onClick={closePanel}
                                    aria-label="Close contact form"
                                >
                                    <X size={21} />
                                </button>
                            </header>

                            <div className="chatbot__content">
                                <form
                                    className="chatbot__form"
                                    onSubmit={handleSubmit}
                                    noValidate
                                >
                                    <label
                                        className="chatbot__field"
                                        htmlFor={nameId}
                                    >
                                        <span>Your name</span>
                                        <input
                                            id={nameId}
                                            name="name"
                                            type="text"
                                            placeholder="How should I address you?"
                                            value={form.name}
                                            onChange={handleChange}
                                            autoComplete="name"
                                            maxLength={120}
                                            required
                                            disabled={isSubmitting}
                                        />
                                    </label>

                                    <label
                                        className="chatbot__field"
                                        htmlFor={emailId}
                                    >
                                        <span>Email address</span>
                                        <input
                                            id={emailId}
                                            name="email"
                                            type="email"
                                            placeholder="you@example.com"
                                            value={form.email}
                                            onChange={handleChange}
                                            autoComplete="email"
                                            maxLength={254}
                                            required
                                            disabled={isSubmitting}
                                        />
                                    </label>

                                    <label
                                        className="chatbot__field chatbot__message-field"
                                        htmlFor={messageId}
                                    >
                                        <span>Your message</span>
                                        <textarea
                                            id={messageId}
                                            name="message"
                                            placeholder="Tell me about your project or opportunity..."
                                            value={form.message}
                                            onChange={handleChange}
                                            rows={4}
                                            maxLength={MAX_MESSAGE_LENGTH}
                                            required
                                            disabled={isSubmitting}
                                        />

                                        <span className="chatbot__counter">
                                            {form.message.length.toLocaleString()}{" "}
                                            /{" "}
                                            {MAX_MESSAGE_LENGTH.toLocaleString()}
                                        </span>
                                    </label>

                                    <button
                                        className="chatbot__submit"
                                        type="submit"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <span
                                                    className="chatbot__spinner"
                                                    aria-hidden="true"
                                                />
                                                <span>Sending message...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Send size={17} />
                                                <span>Send message</span>
                                            </>
                                        )}
                                    </button>

                                    <p className="chatbot__privacy">
                                        <ShieldCheck size={15} />
                                        Your message is sent securely via Web3Forms.
                                    </p>
                                </form>
                            </div>

                            <footer className="chatbot__footer">
                                <span>FULL-STACK DEVELOPMENT</span>
                                <span aria-hidden="true">·</span>
                                <span>BACKEND &amp; INTEGRATION</span>
                            </footer>
                        </section>
                    </div>,
                    document.body
                )}

        </>
    );
}
