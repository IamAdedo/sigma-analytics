"use client";

import { useState } from "react";

export default function ContactForm({ contactEmail }) {
  const [state, setState] = useState({ status: "idle", mailto: "" });

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());

    const mailto =
      `mailto:${contactEmail}` +
      `?subject=${encodeURIComponent(`New project enquiry — ${payload.type ?? ""}`)}` +
      `&body=${encodeURIComponent(
        `Name: ${payload.name ?? ""}\nEmail: ${payload.email ?? ""}\nProject type: ${payload.type ?? ""}\n\n${payload.message ?? ""}`
      )}`;

    setState({ status: "sending", mailto });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setState({ status: "sent", mailto });
        form.reset();
      } else {
        // Email not configured yet (or send failed) — offer the mailto fallback.
        setState({ status: "fallback", mailto });
      }
    } catch {
      setState({ status: "fallback", mailto });
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Name <input name="name" required autoComplete="name" />
      </label>
      <label>
        Email <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Project type
        <select name="type" defaultValue="BI dashboard">
          <option>BI dashboard</option>
          <option>Ad-hoc analysis</option>
          <option>KPI / executive reporting</option>
          <option>SQL &amp; data modelling</option>
          <option>Something else</option>
        </select>
      </label>
      <label>
        What are you trying to decide?
        <textarea name="message" rows="4" required />
      </label>

      {/* Honeypot: humans never see/fill this; bots that do get silently accepted. */}
      <label className="hp-field" aria-hidden="true">
        Company <input name="company" tabIndex={-1} autoComplete="off" />
      </label>

      <button className="btn btn-primary" type="submit" disabled={state.status === "sending"}>
        {state.status === "sending" ? "Sending…" : "Send enquiry"}
      </button>

      {state.status === "sent" && (
        <p className="form-status success" role="status">
          Thanks — your enquiry is on its way. Sigma Analytics will reply shortly.
        </p>
      )}
      {state.status === "fallback" && (
        <p className="form-status error" role="status">
          The form couldn’t send right now.{" "}
          <a href={state.mailto}>Email your enquiry directly instead</a> — it takes ten seconds.
        </p>
      )}
      <p className="form-note">Delivered by email. No data is stored on this site.</p>
    </form>
  );
}
