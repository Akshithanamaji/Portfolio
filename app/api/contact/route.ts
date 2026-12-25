import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json()

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }

    if (!process.env.GMAIL_APP_PASSWORD) {
      return NextResponse.json({ error: 'Mail not configured' }, { status: 503 })
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER ?? 'akshithanamaji19@gmail.com',
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    })

    await transporter.sendMail({
      from: `"Akshitha Portfolio" <${process.env.GMAIL_USER ?? 'akshithanamaji19@gmail.com'}>`,
      to: 'akshithanamaji19@gmail.com',
      replyTo: email,
      subject: `[Portfolio] New message from ${name}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#0f172a;border-radius:12px;overflow:hidden;">
          <div style="background:linear-gradient(135deg,#f43f5e,#fb7185);padding:20px 24px;">
            <h1 style="color:#fff;margin:0;font-size:18px;font-weight:800;">📬 New Portfolio Contact</h1>
          </div>
          <div style="padding:24px;border:1px solid #1e293b;border-top:none;border-radius:0 0 12px 12px;">
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:8px 0;color:#94a3b8;font-size:11px;text-transform:uppercase;letter-spacing:.1em;width:90px">Name</td><td style="padding:8px 0;color:#f1f5f9;font-size:14px;font-weight:700">${name}</td></tr>
              <tr><td style="padding:8px 0;color:#94a3b8;font-size:11px;text-transform:uppercase;letter-spacing:.1em">Email</td><td style="padding:8px 0"><a href="mailto:${email}" style="color:#f43f5e;text-decoration:none;font-size:14px">${email}</a></td></tr>
              <tr><td style="padding:12px 0;color:#94a3b8;font-size:11px;text-transform:uppercase;letter-spacing:.1em;vertical-align:top">Message</td><td style="padding:12px 0;color:#cbd5e1;font-size:13px;line-height:1.7">${message.replace(/\n/g, '<br>')}</td></tr>
            </table>
          </div>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Contact API error:', err)
    return NextResponse.json({ error: 'Failed to send' }, { status: 500 })
  }
}
