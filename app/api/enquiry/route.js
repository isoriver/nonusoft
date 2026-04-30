import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request) {
  const body = await request.json()
  const { name, email, phone } = body

  try {
    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'blankalivestream@gmail.com',
      subject: 'New Quote Request',
      html: `
        <h2>New Quote Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
      `
    })

    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error: 'Failed to send email' }, { status: 500 })
  }
}