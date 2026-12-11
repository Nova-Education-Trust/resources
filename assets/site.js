/* =====================================================================
   Nova CPD and Resources: shared data and menu for the four hub pages
   (index.html, playbooks.html, school-improvement.html, pupil-tools.html).

   To add something to the site, add ONE object to CATALOGUE below.
   The menu links and external links are set in NAV and LINKS.
   ===================================================================== */

/* ---------------------------------------------------------------------
   LINKS: the external links in the top right of every hub page.
   Paste the address between the quotes. A link with an empty url is
   not shown, so nothing breaks while an address is still to come.
   --------------------------------------------------------------------- */
const LINKS = [
  { label: "Staff training videos", title: "ILP staff training YouTube channel", url: "https://www.youtube.com/@NovaILP" },
  { label: "ILP website",           title: "The Innovative Learning Partnership public website", url: "https://nova-ilp.com/" },
  { label: "Nova Strategy",         title: "Nova Strategy 2026 to 2030", url: "https://strategy.novaeducationtrust.net/" }
];

/* The three main pages, in menu order. */
const NAV = [
  { key: "playbooks",   label: "Playbooks",               href: "playbooks.html" },
  { key: "improvement", label: "School improvement",      href: "school-improvement.html" },
  { key: "pupils",      label: "Pupil resources",         href: "pupil-tools.html" }
];

/* ---------------------------------------------------------------------
   AREAS: the school improvement areas, their trust leads and colours.
   Only change this if an area or lead changes.
   --------------------------------------------------------------------- */
const AREAS = [
  { slug: "teaching-and-learning",   name: "Teaching and learning",                 lead: "Dave Edwards",                       colour: "#5ab7b2" },
  { slug: "curriculum",              name: "Curriculum and subjects",               lead: "Dave Edwards",                       colour: "#f0907b" },
  { slug: "inclusion-and-send",      name: "Inclusion and SEND",                    lead: "Rachel Mousley",                     colour: "#4d2f48" },
  { slug: "behaviour-and-belonging", name: "Behaviour, belonging and environments", lead: "Robbie McGrath with Rachel Mousley", colour: "#7c98ab" },
  { slug: "digital-and-ai",          name: "Digital and AI",                        lead: "Dave Edwards with Charlotte Pindar", colour: "#3e8f8a" },
  { slug: "early-years",             name: "Early Years",                           lead: "Kelly Ryan",                         colour: "#d0705c" },
  { slug: "leadership",              name: "Leadership and self-evaluation",        lead: "Robbie McGrath",                     colour: "#56707f" },
  { slug: "safeguarding",            name: "Safeguarding",                          lead: "Alex Dixon",                         colour: "#8a3b55" }
];

/* =====================================================================
   CATALOGUE: everything on the site, one object per item.
   ---------------------------------------------------------------------
   {
     title:       "Shown on the card",
     href:        "path/from/the/site/root.html"  (null while status is "soon"),
     area:        one of the AREAS slugs above (its main home),
     alsoIn:      ["other-area"]  optional: also list it under these areas,
     subject:     "Maths"         optional: groups Curriculum items by subject,
     type:        "playbook", "standard", "guide", "briefing" or "tool",
     audience:    "staff" or "pupils",
     description: "One or two plain-English sentences",
     version:     "1.0" or "" if not versioned,
     status:      "live" or "soon",
     links:       [{ label: "Appendices (PDF)", href: "..." }]  optional extra links
   }

   Where things appear:
   - type "playbook"        -> Playbooks page (and its area on School improvement)
   - audience "staff"       -> School improvement page, under its area and any alsoIn areas
   - audience "pupils"      -> Pupil resources page
   - Anything in safeguarding/ (stand-alone tools) is NEVER listed here.
   ===================================================================== */
