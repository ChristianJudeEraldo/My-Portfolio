"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { z } from "zod";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 3;
const RATE_LIMIT_MAX_KEYS = 1000;

const rateLimitStore = new Map<string, number[]>();

const HEADER_UNSAFE_RE = /[\r\n\x00-\x1f\x7f]/;
const BODY_CONTROL_CHARS_RE = /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/;

// 1. Validate the structure, types, and lengths of incoming data
const contactSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name is too long")
    .refine((v) => !HEADER_UNSAFE_RE.test(v), "Name contains invalid characters"),
  email: z
    .string()
    .email("Invalid email address")
    .max(100, "Email is too long")
    .refine((v) => !HEADER_UNSAFE_RE.test(v), "Invalid email address"),
  message: z
    .string()
    .min(1, "Message is required")
    .max(5000, "Message is too long")
    .refine((v) => !BODY_CONTROL_CHARS_RE.test(v), "Message contains invalid characters"),
});

function getStringField(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function getClientIp(headerList: Headers): string {
  const forwardedFor = headerList.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }

  const realIp = headerList.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  for (const [key, timestamps] of rateLimitStore.entries()) {
    const recent = timestamps.filter((ts) => ts > windowStart);
    if (recent.length === 0) {
      rateLimitStore.delete(key);
    } else if (recent.length !== timestamps.length) {
      rateLimitStore.set(key, recent);
    }
  }

  const existing = rateLimitStore.get(ip) ?? [];
  if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  if (!rateLimitStore.has(ip) && rateLimitStore.size >= RATE_LIMIT_MAX_KEYS) {
    const oldestKey = rateLimitStore.keys().next().value;
    if (oldestKey !== undefined) {
      rateLimitStore.delete(oldestKey);
    }
  }

  rateLimitStore.set(ip, [...existing, now]);
  return false;
}

export async function sendEmail(formData: FormData) {
  try {
    const headerList = await headers();

    // Defense-in-depth Origin check
    const origin = headerList.get("origin");
    if (origin) {
      let originHost: string;
      try {
        originHost = new URL(origin).host;
      } catch {
        return { error: "Invalid request origin." };
      }

      const expectedHost =
        headerList.get("x-forwarded-host")?.split(",")[0]?.trim() ||
        headerList.get("host")?.trim();

      if (!expectedHost || originHost !== expectedHost) {
        return { error: "Invalid request origin." };
      }
    }

    // Silent honeypot check: discard bot submissions without leaking detection signals
    const honeypot = getStringField(formData, "botcheck");
    if (honeypot.length > 0) {
      return { success: true };
    }

    // In-memory sliding-window IP rate limit
    const clientIp = getClientIp(headerList);
    if (isRateLimited(clientIp, Date.now())) {
      return { error: "Too many messages sent. Please wait a few minutes and try again." };
    }

    // Extract and trim fields safely
    const name = getStringField(formData, "name").trim();
    const email = getStringField(formData, "email").trim();
    const message = getStringField(formData, "message").trim();

    // 2. Parse strictly with our Zod Schema
    const parsed = contactSchema.safeParse({ name, email, message });

    if (!parsed.success) {
      return { error: parsed.error.issues[0].message };
    }

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    if (!emailUser || !emailPass) {
      console.error("Email service is not configured.");
      return { error: "Message service is temporarily unavailable. Please try again later." };
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
      disableFileAccess: true,
      disableUrlAccess: true,
    });

    const safeName = parsed.data.name.replace(/[\r\n]+/g, " ").trim();

    // 3. Add a clear disclaimer in the email body that the sender identity is unverified
    const mailText = `
New message from your portfolio contact form!
      
Name: ${parsed.data.name}
Email: ${parsed.data.email}
      
--- MESSAGE ---
${parsed.data.message}
----------------

⚠️ SECURITY WARNING: 
This message was sent via your website's contact form. The system cannot 
verify that the sender truly owns the email address provided (${parsed.data.email}). 
Do not share sensitive information unless you are certain of their identity.
    `.trim();

    const mailOptions = {
      from: emailUser, // Sent via your own authenticated account
      to: emailUser,   // Sent TO yourself (cannot be hijacked to spam others)
      replyTo: parsed.data.email,
      subject: `New Portfolio Message from ${safeName}`,
      text: mailText,
    };

    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error(
      "Failed to send email:",
      error instanceof Error ? error.message : "Unknown error"
    );
    return { error: "Failed to send message. Please try again later." };
  }
}
