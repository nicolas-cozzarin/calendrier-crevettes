# Le calendrier de l’Avent des crevettes

An advent calendar with 24 doors. Each door opens on its day in December (Paris time) and shows a short card with a link to an action. One page, plain HTML, CSS and JavaScript, no build step. Hosted on GitHub Pages.

Site: https://calendrierdescrevettes.org/

## Add a day's action

Everything is in [`jours.js`](jours.js), one line per day:

```js
1: { titre: "Signe la pétition", texte: "Deux minutes pour les crevettes.", lien: "https://…" },
```

- `lien`: the action's address. It must start with `https://`, or with `mailto:` for an email (like `mailto:presse@lidl.fr`). Otherwise the door shows « Bientôt ».
- `titre` and `texte` are optional.
- Keep the quotes and the comma at the end of the line.

To do it from the browser: open `jours.js` on GitHub, click the pencil, edit the line, then « Commit changes ». The site updates in about a minute.

The site is public, so a link in `jours.js` can be read in the page's code before its day. Add each link when you're happy for it to be seen.

## How the doors work

- Before 1 December, every door is locked.
- From 1 to 24 December, today's door and all earlier doors open. Future doors shake and say when they open.
- After 24 December, every door is open.
- The date is Paris time, whatever the visitor's time zone. It comes from the visitor's device, so someone who changes their clock can open a door early. That's normal for a site with no server.
- Next year: change `ANNEE` at the top of `jours.js`.

## Test another day

Add `?jour=5` to the address to see the calendar as on 5 December (`?jour=0` before December, `?jour=25` after the 24th). A test banner shows at the top, and doors without a link show an example card.

This only works on `localhost` and on the `github.io` address, never on the real domain.

To run it on your computer:

```
python -m http.server 8765
```

then open http://localhost:8765/?jour=5

## Change the texts

- Title and intro: `index.html` (top section).
- Messages from the script (« Patience… », « Bientôt », button labels): `TEXTES` at the top of `calendrier.js`.

Content rules, as on lavoixdescrevettes.org: shrimp only ever alive, no shrimp emoji, tutoiement, short sentences.

## Connect a domain

1. Repository → Settings → Pages → Custom domain: type the domain, Save.
2. At the domain registrar:
   - main domain: four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www` (or any subdomain): a `CNAME` record to `nicolas-cozzarin.github.io`
3. Back in Settings → Pages, tick « Enforce HTTPS » once GitHub offers it.

The `github.io` address then redirects to the domain, and `?jour=` stops working.

## Privacy and safety

- No cookies, no analytics, no storage, nothing loaded from another site. The font is hosted here.
- A Content-Security-Policy in `index.html` only allows this site's own files.
- Links open in a new tab, with no referrer: the action sites don't see where visitors came from.
- Only `https://` links, and `mailto:` email links, are accepted in `jours.js`.

## Files

| File | What it is |
|---|---|
| `index.html` | the page |
| `style.css` | the look (colours and font from lavoixdescrevettes.org) |
| `calendrier.js` | which doors open, the card, the test mode |
| `jours.js` | the 24 days: titles, texts, links |
| `crevette.js`, `crevette.css`, `crevette-jaune.png` | the live shrimp from lavoixdescrevettes.org, unchanged |
| `fonts/` | Bricolage Grotesque (SIL Open Font License) |
| `favicon.svg` | the shrimp icon from lavoixdescrevettes.org |
| `partage.jpg` | the preview image when the link is shared (WhatsApp, social networks) |
| `.nojekyll` | tells GitHub Pages to serve the files as they are |
