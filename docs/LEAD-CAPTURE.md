# How leads get into the CRM

Every enquiry from every brand becomes a **Lead** (status *New*) plus a follow-up **task** ("New SignSleek lead: Jane Doe") linked to it. The lead records the brand, which form it came from, the channel, and full marketing attribution.

## Brands

| Brand | Code |
|---|---|
| ExpertsPro | `EXPERTSPRO` |
| SignSleek | `SIGNSLEEK` |
| Stadium 365 | `STADIUM_365` |
| KodoWorks | `KODOWORKS` |

## Connected sources (live)

| Where | How | CRM automation |
|---|---|---|
| expertspro.io/contact | Website server forwards after saving (`src/lib/crm.server.ts` in the ExpertsPro Lovable project) | **Website leads (all brands)** |
| expertspro.io/ai-readiness-assessment | Same, with score and maturity level | **Website leads (all brands)** |
| signsleek.com/contact | Website server forwards after saving (`src/lib/crm.server.ts` in the SignSleek Lovable project) | **Website leads (all brands)** |
| expertspro-crm.up.railway.app/enquiry.html | Public enquiry page for social links, posts from the browser | **Enquiry link leads (public)** |

The websites still save to their own Supabase databases and still send their own emails. The CRM hand-off runs after a successful save, times out after 5 seconds, and can never fail a submission.

### Website webhook (server-side only, keep private)

The address is deliberately not written here. An admin can copy it from the CRM: open **Workflows**, then **Website leads (all brands)**, then click the trigger to see the webhook URL. The live websites keep it in their server-only `src/lib/crm.server.ts`. Only call it from server code. Never put it in browser JavaScript or a public repo.

```json
{
  "brand": "EXPERTSPRO", "brand_name": "ExpertsPro",
  "form": "CONTACT_FORM",
  "source": "LINKEDIN",
  "name": "Jane Doe", "email": "jane@acme.com", "phone": "+15125550100", "company": "Acme Inc",
  "role": "VP / Director", "team_size": "51-200", "interest": "ServiceNow", "message": "…",
  "score": 72, "level": "Scaling",
  "ref": "website submission id",
  "utm_source": "linkedin", "utm_medium": "paid", "utm_campaign": "q1", "utm_content": "carousel / term",
  "ad_click": "LinkedIn", "referrer": "https://…", "landing_page": "https://…", "submit_page": "https://…",
  "first_touch": "linkedin / paid - 2026-11-30"
}
```

Only `name` and `email` are required. Allowed values:

- `form`: `CONTACT_FORM`, `AI_ASSESSMENT`, `DEMO_REQUEST`, `ENQUIRY_LINK`, `MANUAL`
- `source`: `WEBSITE`, `SEARCH`, `GOOGLE_ADS`, `LINKEDIN`, `INSTAGRAM`, `FACEBOOK`, `WHATSAPP`, `EMAIL`, `REFERRAL`, `EVENT`, `DIRECT`, `OTHER`

### Channel rules (same on every site)

Explicit UTM source first, then ad-click IDs (gclid → Google Ads, li_fat_id → LinkedIn, fbclid → Facebook), then the referrer (Google/Bing → Organic search). No referrer → Direct.

## Enquiry link for social media

`https://expertspro-crm.up.railway.app/enquiry.html`. It accepts personal emails, unlike the website, which requires a work email.

| Post it on | Link |
|---|---|
| Instagram bio | `…/enquiry.html?source=instagram&utm_campaign=bio` |
| LinkedIn | `…/enquiry.html?source=linkedin` |
| WhatsApp | `…/enquiry.html?source=whatsapp` |
| For SignSleek | add `&brand=signsleek` |

## Adding Stadium 365 or KodoWorks

Copy `src/lib/crm.server.ts` from the SignSleek Lovable project into that site, change `brand` / `brand_name`, and call it after the form saves. Their leads appear under **Stadium 365 leads** / **KodoWorks leads** automatically.

## Converting a lead

Open the lead and click **Convert lead to deal**. This:

1. creates the contact, with the role copied into the job title,
2. creates the deal, carrying over brand, service and source,
3. creates the company, if the lead has one, and links it to both,
4. marks the lead *Converted*.

Clicking it twice does nothing the second time.
