# SEO Master Bot

SEO Master Bot is now an internal catalog router that helps the marketing team find the right automation or prompt for any SEO task. Open `index.html` in a browser and type a request (e.g., “bulk metadata for Danish PDPs”) to receive ranked recommendations that follow the DEAR FUTURE branding guidelines. The tool pulls its data directly from the Google Sheet (`gid=0`), so updates to the sheet appear automatically on page refresh.

## Project structure

- `index.html` – UI scaffold for the router.
- `styles.css` – DEAR FUTURE themed styling for the dashboard.
- `catalog.js` – Source of truth for all automation/prompt entries. Update this file when new bots are released.
- `router.js` – Intent detection, ranking rules, and rendering logic. Routeren viser automatisk om et værktøj er en skabelon eller kundecase og viser tema-chips for hver bot.
- `admin.html` / `admin.js` – Administrationsside hvor du kan indtaste, redigere eller fjerne bots og eksportere en CSV-række til Google Sheetet.
- `STIGS SEO-bot background - Active bots.csv` – Local snapshot of the Google Sheet used to regenerate the fallback catalog; open the live sheet via the header link in `index.html`.

## Maintaining the catalog

1. Duplicate an existing object in `catalog.js`.
2. Fill out the required fields: `name`, `purpose`, `owner`, `description`, `tool`, `maturity`, `theme`, `customer`, `languages`, `isPromptOnly`, and `keywords`. LinkedIn URLs are sourced from the `OWNER_LINKEDIN` map—extend it if new owners join.
3. Supply `link` and optionally `ctaLabel` for the main CTA. If the tracker still holds the source link, set `trackerRange` (e.g., `"A12:F12"`) and `linkNote` to guide the team until the live URL is ready.
4. For prompt-only entries you can set `promptTemplate`; the router will auto-build a ChatGPT CTA with the user’s query if no custom link is provided.
5. If no link is available, leave `link` as `null` so the router shows the tracker CTA and reminder note.
6. Edits made in the spreadsheet become available automatically; no code changes are needed unless new columns are introduced.

## Next steps

- Align with the automation squad on the canonical list of bots and their maturity stages.
- Replace the placeholder links with production URLs once ready.
- Expand the LinkedIn profile list to keep the CTA buttons current for new creators.
- Audit rows in the tracker regularly so every tool has a working main CTA instead of relying on the tracker fallback.
- Keep the visual styling aligned with the DEAR FUTURE brand deck (see header link in `index.html`) if color guidelines evolve.
- If downstream teams need structured data, adapt `router.js` to emit the JSON payload that was available in the earlier version.
