---
title: "Why is it so hard to get decent fake clinical trial data?"
author: "Jeremy Wildfire"
excerpt: "Everyone building open-source clinical trial tools pulls from the same handful of example studies. study.builder simulates a new one in your browser: in layers, on a protocol's schedule, month by month."
tags: ClinicalTrials OpenSource RBQM SafetyGraphics StudyBuilder SimStudy AI
series: "Sim Study, block by block"
series_part: 2
date: "2026-11-25"  # set to the actual publish date (and match the _posts/ filename) when publishing
---

<!--
DRAFT for Jeremy, written overnight on 24-25 November 2026 from his note:
"Post is about how much of a pain it is to simulate decent study data for development of oss
clinical trial tools. everyone just pulls from a handful of examples (the phuse example from
eli lilly) my teams have built at least 4 packages to solve the problem (safetydata, clindata
and now gsm.datasim)."

Updated 25 November, evening, for study.builder v0.3.1 (released that day): protocols and the
schedule of activities, the Design and Efficacy views, monthly snapshots, arms, lab results
and ECGs, the three demo pages, and the safety.viz pull request. The limits section is
rewritten to match.

Updated 28 November for study.builder v0.6.1, as part 2 of the series that opens with
"Sim Study: a clinical trial you can play" (_drafts/sim-study-a-clinical-trial-you-can-play.md):
the pages' new names, ten ready-made studies, what phase and area now do, real-looking adverse
event terms, the efficacy model, the simulator named as a modified copy, and the limits again.

Updated 7 December for study.builder v0.8.1 (released that evening), at Jeremy's word ("go ahead and
update the blog post to make it current. also add this as another 'test data framework' my team has
built: https://rhoinc.github.io/data-library/"): Rho's data library added as the first of the four;
part 1 linked now that it is published; eleven ready-made studies; the SDTM and admiral layers and
the pharmaverse check page; twelve site metrics and the monitoring study; the limits brought up to
v0.8.1 (lab dates, the flat data quality metrics, what the SDTM layer lacks). `{safetyData}`'s line
was checked against its README. `{clindata}`'s line is still from memory.

Copy edited 7 December, late evening, at Jeremy's word: fourteen small wording changes, no fact, link,
number or code changed.

Things only Jeremy can settle are marked [JEREMY: ...]. Nothing here is published: it is in
_drafts/ on a branch.
-->

