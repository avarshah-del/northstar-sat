# northstar-sat-api

Cloudflare Worker backend for Northstar SAT. The public site is the static frontend on GitHub Pages. This Worker stores per-person data, rate-limits tutor and import traffic, and proxies tutor questions to Groq.

Expected URL after deploy: `https://northstar-sat-api.avarshah.workers.dev`

Do not commit secrets. `.dev.vars` is gitignored.

## Secrets

Set these with Wrangler. None of them belong in git.

| Name | Required | Purpose |
| --- | --- | --- |
| `GROQ_API_KEY` | Yes, for live tutor answers | Groq API key. Without it the tutor returns a labeled sample reply. |
| `GROQ_MODEL` | No | Optional model override. Defaults to `llama-3.3-70b-versatile`. Can also be set as a Wrangler var. |
| `GOOGLE_CLIENT_ID` | No | Google Calendar OAuth client id. |
| `GOOGLE_CLIENT_SECRET` | No | Google Calendar OAuth client secret. Calendar redirect goes to this Worker at `/api/calendar/callback`. |

## Bindings

- D1 binding name: `DB`
- Database name: `northstar-sat`
- Schema file: `worker/schema.sql`

## Local test

From the repository root:

```bash
cd worker
npm install
npm run bundle
npx wrangler d1 execute northstar-sat --local --file=schema.sql
npx wrangler dev --local --port 8787
```

Then open the frontend with `?api=http://127.0.0.1:8787`.

Local Wrangler allows `http://localhost` and `http://127.0.0.1` so you can test. The deployed Worker allows CORS only from `https://avarshah-del.github.io`.

## Deploy

These steps are for a person with Cloudflare access. This repository’s pull request does not deploy the Worker.

1. Install dependencies and rebuild the single-file Worker:

```bash
cd worker
npm install
npm run bundle
```

2. Log in and create the D1 database if it does not exist:

```bash
npx wrangler login
npx wrangler d1 create northstar-sat
```

3. Copy the printed `database_id` into `worker/wrangler.toml` under `[[d1_databases]]`.

4. Apply the schema:

```bash
npx wrangler d1 execute northstar-sat --remote --file=schema.sql
```

5. Add secrets:

```bash
npx wrangler secret put GROQ_API_KEY
npx wrangler secret put GOOGLE_CLIENT_ID
npx wrangler secret put GOOGLE_CLIENT_SECRET
```

`GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are optional. Skip them if calendar sync is not ready.

To override the Groq model:

```bash
npx wrangler secret put GROQ_MODEL
```

or set `GROQ_MODEL` in `wrangler.toml` `[vars]`.

6. Deploy the bundled ES module:

```bash
npx wrangler deploy
```

`wrangler.toml` already points `main` at `bundle/worker.js`, which is a single ES module.

7. In the Google Cloud OAuth client, add this authorized redirect URI:

```text
https://northstar-sat-api.avarshah.workers.dev/api/calendar/callback
```

## Privacy notes

- Each browser gets its own bearer token. The Worker stores only a hash of that token.
- Imported questions are stored with that person’s user id. Shared bank rows have no owner and cannot be overwritten by import.
- Tutor requests may include the study question, target score, pending tasks, and upcoming study times. They do not include a phone number, email, or display name.
