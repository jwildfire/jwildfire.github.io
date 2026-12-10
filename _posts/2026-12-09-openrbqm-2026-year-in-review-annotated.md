---
title: "OpenRBQM: 2026 Year in Review, annotated"
author: "Jeremy Wildfire"
excerpt: "Our end-of-year readout for the OpenRBQM working group, slide by slide: 28 new metrics, 10 new reports, 61 open-source releases, eight talks, and a big year for community collaboration with the IMPALA Consortium."
tags: OpenRBQM RBQM OpenSource PHUSE IMPALA
date: "2026-12-09"
description: "Our end-of-year readout for the OpenRBQM working group, slide by slide: 28 new metrics, 10 new reports, 61 open-source releases, eight talks, and a big year for community collaboration with the IMPALA Consortium."
image: /assets/img/openrbqm-2026-year-in-review/share.png
---

We had our Year in Review meeting for the [PHUSE OpenRBQM working group](https://advance.hub.phuse.global/wiki/spaces/WEL/pages/26811224/OpenRBQM+Pre-Competitive+Collaboration+on+Open-Source+Software+for+RBQM) this morning, and we've done so much this year that I'd kind of forgotten about a lot of it! This post is an annotated version of [the deck](https://openrbqm.github.io/slides/year-in-review/2026/) I presented. Let's get into it![^slides]

[![OpenRBQM: 2026 Year in Review. Releases, pull requests, new metrics, new reports. December 2026, data through December 3, 2026.](/assets/img/openrbqm-2026-year-in-review/slide-01.jpg)](https://openrbqm.github.io/slides/year-in-review/2026/#1)

It's been a huge year for OpenRBQM, with tons of improvements released in the open source {gsm} packages, a bunch of well-received talks and our first robust external collaboration. Everything here is public (only the pull request counts include internal repos), and the numbers come straight from GitHub, through December 3.[^q4]

[![What's new for central monitoring: 28 metrics (9 released, 4 in Q4, 15 community), 10 reports (4 released, 4 in Q4, 2 community), 8 presentations (2 best in stream, 2 community) and 61 open-source releases (56 gsm, 5 community, 1,340 PRs).](/assets/img/openrbqm-2026-year-in-review/slide-02.jpg)](https://openrbqm.github.io/slides/year-in-review/2026/#2)

The headline numbers, for people who use these tools for central monitoring:

- **28 new metrics.** Nine released in [gsm.kri](https://gilead-public.github.io/gsm.kri/), four more coming in Q4, and 15 from the community.
- **10 new reports.** Four released, four coming in Q4, and two from the community.
- **8 presentations.** Two of them won best in stream at PHUSE US Connect.
- **61 open-source releases** and 1,340 merged pull requests (across public and internal repos).

The pink everywhere in this deck is the work from the community. The development team at Gilead is still leading development of the core {gsm} pipeline, but this year the RBQM team from the [IMPALA Consortium](https://github.com/IMPALA-Consortium) has also made all of their tools available as part of the {gsm} ecosystem! More than half of this year's new metrics came from outside the Gilead team, which is exactly what we hoped for when we made all of this open source! Very excited to build upon this collaboration and do even more with IMPALA in 2027. 

[![28 new metrics: 9 released in gsm.kri, 4 coming in Q4, 15 from the community. A table of each metric with its ID, levels and release.](/assets/img/openrbqm-2026-year-in-review/slide-03.jpg)](https://openrbqm.github.io/slides/year-in-review/2026/#3)

Here are the metrics. Each name links to its workflow, the YAML file that defines it. The released ones in gsm.kri:

- **[Premature Death Rate (90 days)](https://github.com/Gilead-Public/gsm.kri/blob/main/inst/workflow/2_metrics/kri0015.yaml)**, at site, country and [subject](https://github.com/Gilead-Public/gsm.kri/blob/main/inst/workflow/2_metrics/pat0015.yaml) level.
- **[IP Non-Starter Rate](https://github.com/Gilead-Public/gsm.kri/blob/main/inst/workflow/2_metrics/kri0019.yaml)**: participants who never started investigational product.
- **[Premature Treatment Discontinuation Rate](https://github.com/Gilead-Public/gsm.kri/blob/main/inst/workflow/2_metrics/kri0007-2.yaml)**, version 2.
- **Six Repeat Measure KRIs** for vital signs ([weight](https://github.com/Gilead-Public/gsm.kri/blob/main/inst/workflow/2_metrics/kri0020a.yaml), [heart rate](https://github.com/Gilead-Public/gsm.kri/blob/main/inst/workflow/2_metrics/kri0020b.yaml), [systolic](https://github.com/Gilead-Public/gsm.kri/blob/main/inst/workflow/2_metrics/kri0020c.yaml) and [diastolic](https://github.com/Gilead-Public/gsm.kri/blob/main/inst/workflow/2_metrics/kri0020d.yaml) blood pressure, [respiratory rate](https://github.com/Gilead-Public/gsm.kri/blob/main/inst/workflow/2_metrics/kri0020e.yaml) and [temperature](https://github.com/Gilead-Public/gsm.kri/blob/main/inst/workflow/2_metrics/kri0020f.yaml)). These flag sites that enter the same value over and over, which is a data-integrity signal.

Coming in Q4, each an open pull request: [Site Burden](https://github.com/Gilead-Public/gsm.kri/pull/386) (active trials per PI), [Enrollment Share](https://github.com/Gilead-Public/gsm.kri/pull/387) flagged by rank within a study, and [high- and low-grade AE proportions](https://github.com/Gilead-Public/gsm.kri/pull/302) for severity grading.

And from the community: [ten study-level KRIs](https://github.com/IMPALA-Consortium/gsm.studykri/tree/main/inst/workflow/2_metrics) with bootstrapped limits in [gsm.studykri](https://impala-consortium.github.io/gsm.studykri/), [four anomaly-detection analyses](https://github.com/IMPALA-Consortium/gsm.ctas/tree/main/inst/workflow/2_metrics) in [gsm.ctas](https://impala-consortium.github.io/gsm.ctas/), and a [cumulative AE rate funnel score](https://github.com/IMPALA-Consortium/gsm.timez/blob/main/inst/workflow/2_metrics/kri_TimeZFunnel.yaml) in [gsm.timez](https://impala-consortium.github.io/gsm.timez/).

[![10 new reports: 4 released in gsm.kri, 4 coming in Q4, 2 from the community. Report names link to live examples.](/assets/img/openrbqm-2026-year-in-review/slide-04.jpg)](https://openrbqm.github.io/slides/year-in-review/2026/#4)

Metrics are only useful if someone can act on them, so most new metrics come with a report. Four shipped in gsm.kri this year: [Eligibility (CTQ)](https://gilead-public.github.io/gsm.kri/examples/Example_Eligibility.html), [Premature Deaths](https://gilead-public.github.io/gsm.kri/examples/Example_PrematureDeaths.html), [IP Monitoring](https://gilead-public.github.io/gsm.kri/examples/Example_IPMonitoring.html) and [Repeat Measurements](https://gilead-public.github.io/gsm.kri/examples/Example_RepeatMeasurements.html). Each has a live example on simulated data; I'll walk through them below.

Four more are in review for Q4: an action-weighted Site Risk Score, the gsm.dash CTQ Oversight Dashboard, updates to the Eligibility report, and an AE Grading report. The community added two: the [Site CTAS Report](https://impala-consortium.github.io/gsm.ctas/examples/Example_SiteCTASReport.html) and the TimeZ Funnel Report.

[![Built with the IMPALA Consortium: gsm.studykri v0.3.1, gsm.ctas v0.1.0, gsm.timez (in development) and gsm.simaerep v0.3.1, beside an animated tour of the Site CTAS example report.](/assets/img/openrbqm-2026-year-in-review/slide-05.jpg)](https://openrbqm.github.io/slides/year-in-review/2026/#5)

<figure class="kn-anim">
  <img src="https://openrbqm.github.io/slides/year-in-review/2026/img/ctas.gif" alt="Animated tour, with short notes from OrangeBot, through the gsm.ctas Site CTAS example report: anomaly scores for vital signs and labs, by site." loading="lazy">
  <figcaption>The <a href="https://impala-consortium.github.io/gsm.ctas/examples/Example_SiteCTASReport.html">Site CTAS example report</a> from gsm.ctas.</figcaption>
</figure>

This is the slide I'm most excited about! The [IMPALA Consortium](https://github.com/IMPALA-Consortium) builds open-source extensions on the same gsm workflow framework we use, so their metrics drop into the same pipelines and reports as ours:

- **[gsm.studykri](https://impala-consortium.github.io/gsm.studykri/)** sets study-level KRI limits by bootstrapping. Ten new metrics this year.
- **[gsm.ctas](https://impala-consortium.github.io/gsm.ctas/)** is new this year. It runs the ctas anomaly-detection engine inside gsm: four analyses and a site report.
- **[gsm.timez](https://impala-consortium.github.io/gsm.timez/)** is still in development. It scores cumulative AE trajectories across months with funnel plots.
- **[gsm.simaerep](https://impala-consortium.github.io/gsm.simaerep/)** brings simaerep's under-reporting detection for AEs, SAEs and protocol deviations.

This is what pre-competitive collaboration is supposed to look like: different companies building on one shared framework, in public.

[![Presentations: three talks at PHUSE US Connect in Austin (two best in stream), two IMPALA Consortium talks at PHUSE EU Connect in Glasgow, two talks at R/Pharma (the keynote and qcthat), and a talk at the PHUSE Single Day Event in Foster City.](/assets/img/openrbqm-2026-year-in-review/slide-06.jpg)](https://openrbqm.github.io/slides/year-in-review/2026/#6)

We also got out and talked about this work a lot:

- **PHUSE US Connect, Austin, March.**
  - {gsm} Operations: Implementing an Open Central Monitoring Framework, with Spencer Childress and Jenn Krohn. Best in stream.
  - [{workr}: a very simple R data pipeline](https://github.com/Gilead-Public/workr/blob/dev/slides/index.qmd), with Zelos Zhu ([paper](https://phuse.s3.eu-central-1.amazonaws.com/Archive/2026/Connect/US/Austin/PAP_OS17.pdf), [article](https://gilead-public.github.io/workr/articles/Overview.html)). Also best in stream.
  - [Audit-Ready R Package Qualification with {qcthat}](https://gilead-public.github.io/qcthat/slides/introduction.html), from Natalia Andriychuk and Jon Harmon.
- **PHUSE Single Day Event, Foster City, 6 August.** Zelos Zhu on Reshaping, Not Replacing: Declarative Workflows with {workr} at the Human-Agent Boundary.
- **PHUSE EU Connect, Glasgow, November.**
  - Bjoern Koneswarakantha (Roche) and Allan Hummer (Boehringer Ingelheim) presented [Cross-Industry Evaluation of Open-Source R Packages for Clinical Trial Quality Management](https://phuse.s3.eu-central-1.amazonaws.com/Archive/2026/Connect/EU/Glasgow/PRE_OS09.pdf) for the IMPALA Consortium ([paper](https://phuse.s3.eu-central-1.amazonaws.com/Archive/2026/Connect/EU/Glasgow/PAP_OS09.pdf)).
  - Donato Rolo (Roche) presented Longitudinal Funnel Plots for Determining KRI Thresholds: the [{gsm.timez}](https://impala-consortium.github.io/gsm.timez/) R package, also for the IMPALA Consortium.
- **R/Pharma.**
  - My [keynote](https://jwildfire.github.io/keynote/) on building open-source clinical trial tools with agentic AI.
  - Natalia Andriychuk and Jon Harmon on Audit-Ready R Package Qualification with [{qcthat}](https://gilead-public.github.io/qcthat/).

[![Releases and pull requests: 61 open-source releases, 5 from the community, and 1,340 PRs merged, 4.7 times as many a month in October and November as in Q1. Bar charts of releases by package and merged pull requests per month.](/assets/img/openrbqm-2026-year-in-review/slide-07.jpg)](https://openrbqm.github.io/slides/year-in-review/2026/#7)

Behind the scenes, the pace picked up a lot. We shipped 56 open-source releases across the gsm packages, with gsm.kri leading at ten, plus five from the community: 61 in all. Our releases ship with their qualification evidence, built by [qcthat](https://gilead-public.github.io/qcthat/).

Merged pull requests went from about 50 a month in Q1 to about 250 a month in October and November, 4.7 times as many. These counts cover all 23 core gsm repositories, public and internal.

The purple "opened by bots" bars are pull requests a bot opened rather than a person, and they're most of the jump since September. Most come from bots that save routine data snapshots and planning updates in an internal project-tracking repo. The rest are routine maintenance, like dependency and workflow updates, which a person still merges.

Pull requests opened by people more than doubled too. A lot of that is coding agents, which we adopted across the team in Q2; I talked about how we use them in [my keynote](https://jwildfire.github.io/2026/10/21/rpharma-2026-keynote-annotated.html). People still own the process and every deliverable. The agents just let us get a lot more done.

[![Examples: the four new gsm.kri reports, live, built from simulated data.](/assets/img/openrbqm-2026-year-in-review/slide-08.jpg)](https://openrbqm.github.io/slides/year-in-review/2026/#8)

Now the fun part: the four new gsm.kri reports, live. All of them run on simulated data, so you can click around as much as you like. [OrangeBot](/about/#orangebot) adds a few notes along the way.

[![Animated tour, with short notes from OrangeBot, through the Eligibility (CTQ) example report.](https://openrbqm.github.io/slides/year-in-review/2026/img/eligibility.gif)](https://openrbqm.github.io/slides/year-in-review/2026/#9)

The [Eligibility (CTQ) Report](https://gilead-public.github.io/gsm.kri/examples/Example_Eligibility.html), new in gsm.kri v1.4.0, answers three questions: who may be ineligible, at which sites, and why.

[![Animated tour, with short notes from OrangeBot, through the Premature Deaths example report.](https://openrbqm.github.io/slides/year-in-review/2026/img/premature-deaths.gif)](https://openrbqm.github.io/slides/year-in-review/2026/#10)

The [Premature Deaths Report](https://gilead-public.github.io/gsm.kri/examples/Example_PrematureDeaths.html), from v1.6.0, looks at deaths within 90 days of enrollment, by site and country. It's built on the new Premature Death Rate metric.

[![Animated tour, with short notes from OrangeBot, through the IP Monitoring example report.](https://openrbqm.github.io/slides/year-in-review/2026/img/ip-monitoring.gif)](https://openrbqm.github.io/slides/year-in-review/2026/#11)

The [IP Monitoring Report](https://gilead-public.github.io/gsm.kri/examples/Example_IPMonitoring.html), from v1.8.0, covers investigational product: participants who never started it, and participants who stopped early. It pairs the new IP Non-Starter metric with version 2 of Premature Treatment Discontinuation.

[![Animated tour, with short notes from OrangeBot, through the Repeat Measurements example report.](https://openrbqm.github.io/slides/year-in-review/2026/img/repeat-measurements.gif)](https://openrbqm.github.io/slides/year-in-review/2026/#12)

The [Repeat Measurements Report](https://gilead-public.github.io/gsm.kri/examples/Example_RepeatMeasurements.html), from v1.9.0, finds identical vital-sign values entered again and again. Real measurements vary from visit to visit, so a site that records the same blood pressure every time is worth a closer look.

[![Upcoming Q4 releases: open pull requests, with live previews.](/assets/img/openrbqm-2026-year-in-review/slide-13.jpg)](https://openrbqm.github.io/slides/year-in-review/2026/#13)

We're not done yet. A few big things are in review for our Q4 release, and you can already try these two out: each pull request publishes a live preview.

[![Animated tour, with short notes from OrangeBot, through the action-weighted Site Risk Score preview.](https://openrbqm.github.io/slides/year-in-review/2026/img/site-risk-score-pr.gif)](https://openrbqm.github.io/slides/year-in-review/2026/#14)

The [action-weighted Site Risk Score](https://gilead-public.github.io/gsm.kri/pr/281/dev/examples/Example_SiteReport.html) ([pull request](https://github.com/Gilead-Public/gsm.kri/pull/281)) adjusts each site's risk score for its open and recent actions, and shows the original and adjusted scores side by side, with recent actions highlighted. If a team is already acting on a risk, the score should say so.

[![Animated tour, with short notes from OrangeBot, through the gsm.dash CTQ Oversight Dashboard preview: the portfolio is grouped by therapeutic area, then one study opens into its own view.](https://openrbqm.github.io/slides/year-in-review/2026/img/gsm-dash.gif)](https://openrbqm.github.io/slides/year-in-review/2026/#15)

And the [gsm.dash CTQ Oversight Dashboard](https://gilead-public.github.io/gsm.dash/preview/portfolio.html) ([pull request](https://github.com/Gilead-Public/gsm.dash/pull/57)): one portfolio table across studies and 20 metrics. You can group the studies, here by therapeutic area, then drill down to any study for a card on each CTQ metric.

That's the year. Thanks to everyone on the team, and to our collaborators in the IMPALA Consortium and the PHUSE working group. If you want to get involved, everything is on [openrbqm.github.io](https://openrbqm.github.io/).[^ai]

[^slides]: The slides live on the OpenRBQM site: [OpenRBQM: 2026 Year in Review](https://openrbqm.github.io/slides/year-in-review/2026/) (arrow keys to move; each image in this post links to its slide). Same format as [my keynote post](https://jwildfire.github.io/2026/10/21/rpharma-2026-keynote-annotated.html), which I borrowed from Simon Willison's [annotated talks](https://simonwillison.net/tags/annotated-talks/).

[^q4]: I've noted some planned Q4 releases here as well. I'll try to remember to update this post after those go out!

[^ai]: **AI collaboration note**: OrangeBot (Claude Code, using Opus 5.5) and I turned our end-of-year PowerPoint into the web deck together. It pulled the numbers from GitHub, tracked down the community packages and talks, and recorded the demo GIFs with its notes. It then drafted this post from the slides. I edited it over a few rounds, leaving bracketed notes for OrangeBot to fill in: links, footnotes and one more talk.
