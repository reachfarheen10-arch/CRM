# Backups and restore

## What is backed up
- **Database** (all CRM records, settings, workflows): nightly at 02:00 UTC by the `db-backup` service, script [ops/backup.sh](../ops/backup.sh). Each dump is integrity-checked, restored into a scratch database `restore_check`, compared with live (workspace count), then kept for 14 days on the `db-backup` volume. A failed check fails the run and the log says `backup-FAILED`.
- **Not yet backed up:** uploaded files (attachments, avatars, workspace logo) on the `crm` volume, and there is no off-site copy. See "Next steps".

## Keep these safe (outside Railway)
- The `ENCRYPTION_KEY` value from the **crm** service variables. A restored database cannot be used without the same key. Store it in the company password manager.

## Run a backup now
Railway → `db-backup` → Settings → **Cron Schedule**: clear it and Deploy (the job runs immediately), read the log, then set the schedule back to `0 2 * * *` and Deploy again (it then waits for 02:00).

## Check backups are healthy
Railway → `db-backup` → Deployments → latest → Logs. The last line should be `backup-ok /backups/twenty-YYYYMMDD-HHMM.sql.gz <size> restore-verified …`.

## Restore (disaster recovery)
1. **Stop writes:** in Railway, scale `crm` and `worker` to 0 replicas (or remove their domains) so nothing changes the database during the restore.
2. **Restore into the existing Postgres** using the backup service itself. In `db-backup` → Settings, temporarily set the start command to (replace the file name with the one you want, from the backup logs):
   ```
   /bin/sh -c "set -eo pipefail; psql \"$DATABASE_URL\" -c 'DROP DATABASE IF EXISTS restored' -c 'CREATE DATABASE restored'; gunzip -c /backups/twenty-YYYYMMDD-HHMM.sql.gz | psql -v ON_ERROR_STOP=1 \"${DATABASE_URL%/*}/restored\"; echo restore-done"
   ```
   clear the cron schedule, Deploy, and wait for `restore-done` in the log.
3. **Point the app at it:** on `crm`, change `PG_DATABASE_URL` so its database name is `restored` (the worker references crm's value). Keep `ENCRYPTION_KEY` unchanged.
4. **Start** `crm`, wait for green, then `worker`. Sign in and spot-check recent leads and deals.
5. **Put `db-backup` back:** restore its start command from [ops/backup.sh](../ops/backup.sh) (base64-wrapped, see below) and its schedule `0 2 * * *`.

To restore onto a brand-new Railway project instead: create Postgres there, run step 2 against it with the dump file copied over, deploy this repo as `crm` and `worker` with the same variables (same `ENCRYPTION_KEY`), and move the custom domain.

## Updating the backup script
The service runs the script from its start command: `/bin/sh -c "echo <base64 of ops/backup.sh> | base64 -d > /tmp/b.sh && sh /tmp/b.sh"`. After editing `ops/backup.sh`, regenerate with `base64 -w0 ops/backup.sh` and update the start command.

## Next steps (recommended)
- Copy each dump off Railway (S3, Cloudflare R2 or Backblaze B2) so a lost Railway account does not lose the backups.
- Move file storage to S3-compatible storage (`STORAGE_TYPE=s3`) so uploads are durable and backed up.
- Railway Pro adds volume snapshots.
