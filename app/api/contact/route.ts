export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    console.log("Contact form submission received:", { name, email, message });

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    console.log("EMAIL_USER:", process.env.EMAIL_USER ? "Loaded" : "Missing");
    console.log("EMAIL_PASS:", process.env.EMAIL_PASS ? "Loaded" : "Missing");

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return NextResponse.json(
        {
          success: false,
          message: "Email service not configured",
          details: "Missing EMAIL_USER or EMAIL_PASS",
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // ✅ SMTP verification (typed safely)
    try {
      await transporter.verify();
    } catch (authError: unknown) {
      if (authError instanceof Error) {
        console.error("SMTP Verification Error:", authError.message);
        return NextResponse.json(
          {
            success: false,
            message: "Email authentication failed",
            details: authError.message.includes("535-5.7.8")
              ? "Invalid login. Use Gmail App Password."
              : authError.message,
          },
          { status: 401 }
        );
      }

      return NextResponse.json(
        { success: false, message: "SMTP verification failed" },
        { status: 401 }
      );
    }

    // 📩 Mail to you
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: `📩 New Contact from ${name}`,
      html: `
        <h2>New Contact Request</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b></p>
        <p>${message}</p>
      `,
    });

    // 🤖 Auto reply
    await transporter.sendMail({
      from: `"Manas Kumar" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Thank you for contacting me!",
      html: `
        <p>Hi <b>${name}</b>,</p>
        <p>Thanks for reaching out. I’ve received your message and will get back to you shortly.</p>
        <p><b>Your message:</b></p>
        <blockquote>${message}</blockquote>
        <p>Best regards,<br/>Manas Kumar</p>
        <small>Automated reply from portfolio contact form</small>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Message sent & auto-reply delivered!",
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("Contact API Error:", error.message);
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: false, message: "Unknown server error" },
      { status: 500 }
    );
  }
}
