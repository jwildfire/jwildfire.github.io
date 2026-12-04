---
title: "November 2026 Newsletter"
author: "Jeremy Wildfire"
excerpt: "What I wrote, what shipped in my projects and in OpenRBQM, and what I added to my reading list in November."
tags: Newsletter ClinicalTrials OpenSource RBQM AI
date: "2026-12-08"
---


## Intro

I'm going to experiment with a monthly newsletter about AI and open source in clinical trials. This is the first one! I felt like working on the [keynote](/keynote/) provided a really fun way to learn a lot about working with AI and want to keep that up! For the newsletter, I'll write this intro about whatever's on my mind, work with [OrangeBot](/about/#orangebot) to provide updates on active projects and share recommended reading (and maybe a book or movie rec as well). 

This month has 2 big project updates and a bunch of recommendations. Let me know if you like the format! Feedback very welcome. Happy December!

## Project Updates

[TODO fill numbers]
XX Releases across YY pacakges in one month?! W. T. Actual. F. Updates on AI side projects and OpenRBQM below. 

### Side Projects: Clinical Trials + AI Experiments

Most of the month's "just for fun" AI-heavy work was done over Thanksgiving Break building toward the functional prototype for Sim Study. I'm excited about this one, and have lots more ideas. Hoping to dig in more over a nice 3-week (!!!) extended Christmas break. Agents wrote all the code here, I just reviewed outputs and steered.  In all, 27 releases across 8 projects.

