# Northstar SAT

Northstar SAT is a Digital SAT prep app. It has a College Board-style question bank, a granular diagnostic, targeted practice, and a two-module adaptive test with Bluebook-style tools.

This repository is the public GitHub Pages version of the app. The pages are plain HTML, CSS, and JavaScript. The optional backend is a Cloudflare Worker in `worker/`.

## What you can do

- Take a diagnostic that scores skills, question types, and passage genres
- Practice one question at a time, with filters for a specific weakness
- Sit a two-module adaptive test with a timer, flags, answer eliminator, scratchpad highlighter, Desmos calculator, and math reference sheet
- Read James Lu tips in hints, explanations, and the strategy guide
- Finish first-visit setup one step at a time; each step saves, and opening Khan Academy in a new tab does not reset setup
- Track Khan Academy mastery, keep a study schedule, and optionally sync that schedule to Google Calendar
- Ask the Groq study coach a question
- Save progress on every page and see the saved time

## Use the site

The public site is meant to live at [https://avarshah-del.github.io/northstar-sat/](https://avarshah-del.github.io/northstar-sat/).

GitHub Pages can serve either the repository root or the `/docs` folder from `main`. The root `index.html` sends visitors to `/docs`. No build step is required to open the site.

Progress saves in the browser, so practice, tests, diagnostics, and the schedule still work if the Worker is not running. Tutor answers and calendar sync need the Worker. If the Worker is missing, the site shows a short “tutor/sync not set up yet” message instead of an error page.

## Run the frontend locally

```bash
python3 -m http.server 4173 --directory docs
```

Then open `http://127.0.0.1:4173/`.

To point the pages at a local Worker:

```bash
python3 -m http.server 4173 --directory docs
# then open http://127.0.0.1:4173/?api=http://127.0.0.1:8787
```

## Backend

The Worker is named `northstar-sat-api`. After it is deployed, the expected address is `https://northstar-sat-api.avarshah.workers.dev`.

It stores each person’s data in Cloudflare D1, keeps imported questions private, treats the shared question bank as read-only, rate-limits tutor and import requests, and can proxy tutor questions to Groq. Phone numbers and other personal identifiers are not sent to the AI.

Deploy steps and the secret list are in [`worker/README.md`](worker/README.md). This repository does not deploy the Worker by itself.

## Source

The original Next.js app lived in the Cursor Origin repository `jars/sat-prep-78c3` on branch `cursor/digital-sat-prep-b37b`. This GitHub repository is a static port of that app for GitHub Pages plus a Worker API.