const CATALOGUE = [

  /* ---------- Playbooks ---------- */
  {
    title: "Behaviour Playbook",
    href: "playbooks/behaviour-playbook.html",
    area: "behaviour-and-belonging",
    type: "playbook",
    audience: "staff",
    description: "The Nova Way: micro-behaviours, routines and systems, logical consequences, and relationships and restorative practice, with Appendices A to M and tools for staff.",
    version: "",
    status: "live"
  },
  {
    title: "Vulnerable Pupils and Belonging",
    href: "playbooks/vulnerable-pupils-and-belonging.html",
    area: "behaviour-and-belonging",
    alsoIn: ["inclusion-and-send"],
    type: "playbook",
    audience: "staff",
    description: "Principles, evidence and practice for supporting vulnerable pupils and building belonging in every Nova primary school.",
    version: "1.1",
    status: "live"
  },
  {
    title: "ILP Playbook",
    href: "playbooks/ilp-playbook.pdf",
    area: "teaching-and-learning",
    type: "playbook",
    audience: "staff",
    description: "The Innovative Learning Partnership: Direct Instruction, Independent Practice, Assessment and Feedback, on simple, safe workflow (PDF).",
    version: "",
    status: "live",
    links: [{ label: "Appendices (PDF)", href: "playbooks/ilp-playbook-appendices.pdf" }]
  },
  {
    title: "Reading Playbook",
    href: "playbooks/reading-playbook.pdf",
    area: "curriculum",
    subject: "Reading",
    type: "playbook",
    audience: "staff",
    description: "How we teach reading across Nova primary schools (PDF).",
    version: "",
    status: "live"
  },
  {
    title: "Writing Playbook",
    href: "playbooks/writing-playbook.pdf",
    area: "curriculum",
    subject: "Writing",
    type: "playbook",
    audience: "staff",
    description: "How we teach writing across Nova primary schools (PDF).",
    version: "",
    status: "live",
    links: [{ label: "Appendices (PDF)", href: "playbooks/writing-playbook-appendices.pdf" }]
  },
  {
    title: "Maths Playbook",
    href: "playbooks/maths-playbook.pdf",
    area: "curriculum",
    subject: "Maths",
    type: "playbook",
    audience: "staff",
    description: "How we teach maths across Nova primary schools (PDF).",
    version: "",
    status: "live",
    links: [{ label: "Appendices (PDF)", href: "playbooks/maths-playbook-appendices.pdf" }]
  },
  {
    title: "Vocabulary Playbook",
    href: "playbooks/vocabulary-playbook.pdf",
    area: "curriculum",
    subject: "Vocabulary",
    type: "playbook",
    audience: "staff",
    description: "How we teach vocabulary across Nova primary schools (PDF).",
    version: "",
    status: "live"
  },

  /* ---------- Teaching and learning: ILP strands ---------- */
  {
    title: "ILP: Direct Instruction",
    href: "resources/teaching-and-learning/ilp-direct-instruction.html",
    area: "teaching-and-learning",
    type: "guide",
    audience: "staff",
    description: "What Direct Instruction means in the Nova ILP, the research behind it, and how technology amplifies it.",
    version: "",
    status: "live"
  },
  {
    title: "ILP: Independent Practice",
    href: "resources/teaching-and-learning/ilp-independent-practice.html",
    area: "teaching-and-learning",
    type: "guide",
    audience: "staff",
    description: "What Independent Practice means in the Nova ILP, the research behind it, and how technology amplifies it.",
    version: "",
    status: "live"
  },
  {
    title: "ILP: Assessment",
    href: "resources/teaching-and-learning/ilp-assessment.html",
    area: "teaching-and-learning",
    type: "guide",
    audience: "staff",
    description: "What Assessment means in the Nova ILP, the research behind it, and how technology amplifies it.",
    version: "",
    status: "live"
  },
  {
    title: "ILP: Feedback",
    href: "resources/teaching-and-learning/ilp-feedback.html",
    area: "teaching-and-learning",
    type: "guide",
    audience: "staff",
    description: "What Feedback means in the Nova ILP, the research behind it, and how technology amplifies it.",
    version: "",
    status: "live"
  },
  {
    title: "ILP: Workflow, Simple and Safe",
    href: "resources/teaching-and-learning/ilp-workflow.html",
    area: "teaching-and-learning",
    alsoIn: ["digital-and-ai"],
    type: "guide",
    audience: "staff",
    description: "Three questions that keep every lesson simple, with consistent tools, safe data and how AI can help.",
    version: "",
    status: "live"
  },
  {
    title: "ILP: Accessibility and Adaptation",
    href: "resources/teaching-and-learning/ilp-accessibility-and-adaptation.html",
    area: "teaching-and-learning",
    alsoIn: ["inclusion-and-send"],
    type: "guide",
    audience: "staff",
    description: "Useful for all, essential for some: the iPad toolkit, the EEF five-a-day and areas of need.",
    version: "",
    status: "live"
  },
  {
    title: "ILP: Botheredness and Belonging",
    href: "resources/teaching-and-learning/ilp-botheredness-and-belonging.html",
    area: "teaching-and-learning",
    alsoIn: ["behaviour-and-belonging"],
    type: "guide",
    audience: "staff",
    description: "The context for learning around the ILP strands: Let's say, people, place and problem, and belonging.",
    version: "",
    status: "live"
  },

  /* ---------- Curriculum ---------- */
  {
    title: "Writing at Nova",
    href: "resources/curriculum/writing/writing-at-nova.html",
    area: "curriculum",
    subject: "Writing",
    type: "guide",
    audience: "staff",
    description: "What pupils should be able to do in writing, year by year from Nursery to Year 6, with Ready to Write, handwriting and activities.",
    version: "",
    status: "live"
  },
  {
    title: "Fluency and Relationships Between Numbers",
    href: "resources/curriculum/maths/fluency-and-relationships-between-numbers.pdf",
    area: "curriculum",
    subject: "Maths",
    type: "guide",
    audience: "staff",
    description: "Why Years 3 to 5 should be simple and number-led, and how to build fluency (PDF).",
    version: "",
    status: "live"
  },

  /* ---------- Digital and AI ---------- */
  {
    title: "The Showbie Standard",
    href: "resources/digital-and-ai/showbie-standard.html",
    area: "digital-and-ai",
    type: "standard",
    audience: "staff",
    description: "A guide to consistent classroom practice with Showbie across Nova primary schools.",
    version: "1.2",
    status: "live"
  },
  {
    title: "iPad Adaptive Features Chooser",
    href: "resources/digital-and-ai/ipad-adaptive-features-chooser.html",
    area: "digital-and-ai",
    alsoIn: ["inclusion-and-send"],
    type: "tool",
    audience: "staff",
    description: "What's getting in the way? Pick the barrier and find the iPad accessibility features that help.",
    version: "",
    status: "live"
  },
  {
    title: "Help, Not Replace: AI at Nova",
    href: "resources/digital-and-ai/help-not-replace.html",
    area: "digital-and-ai",
    type: "briefing",
    audience: "staff",
    description: "Does AI help the learning, or do the learning? What the latest research says and one question to ask every time.",
    version: "",
    status: "live"
  },

  /* ---------- Inclusion and SEND ---------- */
  {
    title: "SEND Curriculum Adaptations",
    href: "resources/inclusion-and-send/send-curriculum-adaptations.html",
    area: "inclusion-and-send",
    type: "briefing",
    audience: "staff",
    description: "A staff briefing on adapting the curriculum offer for pupils with SEND.",
    version: "",
    status: "live"
  },
  {
    title: "Core Strength for Handwriting",
    href: "resources/inclusion-and-send/core-strength-for-handwriting.html",
    area: "inclusion-and-send",
    type: "tool",
    audience: "staff",
    description: "Choose exercises, set the phase and run a core strength session to support handwriting.",
    version: "",
    status: "live",
    links: [
      { label: "Programme (PDF)", href: "resources/inclusion-and-send/core-strength-programme.pdf" },
      { label: "Exercise cards (PDF)", href: "resources/inclusion-and-send/core-strength-exercise-cards.pdf" }
    ]
  },
  {
    title: "Fine Motor Skills for Handwriting",
    href: "resources/inclusion-and-send/fine-motor-skills-for-handwriting.html",
    area: "inclusion-and-send",
    type: "tool",
    audience: "staff",
    description: "Choose activities, set the phase and run a fine motor session to support handwriting.",
    version: "",
    status: "live",
    links: [
      { label: "Programme (PDF)", href: "resources/inclusion-and-send/fine-motor-programme.pdf" },
      { label: "Activity cards (PDF)", href: "resources/inclusion-and-send/fine-motor-activity-cards.pdf" }
    ]
  },
  {
    title: "Crossing the Midline",
    href: "resources/inclusion-and-send/crossing-the-midline.html",
    area: "inclusion-and-send",
    type: "guide",
    audience: "staff",
    description: "Nine short activities to support gross motor, fine motor and handwriting skills, with videos and directions for adults.",
    version: "",
    status: "live",
    links: [{ label: "Overview (PDF)", href: "resources/inclusion-and-send/crossing-the-midline-overview.pdf" }]
  },

  /* ---------- Pupil tools ---------- */
  {
    title: "Colourful Semantics Sentence Builder",
    href: "pupils/colourful-semantics.html",
    area: "inclusion-and-send",
    type: "tool",
    audience: "pupils",
    description: "Pupils pick a word for each colour, then read their sentence aloud.",
    version: "",
    status: "live",
    links: [{ label: "Staff guide (PDF)", href: "pupils/colourful-semantics-user-guide.pdf" }]
  },
  {
    title: "SEMH Super Skills",
    href: "pupils/semh-super-skills.html",
    area: "inclusion-and-send",
    type: "tool",
    audience: "pupils",
    description: "Short videos with Pip about big feelings: spotting the signs, pressing pause and choosing what to do next.",
    version: "",
    status: "live"
  },

  /* ---------- Coming soon ---------- */
  {
    title: "Therapeutic Learning Environments",
    href: "playbooks/therapeutic-environments-playbook.pdf",
    area: "behaviour-and-belonging",
    alsoIn: ["inclusion-and-send"],
    type: "playbook",
    audience: "staff",
    description: "Designing calm, predictable classrooms, communal and breakout spaces that support regulation and emotional safety (PDF).",
    version: "",
    status: "live",
    links: [{ label: "Appendix (PDF, Nova sign-in)", href: "https://torchacademygatewaytrust.sharepoint.com/sites/NovaPrimarySchools/Shared%20Documents/HTML%20SHARING/playbooks/therapeutic-environments-playbook-appendix.pdf" }]
  },
  {
    title: "Primary Playbook 26-27",
    href: "playbooks/primary-playbook-26-27.html",
    area: "leadership",
    type: "playbook",
    audience: "staff",
    description: "How Nova primaries align on self-evaluation, QA, curriculum, assessment, behaviour and CPD, updated for the Nova Strategy 2026-2030.",
    version: "2026-27",
    status: "live"
  }
];