[TODO: Add the full size gif for "featured release" - one per quarter]
**[Sim Study](https://jwildfire.github.io/sim.study/)** Sim Study is a simulated clinical trial you can play, pause and speed up, drawn as a small city with the sites around the edge. Read more about it here! [TODO Article link] 

I'd stayed up late listening to podcasts about Recursive Self Improvement [todo: link the dwarkesh podcast] the night before thanksgiving, and started the project with this half-formed idea of a prompt to Obot on Thanksgiving day at 6:16 am: 

> I want to make a full clinical trial development gsimulation environment. Daily raw data cuts for data cleaning. Weekly operational snapshots with safety and RBQM evaluation. Analysis and csr at the end. All run with realistic simulated data. Goal is a fully compliant trial with all of the outcomes needed for a submission. Once we can do a trial, we can expand to portfolio and company simulations. Maybe use the pixel office simulation framework for some of this. Maybe call it sim study and give the game component a sim city look and feel. Basically it puts a play pause button on the study builder and viz frameworks (with speed options). Enough here that you can build out a prototype that I can react to now?

22 minutes later, the prototype was done: 

> Love it. Wire in the frameworks. Set up sim.study on my GitHub and work it into my builder blog post. 

Then I proceeded to iterate for the next 3 days,  burning through something like 3 billion tokens with with Fable 5, before posting about it Monday morning. Doing this a year ago would've been ... well, it would've been impossible. I find it disorienting that this is how programming works now. But it's also prettty cool sometimes. 

[TODO - add repo (github icon) + demo + release notes links (1 per release) to all packages]

[todo: thumbnails for this and all other packages]
**[study.builder](https://jwildfire.github.io/study.builder/)** simulates a clinical trial in the browser with gsm.datasim and R (webR). It started as a tab in safety.viz's demo and had its first release on 24 November; ten releases later, at v0.7.0. It's still a ways from a v1.0 release, but I have landed on 3 standard views: study list, study builder and study overview. Planning for a full write up on this one soon. 

[Releases](https://github.com/jwildfire/study.builder/releases)

**[safety.viz](https://jwildfire.github.io/safety.viz/)** is the JavaScript library of safety charts built for the keynote. Four releases, v1.11.3 to v1.14.0 cleaned up some plumbing. Biggest change was to separate out the full study demo framework into it's own repo `study.viz`. 

[Releases](https://github.com/jwildfire/safety.viz/releases)

**[study.viz](https://jwildfire.github.io/study.viz/)** is the new home for reviewing one study in one place: safety.viz's charts, bio.viz's biomarker charts, and an RBQM tab that runs gsm's site metrics in the browser. Its first release, v0.1.0, came on 28 November, and it can open study.builder's simulated studies. Files you load are read in the browser and never uploaded.

[Releases](https://github.com/jwildfire/study.viz/releases)

**[bio.viz](https://jwildfire.github.io/bio.viz/)** draws charts for biomarker data. v0.4.1 changes only the license: bio.viz is now under the Apache License 2.0, like gsm.safety, gsm.bio and open.csr.

[Releases](https://github.com/jwildfire/bio.viz/releases)

**[gsm.safety](https://jwildfire.github.io/gsm.safety/)** brings safety visualizations into Good Statistical Monitoring workflows. v1.2.0 catches up with safety.viz v1.12.0 and rebuilds the safety census as twelve metrics, each shown with its own denominator. The death count now reads both the death records and discontinuations due to death.

[Releases](https://github.com/jwildfire/gsm.safety/releases)

## Releases: OpenRBQM

My team at work is in the midst of a massive sprint to finish up our 2026 OpenRBQM [Footnote: Since this is the first newsletter, here's a brief RBQM blurb: [OpenRBQM](https://openrbqm.github.io/) is a PHUSE pre-competitive collaboration on open-source software for risk-based quality management in clinical trials, built around the gsm family of R packages.] roadmap. We had 2 major releases across multiple pacakges with another even bigger release planned in December. Planning more posts and a website refresh for the project soon - hopefully early next year. The whole team working on this is just incredible, by the way. Will be sharing some of thier posts here as well in the future.  Total of 10 releases across 5 packages. 

- **[gsm.kri](https://github.com/Gilead-Public/gsm.kri/releases)** v1.8.0 and v1.9.0 add two new reports. IP Monitoring covers IP non-starters and premature treatment discontinuation, with new interactive report and country metrics for each. Repeat Measurements counts runs of identical vital-sign measurements by site and country. The Premature Deaths report gains a Fatal AE Listing.
- **[gsm.datasim](https://github.com/Gilead-Public/gsm.datasim/releases)** v2.1.0 and v2.2.0: simulated vital signs and IP non-starter and discontinuation scenarios, and longitudinal snapshots that now build on the one before instead of starting over. As of v2.2.0 it builds and publishes the shared synthetic test data the other gsm packages use. This one is a key foundational piece of the sim.study work above. 
- **[gsm.core](https://github.com/Gilead-Public/gsm.core/releases)** v1.3.2 and v1.4.0: the test data now downloads on first use from gsm.datasim's published builds instead of shipping inside the package, and a new experimental `Input_Rate_Dist()` breaks a metric down by category as part of the analytics pipeline, we've got some nice new stuff planned using this functionality ...  
- **[gsm.mapping](https://github.com/Gilead-Public/gsm.mapping/releases)** v1.2.0 and v1.3.0: the mappings behind the new metrics, including a vital signs domain and the fatal adverse event fields.
- **[gsm.reporting](https://github.com/Gilead-Public/gsm.reporting/releases)** v1.1.8 and v1.1.9: a new distributions table for those category breakdowns, and no longer depends on gsm.kri. 


## Recommendations

## Articles

I read about AI all the time and have cobbled together a reading list for articles I like in Apple Reminders saved via (1) a little Chrome plugin I vibed up or (2) a text to Claude. The chrome plugin also lets me post articles to my website, but haven't done that much yet. The 3 places I visit directly most days are, Hacker News and Simon Willison's blog (on laptop) and Substack (on phone). 

For this month, I'll mostly just redirect you to this article: **[AI Reading List: New Ways of Working](https://jwildfire.github.io/2026/11/13/ai-reading-list-ways-of-working.html)** (13 November). It's a round-up of what I'd saved over the last few months on how people work with AI agents, in three parts: code review at volume, agentic engineering practices (skills, CLIs, MCP, memory, loops), and agents as co-workers. 

A few articles I flagged after that post: 
- **[The Organizational AI Gap](https://www.oneusefulthing.org/p/the-organizational-ai-gap)** - Ethan Mollick, One Useful Thing. Argues that AI is still mostly a one-person tool, and sketches the ways organizations might use it together instead.
- https://www.natesilver.net/p/ai-is-moving-way-too-fast - I've been a Nate Silver follower forever and liked his take on AI. "Uncanny" is a great word to describe it. [Footnote: I was actually an intern at baseball perspectus when he was there back in college! Never met him though. ] [TODO: clean up]

<!-- More candidates in questions.md (links not confirmed, or not sure they're from November). -->

## Recommendations

I've got 4 offical recommendations from across the media spectrum this month. 

- A Book - I just finished listening to **Exit Party by Emily St. John Mandel** and really liked it right up until the ending, which was a slight let down! Great book from a one of my favorite authors overall.
- A Movie - I finally watched **You Can See Everything** and it was as good as advertised and definitely changed the way I think about the Theranos situation. Ask me about it if you want to hear me ramble on even more than I usually do about AI. 
- A Show - **Slow Horses** the most recent season was an 9 out of 10 on the "this is just totally ridicuous" scale, which is just the perfect place for grumpy Gary Oldman and friends to operate. So good. 
- A Game - I really want to play the new Zelda but haven't had time, so for now, I'll recommend this mindless puzzle called **Get Color** from apple arcade that scratches my ADHD for 5 minute bursts in just the right way.

---

That's November. If you're building anything in this space, or want to try Sim Study with your team, I'd love to hear about it.

<!-- TODO (Jeremy): AI collaboration note, required by AGENTS.md. A starting point, adjust to the real workflow:
*AI collaboration note: Jeremy set the five-part structure and wrote the intro and the recommendation. Claude (Opus) drafted the Posts, Releases and Reading sections from public release notes and the blog, which Jeremy edited before publication.*
-->
