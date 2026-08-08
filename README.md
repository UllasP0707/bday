# Birthday site

A single-page, no-backend birthday site. Vanilla HTML/CSS/JS — no build step,
no npm, no dependencies. Open `index.html` and it works.

---

## 1. Fill it in

**Everything you need to edit is in [`js/config.js`](js/config.js).** Search for
`TODO` — every placeholder is marked. Nothing else needs touching.

The essentials, at minimum:

| Field | What it is |
| --- | --- |
| `name` | Her name — appears giant on the hero |
| `nickname` | What you actually call her |
| `birthDate` | `YYYY-MM-DD`. Her age is calculated from this |
| `passphrase` | The answer to the riddle at the door. Set to `null` to remove the gate |
| `gateRiddle` | The question only she can answer |

Then the fun parts: `stats`, `reasons`, `quiz`, `compliments`, `scratch`, `gallery`, `letter`.

**The best jokes are the specific ones.** The generic placeholders are there so
you can see the shape of it — replace them with things only she'd recognize.

### Photos

Drop images into `img/` and list the filenames in `CONFIG.gallery`. Until you do,
each tile shows a placeholder telling you which file it's looking for. Square-ish
images crop best. Compress them first (~200KB each) so the page stays fast.

---

## 2. Preview locally

Just double-click `index.html`. Or, for a proper local server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

To skip the password gate while you're editing, open the page once, get in, and
it stays unlocked for that browser tab (it's stored in `sessionStorage`).

---

## 3. Deploy

### GitHub Pages

Pages serves **private** repos only on GitHub Pro/Team/Enterprise. On a **Free**
account, the repo must be public for Pages to work.

The password gate exists for exactly this reason: even with a public repo, a
casual visitor hits the door and sees nothing. The page is also `noindex`, so
search engines skip it.

**Be clear-eyed about what the gate is:** it stops a human, not a determined one.
The passphrase and all content sit in the JS, so anyone who opens the repo or
DevTools can read everything. Don't put anything in here you'd mind a stranger
seeing. For actual privacy, see the Netlify option below.

```bash
gh repo create <name> --public --source=. --push
# then: Settings → Pages → Source: main branch, / (root)
```

Site lands at `https://<user>.github.io/<name>/` after a minute or two.

### Netlify — private repo, real password

If you want the repo genuinely private *and* the site actually protected:
push the repo private, connect it at [netlify.com](https://netlify.com), and
deploy (no build command; publish directory `.`). Netlify's free tier reads
private repos fine. Site-wide password protection is a paid feature, but the
free tier still gets you: private repo, custom domain, and instant deploys.

---

## What's on the page

1. **Password gate** — a riddle only she can answer
2. **Fake boot sequence** — nonsense loading messages
3. **Hero** — her name typed out, confetti cannons, age counter
4. **Certificate** — official-looking, deeply unofficial
5. **Stats** — fake metrics that count up
6. **The list** — affectionate roasting
7. **Quiz** — how well does she know herself
8. **The No button** — it will not be clicked
9. **Compliment machine** — thousands of combinations
10. **Scratch card** — scratch to reveal the real gift
11. **Gallery** — photos with mean captions
12. **The letter** — the one section with no jokes
13. **Happy Birthday** — synthesized live, badly, on purpose

---

## Notes

- Works offline. The only network request is the Google Fonts stylesheet —
  if it fails, the page falls back to system fonts and still looks fine.
- Mobile works: the No button dodges on tap, the scratch card handles touch.
- Respects `prefers-reduced-motion` — animations shorten, confetti calms down.
