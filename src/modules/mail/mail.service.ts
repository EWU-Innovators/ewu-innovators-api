import { Injectable } from '@nestjs/common';

@Injectable()
export class MailService {
  private readonly apiKey = process.env.RESEND_API_KEY;
  private readonly from =
    process.env.MAIL_FROM ?? 'EWU Innovators <noreply@ewuinnovators.com>';

  async sendInviteEmail(to: string, inviteUrl: string) {
    if (!this.apiKey) {
      throw new Error('Missing RESEND_API_KEY');
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: this.from,
        to,
        subject: 'You are invited to join EWU Innovators',
        html: `
          <div style="background-color: #f4f6f9; padding: 40px 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
            <div style="max-width: 560px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);">
              <div style="background-color: #0f172a; padding: 24px 32px; text-align: center;">
                <h1 style="margin: 0; color: #ffffff; font-size: 20px; font-weight: 600; letter-spacing: 0.5px;">
                  EWU Innovators
                </h1>
              </div>
              <div style="padding: 32px; color: #334155; line-height: 1.6;">
                <h2 style="margin: 0 0 16px; color: #0f172a; font-size: 18px; font-weight: 600;">
                  Welcome to EWU Innovators
                </h2>
                <p style="margin: 0 0 16px; font-size: 15px;">
                  You have been invited by an administrator to join the <strong>EWU Innovators Digital Platform</strong>.
                </p>
                <p style="margin: 0 0 24px; font-size: 15px;">
                  Click the button below to set up your name and password and activate your member account:
                </p>
                <div style="text-align: center; margin: 28px 0;">
                  <a href="${inviteUrl}" style="display: inline-block; background-color: #2563eb; color: #ffffff; text-decoration: none; padding: 12px 28px; border-radius: 6px; font-size: 15px; font-weight: 600;">
                    Accept Invitation
                  </a>
                </div>
                <p style="margin: 0 0 12px; font-size: 13px; color: #64748b;">
                  This invitation link will expire in <strong>24 hours</strong> and can only be used once.
                </p>
                <p style="margin: 0; font-size: 13px; color: #64748b; word-break: break-all;">
                  If the button doesn't work, copy and paste this link into your browser:<br />
                  <a href="${inviteUrl}" style="color: #2563eb;">${inviteUrl}</a>
                </p>
              </div>
              <div style="background-color: #f8fafc; padding: 16px 32px; text-align: center; border-top: 1px solid #e2e8f0;">
                <p style="margin: 0; font-size: 12px; color: #94a3b8;">
                  If you did not expect this invitation, you can safely ignore this email.
                </p>
              </div>
            </div>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      const details = await res.text().catch(() => '');
      throw new Error(`Resend API error (${res.status}): ${details}`);
    }
  }

  async sendOtpEmail(to: string, otp: string, type: string) {
    if (!this.apiKey) {
      throw new Error('Missing RESEND_API_KEY');
    }

    const subject =
      type === 'forget-password'
        ? 'Reset your EWU Innovators password'
        : 'Verify your EWU Innovators email';

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: this.from,
        to,
        subject,
        html: `
          <div style="background-color: #f4f6f9; padding: 40px 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
            <div style="max-width: 560px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);">
              <div style="background-color: #0f172a; padding: 24px 32px; text-align: center;">
                <h1 style="margin: 0; color: #ffffff; font-size: 20px; font-weight: 600;">EWU Innovators</h1>
              </div>
              <div style="padding: 32px; color: #334155; line-height: 1.6;">
                <h2 style="margin: 0 0 16px; color: #0f172a; font-size: 18px; font-weight: 600;">Your Verification Code</h2>
                <p style="margin: 0 0 16px; font-size: 15px;">Use the following OTP code to complete your verification:</p>
                <div style="background-color: #f1f5f9; border-radius: 6px; padding: 16px; text-align: center; font-size: 28px; font-weight: 700; letter-spacing: 6px; color: #0f172a; margin: 24px 0;">
                  ${otp}
                </div>
                <p style="margin: 0; font-size: 13px; color: #64748b;">This code will expire shortly. If you didn't request this, you can safely ignore this email.</p>
              </div>
            </div>
          </div>
        `,
      }),
    });

    if (!res.ok) {
      const details = await res.text().catch(() => '');
      throw new Error(`Resend API error (${res.status}): ${details}`);
    }
  }
}
