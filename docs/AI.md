# AI in the CRM

AI runs on Anthropic Claude. The key is the `ANTHROPIC_API_KEY` variable on the **crm** service in Railway; the **worker** reads the same value (`${{crm.ANTHROPIC_API_KEY}}`). To switch AI off, delete that variable and deploy both services. Set a monthly spend limit in the Anthropic console.

## Ask AI
**New chat** in the left menu. Answers questions from live CRM data and can update records when asked, within the user's permissions. Model is chosen in Settings → AI.

## AI draft reply for new leads (workflow "AI draft reply for new leads")
- Runs when a lead is created and has an email. Lead capture is a separate workflow and is not affected if this one fails.
- An AI step (agent "Lead reply writer") writes a personalised first reply from the lead's details, in the client's language.
- Saves it as a note "AI draft reply: <name>" on the lead. **Nothing is emailed.** A teammate checks it, edits it and sends it from their own mailbox.
- Spam or instruction-injection in the message gets "Looks like spam, no reply drafted" instead of a reply.
- Tone and rules live in the agent's instructions: Settings → AI → Agents → Lead reply writer. Edit there to change length, sign-off or brand descriptions (add what Stadium 365 and KodoWorks offer so drafts can mention it).
- To pause: Workflows → "AI draft reply for new leads" → Deactivate.
