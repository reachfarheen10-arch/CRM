# ExpertsPro CRM

One CRM for the whole group (**ExpertsPro, SignSleek, Stadium 365, KodoWorks**), built on [Twenty](https://github.com/twentyhq/twenty) (open source, AGPL-3.0), rebranded and hosted on Railway.

## What's in this repo

| Path | What it is |
|---|---|
| `front/` | The ExpertsPro-branded web app, pre-built from Twenty **v2.9.0** with our name, logo, colours and wording. |
| `Dockerfile` | Takes the official Twenty server image (same version), swaps in `front/`, and rebrands the emails. |
| `railway.json` | Tells Railway to build with the Dockerfile and to always restart a crashed service. (The app health check is set on the `crm` service in Railway, because the worker shares this file and has no web page.) |
| `branding/` | The source code changes applied to Twenty, as a patch, plus our logo files. Used when upgrading. |
| `security/edge.js` | A small guard loaded in front of the app: security headers, rate limits and size caps on public endpoints. |
| `ops/backup.sh` | The nightly backup job (runs in the `db-backup` service). |
| `docs/` | How things are set up, how leads come in ([LEAD-CAPTURE.md](docs/LEAD-CAPTURE.md)), AI ([AI.md](docs/AI.md)) and how to upgrade. |
| `front/enquiry.html` | The public ExpertsPro enquiry form; submissions become Leads. |

## How it runs (Railway project "ExpertsPro CRM")

| Service | Job |
|---|---|
| **crm** | The web app and API your team uses. Built from this repo. Runs database updates on start. |
| **worker** | Background jobs: email/calendar sync, workflows, imports. Same build, different start command. |
| **Postgres** | The database. All CRM data lives here, on a persistent volume. |
| **Redis** | Queue and cache for the app and worker. |
| **db-backup** | Nightly at 02:00 UTC: a full compressed `pg_dump` of the database onto its own volume, keeping 14 days. |

The CRM lives at **https://crm.expertspro.io** (custom domain on the `crm` service, HTTPS by Railway). The old `expertspro-crm.up.railway.app` address keeps working; the websites deliver leads to it, so leave it in place.

## Day-to-day

- **Sign in:** https://crm.expertspro.io
- **Website forms connected:** expertspro.io contact form, AI readiness assessment, signsleek.com contact form. See [docs/LEAD-CAPTURE.md](docs/LEAD-CAPTURE.md).
- **Public enquiry form:** https://crm.expertspro.io/enquiry.html (add `?source=instagram` etc., see [docs/LEAD-CAPTURE.md](docs/LEAD-CAPTURE.md))
- **Sales flow:** a lead arrives (status *New*, an owner, and a "New <Brand> lead" task) → work it (Contacted → Qualified) → open the lead and click **Convert lead to deal** (shown only for a single, not-yet-converted lead; if a contact with the same email already exists it is linked as-is and never edited; otherwise a new contact is created) → move the deal through Discovery call → Proposal sent → Negotiation → Won/Lost on the Deals board.
- **Views:** *My leads* (yours only), *New - to contact*, *Leads board*, one view per brand. New leads are owned by the admin until per-brand owners are set in the two lead-capture workflows.
- **AI:** every new lead gets an AI-drafted reply as a note (review, edit, send yourself; nothing is sent automatically). Ask AI via **New chat**. See [docs/AI.md](docs/AI.md).
- **Dashboard:** Dashboards → *Sales overview* (leads by source/status, pipeline by stage, weekly leads).
- **Add a teammate:** Settings → Members → copy the invite link and send it (or turn on email: [docs/EMAIL-SETUP.md](docs/EMAIL-SETUP.md)). Sign-in is invite-only: an unknown email is told to ask for an invite. Once everyone has joined, turn the public invite link off.
- **Workspace logo/name:** Settings → General.
- **Backups:** the `db-backup` service dumps the database nightly at 02:00 UTC, checks the file, restores it into a scratch database and compares it with live before keeping it (14 days kept). Script: [ops/backup.sh](ops/backup.sh). Restore steps: [docs/RESTORE.md](docs/RESTORE.md). Keep a copy of the crm service's `ENCRYPTION_KEY` in the company password manager: a restored database needs the same key.

### Railway deploys

Pushing to `main` does not redeploy by itself yet (Railway's GitHub app isn't connected to this repo). Redeploy from Railway → service → Deployments → Deploy latest, or connect the repo under the service's Settings → Source.

## Upgrading Twenty

See [docs/UPGRADING.md](docs/UPGRADING.md). Short version: rebuild `front/` from the new Twenty tag with the branding patch applied, then bump `TWENTY_VERSION` in the `Dockerfile`. The two versions must always match.

## License

Twenty is AGPL-3.0 (see [LICENSE](LICENSE)); this repository is Twenty v2.9.0 plus the changes in `branding/`, and its full source is public here, which meets the AGPL's network-use terms, including for visitors using the public enquiry form. `front/` is generated from that tag plus the patch; do not edit it by hand. Do not enable features marked `@license Enterprise` without a licence.
