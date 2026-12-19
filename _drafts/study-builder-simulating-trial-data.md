---
title: "Why is it so hard to get decent fake clinical trial data?"
author: "Jeremy Wildfire"
excerpt: "Everyone building open-source clinical trial tools pulls from the same handful of example studies. Here's how {gsm.datasim} simulates raw trial data instead, one snapshot at a time, and what it takes to make that data realistic."
tags: ClinicalTrials OpenSource RBQM SimStudy AI
series: "Sim Study, block by block"
series_part: 2
date: "2026-11-25"  # set to the actual publish date (and match the _posts/ filename) when publishing
---

<!--
DRAFT. Nothing here is published: it is in _drafts/ on a branch.
REMOVE THIS COMMENT AND EVERY [JEREMY: ...] AND [TODO ...] MARK BEFORE PUBLISHING: comments show in a page's source.

History
- 24-25 November 2026: first draft by Claude from Jeremy's note: "Post is about how much of a pain it is to
  simulate decent study data for development of oss clinical trial tools. everyone just pulls from a handful of
  examples (the phuse example from eli lilly) my teams have built at least 4 packages to solve the problem
  (safetydata, clindata and now gsm.datasim)." Updated 25 and 28 November and 7 December for study.builder
  v0.3.1, v0.6.1 and v0.8.1; Rho's data library added and a copy edit on 7 December, at Jeremy's word.
- 7 December, 11:36 PM: Jeremy rewrote the opening and the first half, narrowed the post to raw data generation,
  outlined the rest as bullet points and TODOs, and asked for the rest to be moved out for later posts.
- 7-8 December, overnight: Claude filled in the TODOs it could, wrote the {gsm.datasim} and vital signs sections
  from Jeremy's bullet points after reading the package's code and history, added the diagram, and moved the
  study.builder, protocol, snapshot viewer, {workr}, limits and embedding sections out of this file.
- 8 December, 6:57 AM: Jeremy restructured it: tightened the pilot and package sections, added "20 tables and
  counting" and "From random to realistic" with the three measures, the comparison and the list of improvements.
- 8 December, morning: Claude filled that round's TODOs: the release years, the pharmaverse footnote, two
  paragraphs on the domain registry, the vital signs example cut to one paragraph, the comparison as a table,
  the diagram's colors, and typos.

