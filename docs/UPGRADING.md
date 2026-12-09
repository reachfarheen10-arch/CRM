# Upgrading to a new Twenty version

The branded web app in `front/` and the server image in the `Dockerfile` must be the **same Twenty version**. Upgrade both together.

1. Check the release notes for the new tag at https://github.com/twentyhq/twenty/releases. Look for breaking changes.
2. **Back up the database first:** run the `db-backup` service once (see [RESTORE.md](RESTORE.md), "Run a backup now") and check its log ends with `backup-ok … restore-verified`.
3. Get the new version of Twenty and apply our branding:

   ```bash
   git clone --depth 1 --branch vX.Y.Z https://github.com/twentyhq/twenty.git
   cd twenty
   git apply ../crm/branding/twenty-branding.patch   # fix any conflicts by hand
   cp -r ../crm/branding/public/images/icons ../crm/branding/public/images/brand packages/twenty-front/public/images/
   ```

4. Rebrand the English wording in `packages/twenty-front/src/locales/en.po`: in `msgstr` lines only, replace `Twenty team` with `your ExpertsPro admin`, `Twenty fields` with `CRM fields`, and remaining `Twenty` with `ExpertsPro CRM`. Leave `msgid` lines alone.
5. Build, using the Node version in Twenty's `.nvmrc` and the Yarn bundled in `.yarn/releases`:

   ```bash
   yarn workspaces focus twenty-monorepo twenty twenty-front twenty-front-component-renderer twenty-ui twenty-shared twenty-sdk twenty-client-sdk
   npx nx run twenty-front:lingui:compile      # do NOT run lingui:extract, it resets en.po
   NODE_OPTIONS="--max-old-space-size=11000" npx nx build twenty-front
   ```

   The build needs roughly 12 GB of RAM.

6. Replace `front/` in this repo with `packages/twenty-front/build/`, copy `branding/enquiry.html` back to `front/enquiry.html`, and set `TWENTY_VERSION` in the `Dockerfile` to the new tag. Commit and push.
7. **Deploy by hand, app first:** pushing does not redeploy on its own. In Railway, open **crm**, then **Deployments**, then **Deploy latest commit**, and wait for it to go green. The app runs the database upgrade on start. Read its start-up logs for errors or warnings from the upgrade commands (the final "Successfully migrated DB!" line is printed even when an upgrade step only warns), then sign in and check the version under Settings.
8. **Then deploy the worker** the same way. Never leave the worker on an older version than the app.

   **Rolling back:** database upgrades only go forward. To roll back, restore the backup from step 2 (see [RESTORE.md](RESTORE.md)) and redeploy the previous commit to both services.
9. Sign in and spot-check Leads, Deals, a workflow run (send a test from `/enquiry.html`) and the Sales overview dashboard.

To regenerate the branding patch after changing Twenty source: `git add -N <new files>` first (so new files are included), then `git diff -- . ':(exclude)*.png' ':(exclude)packages/twenty-front/src/locales/*' > branding/twenty-branding.patch`.
