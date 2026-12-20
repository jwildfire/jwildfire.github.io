---
title: "Why is it so hard to get decent simulated clinical trial data?"
eyebrow: "sim.study developer diary #2"
author: "Jeremy Wildfire"
excerpt: "Everyone building open-source clinical trial tools tests on the same handful of example studies. Here's how my teams have made test data over the past ten years, and where the new sim.data package is taking it."
tags: ClinicalTrials OpenSource RBQM SimStudy AI
series: "Sim Study, block by block"
series_part: 2
date: "2026-12-20"
---

This is the 2nd post in [a series](/sim-study-series/) about simulating clinical trials. [Last time]({% post_url 2026-11-29-sim-study-press-play-on-a-clinical-trial %}) I introduced [Sim Study](https://jwildfire.github.io/sim.study/). This post starts to break down how it's built, beginning with the raw data layer. 

## Why is finding good data so hard?

If you build tools for clinical trials, you know what a pain it is to find good test data. You need data to build against, and you can't use real data.[^consent] So you go looking for an example study, and you find the same one everybody else found. You start with that, and then you head down the rabbit hole ...[^ai] This post describes how my teams and I have created test data for clinical trial tools over the past 10+ years, and where we are today with the data simulation framework in sim.study. 

{% include tools-timeline.html %}

## CDISC Pilot: The one study we all use {#cdisc-pilot}

Most of the open-source clinical trial world runs on a single example: the CDISC pilot study,[^pilot] a trial of xanomeline in Alzheimer's disease. Eli Lilly provided the data for [CDISC's SDTM/ADaM pilot project](https://github.com/cdisc-org/sdtm-adam-pilot-project), and PHUSE has kept it in [usable shape](https://github.com/phuse-org/phuse-scripts/tree/master/data/sdtm/cdiscpilot01) for years. It's a *great* tool, and I've leaned on it for a decade.

That said, it is just one study: 254 participants, one indication, one design, one set of quirks. Plus, it's about 20 years old and the data only goes so far. No operational data. No metadata. One end-of-study snapshot. If you want a Phase 1 oncology study with twelve sites, you are out of luck. Same deal if you need a portfolio of studies to run a meta-analysis.

As the scope of our projects has grown, my teams have worked to expand the universe of development data several times over the years:

- **Rho's [data library](https://rhoinc.github.io/data-library/)** was a public set of datasets we used to test our graphics at Rho: some basic hand-rolled simulations alongside pieces of the pilot. Released in 2018.
- **[`{safetyData}`](https://github.com/SafetyGraphics/safetyData)** repackaged the pilot as an R package, so `{safetyGraphics}` had something to open on. Released in 2021.[^pharmaverse]
- **[`{clindata}`](https://github.com/Gilead-Biostats/clindata)** provides anonymized clinical trial data along with operational data (e.g. queries) and metadata (e.g. site characteristics) that the pilot lacks and monitoring tools need.[^clindata] Released in 2022.

While I do think `{clindata}` offered some useful improvements over the pilot, these were all stopgap solutions that we built so that we could build specific projects. None were close to serving as a dynamic source of test data that could be used as a general tool, and as the scope of `{gsm}` started to expand beyond our 12 core metrics, we outgrew `{clindata}` and moved towards a more flexible framework.

<details markdown="1" class="case-study">
<summary>
  <span class="cs-text">
    <span class="cs-title">Other tools</span>
    <span class="cs-desc">There are <em>many</em> other tools in this space.</span>
    <span class="cs-expand"><span class="cs-when-closed">Click to expand</span><span class="cs-when-open">Click to collapse</span></span>
  </span>
</summary>

I had obot do a research spike and it found 82 relevant links that mostly break into 9 categories (summarized below). I don't think any of these approaches are a great fit for an agent-friendly trial platform like `sim.study`, but would be very open to other opinions!

1. **Static example studies.** [The pilot](https://github.com/cdisc-org/sdtm-adam-pilot-project) and its descendants. SDTM and ADaM, one study, frozen in time.
2. **Random or recipe-based SDTM/ADaM generators.** [`{random.cdisc.data}`](https://github.com/insightsengineering/random.cdisc.data) and [`{respectables}`](https://github.com/Roche/respectables). Analysis-ready tables with no raw layer and no time.
3. **Statistical design simulators.** [`{simtrial}`](https://cran.r-project.org/package=simtrial), [`{TrialSimulator}`](https://cran.r-project.org/package=TrialSimulator), [`{simstudy}`](https://cran.r-project.org/package=simstudy), [Certara](https://www.certara.com/software/trial-simulator/), [Cytel](https://cytel.com/news-and-events/cytel-launches-east-horizon/). They simulate endpoints and operating characteristics, not databases.
4. **RBQM-focused simulators.** [`{gsm.datasim}`](https://github.com/Gilead-Public/gsm.datasim), [`{simaerep}`](https://cran.r-project.org/package=simaerep) and [`sim.data`](https://github.com/jwildfire/sim.data). Site-level data for monitoring tools.
5. **General synthetic data engines.** [SDV](https://github.com/sdv-dev/SDV), [synthcity](https://github.com/vanderschaarlab/synthcity), [`{synthpop}`](https://cran.r-project.org/package=synthpop), [MOSTLY AI](https://github.com/mostly-ai/mostlyai), [YData](https://github.com/ydataai/ydata-synthetic), [Syntho](https://www.syntho.ai/), [Gretel](https://techcrunch.com/2025/03/19/nvidia-reportedly-acquires-synthetic-data-startup-gretel), [Replica](https://phuse.global/Communications/PHUSE_Blog/data-synthesis-platform-available-for-phuse-members). All of them need real data to start from. [Synthea](https://github.com/synthetichealth/synthea) is rule-based, but it makes health records, not trials.
6. **Commercial synthetic trial data and digital twins.** [Medidata](https://www.medidata.com/en/clinical-trial-products/medidata-ai/real-world-data/clinical-trial-design-software/), [Unlearn](https://unlearn.ai/faqs), [IQVIA](https://www.iqvia.com/solutions/innovative-models/artificial-intelligence-and-machine-learning/life-science-models), [Phesi](https://www.selectscience.net/article/how-data-and-ai-are-accelerating-cancer-clinical-trials), [QuantHealth](https://www.quanthealth.ai/). Built from real trial archives, closed, and sold to sponsors.
7. **Real data sharing platforms.** [Vivli](https://vivli.org/), [YODA](https://yoda.yale.edu/), [Project Data Sphere](https://vivli.org/ourmember/project-data-sphere/), [CSDR](https://pmc.ncbi.nlm.nih.gov/articles/PMC12095927), [NCI](https://www.cancer.gov/news-events/cancer-currents-blog/2017/nctn-ncorp-data-archive), [BioLINCC](https://biolincc.nhlbi.nih.gov/home/), [TransCelerate](https://www.transcelerate.org/initiatives/historical-trial-data-sharing). Real data, behind proposals, agreements and secure workspaces.
8. **EDC vendor test data features.** [Veeva's CSV loader](https://clinicaldata.veevavault.help/en/lr/study-administrators/test-data/) and [REDCap's three-day test account](https://projectredcap.org/?p=37). Places to put test data, not test data.
9. **Internal sponsor generators.** [MSD](https://www.cdisc.org/sites/default/files/interchange/presentations/public/3.2%20AI-Enabled%20Synthetic%20Data%20Generation%20for%20Clinical%20Trials.pdf), and [Novartis with AWS](https://www.cdisc.org/events/ai-innovation-challenge). Not public.

</details>

## {gsm.datasim} {#gsm-datasim}

[`{gsm.datasim}`](https://github.com/Gilead-Public/gsm.datasim) is my team's current attempt at a raw data simulation framework, created over the last 2 years and still in active development. You ask for a study, and you get back a set of raw tables, shaped like the extracts a clinical data system hands over, for each snapshot of the study:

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

<p style="font-size:0.8em; opacity:0.7; margin-top:4px;">This is one snapshot of the shared test data that <code>{gsm.datasim}</code> builds for the <code>{gsm}</code> packages (test data release data-c8b16a00cb99, 7 December 2026): 1,000 participants at 150 sites, 19 raw tables. It shows the first 8 rows of each table, with the full row count beside each domain.</p>



The package adds a bunch of features that aren't available in the static anonymized studies above:

- **A study the size you want.** You pick the number of participants and sites, how many snapshots there are, how far apart they are, and which domains to include.
- **Extensible domains.** About two dozen clinical and operational tables come built in, from participants, sites and visits to adverse events, labs, vital signs, protocol deviations, queries and data entry. A new domain is a spec plus a short registry entry.
- **Timed data snapshots.** The study grows month by month. Each snapshot builds on the one before it, so participants, sites and enrollment carry forward.
- **Data pipelines.** The simulated tables can be extended via YAML workflows powered by `{workr}`. More on this in the next post in this series.

I helped design the framework, but didn't write much of the code here, so I want to give tons of credit to the amazing team behind the package, including Zelos Zhu and Laura Maxwell from [Atorus](https://www.atorusresearch.com). We've got documentation and worked examples on the [package site](https://gilead-public.github.io/gsm.datasim/).

<details markdown="1" class="case-study">
<summary>
  <img class="cs-thumb" src="/assets/img/gsm-kri-repeat-measurements-thumb.jpg" alt="" width="180">
  <span class="cs-text">
    <span class="cs-title">{gsm.datasim} case study: vital signs with repeat measures</span>
    <span class="cs-desc">How the domain registry gets you 20 tables with the right columns, and what it took to make one of them behave like a trial.</span>
    <span class="cs-expand"><span class="cs-when-closed">Click to expand</span><span class="cs-when-open">Click to collapse</span></span>
  </span>
</summary>

Our strategy so far has been to start with a basic framework and then simulate the data one domain at a time. The framework is the [domain registry](https://gilead-public.github.io/gsm.datasim/articles/domain-registry.html): a list with one entry per table that says which spec defines its columns, which function generates its rows, and how many rows each snapshot should add. The core tables are built first (study, sites, participants, enrollment, visits), and every later table draws its participant and site IDs from those, so the tables agree with each other.

That gets you more than 20 tables with the right columns and matching keys, and the next one is a spec plus a registry entry. Hand the package a spec with no entry at all, and it will take a best guess from the column names. What the registry can't give you is data that behaves like a trial. Clinical data is complicated and there are a million details to work out. Getting from tables with the right columns to realistic data takes real work, one domain at a time.

<figure style="margin:1.5em 0;">
  <a href="https://gilead-public.github.io/gsm.kri/examples/Example_RepeatMeasurements.html"><img src="/assets/img/gsm-kri-repeat-measurements.gif" alt="The gsm.kri Repeat Measurements report, with Orange the cat captioning each step: the participant listing, where red tiles mark a vital sign repeated visit after visit; a click on participant S061, which filters the whole report; the measure listing, where S061's weight is 69.8 at all 8 visits; and the data table, with every visit and the repeated values in dark red." style="width:100%; border:1px solid rgba(128,128,128,0.35); border-radius:8px;" loading="lazy"></a>
  <figcaption style="font-size:0.8em; opacity:0.7; margin-top:4px;">One participant, three levels down: the participant listing, then that participant's measures, then the raw visits. Recorded from the <code>{gsm.kri}</code> package site's <a href="https://gilead-public.github.io/gsm.kri/examples/Example_RepeatMeasurements.html">example report</a>, which runs on <code>{gsm.datasim}</code>'s test data, with Orange the cat captioning each step.</figcaption>
</figure>

Vital signs are a good example. The gif above shows the recently released [Repeat Measurements report](https://gilead-public.github.io/gsm.kri/examples/Example_RepeatMeasurements.html) from `{gsm.kri}`, drawn on `{gsm.datasim}` data. This year we started adding metrics to `{gsm}` that flag sites where the same blood pressure or weight shows up visit after visit. My [first vital signs simulator](https://github.com/Gilead-Public/gsm.datasim/pull/115) drew every value at random and copied about one in ten from an earlier visit. That wasn't enough: the metrics look for *consecutive* repeats, so every site looked the same. Jon Harmon [rebuilt it](https://github.com/Gilead-Public/gsm.datasim/pull/148) so that each site gets a risk band (red, amber or normal) that it keeps for the life of the study, with the repeated runs built on purpose at a set rate for each band. Now the metrics have something to find, at the same sites, month after month.

</details>

## From random to realistic

I think {gsm.datasim} is a great start. It's allowed us to test our monitoring framework on longitudinal clinical trial data with a realistic baseline set of valid tables and columns and the ability to add more as needed. That said, making realistic data is still a time-consuming process, and there's really no great way to have a lot of different scenarios that cover the breadth needed for a production level clinical trial framework.

I'd propose three high-level measures for evaluating the test data we use to develop clinical trial tools:

1. **Validity.** Is the data valid? Are the tables you need available? Are the columns what you expect? Do they have the correct types?
2. **Realism.** Are the values within a realistic range? Are participants and sites consistent from visit to visit and domain to domain? Are the edge cases covered? Is the missing data realistic?
3. **Extensibility.** Can I add new domains and columns? Can I change the shape of the data to match different kinds of studies?

Here's how I'd compare the pilot and `{gsm.datasim}`:

| | The pilot | gsm.datasim |
|---|---|---|
| **Validity** | 🟡 Yellow. It's a real study and most of the core domains are there. But it's 20 years old with a fixed set of domains, so it won't work if you need more recent data standards or other domains. | 🟢 Green. The tables and columns come from the same specs our tools read. |
| **Realism** | 🟢 Green. It's real data. You see real trends. | 🔴 Red. This is the hard part. We're in decent shape in some domains, but simulating realistic data is time consuming and detail oriented.[^agents] |
| **Extensibility** | 🔴 Red. None. | 🟡 Yellow. New domains and study sizes are easy. Different kinds of studies, missing data and dynamic simulation are harder. |

## sim.data {#sim-data}

So, there's room for a ton of improvement.[^ideas]

[`sim.data`](https://jwildfire.github.io/sim.data/)[^prototype] is a brand new package I'm building with obot[^setup] that will attempt to balance all 3 criteria above. The biggest change from {gsm.datasim} is that the functional domain model described above has been moved to [`{workr}`](https://github.com/Gilead-Public/workr) pipelines.[^workr] Here's the prompt that started the new package:

<details markdown="1" class="kickoff-prompt">
<summary>The prompt that started <code>sim.data</code>. <em>Click to expand.</em></summary>

*This is the prompt as I typed it, typos and all. The package was called `datasim` then; I renamed it `sim.data` a few days later.*

> Spawn a design/orchestartion agent to build jwildfire/datasim that implements the pipeline driving raw data simulation frameworl discussed above. first take a deep look at the current gsm.datasim build with a focus on the scripts doing domain creation. then propose a set of workflows that will re-engineer the existing framework using composable yaml pipelines. you can have fable orchestarte, but delegate agressively for component tasks. lean towards sql code as the core engine in the yaml, since it can be re-run in multiple frameworks using duckdb or other engines. Create a detailed interactive design document showing the workflows you build and how they fit together. Then make a new jwildfire/datasim repo that builds as much of the core engine and pipeline as you can. Use workr as the engine for now. Once the pipelines are in place. create a demo using study.builder components running with the new data.sim framework underneath. Home page should have home\|demo\|design pages. You can use the rest of the weekly allocation on this as a v0.1 release. Once we get this running, we'll build the typescript engine as well in v0.2.

</details>

{gsm.datasim} enables a lot of visualizations, but the new {sim.data} opens up a whole lot more! I'm already having fun with making different views of how a study data is generated. Some are useful, some are silly. Here are a few examples:

*I'll be updating this post with one new view per day this week. `sim.data` is still an early prototype, with more to come.*

### View 1: the workflow map

`sim.data` builds a study from small workflow files, and this is all of them on one page:

<figure style="margin:1.5em 0;">
  <a href="https://jwildfire.github.io/sim.data/design/"><img src="/assets/img/study-machine-series/mon/workflow-map-light-1600.png" alt="A tree diagram of the package's workflows: study calls site, site calls participant, and a participant record fans out to the events of a participant's life (screening, enrollment, deviations, visits, lab panels, adverse events, treatment end, anticancer therapy, study end, death, then data entry and queries); each event's line ends at the raw data tables it writes, drawn as 23 green chips on the right. A separate box shows the snapshot workflows that run afterward." style="width:100%; border:1px solid rgba(128,128,128,0.35); border-radius:8px;" loading="lazy"></a>
  <figcaption style="font-size:0.8em; opacity:0.7; margin-top:4px;">49 workflows and 53 calls between them, ending in 23 raw data tables. The <a href="https://jwildfire.github.io/sim.data/design/">design page</a> has the version you can click around in, under "Workflow map".</figcaption>
</figure>

<div class="daily-view" data-show-on="2026-12-21" markdown="1">

### View 2: the flow chart

Press Play and the same study runs day by day. This is the plain version:

<figure style="margin:1.5em 0;">
  <video autoplay loop muted playsinline preload="none" poster="/assets/img/study-machine-series/mon/poster.png" style="width:100%; border:1px solid rgba(128,128,128,0.35); border-radius:8px;" aria-label="A plain chart of a simulated clinical trial: participants are small dots resting along a line from screening through enrollment and each visit, event counts sit in a row below, and one bar per raw data table fills as rows are entered, with small marks flying along thin lines from the step that wrote each row to its table. One participant is followed in yellow.">
    <source src="/assets/img/study-machine-series/mon/loop.mp4" type="video/mp4">
  </video>
  <figcaption style="font-size:0.8em; opacity:0.7; margin-top:4px;">Dots are participants, resting at the step they have reached. One bar per raw table; on the day a row is entered, a mark flies from the step that wrote it into its bar. All data is simulated. <a href="https://jwildfire.github.io/study.machine/demo/?view=flow">Try it live</a>.</figcaption>
</figure>

</div>

<div class="daily-view" data-show-on="2026-12-22" markdown="1">

### View 3: under the city

Same study, same data, but now it's a city. Sites are buildings, and the data runs through the pipes underneath.

<figure style="margin:1.5em 0;">
  <video autoplay loop muted playsinline preload="none" poster="/assets/img/study-machine-series/tue/poster.png" style="width:100%; border:1px solid rgba(128,128,128,0.35); border-radius:8px;" aria-label="A pixel-art cross-section of a simulated clinical trial as a city: site buildings above ground light their windows for the participants there, while below ground each new data row travels down pipes as a small cartridge and fills one of 23 tanks, one per raw table. One participant is followed and marked.">
    <source src="/assets/img/study-machine-series/tue/loop.mp4" type="video/mp4">
  </video>
  <figcaption style="font-size:0.8em; opacity:0.7; margin-top:4px;">The same simulated study and the same data as the views above. All data is simulated. <a href="https://jwildfire.github.io/study.machine/demo/?view=under-city">Try it live</a>.</figcaption>
</figure>

- Above ground, one building per study site, ten in this simulated study, plus the sponsor, the lab and data management.
- Below ground, one tank per raw data table, 23 in all. Each row travels down as its own cartridge on the day it is entered.
- When a participant's outcome is final they walk to the park, which has an area each for screen failure, completed, withdrew and died.

</div>

<div class="daily-view" data-show-on="2026-12-23" markdown="1">

### View 4: the subway map

Here's the study as a subway map, with every participant riding the line from screening to their last stop.

<figure style="margin:1.5em 0;">
  <video autoplay loop muted playsinline preload="none" poster="/assets/img/study-machine-series/wed/poster.png" style="width:100%; border:1px solid rgba(128,128,128,0.35); border-radius:8px;" aria-label="A pixel-art subway map of a simulated clinical trial: dots for participants ride the lines from screening through their visits toward five end-of-line stops, while small colored tickets, one per data row, drop onto 23 platforms, one per raw table. One participant is followed, with their route lit in yellow.">
    <source src="/assets/img/study-machine-series/wed/loop.mp4" type="video/mp4">
  </video>
  <figcaption style="font-size:0.8em; opacity:0.7; margin-top:4px;">The same simulated study and the same data as the views above. All data is simulated. <a href="https://jwildfire.github.io/study.machine/demo/?view=subway">Try it live</a>.</figcaption>
</figure>

- Each dot is a participant, riding from screening through their visits to one of five end-of-line stops.
- Every row the study writes drops as its own ticket, on the day it is entered, from the station that wrote it, onto one of 23 platforms: one per raw data table.
- By the end of the study the five stops are the final tally: 32 screen failures, 56 completed, 10 withdrew, 1 died and 1 still on study. That is all 100 participants.

</div>

<div class="daily-view" data-show-on="2026-12-24" markdown="1">

### View 5: the Rube Goldberg machine

This one's a factory, where each raw table fills its own tank in the basement.

<figure style="margin:1.5em 0;">
  <video autoplay loop muted playsinline preload="none" poster="/assets/img/study-machine-series/thu/poster.png" style="width:100%; border:1px solid rgba(128,128,128,0.35); border-radius:8px;" aria-label="A pixel-art factory of a simulated clinical trial, seen side-on like a marble run: little people come out of ten site gates, walk past a screening booth and a turnstile, ride a Ferris wheel for each visit, and visit a first-aid hut; colored cartridges drop down chutes into a row of glass tanks in the basement, one per raw data table, which fill as the study runs. Tall bins on the right collect people by outcome. One participant is followed, ringed in yellow.">
    <source src="/assets/img/study-machine-series/thu/loop.mp4" type="video/mp4">
  </video>
  <figcaption style="font-size:0.8em; opacity:0.7; margin-top:4px;">The same simulated study and the same data as the views above. All data is simulated. <a href="https://jwildfire.github.io/study.machine/demo/?view=factory">Try it live</a>.</figcaption>
</figure>

- People come out of ten site gates, pass screening and a turnstile, and ride the Ferris wheel once for each visit.
- Every row the study writes is a cartridge that drops from the station that wrote it into the basement: one glass tank per raw data table, the same 23 as every other day this week.
- The first-aid hut's siren goes off only for a serious adverse event.
- Each person ends in the bin for their outcome. When the study is over, the five bins are the disposition chart: 32 screen failures, 56 completed, 10 withdrew, 1 died and 1 still on study.

</div>

<div class="daily-view" data-show-on="2026-12-25" markdown="1">

### View 6: the Christmas tree

Last one for the week: the whole study as a tree, with a light for every participant.

<figure style="margin:1.5em 0;">
  <video autoplay loop muted playsinline preload="none" poster="/assets/img/study-machine-series/fri/poster.png" style="width:100%; border:1px solid rgba(128,128,128,0.35); border-radius:8px;" aria-label="A pixel-art Christmas tree on a snowy night that carries a simulated clinical trial: each participant is a small light that appears at the star and steps down one tier of the tree at each visit, with ornaments hung where they were when something happened to them. Screen failures drift off as snowflakes. Below the tree, a row of wrapped presents, one per raw data table, fills as rows fall into them. One participant is followed, ringed in yellow.">
    <source src="/assets/img/study-machine-series/fri/loop.mp4" type="video/mp4">
  </video>
  <figcaption style="font-size:0.8em; opacity:0.7; margin-top:4px;">The same simulated study and the same data as the views above. All data is simulated. <a href="https://jwildfire.github.io/study.machine/demo/?view=tree">Try it live</a>.</figcaption>
</figure>

- Each participant is a light that starts at the star and steps down one tier at each visit.
- Ornaments mark six kinds of event (adverse events, deviations, medications, labs, data entry, queries), hung where the participant was when it happened.
- Every row the study writes falls into a present: one for each of the same 23 raw tables.
- Screen failures drift off as snow. By the end the drift holds 32, and the foot of the tree reads 56 completed, 10 withdrew, 1 died and 1 still on study.

</div>

{% include daily-views.html %}

## What's next: from raw data to a full study

The next release of `sim.study` will move its data engine from `gsm.datasim` to `sim.data` and will depend on a new visualization engine for the main "simulation panel". With that refactor done, I'll plan to dig into some different aspects of the pipeline. 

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

[^setup]: Obot's current setup is a Claude Fable 5.2 agent that plans the work and checks it, with Opus and Sonnet workers writing the code, all in Claude Code.

[^workr]: You can read about `{workr}` in the [package](https://github.com/Gilead-Public/workr). It'll also get its own post in this series eventually.

[^prototype]: Still a very early prototype. See the repo [here](https://github.com/jwildfire/sim.data).

[^ideas]: Things that I've at least thought about include:

    - Adding support for synthetic patients and sites
    - Custom hooks for adding detailed data issues
    - Visit-by-visit simulation
    - Adding an API or MCP server for more reactive applications
    - Adding support for study configuration via the M11 protocol model[^fork]
    - Performance improvements, so that the tool can simulate thousands of studies at a rate that could be used for reinforcement learning

[^ai]: **AI collaboration note** — Jeremy gave the idea for this post in a few lines of chat, and Claude Code (using Fable 5.2) wrote a first draft in November that was mostly about study.builder. On 7 and 8 December Jeremy rewrote the opening and the first half, narrowed the post to raw data, restructured it twice, and wrote the three measures, the comparison and the list of improvements. Between his edits Claude looked up the links, dates and footnotes, read the `{gsm.datasim}` code and its history, wrote the paragraphs on the domain registry and the vital signs example from his notes, turned his comparison into a table, and drew the diagram. Jeremy then did one more round of edits and asked for two demos; Claude Code (using Opus 5.5) recorded the gif from the `{gsm.kri}` example report with Orange's captions, in the style of Sim Study's gif, built the table explorer from the package's shared test data, drafted the footnote on coding agents, checked the links and fixed a few typos. On 19 December Jeremy added the `sim.data` section and rewrote "What's next" himself, and marked five things to do; Claude Code (using Fable 5.2) folded the vital signs example into a click-to-expand card, wrote the two footnotes on Obot's setup and `{workr}` from his notes, and added the first view with its captions. On 20 December Jeremy rewrote the introduction and asked for a timeline, a footnote on other tools, a series page and one new view a day; Claude Code built the timeline (Sonnet 5.5), the five later views with their captions and lead-in lines, the short script that shows one more view each day, and the series page (Opus 5.5), fixed one heading and rewrote the summary line. The view headings, captions and lead-in lines are Claude's words.
