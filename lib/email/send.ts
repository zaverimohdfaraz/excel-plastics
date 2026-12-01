import "server-only";
import nodemailer from "nodemailer";
import { company } from "@/data/company";
import { sendAcknowledgement, smtpConfig } from "@/lib/env";
import type { EnquiryInput } from "@/lib/validation/schemas";
import type { EnquiryKind } from "@/types";
import { companyNotification, customerAcknowledgement } from "./templates";

export type SendResult = "sent" | "not-configured" | "failed";

/**
 * Sends the company notification (fixed recipient from server config) and, when the
 * customer supplied a valid email, a fixed-content acknowledgement.
 */
export async function sendEnquiryEmails(input: EnquiryInput): Promise<SendResult> {
  const cfg = smtpConfig();
  if (!cfg) return "not-configured";

  const transporter = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    requireTLS: !cfg.secure,
    auth: { user: cfg.user, pass: cfg.pass },
    tls: { minVersion: "TLSv1.2" },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const notification = companyNotification(input, new Date());
  try {
    await transporter.sendMail({
      from: { name: `${company.name} Website`, address: cfg.from },
      to: cfg.to,
      replyTo: input.email ? { name: input.name, address: input.email } : undefined,
      subject: notification.subject,
      text: notification.text,
      html: notification.html,
      disableFileAccess: true,
      disableUrlAccess: true,
    });
  } catch (err) {
    // Log the failure class only — never the payload or SMTP credentials.
    console.error("[email] notification failed:", err instanceof Error ? err.name : "unknown");
    return "failed";
  }

  if (input.email && sendAcknowledgement()) {
    const ack = customerAcknowledgement(input.kind as EnquiryKind);
    try {
      await transporter.sendMail({
        from: { name: company.name, address: cfg.from },
        to: input.email,
        replyTo: cfg.to,
        subject: ack.subject,
        text: ack.text,
        html: ack.html,
        disableFileAccess: true,
        disableUrlAccess: true,
      });
    } catch (err) {
      console.error("[email] acknowledgement failed:", err instanceof Error ? err.name : "unknown");
    }
  }
  return "sent";
}
