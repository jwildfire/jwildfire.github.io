---
title: "Sim Study: Press Play on a clinical trial"
author: "Jeremy Wildfire"
excerpt: "Sim Study puts a clock on a simulated clinical trial. Press Play and watch sites open, data arrive, risk reviews flag sites and the analysis come out, all built from open-source blocks running in your browser."
tags: ClinicalTrials OpenSource RBQM SafetyGraphics StudyBuilder SimStudy AI
series: "Sim Study, block by block"
series_part: 1
date: "2026-11-29"  # set to the real publish date, and match the _posts/ filename, when publishing
---

<!--
DRAFT for Jeremy's edit, 29 November 2026. Written from the agreed outline
(_drafts/sim-study-intro-outline.md) and his four answers that morning: a new series; the origin
story kept short; the gsm.datasim wording left for him; this draft written by the chief agent.
It borrows from builder.hq's earlier draft of the same post.
Written for Sim Study v0.3.2 and study.builder v0.6.1.
Gaps only Jeremy can fill are marked [JEREMY: ...].
-->

I've spent a decade building open-source tools for clinical trials, and I still find it hard to show someone how the pieces fit together. A safety chart is one screen. A site risk report is another. The data behind them comes from somewhere else again. So I built a simulator that puts them all in one place, on a clock.[^ai]

> **Sim Study is a clinical trial you can play, pause and speed up.**

