"use client";

import { useState } from "react";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") || "");
    const name = String(data.get("name") || "");
    const note = String(data.get("message") || "");

    if (!name || !email || !note) {
      setState("error");
      setMessage("Please fill in your name, email, and message.");
      return;
    }
    if (!/.+@.+\..+/.test(email)) {
      setState("error");
      setMessage("That email looks off. Please check and try again.");
      return;
    }

    setState("loading");
    // Simulate submit. Real handler hooks up to an inbox or HelpScout.
    await new Promise((r) => setTimeout(r, 600));
    setState("ok");
    setMessage("Thanks. We will get back to you within 24 hours on business days.");
    form.reset();
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 max-w-xl">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block text-sm text-ink/80 mb-1">Your name</span>
          <input name="name" required className="field" autoComplete="name" />
        </label>
        <label className="block">
          <span className="block text-sm text-ink/80 mb-1">Email</span>
          <input name="email" type="email" required className="field" autoComplete="email" />
        </label>
      </div>
      <label className="block">
        <span className="block text-sm text-ink/80 mb-1">
          Order number <span className="text-ink/50">(optional)</span>
        </span>
        <input name="order" className="field" />
      </label>
      <label className="block">
        <span className="block text-sm text-ink/80 mb-1">Message</span>
        <textarea name="message" rows={5} required className="field-area" />
      </label>
      <div className="flex items-center justify-between gap-4">
        <p
          role="status"
          aria-live="polite"
          className={`text-sm min-h-[1rem] ${
            state === "ok" ? "text-sage-mid" : state === "error" ? "text-red-700" : "text-ink/60"
          }`}
        >
          {message}
        </p>
        <button type="submit" disabled={state === "loading"} className="btn-primary">
          {state === "loading" ? "Sending." : "Send message"}
        </button>
      </div>
    </form>
  );
}
