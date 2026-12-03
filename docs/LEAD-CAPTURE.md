# Getting leads into the CRM automatically

Every enquiry becomes a **Lead** (status *New*), and a task **"Contact new lead: …"** is created for the team and linked to it. This is the workflow **"Lead capture (website & social)"** in the CRM (Workflows menu).

## 1. Ready-made enquiry form (no setup needed)

https://expertspro-crm.up.railway.app/enquiry.html

Add `?source=` so you know where each lead came from:

| Where you post the link | Link to use |
|---|---|
| Website "Contact us" button | `…/enquiry.html?source=website` |
| Instagram bio / stories | `…/enquiry.html?source=instagram` |
| Facebook page / posts | `…/enquiry.html?source=facebook` |
| LinkedIn | `…/enquiry.html?source=linkedin` |
| WhatsApp status / replies | `…/enquiry.html?source=whatsapp` |
| Google Ads landing | `…/enquiry.html?source=google_ads&campaign=your-campaign` |

`campaign=` (or `utm_campaign=`) is saved on the lead too.

## 2. Your own website form (for a developer)

Send a `POST` with a JSON body to:

```
https://expertspro-crm.up.railway.app/webhooks/workflows/6d545b9e-e18f-410a-80c1-9fd071c4bb4c/43e1295a-2bf9-4b1c-a789-e48ddfe03363
```

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+919876543210",
  "company": "Acme Ltd",
  "interest": "SEO",
  "message": "Free text",
  "source": "WEBSITE",
  "campaign": "diwali-offer",
  "page": "https://expertspro.io/contact"
}
```

Only `name` and `email` are needed. `source` must be one of `WEBSITE, INSTAGRAM, FACEBOOK, LINKEDIN, WHATSAPP, GOOGLE_ADS, REFERRAL, EVENT, OTHER` (missing = `OTHER`). Browsers can call it directly (CORS is open). Include the country code in phone numbers.

## 3. Facebook / Instagram Lead Ads, Google Ads lead forms

Use Zapier or Make: trigger **"New lead" in Facebook Lead Ads** (or Google Ads), action **Webhooks → POST** to the URL above, mapping the fields to the JSON keys and setting `source` to `FACEBOOK` / `INSTAGRAM` / `GOOGLE_ADS`.

## Changing who gets the follow-up task

Open **Workflows → Lead capture (website & social) → Create follow-up task**, change *Assignee*, then **Activate** the new version. The URL stays the same.
