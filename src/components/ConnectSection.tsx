"use client";

import { FormEvent, useState } from "react";
import { SITE_CONFIG } from "@/data/portfolio";

interface FormState {
  status: "idle" | "submitting" | "success" | "error";
  message: string;
}

export function ConnectSection() {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [formState, setFormState] = useState<FormState>({
    status: "idle",
    message: "",
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormState({ status: "submitting", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message, company }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setFormState({
          status: "error",
          message:
            data.error ||
            "Unable to send message right now. Please reach out on LinkedIn.",
        });
        return;
      }

      setFormState({
        status: "success",
        message:
          data.message || "Message received. Thank you for reaching out.",
      });
      setName("");
      setEmail("");
      setTopic("");
      setMessage("");
    } catch {
      setFormState({
        status: "error",
        message:
          "Network error while sending your message. Please try again or connect via LinkedIn.",
      });
    }
  }

  return (
    <section
      id="connect"
      className="section-band"
      aria-labelledby="connect-heading"
    >
      <p className="section-kicker">Direct line</p>
      <h2 id="connect-heading">Connect</h2>
      <p className="connect-lead">{SITE_CONFIG.connectCopy}</p>

      <div className="hero-actions" style={{ marginTop: 0 }}>
        <a
          className="btn primary"
          href={SITE_CONFIG.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Message on LinkedIn
        </a>
        <a
          className="text-link"
          href={SITE_CONFIG.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <button
          type="button"
          className="text-link"
          aria-expanded={showForm}
          aria-controls="direct-contact-panel"
          onClick={() => setShowForm((prev) => !prev)}
        >
          {showForm ? "Hide contact form" : "Send a direct note"}
        </button>
      </div>

      {showForm && (
        <div id="direct-contact-panel" className="contact-panel">
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={160}
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="contact-topic">Topic</label>
              <input
                id="contact-topic"
                name="topic"
                type="text"
                maxLength={140}
                placeholder="DevSecOps, security tooling, or architecture"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                maxLength={2000}
                placeholder="Share a brief note about your project or inquiry..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div>
              <button
                type="submit"
                className="btn primary"
                disabled={formState.status === "submitting"}
              >
                {formState.status === "submitting"
                  ? "Sending..."
                  : "Send message"}
              </button>
            </div>

            {formState.status !== "idle" && formState.message && (
              <p
                role="status"
                aria-live="polite"
                className={`form-status${
                  formState.status === "error" ? " error" : ""
                }`}
              >
                {formState.message}
              </p>
            )}
          </form>
        </div>
      )}
    </section>
  );
}
