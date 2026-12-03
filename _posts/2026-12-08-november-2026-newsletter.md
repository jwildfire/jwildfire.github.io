---
title: "November 2026 Newsletter"
author: "Jeremy Wildfire"
excerpt: "What I wrote, what shipped in my projects and in OpenRBQM, and what I added to my reading list in November."
tags: Newsletter ClinicalTrials OpenSource RBQM AI
date: "2026-12-08"
---

<!--
DRAFT for Jeremy. Two parts are yours: the intro and the recommendation, both marked TODO.
Everything else is a factual round-up; sources for every line are in sources.md and open
questions are in questions.md. Nothing here has been published or pushed.
-->

<!-- TODO (Jeremy): intro, 2-4 short paragraphs.

Three angles you could take, drawn from the month:
1. A week of Thanksgiving prompting turned into Sim Study: a clinical trial you can press Play on, with study.builder and study.viz spun out alongside it.
2. The pieces started connecting: gsm.datasim simulates, study.builder builds, study.viz and safety.viz draw, the gsm packages flag sites, and Sim Study puts it all on a clock.
3. Code review and working with agents (the 13 November post), seen from the other side: 27 releases in my own projects this month, most of them in one week.
-->

## Intro

I'm going to experiment with a monthly newsletter about AI and open source in clinical trials. This is the first one! I felt like working on the keynote (TODO Link) provided a really fun way to learn a lot about working with AI and want to keep that up! For the newsletter, I'll write this intro about whatever's on my mind, work with OrangeBot (TODO: I want to add an about page to jwildfire.github.io introducing myself and OrangeBot) to recap my posts and releases from the last month and finally,  I'll share some recommended readling and maybe a book or movie rec as well. 

Before heading to the recap, here are quick hit updates: 
- My team at work is making tons of updates to the {gsm} family of pacakges and OpenRBQM. Lots of release blurbs below (TODO links to releases), but it really deserves a full post - will work on that!
- As a follow up to the keynote, we're actively discussing re-launching the safetyGraphics working group! More on that soon.
- I released of sim.study (link) and made a lot over Thanksgiving weekend, and have a lot more ideas about improvements. 


## Posts

