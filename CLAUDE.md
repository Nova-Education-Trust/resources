# Nova CPD and Resources: rules for this repository

This repository is Nova-Education-Trust/resources. It is published with GitHub Pages at https://ilp.novaeducationtrust.net and hosts CPD resources and pupil tools for Nova Education Trust's primary schools.

## Master copies live in SharePoint

The master copy of every file is kept in SharePoint: **Nova Primary Schools > HTML SHARING**. That folder has exactly the same folders as this repository (`playbooks`, `resources/<area>`, `pupils`, `assets/images`, `assets/videos`, `assets/logos`), so a file's SharePoint folder tells you where it goes here. Keep the two matching: same folder, same file name.

## Never do these

- **Never delete, move or edit `CNAME`.** Removing it takes the site off ilp.novaeducationtrust.net.
- **The site is public.** Never add pupil data, photos of pupils, IDSRs, outcomes, QA or TSIM notes, or anything marked confidential.
- **No file over 50MB.** Link long videos from Stream or YouTube instead of adding them here.
- **Never link to anyone's personal OneDrive** (any `-my.sharepoint.com` address) from a new page. Use the Nova SharePoint site or this repository.
- **Never commit straight to `main`.** Every change goes on a branch and through a pull request for review.

## Folder structure

```
index.html            landing page (renders everything from CATALOGUE)
CNAME                 do not touch
README.md             short note for staff
CLAUDE.md             this file
assets/
  logos/              logos (nova-logo.png)
  images/             photos and pictures used inside pages
  videos/             short clips used inside pages
playbooks/            full playbooks and standards
resources/<area>/     staff guides, briefings and tools, one folder per area:
  teaching-and-learning/
  curriculum/
  inclusion-and-send/
  behaviour-and-belonging/
  digital-and-ai/
  early-years/
  leadership/
pupils/               pupil-facing tools only (these become Jamf web clips)
safeguarding/         stand-alone safeguarding tools (see Stand-alone pages)
```

Which folder:

- A full playbook or standard goes in `playbooks/`.
- A staff guide, briefing or staff tool goes in `resources/<area>/`.
- Anything pupils open themselves goes in `pupils/`.
- A safeguarding tool goes in `safeguarding/`.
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
- **Staff pages** (everything outside `pupils/`) get a slim plum bar straight after `<body>` linking back to the landing page, using a relative path that works from the page's folder:

  ```html
  <div style="background:#4d2f48;padding:8px 16px;margin:0;font:500 14px/1.4 Jost,system-ui,-apple-system,'Segoe UI',sans-serif;position:relative;z-index:1000;"><a href="../index.html" style="color:#ffffff;text-decoration:none;">&larr; Back to Nova CPD and Resources</a></div>
  ```

  Use `../index.html` from `playbooks/` and `../../index.html` from `resources/<area>/`.
- **Pupil pages** (`pupils/`) do NOT get the back bar, because pupils open them from a home screen button.

## Stand-alone pages (`safeguarding/`)

Pages in `safeguarding/` stand on their own, like pupil pages but stricter:

- Do NOT add them to `CATALOGUE` or link to them from the landing page or any other page.
- Do NOT add the back bar. They must not link to any other page on this site.
- They still get the noindex tag.
- Before publishing, check the page only gives guidance: it must not collect, store (including localStorage) or send any information about a child, and must not include named pupils or case details. If it does, stop and say so in the pull request instead of publishing.
- The content owner is Alex Dixon. Only publish changes she has sent.

## Adding an item to the landing page

The playbook cards, the school improvement area lists and the resource cards are all built from one array called `CATALOGUE` near the top of the script in `index.html`. To add something, add ONE object to that array and nothing else:

```js
{
  title: "Phonics Quick Guide",
  href: "resources/curriculum/phonics-quick-guide.html",
  area: "curriculum",          // teaching-and-learning, curriculum, inclusion-and-send,
                               // behaviour-and-belonging, digital-and-ai, early-years, leadership
  type: "guide",               // playbook, guide, briefing, tool or standard
  audience: "staff",           // staff or pupils
  description: "One or two plain-English sentences.",
  version: "1.0",              // or ""
  status: "live"               // live, or soon (with href: null)
}
```

- `playbook` and `standard` items show in the Playbooks section; other types show in Resources and tools.
- Every item shows under its area in School improvement.
- `audience: "pupils"` items also show under the Pupil tools filter.
- When a "soon" item goes live, change `status` to `"live"` and fill in `href`.

## Live addresses

A file's live address is the site address plus its path in the repository, for example:

- https://ilp.novaeducationtrust.net/playbooks/showbie-standard.html
- https://ilp.novaeducationtrust.net/resources/inclusion-and-send/send-curriculum-adaptations.html
- https://ilp.novaeducationtrust.net/pupils/colourful-semantics.html

## Before opening a pull request

- Check every `href` in `CATALOGUE` points to a file that exists, and that the logo loads.
- Check no file is over 50MB.
- Check the landing page at laptop width (1280px) and iPad width (820px).
- Confirm `CNAME` is unchanged (`git diff main -- CNAME` shows nothing).
- After moving or renaming a file, search every HTML file for links to the old path and fix them.
