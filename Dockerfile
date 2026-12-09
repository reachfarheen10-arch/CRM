# ExpertsPro CRM
#
# Built on the official Twenty server image, with:
#   1. our branded web app (front/), built from Twenty at the same version, and
#   2. ExpertsPro wording and logo patched into the transactional emails.
#
# To upgrade: rebuild front/ from the new Twenty tag (see docs/UPGRADING.md)
# and change TWENTY_VERSION below to match. The two must always be the same version.

ARG TWENTY_VERSION=v2.71.0
FROM twentycrm/twenty:${TWENTY_VERSION}

# Public URL of this CRM, used for the logo in emails. Railway passes the
# service variable of the same name in at build time.
ARG SERVER_URL=https://crm.expertspro.io

USER root

# 1. Branded web app replaces Twenty's.
RUN rm -rf /app/packages/twenty-server/dist/front
COPY --chown=1000 front /app/packages/twenty-server/dist/front

# 2. Email wording and logo. Only exact phrases are replaced, never bare "Twenty",
#    because the compiled code uses that word in internal names.
RUN set -e; \
    LOGO_URL="${SERVER_URL%/}/images/icons/windows11/Square150x150Logo.scale-100.png"; \
    for dir in /app/packages/twenty-emails/dist /app/packages/twenty-server/dist; do \
      find "$dir" -path "$dir/front" -prune -o -type f \( -name '*.js' -o -name '*.mjs' -o -name '*.cjs' \) -print0 | \
      xargs -0 sed -i \
        -e 's|https://app.twenty.com/images/icons/windows11/Square150x150Logo.scale-100.png|'"$LOGO_URL"'|g' \
        -e 's|Welcome to Twenty: Please Confirm Your Email|Welcome to ExpertsPro CRM: Please Confirm Your Email|g' \
        -e 's|Join your team on Twenty|Join your team on ExpertsPro CRM|g' \
        -e 's|(via Twenty)|(via ExpertsPro CRM)|g' \
        -e 's|your Twenty account|your ExpertsPro CRM account|g' \
        -e 's|an account on Twenty!|an account on ExpertsPro CRM!|g' \
        -e 's|Connect to Twenty|Connect to ExpertsPro CRM|g' \
        -e 's|What is Twenty?|What is ExpertsPro CRM?|g' \
        -e 's|Twenty.com, Public Benefit Corporation|ExpertsPro · expertspro.io|g' \
        -e 's|Twenty logo|ExpertsPro logo|g' \
        -e 's|Twenty email|ExpertsPro CRM|g' \
        -e "s|Visit Twenty's website|Visit the ExpertsPro website|g" \
        -e "s|Visit Twenty's GitHub repository|See ExpertsPro services|g" \
        -e "s|Read Twenty's user guide|Open ExpertsPro CRM|g" \
        -e "s|Visit Twenty's developer documentation|Contact ExpertsPro|g" \
        -e 's|If you wish to use Twenty again|If you wish to use ExpertsPro CRM again|g' \
        -e 's|If you wish to continue using Twenty|If you wish to continue using ExpertsPro CRM|g' \
        -e 's|San Francisco / Paris|McKinney, Texas · Coimbatore, India|g' \
        -e 's|https://docs.twenty.com/getting-started/introduction|https://crm.expertspro.io|g' \
        -e 's|https://docs.twenty.com/|https://expertspro.io/contact|g' \
        -e 's|https://github.com/twentyhq/twenty|https://expertspro.io/services|g' \
        -e 's|https://twenty.com/|https://expertspro.io/|g' \
        -e 's|https://twenty.com"|https://expertspro.io"|g' \
        -e 's|https://www.twenty.com"|https://expertspro.io"|g' \
        -e 's|integrated into Twenty, a CRM (similar to Salesforce)|integrated into ExpertsPro CRM, the ExpertsPro group CRM|g' \
        -e 's|workflow automation in Twenty CRM|workflow automation in ExpertsPro CRM|g' \
        -e 's|for ALL Twenty CRM data operations|for ALL CRM data operations|g' \
        -e "s|not for Twenty's own data|not for the CRM's own data|g" \
        -e 's|## Twenty primitives the AI|## CRM primitives the AI|g' \
        -e 's|Twenty has no separate|The CRM has no separate|g'; \
    done; \
    # Footer link labels live only in the email package; rename them to match the new targets.
    find /app/packages/twenty-emails/dist -type f \( -name '*.js' -o -name '*.mjs' -o -name '*.cjs' \) -print0 | \
      xargs -0 sed -i -e 's|"Github"|"Services"|g' -e 's|"User guide"|"Open CRM"|g' -e 's|"Developers"|"Contact"|g'; \
    # Fail the build if any Twenty link or footer text survived (a silent sed miss).
    BAD="$(find /app/packages/twenty-emails/dist -type f \( -name '*.js' -o -name '*.mjs' -o -name '*.cjs' \) \
      -exec grep -lE 'github\.com/twentyhq|docs\.twenty\.com|Public Benefit Corporation|https://twenty\.com/' {} + || true)"; \
    if [ -n "$BAD" ]; then echo "Twenty branding left in emails: $BAD" >&2; exit 1; fi; \
    echo "email branding check passed"; \
    AI="$(find /app/packages/twenty-server/dist -path /app/packages/twenty-server/dist/front -prune -o -type f -name '*.js' -print \
      | xargs grep -lE 'integrated into Twenty|automation in Twenty CRM' || true)"; \
    if [ -n "$AI" ]; then echo "Twenty branding left in AI prompts: $AI" >&2; exit 1; fi; \
    echo "AI prompt branding check passed"

# 3. Edge guard: security headers, rate limits and size caps on public endpoints.
COPY --chown=1000 security /app/security
ENV NODE_OPTIONS="--require /app/security/edge.js"

USER 1000
