# Nova CPD and Resources: rules for this repository

This repository is Nova-Education-Trust/resources. It is published with GitHub Pages at https://ilp.novaeducationtrust.net and hosts CPD resources and pupil tools for Nova Education Trust's primary schools.

## Master copies live in SharePoint

The master copy of every file is kept in SharePoint: **Nova Primary Schools > HTML SHARING**. That folder has exactly the same folders as this repository (`playbooks`, `resources/<area>`, `pupils`, `safeguarding`, `assets/images`, `assets/videos`, `assets/logos`), so a file's SharePoint folder tells you where it goes here. Keep the two matching: same folder, same file name.

## Never do these

- **Never delete, move or edit `CNAME`.** Removing it takes the site off ilp.novaeducationtrust.net.
- **The site is public.** Never add pupil data, photos of pupils, IDSRs, outcomes, QA or TSIM notes, or anything marked confidential.
- **No file over 50MB.** Link long videos from Stream or YouTube instead of adding them here.
- **Never link to anyone's personal OneDrive** (any `-my.sharepoint.com` address) from a new page. Use the Nova SharePoint site or this repository.
- **Never commit straight to `main`.** Every change goes on a branch and through a pull request for review.

## Folder structure

```
index.html               home page: three doors plus "Recently added"
playbooks.html           Playbooks page
school-improvement.html  School improvement page: area tiles, staff resources per area
pupil-tools.html         Pupil resources and tools page
CNAME                    do not touch
README.md             short note for staff
CLAUDE.md             this file
assets/
  site.css            shared styles for the four hub pages
  site.js             LINKS, NAV, AREAS and CATALOGUE, plus the shared menu
  logos/              logos (nova-logo.png)
  images/             photos and pictures used inside pages
  videos/             short clips used inside pages
playbooks/            full playbooks only
resources/<area>/     staff guides, briefings and tools, one folder per area:
  teaching-and-learning/
  curriculum/         one subfolder per subject: maths/, writing/, geography/,
                      history/, design-and-technology/ (add more the same way)
  inclusion-and-send/
  behaviour-and-belonging/
  digital-and-ai/
  early-years/
  leadership/
  safeguarding/       staff safeguarding CPD and guidance (listed on the site)
pupils/               pupil-facing tools only (these become Jamf web clips)
safeguarding/         stand-alone safeguarding tools (see Stand-alone pages)
```

Which folder:

