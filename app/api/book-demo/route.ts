import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json();

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      );
    }

    // Create transporter with Gmail SMTP
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.GMAIL_USER, // Your Gmail address
        pass: process.env.GMAIL_APP_PASSWORD, // Gmail App Password (not regular password)
      },
    });

    // Email content
    const mailOptions = {
      from: `"Trino Beta" <${process.env.GMAIL_USER}>`,
      to: 'adiljamaal88@gmail.com', // Recipient email
      subject: 'New Beta Access Request - Trino SaaS',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #06b6d4;">New Beta Access Request</h2>
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Message:</strong> ${message || 'No message provided'}</p>
            <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
            <p><strong>Access Type:</strong> Beta Early Access</p>
          </div>
          <p>This user has requested early access to the Trino Beta program.</p>
        </div>
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    console.log('Demo booking email sent successfully:', {
      name,
      email,
      message,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      { message: 'Demo booking request submitted successfully! We\'ll be in touch soon.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing demo booking:', error);
    return NextResponse.json(
      { error: 'Failed to send email. Please check your Gmail credentials.' },
      { status: 500 }
    );
  }
}