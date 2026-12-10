"use client";

import { useState } from "react";
import { Send, Loader2 } from "lucide-react";
import { sendEmail } from "@/app/actions/sendEmail";
import { toast } from "sonner";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [isPending, setIsPending] = useState(false);
  const [emailError, setEmailError] = useState("");

  const validateEmail = (value: string): string => {
    if (!value.trim()) return "Email is required.";
    if (!EMAIL_REGEX.test(value.trim())) return "Please enter a valid email address.";
    return "";
  };

  async function handleContactSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const emailValue = (formData.get("email") as string) ?? "";
    const error = validateEmail(emailValue);
    if (error) {
      setEmailError(error);
      return;
    }

    setIsPending(true);

    const result = await sendEmail(formData);

    if (result?.error) {
      toast.error(result.error);
    } else {
      toast.success("Message sent successfully! I will be in touch soon.");
      setEmailError("");
      form.reset();
    }

    setIsPending(false);
  }

  return (
    <form onSubmit={handleContactSubmit} className="space-y-4 sm:pl-6">
      <div className="hidden" aria-hidden="true">
        <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="name" className="text-[12px] font-medium text-(--ink-secondary)">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          maxLength={100}
          type="text"
          placeholder="Your Name"
          className="w-full rounded-xl border border-black/14 dark:border-white/12 bg-[#f4f5f8] dark:bg-white/5 px-3.5 py-2.5 text-base sm:text-[14px] text-(--ink) placeholder:text-(--ink-tertiary) outline-none focus:bg-white dark:focus:bg-[#1c1c1e] focus:border-(--apple-blue) focus:ring-3 focus:ring-(--apple-blue)/15 transition-all"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="email" className="text-[12px] font-medium text-(--ink-secondary)">
          Email
        </label>
        <input
          id="email"
          name="email"
          required
          maxLength={100}
          type="email"
          placeholder="your.email@example.com"
          aria-invalid={!!emailError}
          aria-describedby={emailError ? "email-error" : undefined}
          onChange={(e) => {
            if (emailError) setEmailError(validateEmail(e.target.value));
          }}
          onBlur={(e) => setEmailError(validateEmail(e.target.value))}
          className={`w-full rounded-xl border px-3.5 py-2.5 text-base sm:text-[14px] text-(--ink) placeholder:text-(--ink-tertiary) outline-none focus:bg-white dark:focus:bg-[#1c1c1e] focus:ring-3 transition-all bg-[#f4f5f8] dark:bg-white/5 ${
            emailError
              ? "border-red-400 dark:border-red-500 focus:border-red-500 focus:ring-red-500/15"
              : "border-black/14 dark:border-white/12 focus:border-(--apple-blue) focus:ring-(--apple-blue)/15"
          }`}
        />
        {emailError && (
          <p id="email-error" role="alert" className="flex items-center gap-1.5 text-[11px] font-medium text-red-500 dark:text-red-400">
            <span aria-hidden="true">⚠</span>
            {emailError}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="message" className="text-[12px] font-medium text-(--ink-secondary)">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          maxLength={5000}
          rows={3}
          placeholder="Tell me briefly about your project or opportunity."
          className="w-full resize-none rounded-xl border border-black/14 dark:border-white/12 bg-[#f4f5f8] dark:bg-white/5 px-3.5 py-2.5 text-base sm:text-[14px] leading-relaxed text-(--ink) placeholder:text-(--ink-tertiary) outline-none focus:bg-white dark:focus:bg-[#1c1c1e] focus:border-(--apple-blue) focus:ring-3 focus:ring-(--apple-blue)/15 transition-all"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="apple-button-primary w-full gap-2 py-3 min-h-11 justify-center text-center disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
      >
        {isPending ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
        <span>{isPending ? "Sending..." : "Send Message"}</span>
      </button>
    </form>
  );
}
