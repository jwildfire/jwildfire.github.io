---
title: "OUTLINE: Sim Study, a clinical trial you can play"
author: "Jeremy Wildfire"
published: false
---

<!--
An outline, not a post. Drafted 29 November 2026 by Claude Code (Fable 5.2) from Jeremy's ask:
"let's work on the first blog post. Open a branch on the blog and draft an outline."
Written for Sim Study v0.3.2. Jeremy has not edited it.
A full first draft of the same post exists, unpushed, on the local branch draft/study-builder
(_drafts/sim-study-a-clinical-trial-you-can-play.md). This outline is the skeleton to agree
before that draft is reworked.
-->

# Outline: Sim Study, a clinical trial you can play

- **Series:** post 1 of a short series, one open-source block per later post.
- **Length:** about 700 words, one GIF, two tables.
- **Voice:** the developer diary. Informal, concrete, honest about what is missing.
- **One thing the reader should leave with:** the toy is built from real blocks, and the gaps it shows are the roadmap.

## Decisions for Jeremy before drafting

1. **Title.** "Sim Study: a clinical trial you can play", or a diary-numbered title?
2. **Series or diary.** A new series ("Sim Study, block by block"), or more entries in the R/Pharma developer diary?
3. **The origin story.** Section 6 below: keep it, and which version (the keynote, the working group, a weekend idea)?
4. **gsm.datasim wording.** Sim Study runs your modified copy. How should the post say so?
5. **Orange.** One footnote crediting the keynote stickers, or nothing?
6. **Timing.** Publish post 1 alone, or wait until post 2 is ready?

## 1. The hook (2 or 3 sentences, then the GIF)

- A decade of open-source clinical trial tools, and it is still hard to show someone how the pieces fit together.
- A safety chart is one screen, a site risk report is another, the data comes from somewhere else.
- So: a toy that puts them all in one place, on a clock.
- Pull quote: "Sim Study is a clinical trial you can play, pause and speed up."
- The 44-second GIF from the README, linked to the live page. "Nothing to install. Press Play."

## 2. What you are looking at (short list)

- A small city: sites around the edge, the sponsor's campus in the middle.
- Press Play and the study runs a day at a time:
  - sites open, participants enrol
  - each day's data travels to the hub
  - once a month every site gets a risk review; a roof turns amber or red
  - adverse events arrive, blinded
  - the database locks, the codes are released, results come out by arm
- The whole study in about half a minute at a week a second.

## 3. Seven departments (table)

- One row each: HQ, Data hub, Data cleaning, Monitoring, Safety, Statistics, Regulatory.
- One plain sentence per row on what the tab shows.
- Say up front that Data cleaning is an empty building for now.

## 4. Every block is real (the heart of the post; table)

- The claim: a toy, but not a mock-up. Every count is a row of a simulated study; every chart and metric comes from an open-source package doing its real job.
- Table of blocks and their job here:
  - gsm.datasim: simulates every raw row, month by month
  - study.builder: builds the study in layers and hands it to the page
  - workr: runs each workflow from one layer to the next
  - gsm (core, mapping, kri, reporting): the site risk metrics and flags
  - gsm.viz: the site risk charts
  - safety.viz: the safety charts
  - webR: R in the browser
  - CDISC USDM: the protocol's schedule, as data
- Sim Study itself is the small part: a clock, a city and seven tabs.
- Ten studies to pick from. To check at publish time: how many are marked Data ready.
- Credit line: who owns each block (Gilead, CDISC, the R and webR projects).

## 5. What is missing, on purpose

- The Regulatory tab lists what a submission needs and marks the gaps with a cross:
  - no SDTM
  - no tables, listings and figures
  - no study report
  - ADaM in a light form only
- Data cleaning: the simulator can make queries; no ready-made study has them yet.
- The crosses are the roadmap: each is a block that exists somewhere in open source and is not plugged in.
  - Name them (pharmaverse, open.csr, study.viz as the one host for charts) or keep it general?
- Two plain statements: every row is synthetic; nothing here is qualified.

## 6. Why build a toy, and how (the diary part)

- Three reasons: to explain, to test tools against a study that grows, to find the gaps.
- Optional diary beat, two or three sentences: where the idea came from and how fast it went.
  - Candidate facts: first version on 26 November, v0.3.2 two days later, built with Claude Code.
  - Keeps the diary's recurring question in view: what can we do with these tools right now?

## 7. Coming up

- The series list, one line each:
  1. Sim Study (this post)
  2. The data: gsm.datasim and study.builder
  3. Monitoring: gsm
  4. Safety: safety.viz and study.viz
- Two more candidates not yet promised: protocols, and the road to submission.
- Invitation: if you maintain an open-source clinical trial tool and want it in the city, say so. Link to the repository.

## Footnotes

- AI collaboration note (the blog's rule): who outlined, who drafted, what Jeremy changed. Written last, from what really happened.
- Orange, if kept.

## To check before publishing

- Sim Study and study.builder versions, and the count of studies.
- Whether safety.viz v1.14.0 is out, so the Safety links point at the right places.
- Every link opens; the GIF loads from the sim.study site.
- The front matter: tags, series name and part, the real date, and the file moved to `_posts/`.
