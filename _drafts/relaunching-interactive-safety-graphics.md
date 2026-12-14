---
title: "Relaunching Interactive Safety Graphics"
author: "Jeremy Wildfire"
excerpt: "After a few quiet years, the Interactive Safety Graphics working group is back in early 2027, with a new website, rebuilt tools, and a big question: how should AI help with safety monitoring in clinical trials?"
tags: ClinicalTrials OpenSource SafetyGraphics AI
date: "2026-12-17"  # set to the actual publish date when publishing
---

<!--
DRAFT 2, 14 December 2026. Not published: in _drafts/ on a branch.
Built from draft 1 (commit 36d1627) plus Jeremy's dictation and answers on a call, 14 Dec ~10:05-10:48 AM:
site link; keynote safety.viz demo video as lead visual (he said "GIF"; the keynote's demo is an MP4);
mostly "I" voice; METR/Stack Overflow out, keynote slide 50 linked; intake not named (January meeting);
interest form at top and end; quality section cut; What's changing cut to three bullets.
REMOVE EVERY [JEREMY ...] MARK AND THIS COMMENT BEFORE PUBLISHING.
-->

[JEREMY 1: publish day Thursday 17 December 2026.]

We're excited to announce that the Interactive Safety Graphics (ISG) working group is relaunching in early 2027, after a few quiet years. There's a brand new [working group website](https://safetygraphics.github.io/), and one big new focus: figuring out how AI can help with safety monitoring in clinical trials. **Want to be part of it? [Fill in the interest form](https://docs.google.com/forms/d/e/1FAIpQLScofrxZbzrkt1PrBVoPwTe0maraxJFFh21Yh8S4vZhuYFWfGw/viewform).**

*This post appears on both the [working group's site](https://safetygraphics.github.io/) and [my blog](https://jwildfire.github.io/).*

<!-- LEAD VISUAL: the safety.viz demo from the R/Pharma keynote post -->
<video src="https://jwildfire.github.io/keynote/assets/safety-viz-demo.mp4" controls muted playsinline width="100%"></video>
*The safety.viz demo in 50 seconds. [Try it yourself](https://jwildfire.github.io/study.viz/).*


## Background

The ISG working group started around 2018, as a workstream of the ASA Biopharmaceutical Section's Safety Scientific Working Group with DIA. Together, members from industry, academia and the FDA built [safetyGraphics](https://github.com/SafetyGraphics/safetyGraphics): free, open-source interactive charts for reviewing safety data in clinical trials. The project has been on hiatus since early 2021. Here's what's changing, and what isn't.

## What's not changing

The heart of the group is still the collaboration between clinical and technical groups who are passionate about modernizing clinical trials.

- Clinicians and safety scientists say what a chart needs to show, and sign off on whether it shows it correctly. Jim Buchanan leads the clinical side.
- Statisticians and developers build it. Jeremy Wildfire leads the technical side.
- Membership stays open, the code stays open source (Apache 2.0), and members speak for themselves, not for their employers.

## What's changing

- **A new focus on AI in safety monitoring.** Over the past year I rebuilt the core charts from the ground up using AI: [safety.viz](https://jwildfire.github.io/safety.viz/), the [study.viz](https://jwildfire.github.io/study.viz/) app and [gsm.safety](https://jwildfire.github.io/gsm.safety/). The full story is in the [recap of my 2026 R/Pharma keynote](https://jwildfire.github.io/2026/10/21/rpharma-2026-keynote-annotated.html). Jim and I talked several times ahead of the keynote, and we've been meeting regularly since to plan the relaunch.
- **AI writes the code, people make the decisions.** [Best practices are changing fast](https://jwildfire.github.io/keynote/keynote.html#50), and having one maintainer review every pull request doesn't scale when AI makes changes easy to send. Agents will write most of the code, and people will focus on review and decisions, all in the open.
- **AI helps run the group.** Agents will write up meeting minutes and triage questions and comments from users, bringing them to the group's leadership to decide what to build.

We'll talk through the details, including how intake works, at the relaunch meeting in January.


## How can I get involved?

Try the [study.viz app](https://jwildfire.github.io/study.viz/) or the [safety.viz chart gallery](https://jwildfire.github.io/safety.viz/), then fill in the short [interest form](https://docs.google.com/forms/d/e/1FAIpQLScofrxZbzrkt1PrBVoPwTe0maraxJFFh21Yh8S4vZhuYFWfGw/viewform) and tell us how you'd like to contribute, whether that's clinical review, development, or just feedback. We'll follow up with details of the first meeting, in late January.



*AI collaboration note: Jeremy outlined and dictated this announcement. Claude wrote the drafts, and Jeremy edited and reviewed the final text.* [JEREMY 6: yours to correct.]
