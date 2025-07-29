interface Props {
  title: string;
  subtitle: string;
  code: string;
}

const EmailTemplate = ({ title, subtitle, code }: Props) => `
  <table style="width: 600px; margin: 0 auto; max-width: 100%;">
    <tbody>
      <tr>
        <td style="padding: 48px 64px 16px;">
          <p style="font-family: Helvetica, Arial, sans-serif; font-size: 24px;">
            ${process.env.NEXT_PUBLIC_APP_NAME}
          </p>
        </td>
      </tr>
      <tr>
        <td style="vertical-align: top; text-align: left; padding: 0px 64px;">
          <h1
            style="
              text-align: left;
              font-style: normal;
              font-family: Helvetica, Arial, sans-serif;
              font-size: 32px;
              font-weight: bold;
            "
          >
            ${title}
          </h1>
          <p
            style="
              text-align: left;
              margin: 32px 0px 0px;
              font-family: Helvetica, Arial, sans-serif;
              font-size: 14px;
            "
          >
            ${subtitle}
          </p>
          <p
            style="
              margin: 16px 0px 0px;
              font-family: Helvetica, Arial, sans-serif;
              font-size: 40px;
            "
          >
            <b>${code}</b>
          </p>
          <p
            style="
              margin: 16px 0px 0px;
              font-family: Helvetica, Arial, sans-serif;
              font-size: 14px;
            "
          >
            To protect your account, do not share this code.
          </p>
          <p
            style="
              margin: 64px 0px 0px;
              font-family: Helvetica, Arial, sans-serif;
              font-size: 14px;
            "
          >
            <b>Didn't request this? You can just ignore this email.</b>
          </p>
        </td>
      </tr>
    </tbody>
  </table>
`;
export default EmailTemplate;

export const PasswordResetTemplate = ({ email }: { email: string }) => `
  <table align="center" width="570" cellpadding="0" cellspacing="0" role="presentation" style="width:570px;margin:0 auto;padding:0;background-color:#ffffff">
    <tbody>
      <tr>
        <td style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif,'Apple Color Emoji','Segoe UI Emoji';font-size:16px;padding:15px">
          <div>
            <h1 style="margin:0;color:#1c1c1c;font-size:22px;font-weight:600">
              Reset your password
            </h1>
            <br />
            <p style="margin:0.4em 0 1.1875em;font-size:16px;line-height:1.625;color:#687076">
              We've received a request to reset the password for the <strong>${process.env.NEXT_PUBLIC_APP_NAME}</strong> account associated with <a href="mailto:${email}" target="_blank">${email}</a>. Your account is linked to Google, so you can only sign in with the Google login option.
              If you need to reset your password, you’ll need to do so directly through Google by following their password reset process.
            </p>
            <p style="margin:0.4em 0 1.1875em;font-size:16px;line-height:1.625;color:#687076">
              If you didn't request a password reset, you can safely ignore this email.
            </p>
          </div>
        </td>
      </tr>
    </tbody>
  </table>
`;
