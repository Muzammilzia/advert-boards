"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "missing" | "logged">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const email = value("email");
    const phone = value("phone");
    if (!email && !phone) {
      setStatus("missing");
      form.querySelector("input")?.focus();
      return;
    }
    console.log("Contact form", { email, phone, message: value("message") });
    setStatus("logged");
  }

  return (
    <form method="post" onSubmit={handleSubmit} onInput={() => setStatus("idle")}>
      <p id="contact-hint">Enter an email address or phone number, or both.</p>
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" autoComplete="email"
        aria-describedby="contact-hint contact-error" aria-invalid={status === "missing"}
        placeholder="you@example.com" />
      <label htmlFor="phone">Phone number</label>
      <input id="phone" name="phone" type="tel" autoComplete="tel"
        aria-describedby="contact-hint contact-error" aria-invalid={status === "missing"}
        pattern="[+]?([ \(\)\.\-]*[0-9]){7,15}[ \(\)\.\-]*"
        title="Enter a phone number with 7 to 15 digits, including the area code if needed."
        placeholder="+92 300 1234567" />
      <p id="contact-error" role="alert">
        {status === "missing" && "Please add your email or phone number to continue."}
      </p>
      <label htmlFor="message">Message <span>(optional)</span></label>
      <textarea name="message" id="message" rows={4} placeholder="How can we help?" />
      <button type="submit">Submit</button>
      <p role="status">
        {status === "logged" ? "Logged in this browser’s console. No message was sent." :
          "Preview only. Submissions go to the browser console."}
      </p>
    </form>
  );
}
