import nodemailer from "nodemailer";

export async function sendEmail(to, subject, message) {

  if (process.env.EMAIL_PROVIDER === "brevo") {

    const response = await fetch(
      "https://api.brevo.com/v3/smtp/email",
      {
        method: "POST",
        headers: {
          "api-key": process.env.BREVO_API_KEY,
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          sender: {
            name: "Sehatly",
            email: process.env.BREVO_SENDER_EMAIL
          },
          to: [{ email: to }],
          subject,
          textContent: message
        })
      }
    );

    if (!response.ok) {
      throw new Error(`Brevo request failed: ${response.status}`);
    }

  } else if (process.env.EMAIL_PROVIDER === "gmail") {

    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      text: message
    });

  } else {
    throw new Error("Invalid email provider");
  }
}