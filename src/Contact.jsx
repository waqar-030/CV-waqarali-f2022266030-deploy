import React, { useState } from "react";
import "./contact.css";

export default function Contact() {
    const [copied, setCopied] = useState(false);
    const [message, setMessage] = useState("");
    const email = "waqarali123@example.com";

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        } catch {
            // ignore
        }
    };

    return (
        <section className="contact" aria-labelledby="contact-heading" id="contact">
            <div className="contact-inner">
                <h2 id="contact-heading">Contact</h2>

                <div className="contact-card">
                    <div className="contact-info">
                        <p className="contact-lead">
                            Interested in working together? Send a short message or copy my email.
                        </p>

                        <div className="contact-meta">
                            <div className="meta-row">
                                <span className="meta-label">Email</span>
                                <div className="meta-value">
                                    <a href={`mailto:${email}`} className="mailto">{email}</a>
                                    <button className="copy-btn" onClick={copyEmail} aria-live="polite">
                                        {copied ? "Copied" : "Copy"}
                                    </button>
                                </div>
                            </div>

                            <div className="meta-row">
                                <span className="meta-label">Location</span>
                                <span className="meta-value">Quetta, Pakistan</span>
                            </div>

                            <div className="meta-row">
                                <span className="meta-label">Availability</span>
                                <span className="meta-value">Open to opportunities</span>
                            </div>
                        </div>
                    </div>

                    <form
                        className="contact-form"
                        onSubmit={(e) => {
                            e.preventDefault();
                            // placeholder: wire to backend or email service
                            alert("Demo: message not sent\n\n" + message);
                            setMessage("");
                        }}
                    >
                        <label className="label">
                            Message
                            <textarea
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Write a short message..."
                                required
                                aria-label="Message"
                            />
                        </label>

                        <div className="form-actions">
                            <button type="submit" className="btn-primary" disabled={!message.trim()}>
                                Send Message
                            </button>
                            <a className="btn-ghost" href={`/Waqar_Ali_CV.pdf`} target="_blank" rel="noopener noreferrer">
                                Download CV
                            </a>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}