- 8 December, about 7:05 AM: Jeremy answered four questions. "datasim" is the nickname in running text; the vital
  signs credit stays as written; four rewordings accepted (Lilly "provided the data", the consent footnote,
  "the shared example data", the table's reasons) and their marks removed.
- 8 December, 7:20 to 7:29 AM: Jeremy's two commits ("more tweaks", "add demo placeholders"), then a Claude Opus 5.5
  worker at his word ("handoff to an opus 5.5 for the last tweaks"): the repeat measurements gif (recorded from the
  public gsm.kri example page), the study.builder embed for the explorer placeholder, the link for the report,
  his footnote stub made a footnote, typos, link check. Not built with Jekyll.

- 8 December, 7:45 AM: Jeremy answered: keep the study.builder embed plus the line on Jon's explorer; fix Jon's link
  after pull request 221 merges; Claude to draft the agents footnote; not pushed yet, he has changes.
- 8 December, about 7:50 AM: b165764 pushed at his word. Then, at his word, the gif re-recorded as a drilldown
  (participant listing, measure listing, data table) with orange captions, and the study.builder embed replaced by
  a script-free table explorer. study.builder's webR demo is parked for a later post about study.builder.
- 8 December, 7:59 AM: 0a1428e pushed at his word (about 7:53). Then, at his word ("I meant orange the cat. use his hexes
  for the demo"), the gif re-recorded in the style of Sim Study's README gif: cursor, click rings, an outline, and
  caption bubbles beside Orange's hex stickers (from keynote/assets/hex). The explorer's accent color now matches.
Also yours, the date above, and the AI note at the end.
- 15 December, evening: Jeremy settled the last five marked points by dialog: {clindata} described only as its README
  does; credits as he wrote them; "Our strategy so far" kept; the line on the Test Data Explorer dropped (its preview
  link died when the pull request merged); the coding agents footnote shortened.
-->

This is the 2nd post in a series [TODO link to the landing page] about simulating clinical trials. [Last time]({% post_url 2026-11-29-sim-study-press-play-on-a-clinical-trial %}) I introduced [Sim Study](https://jwildfire.github.io/sim.study/). This post starts to break down how it's built, starting with the raw data layer. 

## The one study we all use

If you build tools for clinical trials, you know what a pain it is to find good test data. You need data to build against, and you can't use real data.[^consent] So you go looking for an example study, and you find the same one everybody else found. You start with that, and then you head down the rabbit hole ...[^ai]

Most of the open-source clinical trial world runs on a single example: the CDISC pilot study,[^pilot] a trial of xanomeline in Alzheimer's disease. Eli Lilly provided the data for [CDISC's SDTM/ADaM pilot project](https://github.com/cdisc-org/sdtm-adam-pilot-project), and PHUSE has kept it in [usable shape](https://github.com/phuse-org/phuse-scripts/tree/master/data/sdtm/cdiscpilot01) for years. It's a *great* tool, and I've leaned on it for a decade.

That said, it is just one study: 254 participants, one indication, one design, one set of quirks. Plus, it's about 20 years old and the data only goes so far. No operational data. No metadata. One end-of-study snapshot. If you want a Phase 1 oncology study with twelve sites, you are out of luck. Same deal if you need a portfolio of studies to run a meta-analysis.

As the scope of our projects has grown, my teams have worked to expand the universe of development data several times over the years:

- **Rho's [data library](https://rhoinc.github.io/data-library/)** was a public set of datasets we used to test our graphics at Rho: some basic hand-rolled simulations alongside pieces of the pilot. Released in 2018.
- **[`{safetyData}`](https://github.com/SafetyGraphics/safetyData)** repackaged the pilot as an R package, so `{safetyGraphics}` had something to open on. Released in 2021.[^pharmaverse]
- **[`{clindata}`](https://github.com/Gilead-Biostats/clindata)** provides anonymized clinical trial data along with operational data (e.g. queries) and metadata (e.g. site characteristics) that the pilot lacks and monitoring tools need.[^clindata] Released in 2022.

While I do think `{clindata}` offered some useful improvements over the pilot, these were all stopgap solutions that we built so that we could build specific projects. None were close to serving as a dynamic source of test data that could be used as a general tool, and as the scope of `{gsm}` started to expand beyond our 12 core metrics, we outgrew `{clindata}` and moved towards a more flexible framework.

## {gsm.datasim}

[`{gsm.datasim}`](https://github.com/Gilead-Public/gsm.datasim) (datasim, for short) is my team's current attempt at a raw data simulation framework, created over the last 2 years and still in active development. You ask for a study, and you get back a set of raw tables, shaped like the extracts a clinical data system hands over, for each snapshot of the study:

```r
study <- quick_longitudinal_study(
  study_name       = "DEMO-001",
  participants     = 200,
  sites            = 15,
  months_duration  = 6,
  study_type       = "standard"
)
snap <- get_snapshot_data(study, 1)
nrow(snap$Raw_SUBJ)
```

Here's a little data explorer with the raw tables from one simulated study. Click a domain in the sidebar to see its first few rows:

{% include datasim-explorer.html %}

<p style="font-size:0.8em; opacity:0.7; margin-top:4px;">This is one snapshot of the shared test data that datasim builds for the <code>{gsm}</code> packages (test data release data-c8b16a00cb99, 7 December 2026): 1,000 participants at 150 sites, 19 raw tables. It shows the first 8 rows of each table, with the full row count beside each domain.</p>



The package adds a bunch of features that aren't available in the static anonymized studies above:

- **A study the size you want.** You pick the number of participants and sites, how many snapshots there are, how far apart they are, and which domains to include.
- **Extensible domains.** About two dozen clinical and operational tables come built in, from participants, sites and visits to adverse events, labs, vital signs, protocol deviations, queries and data entry. A new domain is a spec plus a short registry entry.
- **Timed data snapshots.** The study grows month by month. Each snapshot builds on the one before it, so participants, sites and enrollment carry forward.
- **Data pipelines.** The simulated tables can be extended via YAML workflows powered by `{workr}`. More on this in the next post in this series.

I helped design the framework, but didn't write much of the code here, so I want to give tons of credit to the amazing team behind the package, including Zelos Zhu and Laura Maxwell from [Atorus](https://www.atorusresearch.com). We've got documentation and worked examples on the [package site](https://gilead-public.github.io/gsm.datasim/).

## {gsm.datasim} Case Study: Vital Signs with Repeat measures

[TODO: I want to collapse this into a "case study" card with just a thumbnail of the image and a short description. "click to expand"]

Our strategy so far has been to start with a basic framework and then simulate the data one domain at a time. The framework is the [domain registry](https://gilead-public.github.io/gsm.datasim/articles/domain-registry.html): a list with one entry per table that says which spec defines its columns, which function generates its rows, and how many rows each snapshot should add. The core tables are built first (study, sites, participants, enrollment, visits), and every later table draws its participant and site IDs from those, so the tables agree with each other.

That gets you more than 20 tables with the right columns and matching keys, and the next one is a spec plus a registry entry. Hand the package a spec with no entry at all, and it will take a best guess from the column names. What the registry can't give you is data that behaves like a trial. Clinical data is complicated and there are a million details to work out. Getting from tables with the right columns to realistic data takes real work, one domain at a time.

<figure style="margin:1.5em 0;">
  <a href="https://gilead-public.github.io/gsm.kri/examples/Example_RepeatMeasurements.html"><img src="/assets/img/gsm-kri-repeat-measurements.gif" alt="The gsm.kri Repeat Measurements report, with Orange the cat captioning each step: the participant listing, where red tiles mark a vital sign repeated visit after visit; a click on participant S061, which filters the whole report; the measure listing, where S061's weight is 69.8 at all 8 visits; and the data table, with every visit and the repeated values in dark red." style="width:100%; border:1px solid rgba(128,128,128,0.35); border-radius:8px;" loading="lazy"></a>
  <figcaption style="font-size:0.8em; opacity:0.7; margin-top:4px;">One participant, three levels down: the participant listing, then that participant's measures, then the raw visits. Recorded from the <code>{gsm.kri}</code> package site's <a href="https://gilead-public.github.io/gsm.kri/examples/Example_RepeatMeasurements.html">example report</a>, which runs on datasim's test data, with Orange the cat captioning each step.</figcaption>
</figure>

Vital signs are a good example. The gif above shows the recently released [Repeat Measurements report](https://gilead-public.github.io/gsm.kri/examples/Example_RepeatMeasurements.html) from `{gsm.kri}`, drawn on datasim data. This year we started adding metrics to `{gsm}` that flag sites where the same blood pressure or weight shows up visit after visit. My [first vital signs simulator](https://github.com/Gilead-Public/gsm.datasim/pull/115) drew every value at random and copied about one in ten from an earlier visit. That wasn't enough: the metrics look for *consecutive* repeats, so every site looked the same. Jon Harmon [rebuilt it](https://github.com/Gilead-Public/gsm.datasim/pull/148) so that each site gets a risk band (red, amber or normal) that it keeps for the life of the study, with the repeated runs built on purpose at a set rate for each band. Now the metrics have something to find, at the same sites, month after month.


## From random to realistic

I think {gsm.datasim} is a great start. It's allowed us to test our monitoring framework on longitudinal clinical trial data with a realistic baseline set of valid tables and columns and the ability to add more as needed. That said, making realistic data is still a time-consuming process, and there's really no great way to have a lot of different scenarios that cover the breadth needed for a production level clinical trial framework.

I'd propose three high-level measures for evaluating the test data we use to develop clinical trial tools:

1. **Validity.** Is the data valid? Are the tables you need available? Are the columns what you expect? Do they have the correct types?
2. **Realism.** Are the values within a realistic range? Are participants and sites consistent from visit to visit and domain to domain? Are the edge cases covered? Is the missing data realistic?
3. **Extensibility.** Can I add new domains and columns? Can I change the shape of the data to match different kinds of studies?

Here's how I'd compare the pilot and datasim:

| | The pilot | gsm.datasim |
|---|---|---|
| **Validity** | 🟡 Yellow. It's a real study and most of the core domains are there. But it's 20 years old with a fixed set of domains, so it won't work if you need more recent data standards or other domains. | 🟢 Green. The tables and columns come from the same specs our tools read. |
| **Realism** | 🟢 Green. It's real data. You see real trends. | 🔴 Red. This is the hard part. We're in decent shape in some domains, but simulating realistic data is time consuming and detail oriented.[^agents] |
| **Extensibility** | 🔴 Red. None. | 🟡 Yellow. New domains and study sizes are easy. Different kinds of studies, missing data and dynamic simulation are harder. |





## sim.data

So, there's room for a ton of improvement. [TODO do move the bulleted list to a Footnote: Things that I've at least thought about include:

- Adding support for synthetic patients and sites
- Custom hooks for adding detailed data issues
- Visit-by-visit simulation
- Adding an API or MCP server for more reactive applications
- Adding support for study configuration via the M11 protocol model[^fork]
- Performance improvements, so that the tool can simulate thousands of studies at a rate that could be used for reinforcement learning
]
`sim.data` is a brand new package [Footnote: still a very early prototype. see repo here] I'm building with obot (TODO: current setup is fable 5.2 orchestration agent with opus/sonnet workers in claude code.) that will attempt to balance all 3 criteria above. The biggest change from {gsm.datasim} is that the functional domain model described above has been moved to workr [todo: link] pipelines [footnote: you can read about workr in the package. It'll also get it's own post in this series eventually]. Here's the prompt that started the new package:  

[todo: expandable prompt from the initial kickoff prompt i sent]

{gsm.datasim} enables a lot of visualizations, but the new {sim.data} opens up a whole lot more! I'm already having fun with making different views of how a study data is generated. Some are useful, some are silly. Here are a few examples:

<Note: I'll be updating this post with one new view per day leading up to a v1.0 release of the underlying package>

<TODO: flow chart view>
<TODO: add one new gif per day along with the linkedin post>

## What's next: from raw data to a full study

The next release of `sim.study` will move it's data engine from `gsm.datasim` to `sim.data` and will depend on a new visualization engine for the main "simulation panel". With that refactor done, I'll plan to dig into some different aspects of the pipeline. 

<div style="display:flex;flex-wrap:wrap;align-items:stretch;gap:0.5rem;margin:1.5rem 0;font-size:0.9rem;line-height:1.3;text-align:center;">
  <div style="flex:1 1 8rem;border:1px solid currentColor;border-radius:6px;padding:0.6rem;opacity:0.7;"><strong>Protocol</strong><br>ICH M11</div>
  <div style="align-self:center;" aria-hidden="true">&rarr;</div>
  <div style="flex:1 1 8rem;border:3px solid #2e9e5b;background:rgba(46,158,91,0.15);border-radius:6px;padding:0.6rem;"><strong>Raw data</strong><br>{gsm.datasim}<br><em>this post</em></div>
  <div style="align-self:center;" aria-hidden="true">&rarr;</div>
  <div style="flex:1 1 8rem;border:3px solid #3b82f6;background:rgba(59,130,246,0.15);border-radius:6px;padding:0.6rem;"><strong>Standard data</strong><br>{workr}: Raw+, SDTM, ADaM<br><em>up next</em></div>
  <div style="align-self:center;" aria-hidden="true">&rarr;</div>
  <div style="flex:1 1 8rem;border:1px solid currentColor;border-radius:6px;padding:0.6rem;opacity:0.7;"><strong>Results</strong><br>ARD</div>
</div>

I'm thinking that the next post in this series will introduce [`{workr}`](https://github.com/Gilead-Public/workr) and show how a folder of simple YAML files transforms our raw data into a reproducible clinical trial pipeline. Then we'll dig into more detail about how a simulated study can add data from other domains using these tools.

[^consent]: Participants consent to specific uses of their data, and research and data-protection rules generally restrict reusing identifiable data beyond what that consent covers (see [45 CFR 46.116](https://www.law.cornell.edu/cfr/text/45/46.116) in the US and [GDPR Article 5(1)(b)](https://gdpr-info.eu/art-5-gdpr/) in Europe). Developing new software typically isn't one of the uses a trial's consent covers, so most teams keep real participant data out of it.

[^pilot]: I'll just call it "the pilot" for the rest of the post.

[^pharmaverse]: These days [`{pharmaversesdtm}`](https://github.com/pharmaverse/pharmaversesdtm) and [`{pharmaverseadam}`](https://github.com/pharmaverse/pharmaverseadam), pharmaverse's test data packages, largely supersede `{safetyData}`. They are built on the pilot too.

[^clindata]: We used `{clindata}` to test the first several iterations of `{gsm}`.

[^agents]: This is the kind of work coding agents are good at. Making one domain realistic means reading the spec, working out what each metric expects, building the data, and then checking it a second way. That loop is slow for a person and quick for an agent, as long as someone who knows the domain reviews what comes out.

[^fork]: Claude did this on a branch! Sim Study gets its data from [study.builder](https://jwildfire.github.io/study.builder/), which runs a modified copy of `{gsm.datasim}` 2.1.0 in the browser. The copy adds protocol-style visit schedules, treatment arms, lab results with normal ranges, ECGs, and a phase and therapeutic area that shape the results. Those additions are not in the released package and have not been reviewed by its maintainers. They are kept at [jwildfire/gsm.datasim](https://github.com/jwildfire/gsm.datasim/tree/safety-results-2.1).

[^ai]: **AI collaboration note** — Jeremy gave the idea for this post in a few lines of chat, and Claude Code (using Fable 5.2) wrote a first draft in November that was mostly about study.builder. On 7 and 8 December Jeremy rewrote the opening and the first half, narrowed the post to raw data, restructured it twice, and wrote the three measures, the comparison and the list of improvements. Between his edits Claude looked up the links, dates and footnotes, read the `{gsm.datasim}` code and its history, wrote the paragraphs on the domain registry and the vital signs example from his notes, turned his comparison into a table, and drew the diagram. Jeremy then did one more round of edits and asked for two demos; Claude Code (using Opus 5.5) recorded the gif from the `{gsm.kri}` example report with Orange's captions, in the style of Sim Study's gif, built the table explorer from the package's shared test data, drafted the footnote on coding agents, checked the links and fixed a few typos. [Update this note before publishing to say what Jeremy changed after that.]