/* =====================================================================
   Below here: how the pages are drawn. No need to edit.
   ===================================================================== */
const TYPE_LABELS = { playbook: "Playbook", standard: "Standard", guide: "Guide", briefing: "Briefing", tool: "Tool" };

function areaBySlug(slug) {
  return AREAS.find(function (a) { return a.slug === slug; }) || { slug: slug, name: slug, lead: "", colour: "#7c98ab" };
}
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}
function isLive(item) { return item.status === "live" && !!item.href; }
function inArea(item, slug) { return item.area === slug || (item.alsoIn || []).indexOf(slug) !== -1; }
function sortLiveFirst(list) {
  return list.slice().sort(function (a, b) {
    if (isLive(a) === isLive(b)) return 0;
    return isLive(a) ? -1 : 1;
  });
}
function fullUrl(href) {
  try { return new URL(href, window.location.href).href; } catch (e) { return href; }
}

/* Menu and external links, drawn into <header id="site-header"> */
function renderHeader(currentKey) {
  const host = document.getElementById("site-header");
  if (!host) return;
  host.className = "topbar";
  const wrap = el("div", "wrap");

  const brand = el("a", "brand");
  brand.href = "index.html";
  brand.setAttribute("aria-label", "Nova CPD and Resources home");
  const img = el("img");
  img.src = "assets/logos/nova-logo.png";
  img.alt = "Nova Education Trust";
  img.onerror = function () { brand.classList.add("no-logo"); };
  brand.appendChild(img);
  const fallback = el("span", "logo-fallback", "NOVA");
  fallback.setAttribute("aria-hidden", "true");
  brand.appendChild(fallback);
  const divider = el("span", "brand-divider");
  divider.setAttribute("aria-hidden", "true");
  brand.appendChild(divider);
  brand.appendChild(el("span", null, "CPD and Resources"));
  wrap.appendChild(brand);

  const nav = el("nav", "mainnav");
  nav.setAttribute("aria-label", "Main");
  NAV.forEach(function (n) {
    const a = el("a", null, n.label);
    a.href = n.href;
    if (n.key === currentKey) a.setAttribute("aria-current", "page");
    nav.appendChild(a);
  });
  wrap.appendChild(nav);

  const live = LINKS.filter(function (l) { return l.url; });
  if (live.length) {
    const ext = el("nav", "extnav");
    ext.setAttribute("aria-label", "Other Nova sites");
    live.forEach(function (l) {
      const a = el("a", null, l.label);
      a.href = l.url;
      a.title = l.title + " (opens in a new tab)";
      a.target = "_blank";
      a.rel = "noopener";
      const arrow = el("span", "arrow", "↗");
      arrow.setAttribute("aria-hidden", "true");
      a.appendChild(arrow);
      ext.appendChild(a);
    });
    wrap.appendChild(ext);
  }
  host.appendChild(wrap);
}

