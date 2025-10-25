"use server";

import nodemailer from "nodemailer";

// Basic in-memory rate limit (works per instance)
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const ipToTimestamps = new Map<string, number[]>();

function isRateLimited(ip: string | null): boolean {
  if (!ip) return false;
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (ipToTimestamps.get(ip) || []).filter(
    (t) => t > windowStart,
  );
  if (timestamps.length >= RATE_LIMIT_MAX) return true;
  timestamps.push(now);
  ipToTimestamps.set(ip, timestamps);
  return false;
}

function sanitize(input: unknown): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .trim();
}

export async function sendEmail(prevState: unknown, formData: FormData) {
  console.log(formData);

  try {
    // Simulate getting IP (for rate limit)
    // In real deployments (e.g., Vercel), you can get IP from request headers via middleware
    const ip = null;
    if (isRateLimited(ip)) {
      return {
        success: false,
        error: "Too many requests, please try again later.",
      };
    }

    const name = sanitize(formData.get("name"));
    const email = sanitize(formData.get("email"));
    const phone = sanitize(formData.get("tel"));
    const message = sanitize(formData.get("message"));

    if (!name || !email || !message) {
      return {
        success: false,
        error: "Name, email, and message are required.",
      };
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return { success: false, error: "Please provide a valid email address." };
    }

    // Nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #333; border-bottom: 2px solid #8b6339; padding-bottom: 10px;">
        Rumi's Website - Contact Form Submission
        </h2>

        <div style="background: #f6f1e4; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #8b6339; margin-top: 0;">Contact Details:</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
        </div>

        <div style="background: #fff; padding: 20px; border-left: 4px solid #8b6339;">
          <h3 style="color: #8b6339; margin-top: 0;">Message:</h3>
          <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
        </div>

        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px;">
          <p>This message was sent from Rumi website contact form.</p>
          <p>Reply directly to this email to respond to ${name}.</p>
          <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"Rumi Website" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_RECIPIENTS,
      subject: `Rumi's Website - Contact Form Submission from ${name} - ${email}`,
      html,
    });

    return { success: true, error: null };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, error: "Failed to send email." };
  }
}
