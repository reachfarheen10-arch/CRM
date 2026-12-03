# ExpertsPro CRM

One CRM for the whole group (**ExpertsPro, SignSleek, Stadium 365, KodoWorks**), built on [Twenty](https://github.com/twentyhq/twenty) (open source, AGPL-3.0), rebranded and hosted on Railway.

## What's in this repo

| Path | What it is |
|---|---|
| `front/` | The ExpertsPro-branded web app, pre-built from Twenty **v2.9.0** with our name, logo, colours and wording. |
| `Dockerfile` | Takes the official Twenty server image (same version), swaps in `front/`, and rebrands the emails. |
| `railway.json` | Tells Railway to build with the Dockerfile and to always restart a crashed service. (The app health check is set on the `crm` service in Railway, because the worker shares this file and has no web page.) |
| `branding/` | The source code changes applied to Twenty, as a patch, plus our logo files. Used when upgrading. |
| `docs/` | How things are set up, how leads come in ([LEAD-CAPTURE.md](docs/LEAD-CAPTURE.md)) and how to upgrade. |
| `front/enquiry.html` | The public ExpertsPro enquiry form; submissions become Leads. |

## How it runs (Railway project "ExpertsPro CRM")

| Service | Job |
|---|---|
| **crm** | The web app and API your team uses. Built from this repo. Runs database updates on start. |
| **worker** | Background jobs: email/calendar sync, workflows, imports. Same build, different start command. |
| **Postgres** | The database. All CRM data lives here, on a persistent volume. |
| **Redis** | Queue and cache for the app and worker. |

The CRM lives at **https://crm.expertspro.io** (custom domain on the `crm` service, HTTPS by Railway). The old `expertspro-crm.up.railway.app` address keeps working; the websites deliver leads to it, so leave it in place.

## Day-to-day

- **Sign in:** https://crm.expertspro.io
- **Website forms connected:** expertspro.io contact form, AI readiness assessment, signsleek.com contact form. See [docs/LEAD-CAPTURE.md](docs/LEAD-CAPTURE.md).
- **Public enquiry form:** https://crm.expertspro.io/enquiry.html (add `?source=instagram` etc., see [docs/LEAD-CAPTURE.md](docs/LEAD-CAPTURE.md))
- **Sales flow:** a lead arrives (status *New*, plus a "Contact new lead" task) → work it (Contacted → Qualified) → click **Convert lead to deal** on the lead → move the deal through Discovery call → Proposal sent → Negotiation → Won/Lost on the Deals board.
- **Dashboard:** Dashboards → *Sales overview* (leads by source/status, pipeline by stage, weekly leads).
- **Add a teammate:** Settings → Members → copy the invite link and send it (or turn on email: [docs/EMAIL-SETUP.md](docs/EMAIL-SETUP.md)).
- **Workspace logo/name:** Settings → General.
- **Backups:** Railway → Postgres service → Backups (keep a daily schedule on).

### Railway deploys

Pushing to `main` does not redeploy by itself yet (Railway's GitHub app isn't connected to this repo). Redeploy from Railway → service → Deployments → Deploy latest, or connect the repo under the service's Settings → Source.

## Upgrading Twenty

See [docs/UPGRADING.md](docs/UPGRADING.md). Short version: rebuild `front/` from the new Twenty tag with the branding patch applied, then bump `TWENTY_VERSION` in the `Dockerfile`. The two versions must always match.

## License

Twenty is AGPL-3.0. This is internal use only, which AGPL permits. If ExpertsPro ever offers this CRM to people outside the company over a network, the modified source must be offered to them too.
