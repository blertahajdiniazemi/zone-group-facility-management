# Zone Group Facility Management — maintenance cycle build (Albanian)

A complete facility-management website. Plain HTML, CSS and JavaScript.
No build tools, no dependencies, no monthly fees.

Double-click `index.html` to see it. Everything works offline except the
web fonts, which need an internet connection.

Sibling build to `zone-real-estate`: same type scale, same spacing
rhythm, same card and button proportions, same reveal-on-scroll
architecture. The palette and the motion idea are what make it a
different company.

---

## The design decisions

**Motion rule: cycles that complete.** Zone Real Estate flowed — every
animation travelled down and to the right, and nothing ever settled.
That reads as appetite, which is right for property. This one runs on
completion instead: lines draw and finish, statuses go from pending to
done, a route gets ticked off top to bottom, and the loop in the hero
turns forever without speeding up. If you add anything later, make it
complete a cycle rather than drift.

**Palette: muted green in deep shade, not eco-brand green.** The
obvious answer for a maintenance company is bright safety green, or
leaves. This uses a near-black olive ground with two muted greens
moving through it. It reads as calm and kept rather than energetic,
which is the actual promise: nothing surprising happens here.

**Signature: the maintenance cycle.** Top right of the hero. The ring
draws once on arrival, then a light runs the loop at a constant speed
forever, completing each stage as it passes — Objekti, Inspektim,
Mirëmbajtje, Pastrim, Servis, Raportim — and clearing at the top of
every lap. It is the business model as one object.

**Paired with it: the inspection route.** Down the right edge on
desktop. One node per section of the site. Nodes complete as you pass
them and stay completed, and the section name appears beside the rail
for a moment as you enter it. The page is the round; you are walking it.

---

## The motion system, piece by piece

| Effect | Where | How |
|---|---|---|
| Maintenance cycle | Hero | Ring draws once, then a 14.4s lap with six 2.4s stages. The CSS animation and the JS status changes share the same period, so light and labels stay together. |
| Inspection route | Right edge, desktop | Built from whatever sections carry `data-zone`. Add a section, get a node. |
| Reveal | All content | Rises a short distance and settles on a curve that barely overshoots. |
| Seams | Between sections | A service line that draws in when reached, with a slow light running its length. |
| Request flow | Kërkesat | Ticks itself off in order, once, the first time you reach it. |
| Preventive ticks | Preventive | The checklist lands one item after another; the reactive column stays as open circles. |
| Card check-in | Service cards | A thin green rule draws across the top on hover. The corners stay square — this brand's promise is that things stay put. |
| Filter fill | Service filters | The active state floods in from the left rather than switching. |
| Wordmark status | Header and footer | A small square that fills and clears on a cycle. |
| Scroll speed | Seam lines only | Moving fast brightens them slightly. It is the only thing on the page that reacts to you. |

All of it stops under **prefers-reduced-motion**, with content left
visible and in place — the cycle shows a completed round, the request
flow shows every stage ticked, and nothing is stuck invisible or
mid-draw.

---

## The files

| File | What it is | Do you edit it? |
|---|---|---|
| `services.js` | Your phone number, all interface text, all services, systems, building types and process steps | **Yes — this is your file** |
| `images/` | Illustrations | **Yes — put photos here** |
| `index.html` | Page structure | No |
| `style.css` | All visual design and CSS animation | Only to change the look |
| `script.js` | Builds the page from your data | No |
| `motion.js` | The motion engine | No |

---

## Step 1 — Your contact details

At the top of `services.js`:

```js
const DISPLAY_PHONE = "+383 49 588 211";
const CALL_PHONE    = "+38349588211";
const WHATSAPP      = "38349588211";
const EMAIL         = "info@zonegroup-ks.com";
```

**DISPLAY_PHONE** is what visitors see — reformat it however you like.
**CALL_PHONE** is what actually gets dialled: country code, then digits
only, no spaces. **WHATSAPP** is the same digits without the `+` — this
is where the quote form sends people. **EMAIL** receives the quote form
when someone picks "Dërgo me email" instead.

