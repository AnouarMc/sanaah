"use server";

import * as nodemailer from "nodemailer";

export const sendMessage = async (data: {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}) => {
  try {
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
    const to = process.env.CONTACT_EMAIL;
    const subject = `New message from ${data.firstName} ${data.lastName}`;
    const html = `
      <h2>You've received a new message via your contact form:</h2>
      <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Message:</strong></p>
      <p>${data.message.replace(/\n/g, "<br />")}</p>
    `;
    await transporter.sendMail({ from, to, subject, html });

    return { success: true };
  } catch (error) {
    console.error("Error Sending Message: ", error);
    return { success: false };
  }
};
