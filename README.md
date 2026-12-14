# Bianca

An installable web app for people in Germany: gross-to-net salary with every deduction broken
out, daily expenses, and what you saved this month. Arabic, English and German, one switch in
the header. Arabic is RTL, German is written as German rather than translated.

Everything is static. No build step, no server, no account. The salary, the expenses and the
savings never leave the device: they are kept in the browser's local storage. The only thing that
leaves a phone is one anonymous page count per open, described under "The visit counter".

## The name

The app is called **Bianca** as a working name, and the name is temporary. It lives in exactly three places:

1. `assets/app.js`: `var BRAND = 'Bianca'`, which drives the header, the page title and every screen.
2. `manifest.webmanifest`: `name`, `short_name` and `description`.
3. `index.html`: the `<title>`, the `<h1 id="appName">` and the meta description, which are the static fallback before the script runs.

To rename, change those three and nothing else. Everything else that still says "auskommen" is an internal identifier and stays: the `AUSKOMMEN_*` globals, the `auskommen.v1` storage key (renaming it would wipe saved months) and the `auskommen-vN` cache name in `sw.js`.

## What is in the repository

```
index.html              the app shell (renders the three screens)
manifest.webmanifest    install metadata (name, icons, start URL, standalone)
sw.js                   offline cache
assets/styles.css       the whole design
assets/core.js          the tax and insurance maths for 2026, with the legal source on each figure
assets/app.js           screens, translations (ar / en / de), local storage
assets/icons/           app icons, 192 and 512, plus a maskable 512
docs/studie-2026.pdf    the sourced study the formulas are checked against
docs/studie-2026.html   the same study as source, for regenerating the PDF
```

`index.html`, `manifest.webmanifest` and `sw.js` sit at the root on purpose:

- a service worker only controls pages at or below its own folder, and GitHub Pages cannot set
  the `Service-Worker-Allowed` header, so `sw.js` must stay at the root of the deployed folder;
- relative URLs inside the manifest resolve against the manifest's own location, so keeping it
  next to `index.html` is what makes `./assets/icons/...` work under `/repo-name/`.

Every path in the HTML, the manifest and the service worker is relative (`./...`). That is what
lets the same folder run at a domain root, under `username.github.io/repo-name/`, or on any
other static host, without edits.

## Updating it

1. Edit the file you need. The 2026 numbers live in one place: the `PARAMS` block at the top of
   `assets/core.js`. Each value carries its paragraph reference in a comment.
2. Bump `VERSION` in `sw.js` (for example `'v1'` → `'v2'`). Without this, phones that already
   installed the app keep serving the old files from the cache.
3. Commit and push. GitHub Pages republishes in about a minute.
4. Open the app on a phone, pull to refresh once, then check it in airplane mode.

If you change a rate, change it in the study too (`docs/studie-2026.html`), then regenerate the
PDF:

```
google-chrome --headless --no-pdf-header-footer \
  --print-to-pdf=docs/studie-2026.pdf docs/studie-2026.html
```

The verification table in the study must be re-run whenever a formula changes. It compares the
app against the official calculator of the Federal Ministry of Finance for 2026
(https://www.bmf-steuerrechner.de/bl/bl2026/eingabeformbl2026.xhtml).

## The visit counter

`assets/count.js` sends one hit when the app is opened, and nothing else. It waits until the page
has painted and the browser is idle, sets no cookie, writes nothing to storage and carries no
identifier. What it sends is the page path, the referrer, the screen width, and the headers the
browser sends anyway. The receiving end (GoatCounter) turns that into per-day totals of country,
browser, system and screen width, with no way to link one total to another or to a person.

- The site code is the `SITE` constant at the top of `assets/count.js`. An empty string turns the
  counter off and nothing else changes.
- The dashboard is `https://<site>.goatcounter.com`. `Settings → Site → "Dashboard viewable by"`
  can be set to `anyone` so it opens without a sign-in, or left private.
- It fails silently: offline, blocked by an extension, or with an unregistered site code, the app
  behaves exactly as it did before. `sw.js` never caches the endpoint, because its fetch handler
  returns early for every request to another origin.
- Do Not Track and Global Privacy Control are honoured, and local previews (`localhost`, `file:`)
  are never counted.
- An open that lands while a new version is taking over reloads the page once (see `assets/app.js`),
  so that one open can count twice. GoatCounter's own session handling keeps the visitor count
  right; the pageview count can be one high on the day of a deploy.

## Long-term care: age, children, and the childless surcharge

The care insurance rate (§ 55 Abs. 3 SGB XI) is not one number, so the salary screen asks three
separate things and the maths receives them separately:

- **Alter in Jahren** (age). The 0,6-point surcharge for childless members starts only after the
  month in which a member turns 23, so nobody aged 22 or younger pays it. At exactly 23 the app
  applies the surcharge and says on screen that the birthday month itself is the one exception.
- **Kinder unter 25** (children under 25). From the second child up to the fifth the employee
  share drops 0,25 points per child, 1,0 point at most. A child who is 25 or older does not count
  for the discount.
- **Auch Kinder über 25** (also children over 25). A parent never pays the childless surcharge,
  however old the children are (Satz 3), but gets no discount for them either. Without this
  switch the app cannot tell a childless person from a parent of grown-up children.

A record saved by v19 or v20 keeps working: its `kids` key is read as the number of children
under 25, and the age field starts empty rather than at a guessed value. While it is empty the
surcharge stays applied exactly as v19 and v20 applied it, so every saved month shows the same
figures as before, and the screen says the age is missing. Type an age and the real rule applies
and the warning goes away.
The breakdown row for care insurance carries § 55 SGB XI, and the Wissen screen states the full
rule, the Saxony employee share (§ 58 Abs. 3 SGB XI) and what is not covered.

## What it deliberately does not do

- No Minijob, no Übergangsbereich (603.01–2,000 €/month) arithmetic: those ranges show a warning
  instead of a wrong number.
- No private health insurance (PKV), no factor method (IV/IV mit Faktor), no one-off payments,
  no company car, no registered tax allowances.
- No exemption from the childless surcharge for military or civilian service, Grundsicherung or
  a birth year before 1940: the app assumes a normally employed member.
- No bank connection. Nothing is read from or written to any account.
- No per-person tracking. The counter cannot tell one visitor from another, so there are no
  sessions across days, no profiles and no funnels. "How many came back" is answered by daily
  visitor numbers, not by recognising anyone.

The app is an estimate under the 2026 rules, not tax advice. That line appears on every screen.

## Language

All interface strings are in the `T` object at the top of `assets/app.js`, one block per
language. Adding a language means adding one block with the same keys and one button in the
header. Nothing else changes.

## Moving to a private host later

The folder has no hosting-specific files (no build output, no absolute URLs, no framework). To
put it behind Cloudflare Pages with Cloudflare Access, upload the same files, set the build
command to none and the output directory to the repository root, and add an Access policy. No
code change is needed.
