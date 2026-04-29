"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

interface EmailCaptureProps {
  buttonLabel?: string;
  placeholder?: string;
  variant?: "default" | "footer";
  className?: string;
  source?: string;
}

export function EmailCapture({
  buttonLabel = "Send me the guide",
  placeholder = "you@example.com",
  variant = "default",
  className,
  source = "site",
}: EmailCaptureProps) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState<string>("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !/.+@.+\..+/.test(email)) {
      setState("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setState("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setState("ok");
        setMessage("You are on the list. Check your inbox.");
        setEmail("");
      } else {
        setState("error");
        setMessage("Something went wrong. Please try again.");
      }
    } catch {
      setState("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn("w-full", className)}
      aria-describedby="email-capture-status"
    >
      <div
        className={cn(
          "flex flex-col sm:flex-row gap-2",
          variant === "footer" ? "" : ""
        )}
      >
        <label htmlFor={`email-${source}`} className="sr-only">
          Email address
        </label>
        <input
          id={`email-${source}`}
          type="email"
          autoComplete="email"
          required
          inputMode="email"
          placeholder={placeholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={cn(
            "field flex-1",
            variant === "footer" && "bg-cream/60 border-cream/30 text-cream-soft placeholder:text-cream-soft/50 focus:border-cream-soft"
          )}
        />
        <button
          type="submit"
          disabled={state === "loading"}
          className={cn(
            variant === "footer" ? "btn bg-cream-soft text-sage-dark hover:bg-cream px-6 py-3 text-sm" : "btn-primary"
          )}
        >
          {state === "loading" ? "Sending." : buttonLabel}
        </button>
      </div>
      <p
        id="email-capture-status"
        role="status"
        aria-live="polite"
        className={cn(
          "mt-2 text-xs min-h-[1rem]",
          state === "ok" && "text-sage-mid",
          state === "error" && "text-red-700",
          variant === "footer" && state === "ok" && "text-cream-soft",
          variant === "footer" && state === "error" && "text-red-200"
        )}
      >
        {message}
      </p>
    </form>
  );
}