**[Sim Study: Press Play on a clinical trial](https://jwildfire.github.io/2026/11/29/sim-study-press-play-on-a-clinical-trial.html)** (29 November)

Sim Study is a simulated clinical trial you can play, pause and speed up, drawn as a small city with the sites around the edge. Press Play and sites open, participants enroll, every site gets a monthly risk review, and the database locks and the results come out by arm. The post explains why I think simulated trials matter, both for testing tools now and as a place for people and AI to practice later, and walks through the open-source pipeline behind it. Every row is synthetic. It's the first post in a short series.

**[AI Reading List: New Ways of Working](https://jwildfire.github.io/2026/11/13/ai-reading-list-ways-of-working.html)** (13 November)

A round-up of what I'd saved over the last few months on how people work with AI agents, in three parts: code review at volume, agentic engineering practices (skills, CLIs, MCP, memory, loops), and agents as co-workers. The short version: machines now do most of the reading, and the scarce thing is human attention.

**Quick hits.** Three shorter links went up on the site:

- [Scaling Git at OpenAI](https://jwildfire.github.io/links/2026/11/03/scaling-git-at-openai/) (3 November)
- [What is happening with code reviews?](https://jwildfire.github.io/links/2026/11/08/what-is-happening-with-code-reviews/) (8 November)
- [SAS and Posit partner for governed AI in life sciences](https://jwildfire.github.io/links/2026/11/16/sas-and-posit-partner-for-governed-ai-in-life-sciences/) (16 November)

## Releases: Here

Most of the month's work was in the last week, building toward Sim Study. In all, 27 releases across 8 of my projects:

| Project | November releases | Count |
|---|---|---|
| study.builder | v0.1.0 to v0.7.0 | 10 |
| Sim Study | v0.1.0 to v0.4.1 | 9 |
| safety.viz | v1.11.3, v1.12.0, v1.13.0, v1.14.0 | 4 |
| study.viz | v0.1.0 | 1 |
| bio.viz | v0.4.1 | 1 |
| GameOn | v0.7 | 1 |
| gsm.safety | v1.2.0 | 1 |

Everything below that shows study data uses synthetic data, and these are prototypes.

**[study.builder](https://jwildfire.github.io/study.builder/)** simulates a clinical trial in the browser with gsm.datasim and R (webR). It started as a tab in safety.viz's demo and had its first release on 24 November; ten releases later, at v0.7.0:

- A study can follow a protocol's schedule of activities, read from a CDISC USDM study definition. Ready-made studies built on five of CDISC's example protocols come with their data saved, so they open at once.
- A study is built in layers, from raw data to light ADaM tables, and v0.7.0 adds optional SDTM (by sdtm.oak) and ADaM (by admiral) layers from pharmaverse, compared against pharmaverse's own example data on a [public check page](https://jwildfire.github.io/study.builder/pharmaverse.html).

[Releases](https://github.com/jwildfire/study.builder/releases)

**[Sim Study](https://jwildfire.github.io/sim.study/)** puts a clock on a study.builder study (see the post above). Nine releases from v0.1.0 on 26 November to v0.4.1 on 30 November:

- Ten studies to pick from, and a city of departments (HQ, Data hub, Monitoring, Safety, Statistics and others) whose counts move with the clock.
- v0.4.0 adds the first guided scenario, "First look at a liver signal": the clock stops after a monthly review and you answer a few questions about the Hepatic Safety Explorer. Its wording is still a draft.

[Releases](https://github.com/jwildfire/sim.study/releases)

**[safety.viz](https://jwildfire.github.io/safety.viz/)** is the JavaScript library of safety charts. Four releases, v1.11.3 to v1.14.0:

- Charts that show change over time can now be read by visit or by study day (v1.12.0).
- The demo app moved out to study.viz, so safety.viz now holds the charts alone (v1.14.0). Old demo links forward to the new address. safety.viz is now under the Apache License 2.0.

[Releases](https://github.com/jwildfire/safety.viz/releases)

**[study.viz](https://jwildfire.github.io/study.viz/)** is the new home for reviewing one study in one place: safety.viz's charts, bio.viz's biomarker charts, and an RBQM tab that runs gsm's site metrics in the browser. Its first release, v0.1.0, came on 28 November, and it can open study.builder's simulated studies. Files you load are read in the browser and never uploaded.

[Releases](https://github.com/jwildfire/study.viz/releases)

**[bio.viz](https://jwildfire.github.io/bio.viz/)** draws charts for biomarker data. v0.4.1 changes only the license: bio.viz is now under the Apache License 2.0, like gsm.safety, gsm.bio and open.csr.

[Releases](https://github.com/jwildfire/bio.viz/releases)

**[gsm.safety](https://jwildfire.github.io/gsm.safety/)** brings safety visualizations into Good Statistical Monitoring workflows. v1.2.0 catches up with safety.viz v1.12.0 and rebuilds the safety census as twelve metrics, each shown with its own denominator. The death count now reads both the death records and discontinuations due to death.

[Releases](https://github.com/jwildfire/gsm.safety/releases)

**[GameOn](https://jwildfire.github.io/gameon/)** is a set of little games made with AI and designed by kids. v0.7 makes five of them comfortable on a phone, with bigger buttons and keyboard controls, and keeps everyone's saves.

[Releases](https://github.com/jwildfire/gameon/releases)

## Releases: OpenRBQM

[OpenRBQM](https://openrbqm.github.io/) is a PHUSE pre-competitive collaboration on open-source software for risk-based quality management in clinical trials, built around the gsm family of R packages. The core packages had two release rounds in November, on 2 November and 24-25 November: 10 releases across 5 packages.

- **[gsm.kri](https://github.com/Gilead-Public/gsm.kri/releases)** v1.8.0 and v1.9.0: two new reports. IP Monitoring covers IP non-starters and premature treatment discontinuation, with new site and country metrics for each. Repeat Measurements counts runs of identical vital-sign measurements by site and country. The Premature Deaths report gains a Fatal AE Listing.
- **[gsm.datasim](https://github.com/Gilead-Public/gsm.datasim/releases)** v2.1.0 and v2.2.0: simulated vital signs and IP non-starter and discontinuation scenarios, and longitudinal snapshots that now build on the one before instead of starting over. As of v2.2.0 it builds and publishes the shared synthetic test data the other gsm packages use.
- **[gsm.core](https://github.com/Gilead-Public/gsm.core/releases)** v1.3.2 and v1.4.0: the test data now downloads on first use from gsm.datasim's published builds instead of shipping inside the package, and a new experimental `Input_Rate_Dist()` breaks a metric down by category.
- **[gsm.mapping](https://github.com/Gilead-Public/gsm.mapping/releases)** v1.2.0 and v1.3.0: the mappings behind the new metrics, including a vital signs domain and the fatal adverse event fields.
- **[gsm.reporting](https://github.com/Gilead-Public/gsm.reporting/releases)** v1.1.8 and v1.1.9: a new distributions table for those category breakdowns, and no longer depends on gsm.kri.

## Reading

My [November reading list post](https://jwildfire.github.io/2026/11/13/ai-reading-list-ways-of-working.html) covered most of what I'd saved through mid-month. Since then I've added:

- **[AI is dramatically accelerating AI research right now](https://www.planned-obsolescence.org/p/ai-is-dramatically-accelerating-ai)** - Ajeya Cotra, Planned Obsolescence. Reads METR's report on AI use inside Anthropic as a sign that AI is already speeding up AI research by a large factor, and works through what that would mean for timelines.
- **[The Organizational AI Gap](https://www.oneusefulthing.org/p/the-organizational-ai-gap)** - Ethan Mollick, One Useful Thing. Argues that AI is still mostly a one-person tool, and sketches the ways organizations might use it together instead.

<!-- More candidates in questions.md (links not confirmed, or not sure they're from November). -->

## Recommendations

I've got 4 offical recommendations from across the media spectrum this month! Go forth and consume! 

- A Book - I just finished listening to **Exit Party by Emily St. John Mandel** and really liked it right up until the ending, which was a slight let down! Great book from a one of my favorite authors overall.
- A Movie - I finally watched **You Can See Everything** and it was as good as advertised and definitely changed the way I think about the Theranos situation. Ask me about it if you want to hear me ramble on even more than I usually do about AI. 
- A Show - **Slow Horses** the most recent season was an 9 out of 10 on the "this is just totally ridicuous" scale, which is just the perfect place for grumpy Gary Oldman and friends to operate. So good. 
- A Game - I really want to play the new Zelda but haven't had time, so for now, I'll recommend this mindless puzzle called **Get Color** from apple arcade that scratches my ADHD for 5 minute bursts in just the right way

---

That's November. If you're building anything in this space, or want to try Sim Study with your team, I'd love to hear about it.

<!-- TODO (Jeremy): AI collaboration note, required by AGENTS.md. A starting point, adjust to the real workflow:
*AI collaboration note: Jeremy set the five-part structure and wrote the intro and the recommendation. Claude (Opus) drafted the Posts, Releases and Reading sections from public release notes and the blog, which Jeremy edited before publication.*
-->
