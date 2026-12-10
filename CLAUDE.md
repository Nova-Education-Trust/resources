# Nova CPD and Resources: rules for this repository

This repository is Nova-Education-Trust/resources. It is published with GitHub Pages at https://ilp.novaeducationtrust.net and hosts CPD resources and pupil tools for Nova Education Trust's primary schools.

## Never do these

- **Never delete, move or edit `CNAME`.** Removing it takes the site off ilp.novaeducationtrust.net.
- **The site is public.** Never add pupil data, IDSRs, outcomes, QA or TSIM notes, or anything marked confidential.
- **Never link to anyone's personal OneDrive** (any `-my.sharepoint.com` address) from a new page. Use the Nova SharePoint site or this repository.
- **Never commit straight to `main`.** Every change goes on a branch and through a pull request for review.

## Folder structure

```
index.html            landing page (renders everything from CATALOGUE)
CNAME                 do not touch
README.md             short note for staff
CLAUDE.md             this file
assets/               shared images and styles (nova-logo.png, nova.css)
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
```

Which folder:

- A full playbook or standard goes in `playbooks/`.
- A staff guide, briefing or staff tool goes in `resources/<area>/`.
- Anything pupils open themselves goes in `pupils/`.

Keep a `.gitkeep` in any area folder that is empty.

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

- Check every `href` in `CATALOGUE` points to a file that exists.
- Check the landing page at laptop width (1280px) and iPad width (820px).
- Confirm `CNAME` is unchanged (`git diff main -- CNAME` shows nothing).
- After moving or renaming a file, search every HTML file for links to the old path and fix them.
