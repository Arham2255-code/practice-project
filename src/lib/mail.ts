import nodemailer from "nodemailer";

type Mail = { to: string; subject: string; text: string };

/**
 * Sends an email through SMTP when SMTP_HOST is set in .env.
 * Without SMTP settings the email is only printed in the terminal (handy while developing).
 */
export async function sendMail({ to, subject, text }: Mail) {
  const host = process.env.SMTP_HOST;
  if (!host) {
    console.log(`\n--- EMAIL (not sent: SMTP is not configured) ---\nTo: ${to}\nSubject: ${subject}\n\n${text}\n------------------------------------------------\n`);
    return;
  }
  const transport = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT ?? 587) === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
  await transport.sendMail({ from: process.env.MAIL_FROM ?? process.env.SMTP_USER, to, subject, text });
}
