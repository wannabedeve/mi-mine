"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import PortfolioLayout from "./PortfolioLayout";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const topic = String(form.get("topic") || "General enquiry");
    const message = String(form.get("message") || "").trim();
    const subject = encodeURIComponent(`${topic} — ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`);
    window.location.href = `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <PortfolioLayout active="Contact">
      <main id="top" className="inner-page contact-page">
        <section className="inner-hero contact-hero">
          <div className="inner-container contact-hero__grid">
            <div>
              <div className="inner-eyebrow"><span>01</span><i /> CONTACT</div>
              <h1>Have an idea?<br /><em>Let&apos;s talk about it.</em></h1>
              <p className="inner-hero__lead">Whether you&apos;re exploring a web application, an IoT concept, a technical collaboration, or a professional opportunity, I&apos;d be glad to hear what you have in mind.</p>
              <div className="contact-direct">
                <span className="contact-direct__icon">@</span>
                <div><small>EMAIL ME DIRECTLY</small><a href="mailto:YOUR_EMAIL@example.com">YOUR_EMAIL@example.com</a></div>
              </div>
              <div className="contact-direct">
                <span className="contact-direct__icon">↗</span>
                <div><small>PROFESSIONAL PROFILE</small><a href="YOUR_LINKEDIN_URL" target="_blank" rel="noreferrer">Connect on LinkedIn</a></div>
              </div>
            </div>

            <div className="contact-form-wrap">
              <div className="contact-form-wrap__top"><span>START A CONVERSATION</span><span>✳</span></div>
              <h2>Tell me a little<br />about your idea.</h2>
              <p>Complete the details below. Your email application will open with the message prepared for you to review and send.</p>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form__row">
                  <label>Name<input name="name" autoComplete="name" placeholder="Your name" required /></label>
                  <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
                </div>
                <label>What would you like to discuss?
                  <select name="topic" defaultValue="Project enquiry">
                    <option>Project enquiry</option>
                    <option>Full-stack development</option>
                    <option>IoT integration</option>
                    <option>Technical collaboration</option>
                    <option>Job opportunity</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>Message<textarea name="message" rows={5} placeholder="A short description of your project, requirements, or opportunity..." required /></label>
                <button type="submit" className="inner-button inner-button--gold contact-form__submit">Prepare email <span>↗</span></button>
                {sent && <p className="contact-form__notice" role="status">Your email app should open with the message prepared. Review it and send when you&apos;re ready.</p>}
                <small className="contact-form__privacy">This form uses your email application; it does not send or store your message on this website.</small>
              </form>
            </div>
          </div>
        </section>

        <section className="inner-section contact-ways">
          <div className="inner-container">
            <div className="inner-section__heading"><div><div className="inner-eyebrow"><span>02</span><i /> WHAT CAN WE BUILD?</div><h2>Good work starts<br /><em>with a conversation.</em></h2></div><p>Share the challenge, the context, and what a successful outcome would look like. We can start from there.</p></div>
            <div className="contact-ways__grid"><article><span>01 / WEB</span><h3>Web applications</h3><p>Frontend experiences, backend services, API development, and business workflows.</p></article><article><span>02 / IoT</span><h3>Connected solutions</h3><p>Application-side IoT integration, telemetry dashboards, and connected-system concepts.</p></article><article><span>03 / CAREER</span><h3>Professional opportunities</h3><p>Full-stack roles, integration-focused work, and technical collaborations.</p></article></div>
          </div>
        </section>

        <section className="inner-cta"><div className="inner-container inner-cta__inner"><div><span className="inner-cta__label">STILL EXPLORING?</span><h2>Take a look at what<br /><em>I&apos;ve been building.</em></h2></div><Link href="/works" className="inner-button inner-button--dark">Explore projects <span>↗</span></Link></div></section>
      </main>
    </PortfolioLayout>
  );
}