[Last time]({% post_url 2026-11-29-sim-study-press-play-on-a-clinical-trial %}) I introduced [Sim Study](https://jwildfire.github.io/sim.study/), this post starts to break down how it's built in more detail - starting with the raw data simulator. If you build tools for clinical trials, you know what a pain it is to find good test data. You need data to build against, and you can't use real data. [Footnote: Developing new software typically isn't covered as primary use under patient consent. TODO add links of footnotes explaining the terms and key regulations]. So, you go looking for an example study, and you find the same one everybody else found. You start with that and then, you head down the rabbit hole ... [^ai]

## The one study we all use

Most of the open-source clinical trial world runs on a single example: the CDISC pilot study, a trial of xanomeline in Alzheimer's disease whose data Eli Lilly made public, and which PHUSE has kept in usable shape for years. [TODO add link to phuse repo]

It is a gift, and I've leaned on it for a decade. The demos for the `safety.viz` charts [TODO link] run on it. So does most of pharmaverse. But it is one study: 254 participants, one indication, one design, one set of quirks, and it's XX years old. Every chart we build is tuned, without our meaning to, to that one study.

And it stops where the public release stops. There are no site-level operational data, so it is of limited use for risk-based monitoring. There is one snapshot, so you can't watch a study grow. If you want a Phase 1 oncology study with twelve sites, you are out of luck.

My teams have tried to expand the universe of development data several times over the years: [TODO add links to all]

- **Rho's [data library](https://rhoinc.github.io/data-library/)** came first: a public set of datasets we used to test our graphics at Rho, some basic hand-rolled simulatations, some published and released, in SDTM, ADaM and the shapes each chart wanted.
- **[`{safetyData}`](https://github.com/SafetyGraphics/safetyData)** repackaged the pilot study's SDTM and ADaM data for R, so `{safetyGraphics}` had something to open on.
- **`{clindata}`** was raw data for a new one-off trial that combines data from pooled and annonomized studies with simulated operational (e.g. Queries) and metadata (e.g. Site characteristics). This expands the upon the domains provided in the CDISC Lily study in several ways are useful for monitoring tools[Footnote: we used this clindata to test the first several iterations of {gsm}]. 

While I do think `{clindata}` offered some useful improvements over the xanomeline baseline, these were all stopgap solutions the we built so that we could build specific projects. None were close to serving as a dynamic source for test data that could be used as a general tool, and as the scope of `{gsm}` started to expand beyond our 12 core metrics, we outgrew {clindata} and moved towards a more flexible framework. 

## {gsm.datasim}

{gsm.datasim} is our latest attempt at a raw data simulation framework. The package adds a bunch of features that aren't available in the static anonomyzed studies above: 

- configurable study metadata including arms, visit schedule, population, etc
- extensible domains 
- timed data snapshots
- dynamic data pipelines
[TODO: review datasim in detail and build out this list]

The pacakge generates all of our test data for OpenRBQM and is the core engine driving the data engine in sim.study [Footnote desribe the fork]. We've got extensive documentation on the package site [TODO add data]

I helped design the framework, but didn't write much of the code here, so I want to give tons of credit to the amazing team behind the package including Zelos Zhu and Laura Maxwell (the lead developer of v2) from Atorus.  

[TODO: add a demo allowing users to explore a standard datasim study snapshot by snasphot and domain by domain - probably using a tweaked version of study.builder's overview tool. Might want to work on some improvements there too ...]

## Making simulated data realistic

- gsm.datasim provides the toolkit, but that's just the first step. 
- making realitic test data needs work
- describe the process for the vitals sign domain (credit Jon)
- There's lots more to do, but AI agents have become really good at this, and I've got lots of ideas for next steps in sim.study ... 

## Whats next

This post describes how sim.study generates raw data, the next step is to integrate the upstream and downstream data streams that are needed for an end-to-end trial simulation. 

[TODO add a diagram showing M11 -> Raw data (this post) -> Standard CDISC data with {workr} (Raw+, SDTM,ADAM) -> ARD Data]

The next post in the series introduces {workr} and shows a folder of simple YAML files transforms our raw data into a reproducible clinical trial pipeline, then we'll dig in to more details about how a simulated study can add data from other domains using these tools. 


_______________

[TODO - reserve the rest of this for future posts]
I think the outline is likely to be something like

1 - {sim.study} (out)
2 - data.sim (this post)
3 - workr (next week)
4 - protocol model + study.builder
5 - gsm pipeline (metrics + reporting layer + study snapshots)
7 - reporting layer (gsm reports, safety.viz)
8 - study configuration 
9 - grail and actions 

## study.builder

Each one solved the problem in front of us and left the next one open. Simulated data is easy to make and hard to make *decent*: the tables have to agree with each other, the dates have to make sense, and somebody has to turn the raw tables into the shapes each tool actually reads.So here is attempt number five, and the first one you can use without installing anything.

> **study.builder simulates a clinical trial in your browser and hands the data to any page.**

It has three parts, and each has [a page of its own](https://jwildfire.github.io/study.builder/):

- A [**study list**](https://jwildfire.github.io/study.builder/studies.html): the studies you can have. Eleven come ready-made and open at once.
- A [**study builder**](https://jwildfire.github.io/study.builder/builder.html): describe a trial and press Build.
- A [**study viewer**](https://jwildfire.github.io/study.builder/study.html): one study, looked through, table by table and participant by participant.

All three together, right here:

<div id="study-builder-demo" style="margin: 1.5rem 0;"></div>
<script src="https://jwildfire.github.io/study.builder/study.builder.js"></script>
<script>
  StudyBuilder.mount('#study-builder-demo', {
    // A small study, so the first build is quick.
    settings: { phase: 'P1', participants: 40, sites: 4, months: 6 }
  });
</script>

Opening a ready-made study takes a second. The first build takes about a minute, because it downloads R itself (about 55 MB) and starts it in the page. After that a study takes a few seconds. No study data is sent anywhere; it all runs on your machine.

What you get back is a study in layers:

| Layer | What it is |
|---|---|
| **Raw** | Up to 20 domains, as a study database would give them: participants, sites, visits, adverse events, labs, vital signs, ECGs, deviations and more |
| **Raw.RBQM** | What `{gsm}`'s own mapping changes in raw, ready for its site metrics |
| **ADaM** | Analysis-ready tables for charts of participants: ADSL, ADAE, ADLB, ADVS, ADEG, and ADQS when a score is simulated |
| **SDTM** | Tabulation tables by pharmaverse's `{sdtm.oak}`: DM, AE and LB. Only when you ask for it |
| **ADaM (admiral)** | Analysis tables by pharmaverse's `{admiral}`, built from that SDTM: ADSL, ADAE, ADLB and a Hy's Law table. Only when you ask for it |
| **Analysis** | Statistics worked out from the data: up to twelve site-level risk metrics, adverse events by arm, and efficacy by arm with a model |
| **Reporting** | Results in the shape a chart reads |

Two of those layers are new. Last time I said I'd likely start by adding SDTM and ADaM pipelines from pharmaverse, and they are in: press SDTM or ADaM (admiral) before you build. They sit beside the light ADaM tables, not in place of them, and there is [a page](https://jwildfire.github.io/study.builder/pharmaverse.html) that runs the same functions on pharmaverse's own example data and compares the results.

The site metrics grew too. `{gsm}` has twelve, and four of them read queries, data entry and data changes. One ready-made study, built for monitoring, carries those three tables, so all twelve run on it. Every other study gets eight.

Every table says which workflow built it and what that workflow read. Every study comes with a manifest, with a checksum for each table and one key for the whole study, so the same seed always gives the same study.

## Give it a protocol

A size and a phase make a generic study. A protocol makes a particular one.

Open a [CDISC USDM](https://www.cdisc.org/usdm) study definition, the data form of an ICH M11 protocol, and the builder reads its schedule of activities: every visit, its study day and window, and what is collected there. Visits, vital signs and labs are then simulated on that schedule. You can change a visit's day or untick an activity before you build.

The pilot study's own protocol comes ready-made, which closes a small loop: the one study we all use is now also the first protocol this can follow. Four more of CDISC's example protocols come ready-made too, and each has a study already built on it. Open one in the [study viewer](https://jwildfire.github.io/study.builder/study.html):

- **Design** holds the protocol as it was read, and the schedule: the grid of visits and activities the build followed.
- **Reporting** holds efficacy, a score simulated by arm, ending in an analysis of covariance against placebo. The protocol says which score and where it is measured. The size of the effect is yours to type, because no protocol standard carries it; for the pilot, the 3.0 point difference and the 6.5 standard deviation come from the protocol's own sample size sentence.

A study built on a real protocol is still made up, and its name says so: each one starts `SIM-`.

## Watch it grow

`{gsm.datasim}` makes a study one snapshot a month. Ask for every month and the study viewer gets a snapshot picker: the same study as it stood at month two, with 24 participants, or at month seven, with 120. Every layer is rebuilt for each snapshot, site metrics included. That is the thing the pilot study can never give you.

## Standing on two packages

study.builder is a thin layer over two things my team at Gilead has open-sourced.

**[`{gsm.datasim}`](https://github.com/Gilead-Public/gsm.datasim)** does the simulating. It is plain R with no compiled code, which turns out to matter: it runs in the browser as it is, through [webR](https://docs.r-wasm.org/webr/latest/). The rule I've held to is that the builder makes no data. Every row is the simulator's; the builder is screens and glue.

One caveat. What study.builder runs is a modified copy of `{gsm.datasim}` 2.1.0: the released simulator, plus protocol schedules, arms, lab results, ECGs, scores and a little shaping by phase and area. Those additions are mine, kept at [jwildfire/gsm.datasim](https://github.com/jwildfire/gsm.datasim), and have not been reviewed by the simulator's maintainers. Every page of study.builder says so. [JEREMY: this is how the app and its README word it since v0.5.1. Change it here if you want it said differently, or if the additions have been proposed at Gilead by the time you publish.]

**[`{workr}`](https://github.com/Gilead-Public/workr)** does everything after that. It is a very simple pipeline framework: a workflow is a YAML file that says which tables it reads and which steps it runs. We built it for `{gsm}` and expected to replace it with a "real" pipeline tool. We never did. In study.builder, every table that isn't raw is made by a `{workr}` workflow, so the answer to "where did this column come from?" is always a file you can read.

That last part is the bit I'm most pleased with. The ADaM tables here are not written by code buried in a package. Each one is a short workflow file, and each column in it says where it came from and how.

## What it is not

I want to be straight about the limits, because fake data that oversells itself is worse than none.

- Every row is synthetic. A flag on a simulated site says nothing about any real one.
- Phase and therapeutic area shape the results a little: how often a lab is out of range, which adverse events are more common, how many are serious. The sizes are guesses at what is believable. They are not fitted to data and no clinician has reviewed them.
- The simulator names three therapeutic areas. A study built on an Alzheimer's protocol still says "Oncology".
- Arms, lab results and ECGs are simulated simply: a few participants on an active arm have a rise in liver tests, creatinine or QTc. A lab's toxicity grade is not worked out from its result.
- Adverse event terms are a short list written by hand. They read like real terms, and they are not MedDRA.
- Efficacy is one score by arm and visit, with one model at the last visit. Nothing is adjusted for more than one comparison.
- Nobody leaves the study early unless you ask for a share of them to, and then who leaves does not depend on how they are doing.
- The ADaM tables are a light form: enough for a chart, not for a submission. The SDTM layer is three domains, with no define.xml and no transport file.
- In a study built from a size and a phase, the raw labs table dates every result at a monthly snapshot, not at its visit, and most visits fall after the last snapshot. The SDTM and admiral tables read each lab's date from its visit instead. A study built on a protocol has the right lab dates all the way down.
- The four data quality metrics are flat. The simulator makes queries, data entry and data changes alike at every site, so nothing is ever flagged on them. They show that the workflows run.
- It is experimental. Nothing here is qualified.

Most of those are gaps in what we simulate, not in the idea, and they are next on the list.

## Use it in your own tool

This is the part I'd most like other people to pick up. One script gives any page a study:

```html
<script src="https://jwildfire.github.io/study.builder/study.builder.js"></script>
<script type="module">
  const study = await StudyBuilder.buildStudy({ participants: 200, sites: 15, months: 6 });
  study.table('adam', 'ADAE').text; // a CSV, ready for your chart
</script>
```

Or show one study in your own page, with no builder around it:

```html
<div id="study"></div>
<script type="module">
  const [preset] = await StudyBuilder.fetchPresets(
    'https://jwildfire.github.io/study.builder/presets/index.json'
  );
  const { study } = await StudyBuilder.openPreset(preset);
  StudyBuilder.mountStudy('#study', { study });
</script>
```

There is also one list of every ready-made study, for a page that only wants to offer a choice:

```js
const studies = await StudyBuilder.listStudies(
  'https://jwildfire.github.io/study.builder/studies/index.json'
);
const { study } = await StudyBuilder.openListed(studies[0]);
```

That is how [Sim Study](https://jwildfire.github.io/sim.study/) fills its Study menu, and how [study.viz](https://jwildfire.github.io/study.viz/) puts simulated studies beside the pilot study under `safety.viz`'s charts.

If you maintain an open-source clinical trial tool and you are tired of the pilot study, try pointing it at this. Tell me what's missing. The code is at [github.com/jwildfire/study.builder](https://github.com/jwildfire/study.builder).

[JEREMY: closing. A line on where this goes next (safety.viz adoption, the working group), if you want one.]

[^ai]: **AI collaboration note** — Jeremy gave the idea and the outline for this post in a few lines of chat: the pain of simulating study data, the one example everyone uses, and the packages his teams have built. Claude Code (using Fable 5.2) wrote this draft overnight from those lines and from the study.builder repository, which it had also built that week on Jeremy's direction, updated it the next evening after study.builder v0.3.1 was released, and again on 28 November for v0.6.1, when it became part 2 of this series. On 7 December Jeremy asked for it to be brought up to v0.8.1 and named Rho's data library as a fourth framework; Claude checked each statement against that release and made those changes. Jeremy has not yet edited it. [Update this note before publishing to say what Jeremy changed.]
