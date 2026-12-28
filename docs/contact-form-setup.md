# Contact form emails

Every inquiry is emailed to Northshotm@gmail.com, and the customer gets a branded confirmation from the same address. It uses a Gmail App Password, a 16-letter code that lets the website send email from your account.

## Create or replace the code

1. Sign in as **Northshotm@gmail.com** and open https://myaccount.google.com/apppasswords (2-Step Verification must be on).
2. To replace an old code, click the bin icon beside it first. The old code stops working straight away.
3. Type **Northshot Website**, click **Create** and copy the code.
4. On your computer: paste it after `GMAIL_APP_PASSWORD=` in the `.env` file, then restart the preview.
5. On the live site: in Vercel, open the project's **Settings > Environment Variables**, set `GMAIL_APP_PASSWORD`, then redeploy.

Anyone with the code can use your Gmail. Never put it in a chat, a screenshot or any file other than `.env`.

## Good to know

- The website must be hosted somewhere that can run the email code. It is set up for Vercel, which runs `api/inquiry.mjs`.
- Gmail limits how many emails an account can send a day. Each inquiry uses two.
- Changing your Google password also cancels the code, so create a new one afterwards.
- The wording and design of both emails are in `email/inquiry.mjs`.
