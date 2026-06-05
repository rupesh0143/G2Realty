import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Simple in-memory rate limiting (30 emails per IP per hour)
const rateLimitMap = new Map();

function cleanInput(str) {
  return str ? str.replace(/<[^>]*>/g, '').trim() : '';
}

function checkRateLimit(ip) {
  const now = Date.now();
  const hourAgo = now - (60 * 60 * 1000);
  
  if (!rateLimitMap.has(ip)) {
    rateLimitMap.set(ip, []);
  }
  
  const requests = rateLimitMap.get(ip).filter(time => time > hourAgo);
  rateLimitMap.set(ip, requests);
  
  return requests.length < 30;
}

export async function POST(request) {
  try {
    const clientIP = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
    
    // Rate limiting check
    if (!checkRateLimit(clientIP)) {
      return NextResponse.json({
        success: false,
        message: 'Too many emails sent. Please try again later.'
      }, { status: 429 });
    }

    const { name, email, phone, project, subject, message, honeypot } = await request.json();

    // Honeypot check (if filled, it's likely a bot)
    if (honeypot && honeypot.trim() !== '') {
      return NextResponse.json({
        success: false,
        message: 'Invalid submission.'
      }, { status: 400 });
    }

    // Server-side validation
    const cleanName = cleanInput(name);
    const cleanEmail = cleanInput(email);
    const cleanMessage = cleanInput(message);

    if (!cleanName || !cleanEmail || !cleanMessage) {
      return NextResponse.json({
        success: false,
        message: 'Name, email, and message are required.'
      }, { status: 400 });
    }

    if (!/\S+@\S+\.\S+/.test(cleanEmail)) {
      return NextResponse.json({
        success: false,
        message: 'Please provide a valid email address.'
      }, { status: 400 });
    }

    if (cleanMessage.length < 10 || cleanMessage.length > 1000) {
      return NextResponse.json({
        success: false,
        message: 'Message must be between 10 and 1000 characters.'
      }, { status: 400 });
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

    // Update rate limit for this IP
    rateLimitMap.get(clientIP).push(Date.now());

    // Email content with sanitized data
    const mailOptions = {
      from: process.env.EMAIL_FROM || "g2realtywebsite@gmail.com",
      to: "guru@g2realty.com.au",//"g2realtywebsite@gmail.com",
      cc: ['guru@g2realty.com.au', 'jag@g2realty.com.au'],
      subject: `New Contact Form: ${
        cleanInput(subject) || "G2 Realty Inquiry"
      }`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0066cc;">New Contact Form Submission</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px; font-weight: bold;">Name:</td><td style="padding: 8px;">${cleanName}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Email:</td><td style="padding: 8px;">${cleanEmail}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Phone:</td><td style="padding: 8px;">${cleanInput(
              phone
            )}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Project:</td><td style="padding: 8px;">${cleanInput(
              project
            )}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Subject:</td><td style="padding: 8px;">${cleanInput(
              subject
            )}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Message:</td><td style="padding: 8px;">${cleanMessage}</td></tr>
          </table>
          <p style="color: #666; font-size: 12px; margin-top: 20px;">IP: ${clientIP}</p>
        </div>
      `,
    };

    // Send email asynchronously
    await transporter.sendMail(mailOptions);

    return NextResponse.json({
      success: true,
      message: 'Email sent successfully!'
    });

  } catch (error) {
    console.error('Email Error:', error);
    return NextResponse.json({
      success: false,
      message: 'Failed to send email. Please try again.'
    }, { status: 500 });
  }
} 