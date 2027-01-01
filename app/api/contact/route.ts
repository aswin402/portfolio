import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { logger } from "@/lib/logger";
import { withLogging } from "@/lib/api-logger";
import { sendEmail } from "@/lib/mailer";

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  email: z.string().trim().email("Please enter a valid email address"),
  message: z
    .string()
    .trim()
    .min(5, "Message must be at least 5 characters")
    .max(4000),
});

function escapeHtml(raw: string): string {
  return raw
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function contactHandler(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = ContactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid form fields",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, message } = parsed.data;
    logger.info(`Portfolio contact dispatch from ${name} <${email}>`);

    // Send via Nodemailer if SMTP credentials are configured
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      const recipient =
        process.env.CONTACT_TO_EMAIL ||
        process.env.MAIL_FROM ||
        "aswinvishal402@gmail.com";
      const safeName = escapeHtml(name);
      const safeEmail = escapeHtml(email);
      const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");
      await sendEmail({
        to: recipient,
        subject: `[ASWIN VISHAL PORTFOLIO] Inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        html: `<p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> ${safeEmail}</p><p>${safeMessage}</p>`,
      });
    }

    return NextResponse.json(
      { success: true, message: "Transmission received" },
      { status: 200 }
    );
  } catch (error) {
    logger.error("Contact dispatch error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process message" },
      { status: 500 }
    );
  }
}

export const POST = withLogging(contactHandler);
