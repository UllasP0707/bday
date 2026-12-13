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
| `birthDate` | `YYYY-MM-DD`. Her age is calculated from this |
| `timezone` | Whose clock decides when the age ticks over (see below) |
| `passphrase` | The answer to the riddle at the door. Set to `null` to remove the gate |
| `gateRiddle` | The question only she can answer |

### The age ticks over on *her* clock

`birthDate` drives the hero counter and the certificate, and it updates itself —
no editing needed on the day.

`timezone` decides *when*. It's set to `Asia/Kolkata`, so she turns 24 at midnight
IST. Without it the site would use whatever clock the viewer's device is on: from
the US that's 9.5 hours behind, so the page would still say 23 for most of her
actual birthday. Change it to her IANA zone if she ever moves.

Then the fun parts: `stats`, `reasons`, `quiz`, `compliments`, `scratch`, `gallery`, `letter`.

**The best jokes are the specific ones.** The generic placeholders are there so
you can see the shape of it — replace them with things only she'd recognize.

### Photos

Drop images into `img/` and list the filenames in `CONFIG.gallery`. Until you do,
each tile shows a placeholder telling you which file it's looking for. Square-ish
images crop best. Compress them first (~200KB each) so the page stays fast.

### The poster (`img/poster.png`) — needs a cutout

The poster section layers her *in front of* a giant word. That only works if the
photo's background is removed — a transparent **PNG**. A normal JPG will show up
as a rectangle sitting on the type and the whole effect collapses.

Fastest way on your Mac: right-click the photo in Finder → **Quick Actions → Remove
Background**. macOS writes a transparent PNG next to the original. Rename it to
`poster.png` and drop it in `img/`. [remove.bg](https://remove.bg), Canva, and
Photoshop all do the same thing.

Best results with a photo where she's standing, roughly head-to-thigh, facing the
camera — the composition assumes a vertical subject anchored to the bottom edge.
Until the file exists, the poster shows a dashed placeholder telling you what to add.

**Crop the transparent padding off before using it.** Background removers usually
keep the original canvas size, leaving a wide empty margin around the subject. The
layout sizes the *image*, not the person, so that padding makes her render small
and float low in the frame. The current `poster.png` was trimmed from 374×666 to
246×446 for exactly this reason — she now fills 98% of her own frame.

If you swap in a different photo and she looks small, that's why. Crop it tight to
her outline in Preview and re-export.

Poster text lives in `CONFIG.poster`. Set `theme: "dark"` if you'd rather it blend
into the rest of the site than stand out as a white card, and `bigLines` controls
how the giant word breaks across lines.

---

### The daily couples quiz

You both answer the same few questions each day (`CONFIG.dailyQuiz`). Once
you've both answered, the page shows your answers side by side and counts the
matches, plus a streak of days you both played. Questions change at midnight on
`timezone`. Send the link with `#daily` on the end (`…/bday/#daily`) to skip the
boot screen and land straight on it.

Each phone asks "Who's playing?" once and remembers. "not you?" under the title
switches.

**Connecting the two phones (Supabase, free, ~5 minutes).** Until this is done,
answers only save on the phone they were made on, so you'd never see each
other's.

1. Sign up at [supabase.com](https://supabase.com) and create a new project
   (any name, any region near you — Mumbai is fine; save the database password
   somewhere, you won't need it here).
2. In the project, open **SQL Editor → New query**, paste all of
   [`supabase/setup.sql`](supabase/setup.sql), and press **Run**.
3. Open **Project Settings → API Keys** (or **Connect**). Copy the
   **Project URL** and the **publishable** key (`sb_publishable_…`; older
   projects call it the `anon` key).
4. Paste them into `CONFIG.dailyQuiz.database.url` and `.key`, then push.

Never paste the **secret** / `service_role` key — that one is a master key and
`config.js` is readable by anyone who opens the site. The publishable key is
meant to be public: with `setup.sql` it can only read and add quiz answers for
your room code, never edit or delete them.

Don't change `room` or `startDate` once you've started — `room` ties your
answers together, and `startDate` decides which questions fall on which day.

Questions: write `{her}` and `{him}` instead of names or "me"/"you", so one
question reads right on both phones. Add as many as you like; the bank loops
once it runs out.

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

### GitHub Pages — already set up

This repo is **private** and deployed at:

**https://ullasp0707.github.io/bday/**

Pushing to `main` redeploys it in about a minute. Nothing else to do.

```bash
git add -A && git commit -m "fill in content" && git push
```

Private-repo Pages needs GitHub Pro/Team (Free plan requires a public repo).
This account has it, so the source stays private.

**The repo is private, but the site is not.** Pages reports `"public": true` —
anyone with the link can open it. The passphrase and every joke live in
`js/config.js`, which the browser downloads in plain text, so DevTools reveals
everything. The gate stops a casual visitor, not a determined one. Don't put
anything in here you'd mind a stranger reading.

The page also sends `noindex`, and `robots.txt` disallows everything, so it
shouldn't show up in search results.

> **Note:** this account previously had a custom domain (`ullasp.me`) set on
> `UllasP0707.github.io`. GitHub applies a user-level custom domain to *every*
> project page, and that domain no longer resolves — so it was redirecting this
> site to a dead URL. It has been cleared. If you re-add it later, sort the DNS
> out first or this site breaks again.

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
4. **Poster** — layered typography, her cut out in front of a giant word
5. **Certificate** — official-looking, deeply unofficial
6. **Stats** — fake metrics that count up
7. **The list** — affectionate roasting
8. **Quiz** — how well does she know herself
9. **The No button** — it will not be clicked
10. **Compliment machine** — thousands of combinations
11. **Scratch card** — scratch to reveal the real gift
12. **Gallery** — photos with mean captions
13. **The letter** — the one section with no jokes
14. **Happy Birthday** — synthesized live, badly, on purpose

---

## Notes

- Works offline. The only network request is the Google Fonts stylesheet —
  if it fails, the page falls back to system fonts and still looks fine.
- Mobile works: the No button dodges on tap, the scratch card handles touch.
- Respects `prefers-reduced-motion` — animations shorten, confetti calms down.