- A full playbook goes in `playbooks/`.
- A standard, staff guide, briefing or staff tool goes in `resources/<area>/`. For example the Showbie Standard is in `resources/digital-and-ai/`.
- Anything pupils open themselves goes in `pupils/`.
- Staff safeguarding CPD or guidance that should be listed goes in `resources/safeguarding/`. A stand-alone safeguarding tool (such as Alex Dixon's triage tool) goes in the top-level `safeguarding/` and is never listed.
- Pictures used inside a page go in `assets/images/`, short video clips in `assets/videos/`, logos in `assets/logos/`.

Keep a `.gitkeep` in any folder that is empty.

## Images and videos

- Reference them with relative paths from the page, for example `../assets/images/reading-corner.jpg` from `playbooks/`, or `../../assets/videos/model-lesson.mp4` from `resources/<area>/`.
- No photos of pupils, ever.
- No file over 50MB. Long videos go on Stream or YouTube and the page links to them.

## Naming

File and folder names are lowercase, with hyphens, and no spaces or brackets. For example `send-curriculum-adaptations.html`, not `SEND Curriculum Adaptations (v2).html`. Do not put "nova-" at the start of file names.

## Writing

UK spelling. No em dashes anywhere: use commas, colons, brackets or full stops.

## Every HTML page

- Put `<meta name="robots" content="noindex, nofollow">` in its `<head>`.
- **Staff pages** in `playbooks/` and `resources/<area>/` get a slim plum bar straight after `<body>` linking back to the hub page they are listed on:

  ```html
  <div style="background:#4d2f48;padding:8px 16px;margin:0;font:500 14px/1.4 Jost,system-ui,-apple-system,'Segoe UI',sans-serif;position:relative;z-index:1000;"><a href="../playbooks.html" style="color:#ffffff;text-decoration:none;">&larr; Back to Playbooks</a></div>
  ```

  From `playbooks/` use `href="../playbooks.html"` and the text "Back to Playbooks". From `resources/<area>/` use `href="../../school-improvement.html#<area>"` (for example `#digital-and-ai`) and the text "Back to School improvement". From a subject folder such as `resources/curriculum/maths/` use `href="../../../school-improvement.html#curriculum"`.
- **Pupil pages** (`pupils/`) do NOT get the back bar, because pupils open them from a home screen button.

## Stand-alone pages (top-level `safeguarding/`)

Pages in `safeguarding/` stand on their own, like pupil pages but stricter:

- Do NOT add them to `CATALOGUE` or link to them from any hub page or any other page.
- Do NOT add the back bar. They must not link to any other page on this site.
- They still get the noindex tag.
- Before publishing, check the page only gives guidance: it must not collect, store (including localStorage) or send any information about a child, and must not include named pupils or case details. If it does, stop and say so in the pull request instead of publishing.
- The content owner is Alex Dixon. Only publish changes she has sent.

## The hub pages

There are four hub pages, all sharing one menu, `assets/site.css` and `assets/site.js`:

- **Home** (`index.html`): three doors (Playbooks, School improvement, Pupil resources and tools) and the three most recently added live items.
- **Playbooks** (`playbooks.html`): every item with `type: "playbook"`.
- **School improvement** (`school-improvement.html`): one tile per area in `AREAS`. Choosing a tile shows that area's staff items (any type, including its playbooks). Each area has its own address, for example `school-improvement.html#digital-and-ai`.
- **Pupil resources and tools** (`pupil-tools.html`): every item with `audience: "pupils"`, with Open and Copy link buttons (for Showbie).

The external links in the top right (staff training YouTube channel, ILP website, Nova Strategy) are set in `LINKS` at the top of `assets/site.js`. A link with an empty `url` is hidden.

Do not hard-code resources into the hub pages. Everything comes from `CATALOGUE`.

**Version number on the shared files.** The four hub pages load `assets/site.css?v=...` and `assets/site.js?v=...`. Whenever you change `site.js` or `site.css` (including adding to `CATALOGUE`), change the `v=` value in all four hub pages to today's date plus a letter, for example `v=20261212a`. Otherwise browsers keep showing the old version for up to 10 minutes.

## Adding an item to the site

Everything on the hub pages is built from one array called `CATALOGUE` in `assets/site.js`. To add something, add ONE object to that array and nothing else:

```js
{
  title: "Phonics Quick Guide",
  href: "resources/curriculum/phonics-quick-guide.html",
  area: "curriculum",          // teaching-and-learning, curriculum, inclusion-and-send,
                               // behaviour-and-belonging, digital-and-ai, early-years,
                               // leadership, safeguarding
  type: "guide",               // playbook, standard, guide, briefing or tool
  audience: "staff",           // staff or pupils
  description: "One or two plain-English sentences.",
  version: "1.0",              // or ""
  status: "live"               // live, or soon (with href: null)
}
```

Optional fields:

- `alsoIn: ["inclusion-and-send"]` lists the item under more areas as well as its main `area`. The file stays in one folder only.
- `subject: "Maths"` for Curriculum items. The Curriculum panel groups cards under subject headings. Use the subject folder name in title case: Maths, Writing, Reading, Vocabulary, Geography, History, Design and Technology.
- `links: [{ label: "Appendices (PDF)", href: "playbooks/x-appendices.pdf" }]` adds small extra links on the card, for appendices, PDF versions or staff guides that belong with the item rather than having their own card.

PDFs can be published too: put them in the same folder as the item they belong to, with a lowercase-hyphen name.

- `type: "playbook"` items show on the Playbooks page and under their area on School improvement.
- Every other `audience: "staff"` item shows under its area on School improvement.
- `audience: "pupils"` items show on Pupil resources and tools.
- Nothing from the top-level `safeguarding/` folder is ever added.
- When a "soon" item goes live, change `status` to `"live"` and fill in `href`.

## Live addresses

A file's live address is the site address plus its path in the repository, for example:

- https://ilp.novaeducationtrust.net/resources/digital-and-ai/showbie-standard.html
- https://ilp.novaeducationtrust.net/playbooks/vulnerable-pupils-and-belonging.html
- https://ilp.novaeducationtrust.net/resources/inclusion-and-send/send-curriculum-adaptations.html
- https://ilp.novaeducationtrust.net/pupils/colourful-semantics.html

## Before opening a pull request

- Check every `href` in `CATALOGUE` points to a file that exists, and that the logo loads.
- Check no file is over 50MB.
- Check the four hub pages at laptop width (1280px) and iPad width (820px).
- Confirm `CNAME` is unchanged (`git diff main -- CNAME` shows nothing).
- After moving or renaming a file, search every HTML file for links to the old path and fix them.
