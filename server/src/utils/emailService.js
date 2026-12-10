import nodemailer from "nodemailer";

/**
 * Creates and configures the email transporter.
 * If SMTP configuration is present in environment, it uses nodemailer.
 * Otherwise, it returns null and falls back to console logging (dev mode).
 */
const getTransporter = () => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
    return nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT || 587),
      secure: Number(SMTP_PORT) === 465,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });
  }

  return null;
};

/**
 * Sends a password reset email or outputs to developer console if SMTP is not configured.
 *
 * @param {Object} options
 * @param {string} options.toEmail - Recipient email address
 * @param {string} options.resetUrl - Full password reset URL containing the unhashed token
 * @param {string} [options.userName] - Recipient name/username
 * @returns {Promise<boolean>}
 */
export const sendPasswordResetEmail = async ({ toEmail, resetUrl, userName = "Developer" }) => {
  const transporter = getTransporter();

  const fromAddress = process.env.EMAIL_FROM || '"dev.connect Security" <noreply@devconnect.dev>';
  const subject = "dev.connect — Reset Your Password";

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>dev.connect Password Reset</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          background-color: #0b0c10;
          color: #e4e4e7;
          margin: 0;
          padding: 24px;
        }
        .container {
          max-width: 540px;
          margin: 0 auto;
          background-color: #121318;
          border: 1px solid #27272a;
          border-radius: 12px;
          padding: 32px;
        }
        .logo {
          color: #00ff66;
          font-weight: bold;
          font-size: 20px;
          margin-bottom: 24px;
          letter-spacing: -0.5px;
        }
        h1 {
          font-size: 20px;
          font-weight: 600;
          color: #f4f4f5;
          margin-top: 0;
        }
        p {
          font-size: 14px;
          line-height: 1.6;
          color: #a1a1aa;
        }
        .btn {
          display: inline-block;
          background-color: #10b981;
          color: #ffffff !important;
          text-decoration: none;
          font-weight: 600;
          font-size: 14px;
          padding: 12px 24px;
          border-radius: 8px;
          margin: 20px 0;
        }
        .code-box {
          background-color: #18181b;
          border: 1px solid #27272a;
          border-radius: 6px;
          padding: 12px;
          font-family: monospace;
          font-size: 12px;
          word-break: break-all;
          color: #a1a1aa;
        }
        .footer {
          margin-top: 32px;
          padding-top: 16px;
          border-top: 1px solid #27272a;
          font-size: 12px;
          color: #71717a;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="logo">&lt;dev.connect /&gt;</div>
        <h1>Password Reset Request</h1>
        <p>Hi ${userName},</p>
        <p>We received a request to reset the password for your dev.connect account. Click the button below to choose a new password:</p>
        <div style="text-align: center;">
          <a href="${resetUrl}" class="btn" target="_blank" rel="noopener noreferrer">Reset Password</a>
        </div>
        <p>This password reset link is only valid for <strong>15 minutes</strong> and can only be used once.</p>
        <p>If you didn't request this change, you can safely ignore this email — your account remains secure.</p>
        <p>Or paste this link into your browser:</p>
        <div class="code-box">${resetUrl}</div>
        <div class="footer">
          &copy; ${new Date().getFullYear()} dev.connect. Built for software engineers.
        </div>
      </div>
    </body>
    </html>
  `;

  const textContent = `
dev.connect — Password Reset Request

Hi ${userName},

We received a request to reset your password. Use the link below to set a new password:
${resetUrl}

This link will expire in 15 minutes and can only be used once.
If you didn't request this, you can safely ignore this message.
  `.trim();

  if (transporter) {
    try {
      await transporter.sendMail({
        from: fromAddress,
        to: toEmail,
        subject,
        text: textContent,
        html: htmlContent,
      });
      return true;
    } catch (err) {
      console.error("[emailService] Failed to send email via SMTP:", err);
      // Fall through to console logging in case of SMTP failure
    }
  }

  // Development Fallback Banner
  console.log("\n" + "=".repeat(75));
  console.log(" 🌐 [dev.connect] PASSWORD RESET LINK (DEVELOPMENT FALLBACK)");
  console.log("=".repeat(75));
  console.log(` To:        ${toEmail}`);
  console.log(` Reset URL: ${resetUrl}`);
  console.log(` Valid:     15 minutes`);
  console.log("=".repeat(75) + "\n");

  return true;
};