/* A resource card. options.copy adds a "Copy link" button. */
function buildCard(item, options) {
  options = options || {};
  const live = isLive(item);
  const card = el("article", "card" + (live ? "" : " is-soon"));
  const area = areaBySlug(item.area);

  const meta = el("div", "meta");
  if (options.showArea !== false) {
    const areaTag = el("span", "tag tag-area", area.name);
    areaTag.style.background = area.colour;
    meta.appendChild(areaTag);
  }
  meta.appendChild(el("span", "tag", TYPE_LABELS[item.type] || item.type));
  if (!live) meta.appendChild(el("span", "tag soon", "Coming soon"));
  card.appendChild(meta);

  const h3 = el("h3");
  if (live) {
    const a = el("a", null, item.title);
    a.href = item.href;
    h3.appendChild(a);
  } else {
    h3.textContent = item.title;
  }
  card.appendChild(h3);
  if (item.description) card.appendChild(el("p", null, item.description));
  if (live && item.links && item.links.length) {
    const more = el("div", "morelinks");
    item.links.forEach(function (l) {
      const a = el("a", null, l.label);
      a.href = l.href;
      more.appendChild(a);
    });
    card.appendChild(more);
  }

  if (live && options.copy) {
    const actions = el("div", "actions");
    const open = el("a", "btn primary", "Open");
    open.href = item.href;
    actions.appendChild(open);
    const copy = el("button", "btn", "Copy link");
    copy.type = "button";
    copy.addEventListener("click", function () {
      const url = fullUrl(item.href);
      const done = function () { copy.textContent = "Link copied"; setTimeout(function () { copy.textContent = "Copy link"; }, 2000); };
      try {
        navigator.clipboard.writeText(url).then(done, function () { window.prompt("Copy this link:", url); });
      } catch (e) {
        window.prompt("Copy this link:", url);
      }
    });
    actions.appendChild(copy);
    card.appendChild(actions);
  } else if (live) {
    card.appendChild(el("span", "open", "Open" + (item.version ? " (version " + item.version + ")" : "")));
  }
  return card;
}
