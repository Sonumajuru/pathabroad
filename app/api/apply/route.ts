import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    // Extract all text fields
    const fields: Record<string, string> = {};
    for (const [key, value] of formData.entries()) {
      if (typeof value === 'string') {
        fields[key] = value;
      }
    }

    // Extract uploaded files
    const fileAttachments: {
      filename: string;
      content: Buffer;
      contentType: string;
    }[] = [];
    const files = formData.getAll('documents');
    for (const file of files) {
      if (file instanceof File && file.size > 0) {
        const buffer = Buffer.from(await file.arrayBuffer());
        fileAttachments.push({
          filename: file.name,
          content: buffer,
          contentType: file.type,
        });
      }
    }

    // Build email HTML
    const emailHtml = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #3f6340; border-bottom: 2px solid #e4ece4; padding-bottom: 10px;">
          📋 New Application — PathAbroad
        </h2>

        <h3 style="color: #334f34;">Personal Information</h3>
        <table style="width:100%; border-collapse: collapse;">
          ${[
            ['Full Name', fields.fullName],
            ['Email', fields.email],
            ['Phone', fields.phone || '—'],
            ['Date of Birth', fields.dateOfBirth || '—'],
            ['Nationality', fields.nationality],
            ['Country of Residence', fields.currentCountry],
          ]
            .map(
              ([label, value]) => `
            <tr style="border-bottom: 1px solid #f0f0f0;">
              <td style="padding: 8px 12px; color: #666; width: 40%;">${label}</td>
              <td style="padding: 8px 12px; font-weight: 500;">${value}</td>
            </tr>
          `,
            )
            .join('')}
        </table>

        <h3 style="color: #334f34; margin-top: 24px;">Application Goal</h3>
        <table style="width:100%; border-collapse: collapse;">
          ${[
            ['Service Type', fields.serviceType],
            ['Target Country', fields.targetCountry],
            ['Timeline', fields.timeline],
            ['Education Level', fields.educationLevel || '—'],
            ['Field of Study', fields.fieldOfStudy || '—'],
            ['Target University', fields.targetUniversity || '—'],
            ['Travel Purpose', fields.travelPurpose || '—'],
            ['Travel Duration', fields.travelDuration || '—'],
          ]
            .map(
              ([label, value]) => `
            <tr style="border-bottom: 1px solid #f0f0f0;">
              <td style="padding: 8px 12px; color: #666; width: 40%;">${label}</td>
              <td style="padding: 8px 12px; font-weight: 500;">${value}</td>
            </tr>
          `,
            )
            .join('')}
        </table>

        <h3 style="color: #334f34; margin-top: 24px;">Background Questions</h3>
        <table style="width:100%; border-collapse: collapse;">
          ${[
            ['Prior Visa Rejection?', fields.hasVisaRejection],
            ['Rejection Details', fields.visaRejectionDetails || '—'],
            ['Criminal Record?', fields.hasCriminalRecord],
            ['Financial Support', fields.financialSupportType],
          ]
            .map(
              ([label, value]) => `
            <tr style="border-bottom: 1px solid #f0f0f0;">
              <td style="padding: 8px 12px; color: #666; width: 40%;">${label}</td>
              <td style="padding: 8px 12px; font-weight: 500;">${value}</td>
            </tr>
          `,
            )
            .join('')}
        </table>

        ${
          fields.additionalInfo
            ? `
          <h3 style="color: #334f34; margin-top: 24px;">Additional Information</h3>
          <p style="background: #f4f7f4; padding: 12px 16px; border-radius: 8px; color: #444;">
            ${fields.additionalInfo}
          </p>
        `
            : ''
        }

        <p style="margin-top: 24px; color: #999; font-size: 12px;">
          ${
            fileAttachments.length > 0
              ? `📎 ${fileAttachments.length} document(s) attached: ${fileAttachments.map((f) => f.filename).join(', ')}`
              : 'No documents were attached.'
          }
        </p>

        <hr style="margin-top: 24px; border: none; border-top: 1px solid #e4ece4;" />
        <p style="color: #999; font-size: 11px; text-align: center;">Sent from PathAbroad application form</p>
      </div>
    `;

    // Configure Nodemailer transport
    // Uses environment variables — configure these in your .env.local
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"PathAbroad Applications" <${process.env.SMTP_USER}>`,
      to: process.env.RECEIVER_EMAIL || process.env.SMTP_USER,
      replyTo: fields.email,
      subject: `New Application: ${fields.fullName} — ${fields.serviceType} to ${fields.targetCountry}`,
      html: emailHtml,
      attachments: fileAttachments,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Email send error:', error);
    return NextResponse.json({ error: 'Failed to send' }, { status: 500 });
  }
}
