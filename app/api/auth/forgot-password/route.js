import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Hardcoded admin credentials
const ADMIN_CREDENTIALS = {
  email: 'g2realtywebsite@gmail.com',
  password: 'G2realty143'
};

export async function POST(request) {
  try {
    const { email } = await request.json();

    // Check if email matches admin email
    if (email !== ADMIN_CREDENTIALS.email) {
      return NextResponse.json({
        success: true,
        message: 'If this email exists, a password has been sent to your email.'
      });
    }

    // Create SMTP transporter (easily configurable for any provider)
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: process.env.SMTP_PORT || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Skip email sending if credentials are not properly configured
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log('Email credentials not configured, skipping email send');
      return NextResponse.json({
        success: true,
        message: 'If this email exists, a password has been sent to your email.'
      });
    }

    // Send email with password
    const mailOptions = {
      from: process.env.EMAIL_FROM || "g2realtywebsite@gmail.com",
      to: "guru@g2realty.com.au",//"g2realtywebsite@gmail.com",
      cc: ['guru@g2realty.com.au', 'jag@g2realty.com.au'],
      subject: "Admin Password Reset - G2 Realty",
      text: `Your admin password is: ${ADMIN_CREDENTIALS.password}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Admin Password Reset</h2>
          <p>Hello Admin,</p>
          <p>Your admin login credentials are:</p>
          <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <strong>Email:</strong> ${ADMIN_CREDENTIALS.email}<br>
            <strong>Password:</strong> ${ADMIN_CREDENTIALS.password}
          </div>
          <p>Please keep this information secure.</p>
          <p>Best regards,<br>G2 Realty System</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({
      success: true,
      message: 'If this email exists, a password has been sent to your email.'
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    return NextResponse.json({
      success: true,
      message: 'If this email exists, a password has been sent to your email.'
    });
  }
} 
