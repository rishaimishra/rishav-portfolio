import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export const dynamic = 'force-dynamic'

const RECIPIENT = 'rishav@srvtechnology.com'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const name = typeof body.name === 'string' ? body.name.trim() : ''
    const email = typeof body.email === 'string' ? body.email.trim() : ''
    const message = typeof body.message === 'string' ? body.message.trim() : ''

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }

    if (name.length > 100 || email.length > 150 || message.length > 3000) {
      return NextResponse.json({ error: 'One or more fields exceed the maximum length' }, { status: 400 })
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
    }

    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env

    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
      console.error('Contact form: SMTP environment variables are not configured')
      return NextResponse.json({ error: 'Mail is not configured yet' }, { status: 500 })
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })

    await transporter.sendMail({
      from: `"Website Contact Form" <${SMTP_USER}>`,
      to: RECIPIENT,
      replyTo: `"${name}" <${email}>`,
      subject: 'New contact form message from rishav-portfolio.srvtechservices.com',
      text: `You have a new message from your website contact form.\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`,
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Contact form mail error:', err)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