Change the phone number once here and it updates in the header, the
footer, the quote section and every service panel.

---

## Step 2 — The services

Each service is one block in the `services` list in `services.js`:

```js
{
  title: "Mirëmbajtje teknike",
  category: "Mirëmbajtje",
  label: "Baza operative",
  headline: "Objekti funksional, çdo ditë.",
  summary: "Rreshti i shkurtër në kartelë.",
  details: "Përshkrimi i gjatë kur hapet paneli.",
  scope: [
    "Kontrolle periodike të sistemeve",
    "Diagnostikim i defekteve"
  ],
  good: ["Ndërtesa banimi", "Zyra"],
  image: "images/mirembajtje-teknike.svg"
},
```

- **To add one:** copy a block from `{` to `}` including the comma
  after it, paste, change the values.
- **To remove one:** delete the whole block and its comma.

**One rule that will break the filters if you ignore it:** `category`
must be exactly `"Mirëmbajtje"`, `"Pastrim"` or `"Menaxhim"`, matching
the filter buttons in `index.html` letter for letter, including the ë.
If you want a different set of categories, change both places.

`label` is the small tag over the picture. `scope` is the checklist in
the panel. `good` is the row of building types at the bottom of the
panel — leave either out and that part is simply not drawn.

## Step 3 — The rest of the content

Everything else on the page is a list further down `services.js`:

- `systems` — the technical systems grid
- `buildingTypes` — the chips under "Për çdo lloj objekti", **and** the
  dropdown in the quote form. One list feeds both.
- `workflow` — Kërkesa → Mbyllja
- `steps` — the eight steps under "Si funksionon"
- `reasons` — the "Pse Zone Facility Management" cards
- `quoteServices` — the tick boxes in the quote form
- `TEXT` — interface labels like "Shiko detajet" and "Kërko ofertë".
  Change these only if you want different wording across the whole site.

Add or remove items freely. The grids reflow on their own.

## Step 4 — Your own photos

The site ships with drawn illustrations so it looks finished straight
away. To use real photos:

1. Put the files in the `images` folder.
2. Name them simply, with no spaces and **no Albanian special
   characters** — `mirembajtje-teknike.jpg`, not `mirëmbajtje teknike.jpg`.
   Web servers handle ë and ç in filenames badly.
3. Change that service's `image:` line to match exactly.

Resize photos to about 1200px wide first. Straight-from-the-phone photos
are often 5MB each and will make the site slow.

If a filename doesn't match, that service shows a placeholder instead of
breaking.

**Pictures worth taking:** technicians at work, a tidy technical room,
an HVAC unit mid-service, a distribution board, a clean lobby or
corridor, someone with a checklist, a parking area, a plant room. Avoid
buckets and mops as the main subject — the site is selling building
operations, not only cleaning.

### The before/after slider

The `beforeAfter` block at the bottom of `services.js` currently points
at two drawn illustrations, and the caption says plainly that it is an
illustration of the principle and **not a completed project**. When you
have a real pair of photos of the same spot from the same angle, swap
both files in and rewrite the caption to describe the actual job.

---

## Step 5 — What the quote form does

There is no server and no database. When someone fills in the form:

- **Dërgo në WhatsApp** opens WhatsApp with the whole request already
  written out. They press send; it arrives as a normal message.
- **Dërgo me email** does the same through their mail app to `EMAIL`.

Nothing about visitors is collected or stored anywhere. The form checks
that a service is picked and that there is a name and a phone number,
and says so in Albanian if not.

---

## Step 6 — Put it online with GitHub Pages (free)

1. Create a new **public** repository on GitHub, e.g.
   `zone-facility-management`.
2. Upload all these files, keeping `images` as a folder.
3. Go to **Settings → Pages**.
4. Set **Source** to `Deploy from a branch`, branch `main`, folder
   `/ (root)`. Save.
5. Before the custom domain is active, GitHub Pages can also expose the project at
   `https://yourusername.github.io/zone-facility-management/`.
   The official website URL for this project is
   `https://facility-management.zonegroup-ks.com/`.

