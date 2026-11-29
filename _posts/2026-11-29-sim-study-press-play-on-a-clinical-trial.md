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

There has been amazing progress in open source tools for clinical trials in the last decade, but I still find it hard to show someone how the pieces fit together. A safety chart is one screen. A site risk report is another. The data behind them comes from somewhere else again. So Claude and I are building an end-to-end trial simulator that puts everything in one app.[^ai]

> **Sim Study is a clinical trial you can play, pause and speed up.**

[![Sim Study playing the CDISC pilot study, with Orange the cat captioning each department](https://jwildfire.github.io/sim.study/docs/sim-study-demo.gif)](https://jwildfire.github.io/sim.study/)

**[▶ Try it here](https://jwildfire.github.io/sim.study/)**. Nothing to install. Press Play.

Inspired by one of my favorite games, the original [SimCity](https://en.wikipedia.org/wiki/SimCity_(1989_video_game)), the trial is drawn as a small city. The sites sit around the edge, and the sponsor's campus is in the middle. Press Play and the study runs a day at a time. Sites open, and participants enroll. Once a month, every site gets a risk review. A site's roof turns amber or red when it stands out. The database locks, the treatment codes are released, and the results come out by arm. The whole study takes about half a minute at a week a second. Orange gives the tour in the clip above.[^orange]

## Why?

Over the last month, I've been reading a lot about Reinforcement Learning (RL) and Recursive Self Improvement (RSI) and, like always, asking myself ["What can we do with these tools right now?"](https://jwildfire.github.io/keynote/) This [post](https://www.dwarkesh.com/p/rsi) and the [associated video](https://youtu.be/1NHPDzpfR6Y) from Dwarkesh[^dwarkesh] anticipate increasingly sophisticated simulations for many different domains. His example is an AI dropped into "a thriving simulated digital economy full of millions of other AIs" and told to start a company. So I started wondering if I could build a clinical trial simulator with Obot.[^models] Three days of prompts between Thanksgiving dinner prep and cleanup later,[^dinner] I'm pretty convinced we can.

I imagine Sim Study being a modern open-source platform where agents and humans work together to run clinical trials. The tools needed to simulate a trial end-to-end mostly exist today (see [How it works](#how-it-works-an-open-source-pipeline) below for details), but current best practices involve massive amounts of siloed data, tools and information that make end-to-end simulation difficult or impossible. If and when agents become capable of autonomous data science tasks for clinical trials, Sim Study (or other tools like it) can provide an RL framework where humans can work with AI to improve how trials are run. Since the building blocks are open source, they quickly become available for real trials as well.[^validation]

Putting the AI use cases aside, a simulated trial is useful now for a few very concrete reasons.

- **Compliance.** You can't build in the open on real patient data, so most of us share one frozen example study. Here every row is synthetic, so the whole trial can be shared, demoed and tested against in public. The next post is about how that data gets made.
- **Testing.** A study that grows month by month is the right thing to build tools against. Most of us build against one frozen example study instead. More on that in the next post.
- **Demos.** It is the quickest way I know to show a new colleague, or a student, what happens on a trial and who does what.
- **Planning.** Wiring the blocks together shows exactly which ones are missing and what we should build next.

## How it works: an open source pipeline

Sim Study is a simulation, not a mock-up. Every count on screen is a row of a simulated study, and every chart and metric comes from an open-source package doing its actual job. Here is the pipeline, in the order a study runs, from protocol to report: what is wired in today, and what a real study needs that Sim Study does not have yet.

<div class="roadmap">
<div class="rm-stage"><div class="rm-num">1</div><h4>Protocol</h4><p class="rm-job">Say what the study is</p><div class="rm-grp"><a class="rm-blk rm-ok" href="https://www.cdisc.org/ddf"><span class="rm-mk">✓</span>CDISC USDM<span class="rm-tip">The protocol&#x27;s schedule of visits, as data.</span></a><a class="rm-blk rm-ok" href="https://jwildfire.github.io/study.builder/"><span class="rm-mk">✓</span>study.builder<span class="rm-tip">Reads the schedule and plans the study on it.</span></a></div><div class="rm-grp rm-gap"><span class="rm-blk rm-no" tabindex="0"><span class="rm-mk">✗</span>ICH M11<span class="rm-tip">The rest of the protocol. Only the schedule is read today.</span></span></div></div>
<div class="rm-stage"><div class="rm-num">2</div><h4>Data simulation</h4><p class="rm-job">Make every row a study collects</p><div class="rm-grp"><a class="rm-blk rm-ok" href="https://github.com/Gilead-Public/gsm.datasim"><span class="rm-mk">✓</span>gsm.datasim<span class="rm-tip">Simulates every raw row, month by month.</span></a><a class="rm-blk rm-ok" href="https://jwildfire.github.io/study.builder/"><span class="rm-mk">✓</span>study.builder<span class="rm-tip">Builds the study in layers, from raw data to analysis results.</span></a><a class="rm-blk rm-ok" href="https://github.com/Gilead-Public/workr"><span class="rm-mk">✓</span>workr<span class="rm-tip">Runs each workflow that turns one layer into the next.</span></a><a class="rm-blk rm-ok" href="https://docs.r-wasm.org/webr/latest/"><span class="rm-mk">✓</span>webR<span class="rm-tip">Runs all that R in your browser.</span></a></div><div class="rm-grp rm-gap"><span class="rm-blk rm-no" tabindex="0"><span class="rm-mk">✗</span>queries<span class="rm-tip">Queries and data-entry records. gsm.datasim can make them; no ready-made study has them yet.</span></span></div></div>
<div class="rm-stage"><div class="rm-num">3</div><h4>Study operations</h4><p class="rm-job">Watch the sites, review safety</p><div class="rm-grp"><a class="rm-blk rm-ok" href="https://github.com/Gilead-Public/gsm.core"><span class="rm-mk">✓</span>gsm<span class="rm-tip">Works out the site risk metrics and flags.</span></a><a class="rm-blk rm-ok" href="https://github.com/Gilead-Public/gsm.viz"><span class="rm-mk">✓</span>gsm.viz<span class="rm-tip">Draws the site risk charts.</span></a><a class="rm-blk rm-ok" href="https://jwildfire.github.io/safety.viz/"><span class="rm-mk">✓</span>safety.viz<span class="rm-tip">Draws the safety charts. Open one from the Safety tab.</span></a></div><div class="rm-grp rm-gap"><a class="rm-blk rm-no" href="https://jwildfire.github.io/study.viz/"><span class="rm-mk">✗</span>study.viz<span class="rm-tip">One home for every chart on one study, in place of the pop-up charts.</span></a><span class="rm-blk rm-no" tabindex="0"><span class="rm-mk">✗</span>data cleaning<span class="rm-tip">An empty building for now.</span></span></div></div>
<div class="rm-stage"><div class="rm-num">4</div><h4>Reporting</h4><p class="rm-job">Lock, analyze, write it up</p><div class="rm-grp"><a class="rm-blk rm-ok" href="https://jwildfire.github.io/study.builder/"><span class="rm-mk">✓</span>study.builder<span class="rm-tip">Its workflows make light ADaM tables, an adverse event summary and an efficacy analysis by arm.</span></a></div><div class="rm-grp rm-gap"><span class="rm-blk rm-no" tabindex="0"><span class="rm-mk">✗</span>SDTM<span class="rm-tip">The tabulation datasets and define.xml a submission needs.</span></span><a class="rm-blk rm-no" href="https://pharmaverse.org"><span class="rm-mk">✗</span>pharmaverse<span class="rm-tip">Submission-grade ADaM, and tables, listings and figures.</span></a><a class="rm-blk rm-no" href="https://github.com/jwildfire/open.csr"><span class="rm-mk">✗</span>open.csr<span class="rm-tip">The clinical study report at the end.</span></a></div></div>
</div>

<p class="rm-key">Filled is wired in today. Dashed is not yet. Hover or tap a name for what it does.</p>

Sim Study itself is the small part: a clock, a city and seven tabs. It places each row of the study on its own date and lets the blocks do the rest. There are ten studies to pick from, five of them built on the schedules of example protocols. Press **Study** at the top to switch.

## Coming up

This is the first post in a short series, and *might* serve as the start of a larger project. So far, Sim Study is a pretty simple framework that pulls together tools from the keynote and public work my teams have done over the years. For the next post, I'll write about the data simulation framework built using [`gsm.datasim`](https://github.com/Gilead-Public/gsm.datasim) and [`workr`](https://github.com/Gilead-Public/workr). I'm excited to extend the framework to use other tools. I'll likely start with adding ADaM and SDTM pipelines from [{pharmaverse}](https://pharmaverse.org) and then who knows! I've got a bunch of ideas and would love to hear yours if you get a chance to [play with the tool](https://jwildfire.github.io/sim.study/).

[^ai]: **AI collaboration note** — Jeremy asked for an outline of this post, answered four questions about it (a new series, a short origin story, his own wording for one credit), and asked for a draft. He then reshaped it over a morning: the pipeline cards, the order of the sections, the reason for building it. Claude Code (using Fable 5.2) wrote the outline and this draft, borrowing from an earlier draft by another Claude Code session that built much of Sim Study on Jeremy's direction. Jeremy then edited the draft directly: the opening, the Why section and the list of uses are his wording, and Claude filled in the links, footnotes and one bullet he marked as to-do. Jeremy then rewrote the Why and Coming up sections again, and Claude filled in the links and the token count he asked for. He then added a paragraph to the Why section, and a second Claude Code session (also Fable 5.2) turned the two footnotes and the link he marked there into real ones, fixed one broken link and a few typos, and checked the post's links and numbers against the live app.

[^orange]: The stickers of Orange the cat are from my [R/Pharma 2026 keynote](https://jwildfire.github.io/keynote/).

[^dinner]: I didn't talk to Claude once during dinner, I promise.

[^validation]: After appropriate testing and validation.

[^dwarkesh]: The whole thing is worth a read or watch. Dwarkesh is highly bullish on RSI leading to extremely powerful AI models soon. I don't know what will happen, but I will say that the concept of a "software only singularity" doesn't feel like science fiction anymore.

[^models]: I also continue to be blown away by Opus 5.5, and wanted a good experiment to run with Fable 5.2. I built Sim Study in 2 days, and Fable 5.2 is indeed very impressive, but not cheap. It wrote all the code for Sim Study with fairly minimal oversight. I just prompted, steered and reviewed outputs. It did use *a bunch* of tokens: about 3 billion from Tuesday to Sunday across all my agents, Sim Study and everything else they were doing. Nearly all of that is cached context being re-read on every step; about 10 million tokens were newly written. So I used 2 of the free Fable 5.2 resets that I had to get everything done.
