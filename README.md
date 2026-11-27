# Upgrade to Stretch — Growth Plan FY27

Interactive visual depiction of the IndiGo **Upgrade to Stretch (U2S)** growth plan: the
diagnosis, the 84-initiative backlog, the cohort and nudge architecture, and the evidence
behind each action item.

> ## ⚠️ Confidential
> This repository contains **IndiGo Proprietary and Confidential** material: internal
> conversion and channel-mix figures, a demand and catering study, product screenshots
> captured from the live app and website, and a register of 22 unresolved product defects.
> It is published here at the explicit instruction of the repository owner. Treat every
> figure and screenshot in this repository as internal material.

---

## What this is

A single-page application that renders the whole plan from one embedded dataset.

| Section | What it does |
| --- | --- |
| Thesis | The three claims the plan rests on, each with its evidence |
| The Leak | Interactive model of app vs web conversion — drag the slider or pick a scenario |
| Who Buys | PNR, loyalty, corporate and channel mix; demand by flight time |
| Defects | 22-row journey audit, filterable by surface, each row with an **Explain** panel |
| The Plan | 4 pillars, 11 buckets, Now / Next / Later |
| Backlog | All 84 initiatives, filterable by pillar, horizon and free text, each with an **Explain** panel |
| Cohorts | 11 cohorts with hook, channel and send day |
| Nudges | The D-x calendar, keyed to departure |
| Benchmarks | How Singapore Airlines, Air India, Emirates and legacy Vistara run paid upgrades |
| Metrics | North star, five drivers, guardrails, risk register |
| 90 Days | Three four-week blocks |

### Explain panels

Every defect and every initiative opens an evidence panel showing the screen it refers to:

- **Live product** — 8 screenshots captured from the IndiGo app and website, November 2026.
- **Proposed · mockup** — 24 archetypes drawn as inline SVG in the IndiGo interface
  system. Labelled as mockups so they are never mistaken for shipped UI.

---

## Running it

Any static file server; there is no build step.

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Editing

Edit and delete controls are **read-only in this build**. Persistence runs on the Claude
artifact runtime, which is not present on a static host, so this deployment renders as a
read-only mirror rather than offering buttons that cannot save. The editable version lives
as a Claude artifact; changes made there are republished and reach everyone on that link.

## Layout

```
index.html     the page, with the full dataset embedded as JSON
base.css       design system — dark executive, IndiGo indigo and Stretch gold
mockups.js     24 SVG mockup archetypes in the IndiGo UI language
app.js         rendering, filtering, evidence panels, edit and delete
img/           8 product screenshots
```

Data sources: internal U2S performance review (Nov 2026), the Stretch demand and catering
forecasting study (FY26 full-year ticket data), a live product audit, and published upgrade
mechanics from the benchmark carriers.