## Step 7 — Your own domain

The `CNAME` file is already set to `facility-management.zonegroup-ks.com`. To use
it:

1. Point that subdomain at GitHub. Their guide lists the exact records:
   https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site
2. In **Settings → Pages**, enter the domain and tick **Enforce HTTPS**
   once it appears (usually within an hour).

To use a different address, change the one line in `CNAME`.

## Making updates later

Edit `services.js`, upload it to your repository, done. You can edit it
directly on GitHub — click the file, click the pencil, edit, commit. The
live site updates within a minute or two.

---

## Security

- GitHub Pages serves over HTTPS automatically. Nothing to configure.
- No database, no login, no server code, so the usual ways sites get
  broken into don't apply.
- Nothing about visitors is collected or stored.

---

## Changing the look

All colours are declared once, at the top of `style.css` in `:root`:

```css
--background:  #10140E;
--surface:     #192017;
--primary:     #7FA46D;
--secondary:   #B8C98B;
--text:        #F3F6EE;
```

Everything else — card edges, muted paragraph text, the button
gradient, the glow behind the hub — is derived from those five. Change a
value there and it moves everywhere at once. Don't paste hex codes into
individual components; that is how a design system comes apart.

**To slow the maintenance cycle down:** in `style.css`, `.cycle.is-running
.cycle__pulse` has `animation: cycle-run 14.4s`. If you change it, change
`STAGE_MS` in `motion.js` to match — it must stay `duration ÷ 6`, or the
light and the labels drift apart.

**To calm the background:** find `.ambient__mass` in `style.css` and lower
the `opacity` values, or raise the animation durations on `--a` to `--c`.

**To change the settle:** `--settle` in `:root` is the curve everything
lands on. Raise the third number (currently `1.10`) for a springier
finish; set it to `1` to take the overshoot out entirely.

**To turn the inspection route off:** delete the `<div class="route">`
block from `index.html`.

---

## A note on claims

The copy is deliberately careful in three places, and it is worth
keeping it that way:

- **Preventive maintenance** says explicitly that no percentage savings
  are promised. Add a number only when you have data to stand behind it.
- **Electrical work** is scoped to routine maintenance, and says that
  licensed work is coordinated with licensed servicers. Widen this only
  if you actually hold the licence.
- **Before/after** is labelled an illustration, not a project.

The site sells organisation and continuity. It does not need to
overstate anything to do that.

## Languages (SQ / EN) and Zone Group navigation

Albanian stays the default; English is built in and needs no setup, service or build step.

- **Switching:** the SQ / EN switch sits in the Zone Group bar at the top of the page and in the group band at the bottom. The English page can also be opened directly: `https://facility-management.zonegroup-ks.com/?lang=en`.
- **Remembered everywhere:** the choice is kept in the address (`?lang=en`), in a cookie shared by every `*.zonegroup-ks.com` site, and in localStorage. Every link to another Zone Group website carries the language, so visitors continue in the same language from site to site.
- **Zone Group bar:** the bar above the site header links back to the main website and opens a panel with all 14 companies by field; this company is marked "You are here".
- **`i18n/en.js`** is this site's English dictionary (exact Albanian text → English). When you change or add Albanian text in the HTML or content files, update the same sentence there; any text not listed stays in Albanian on the English page.
- **Form messages** (the email or WhatsApp text the form prepares) are written in the visitor's language.
- **`zg/`** holds the shared Zone Group files (`zg-i18n.js` language engine, `zg-nav.js` group bar and company panel, `zg.css`). They are identical in all 15 repositories; if you ever change them, copy the same files to every repository.

## License

Copyright © 2026 Zone Group. All rights reserved.

This is not open-source software. The code, text, images and design in
this repository and on the website built from it may not be copied,
modified, redistributed or reused, in whole or in part, without written
permission from Zone Group. See [`LICENSE`](LICENSE) for the full terms.

To request permission, write to info@zonegroup-ks.com.
