# Turn on CRM email (5 minutes)

The CRM sends invite emails and password-reset emails through **ZeptoMail**, the same service expertspro.io already uses. Everything is pre-configured except the secret key.

1. In ZeptoMail (zeptomail.zoho.com or .in), open **Mail Agents**, pick the agent that sends for expertspro.io, then open **SMTP** and copy the **password** (a long token).
2. In Railway, open the **ExpertsPro CRM** project and click the **crm** service, then **Variables**.
3. Set `EMAIL_SMTP_PASSWORD` to the token you copied.
4. Set `EMAIL_DRIVER` to `SMTP`.
5. If your ZeptoMail account is on the India data centre (the URL ends in `.in`), set `EMAIL_SMTP_HOST` to `smtp.zeptomail.in`.
6. Click **Deploy** when Railway asks. The worker copies these settings automatically.

Sender: `ExpertsPro CRM <crm@expertspro.io>`. The expertspro.io domain must be verified in ZeptoMail, which it already is if the website emails work.

**Test it:** in the CRM, go to Settings, then Members, invite your own second email address, and check it arrives.