[![Sim Study playing the CDISC pilot study, with Orange the cat captioning each department](https://jwildfire.github.io/sim.study/docs/sim-study-demo.gif)](https://jwildfire.github.io/sim.study/)

**[▶ Try it here](https://jwildfire.github.io/sim.study/)**. Nothing to install. Press Play.

The trial is drawn as a small city. The sites sit around the edge, and the sponsor's campus is in the middle. Press Play and the study runs a day at a time:

- Sites open, and participants enroll.
- Vans carry each day's data to the hub.
- Once a month, every site gets a risk review. A site's roof turns amber or red when it stands out.
- Adverse events arrive, blinded.
- The database locks, the treatment codes are released, and the results come out by arm.

The whole study takes about half a minute at a week a second. Orange gives the tour in the clip above.[^orange]

Each building on the campus is a department with its own tab: HQ, Data hub, Data cleaning, Monitoring, Safety, Statistics and Regulatory. Click a building to open it, or a site to see how it is doing. The later posts in this series take them one at a time.

## Why?

I recently went through Dwarkesh Patel's essay on recursive self-improvement, [The avalanche that hit math is coming for AI development](https://www.dwarkesh.com/p/rsi). One of the pathways to rapid improvement he describes is simulation: AIs learning their way around huge numbers of virtual worlds, each far more difficult and realistic than any video game. His example is an AI dropped into "a thriving simulated digital economy full of millions of other AIs" and told to start a company. And I thought: I can build that for trials. [JEREMY: your telling of this, and whether it was the essay or the follow-up video, "Responding to objections to recursive self-improvement". The passage is in the essay's section on hard-to-verify domains.]

A simulated trial is useful well before any of that:

- **To explain.** It is the quickest way I know to show a new colleague, or a student, what happens on a trial and who does what.
- **To test.** A study that grows month by month is the right thing to build tools against. Most of us build against one frozen example study instead. More on that in the next post.
- **To find the gaps.** Wiring the blocks together shows exactly which ones are missing.

It also answers the question I keep asking in this blog: what can we do with these tools right now? The first version of Sim Study went up on 26 November. Two days and four releases later it had seven departments, ten studies and a cat giving the tour. I did not type the code; I said what I wanted and my agents built it.

## How it works: an open source pipeline

This is the part I care about. Sim Study is a simulation, not a mock-up. Every count on screen is a row of a simulated study, and every chart and metric comes from an open-source package doing its actual job. Here is the pipeline, in the order a study runs, from protocol to report: what is wired in today, and what a real study needs that Sim Study does not have yet.

<div class="roadmap">
<div class="rm-stage"><div class="rm-num">1</div><h4>Protocol</h4><p class="rm-job">Say what the study is</p><div class="rm-grp"><a class="rm-blk rm-ok" href="https://www.cdisc.org/usdm"><span class="rm-mk">✓</span>CDISC USDM<span class="rm-tip">The protocol&#x27;s schedule of visits, as data.</span></a><a class="rm-blk rm-ok" href="https://jwildfire.github.io/study.builder/"><span class="rm-mk">✓</span>study.builder<span class="rm-tip">Reads the schedule and plans the study on it.</span></a></div><div class="rm-grp rm-gap"><span class="rm-blk rm-no" tabindex="0"><span class="rm-mk">✗</span>ICH M11<span class="rm-tip">The rest of the protocol. Only the schedule is read today.</span></span></div></div>
<div class="rm-stage"><div class="rm-num">2</div><h4>Data simulation</h4><p class="rm-job">Make every row a study collects</p><div class="rm-grp"><a class="rm-blk rm-ok" href="https://github.com/Gilead-Public/gsm.datasim"><span class="rm-mk">✓</span>gsm.datasim<span class="rm-tip">Simulates every raw row, month by month.</span></a><a class="rm-blk rm-ok" href="https://jwildfire.github.io/study.builder/"><span class="rm-mk">✓</span>study.builder<span class="rm-tip">Builds the study in layers, from raw data to analysis results.</span></a><a class="rm-blk rm-ok" href="https://github.com/Gilead-Public/workr"><span class="rm-mk">✓</span>workr<span class="rm-tip">Runs each workflow that turns one layer into the next.</span></a><a class="rm-blk rm-ok" href="https://docs.r-wasm.org/webr/latest/"><span class="rm-mk">✓</span>webR<span class="rm-tip">Runs all that R in your browser.</span></a></div><div class="rm-grp rm-gap"><span class="rm-blk rm-no" tabindex="0"><span class="rm-mk">✗</span>queries<span class="rm-tip">Queries and data-entry records. gsm.datasim can make them; no ready-made study has them yet.</span></span></div></div>
<div class="rm-stage"><div class="rm-num">3</div><h4>Study operations</h4><p class="rm-job">Watch the sites, review safety</p><div class="rm-grp"><a class="rm-blk rm-ok" href="https://github.com/Gilead-Public/gsm.core"><span class="rm-mk">✓</span>gsm<span class="rm-tip">Works out the site risk metrics and flags.</span></a><a class="rm-blk rm-ok" href="https://github.com/Gilead-Public/gsm.viz"><span class="rm-mk">✓</span>gsm.viz<span class="rm-tip">Draws the site risk charts.</span></a><a class="rm-blk rm-ok" href="https://jwildfire.github.io/safety.viz/"><span class="rm-mk">✓</span>safety.viz<span class="rm-tip">Draws the safety charts. Open one from the Safety tab.</span></a></div><div class="rm-grp rm-gap"><a class="rm-blk rm-no" href="https://jwildfire.github.io/study.viz/"><span class="rm-mk">✗</span>study.viz<span class="rm-tip">One home for every chart on one study, in place of the pop-up charts.</span></a><span class="rm-blk rm-no" tabindex="0"><span class="rm-mk">✗</span>data cleaning<span class="rm-tip">An empty building for now.</span></span></div></div>
<div class="rm-stage"><div class="rm-num">4</div><h4>Reporting</h4><p class="rm-job">Lock, analyze, write it up</p><div class="rm-grp"><a class="rm-blk rm-ok" href="https://jwildfire.github.io/study.builder/"><span class="rm-mk">✓</span>study.builder<span class="rm-tip">Its workflows make light ADaM tables, an adverse event summary and an efficacy analysis by arm.</span></a></div><div class="rm-grp rm-gap"><span class="rm-blk rm-no" tabindex="0"><span class="rm-mk">✗</span>SDTM<span class="rm-tip">The tabulation datasets and define.xml a submission needs.</span></span><a class="rm-blk rm-no" href="https://pharmaverse.org"><span class="rm-mk">✗</span>pharmaverse<span class="rm-tip">Submission-grade ADaM, and tables, listings and figures.</span></a><a class="rm-blk rm-no" href="https://github.com/jwildfire/open.csr"><span class="rm-mk">✗</span>open.csr<span class="rm-tip">The clinical study report at the end.</span></a></div></div>
</div>

<p class="rm-key">Filled is wired in today. Dashed is not yet. Hover or tap a name for what it does.</p>

[JEREMY: your wording on the modified copy of gsm.datasim goes here, as a sentence under the cards.]

Sim Study itself is the small part: a clock, a city and seven tabs. It places each row of the study on its own date and lets the blocks do the rest. There are ten studies to pick from, five of them built on the schedules of example protocols. Press **Study** at the top to switch.

The dashed ones are not hidden. The Regulatory tab is my favorite, because it is honest: it lists what a real submission needs and shows the same gaps. Each one is a block that already exists somewhere in open source and is not plugged in yet.

Two more things to be straight about:

- **Every row is synthetic.** A red roof says nothing about any real site.
- **Nothing here is qualified.** It is a prototype for showing how the pieces connect.

## Coming up

This is the first post in a short series. Each of the next ones takes one block that exists today and shows what it does on its own:

1. **Sim Study** (this post).
2. **The data**: why it is so hard to get decent fake clinical trial data, and how `{gsm.datasim}` and study.builder make a whole study in your browser.
3. **Monitoring**: `{gsm}` running a risk review on every site, every month, with no server.
4. **Safety**: safety.viz on a study that is still enrolling.

If you maintain an open-source clinical trial tool and want it in the city, tell me. The code is at [github.com/jwildfire/sim.study](https://github.com/jwildfire/sim.study).

[^ai]: **AI collaboration note** — Jeremy asked for an outline of this post, answered four questions about it (a new series, a short origin story, his own wording for one credit), and asked for a draft. He then reshaped it over a morning: the pipeline cards, the order of the sections, the reason for building it. Claude Code (using Fable 5.2) wrote the outline and this draft, borrowing from an earlier draft by another Claude Code session that built much of Sim Study on Jeremy's direction. Jeremy has not yet edited it. [Update this note before publishing to say what Jeremy changed.]

[^orange]: The stickers of Orange the cat are from my [R/Pharma 2026 keynote](https://jwildfire.github.io/keynote/). [JEREMY: keep, cut or reword.]
