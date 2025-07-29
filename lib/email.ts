import "server-only";

import EmailTemplate, {
  PasswordResetTemplate,
} from "@/components/auth/email-template";
import * as nodemailer from "nodemailer";
import { getUserByEmail } from "@/db/user";

export const sendEmail = async (email: string, code: string) => {
  const user = await getUserByEmail(email);
  if (!user) return;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_SERVER,
    port: 465,
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const from = `"${process.env.USER_NAME}" ${process.env.USER_EMAIL}`;
  const to = email;

  if (user.password) {
    const subject = `${code} is your verification code`;
    const html = EmailTemplate({
      title: "Verification code",
      subtitle: "Enter the following verification code when prompted:",
      code,
    });

    await transporter.sendMail({ from, to, subject, html });
  } else {
    const subject = `${process.env.NEXT_PUBLIC_APP_NAME} Password Reset - Google Account`;
    const html = PasswordResetTemplate({ email });
    await transporter.sendMail({ from, to, subject, html });
  }
};
