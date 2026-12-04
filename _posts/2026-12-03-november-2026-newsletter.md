---
title: "November 2026 Newsletter"
author: "Jeremy Wildfire"
excerpt: "The first monthly newsletter: 36 releases across my side projects and OpenRBQM, how Sim Study started with one prompt on Thanksgiving morning, and what I'm reading, watching and playing."
tags: Newsletter ClinicalTrials OpenSource RBQM AI
date: "2026-12-03"
image: /assets/img/sim-study-share.png
---

<h2 id="intro">Intro</h2>

I'm going to experiment with a monthly newsletter about AI and open source in clinical trials. This is the first one! Working on the [keynote](/keynote/) was a really fun way to learn a lot about working with AI, and I want to keep that up! For the newsletter, I'll write this intro about whatever's on my mind, work with [OrangeBot](/about/#orangebot) to provide updates on active projects, and share recommended reading (and maybe a book or movie rec as well).[^ai]

This month has 2 big project updates and a bunch of recommendations. Let me know if you like the format! Feedback very welcome. Happy December!

## Project Updates

36 releases across 11 packages in one month?! W. T. Actual. F. Updates on AI side projects and OpenRBQM below.

### Side Projects: Clinical Trials + AI Experiments

Most of the month's "just for fun" AI-heavy work was done over Thanksgiving break, building toward the functional prototype for Sim Study. I'm excited about this one, and have lots more ideas. Hoping to dig in more over a nice 3-week (!!!) extended Christmas break. Agents wrote all the code here; I just reviewed outputs and steered. In all, 26 releases across 6 projects.

<div class="nl-feat nl-feat-c">
<p class="nl-ribbon"><span>&#9733; Featured release</span><span>Sim Study &middot; v0.1.0 &rarr; v0.4.1</span></p>
<a class="nl-feat-img" href="https://jwildfire.github.io/sim.study/" rel="noopener"><img src="https://jwildfire.github.io/sim.study/docs/sim-study-demo.gif" alt="Sim Study playing the CDISC pilot study, with Orange the cat captioning each department"></a>
<div class="nl-feat-text"><p><strong><a href="https://jwildfire.github.io/sim.study/" rel="noopener">Sim Study</a></strong> is a simulated clinical trial you can play, pause and speed up, drawn as a small city with the sites around the edge. Read more about it in <a href="/2026/11/29/sim-study-press-play-on-a-clinical-trial.html">Sim Study: Press Play on a clinical trial</a>!</p><p>I'd stayed up late listening to podcasts about Recursive Self Improvement (like <a href="https://youtu.be/1NHPDzpfR6Y">this one from Dwarkesh Patel</a>, which goes with <a href="https://www.dwarkesh.com/p/rsi">this post</a>) the night before Thanksgiving, and started the project with this half-formed idea of a prompt to OrangeBot on Thanksgiving Day at 6:16 am:</p><div class="nl-chat"><p class="nl-msg nl-me"><span class="nl-who">Jeremy · Thanksgiving, 6:16 am</span>I want to make a full clinical trial development gsimulation environment. Daily raw data cuts for data cleaning. Weekly operational snapshots with safety and RBQM evaluation. Analysis and csr at the end. All run with realistic simulated data. Goal is a fully compliant trial with all of the outcomes needed for a submission. Once we can do a trial, we can expand to portfolio and company simulations. Maybe use the pixel office simulation framework for some of this. Maybe call it sim study and give the game component a sim city look and feel. Basically it puts a play pause button on the study builder and viz frameworks (with speed options). Enough here that you can build out a prototype that I can react to now?</p><p class="nl-msg nl-bot"><span class="nl-who">OrangeBot · 22 minutes later</span>The prototype is done.</p><p class="nl-msg nl-me"><span class="nl-who">Jeremy · 6:38 am</span>Love it. Wire in the frameworks. Set up sim.study on my GitHub and work it into my builder blog post.</p></div><p>Then I proceeded to iterate for the next 3 days with Fable 5.2 before posting about it on Sunday. All told, my agents burned through something like 3 billion tokens that week. Doing this a year ago would've been ... well, it would've been impossible. I find it disorienting that this is how programming works now. But it's also pretty cool sometimes.</p><p class="nl-links"><a href="https://github.com/jwildfire/sim.study" rel="noopener"><svg class="nl-gh" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg> GitHub</a> <a href="https://jwildfire.github.io/sim.study/" rel="noopener">Demo <span aria-hidden="true">&rarr;</span></a> <span class="nl-rel">Release notes: <a href="https://github.com/jwildfire/sim.study/releases/tag/v0.1.0" rel="noopener">v0.1.0</a> <a href="https://github.com/jwildfire/sim.study/releases/tag/v0.2.0" rel="noopener">v0.2.0</a> <a href="https://github.com/jwildfire/sim.study/releases/tag/v0.3.0" rel="noopener">v0.3.0</a> <a href="https://github.com/jwildfire/sim.study/releases/tag/v0.3.1" rel="noopener">v0.3.1</a> <a href="https://github.com/jwildfire/sim.study/releases/tag/v0.3.2" rel="noopener">v0.3.2</a> <a href="https://github.com/jwildfire/sim.study/releases/tag/v0.3.3" rel="noopener">v0.3.3</a> <a href="https://github.com/jwildfire/sim.study/releases/tag/v0.3.4" rel="noopener">v0.3.4</a> <a href="https://github.com/jwildfire/sim.study/releases/tag/v0.4.0" rel="noopener">v0.4.0</a> <a href="https://github.com/jwildfire/sim.study/releases/tag/v0.4.1" rel="noopener">v0.4.1</a></span></p></div>
</div>

<div class="nl-pkg">
<a class="nl-thumb" href="https://jwildfire.github.io/study.builder/" rel="noopener"><img src="/assets/img/projects/study-builder.jpg" alt="The study.builder home page: a six-step diagram of how a simulated study is made" width="800" height="500" loading="lazy"></a>
<div class="nl-body">
<p><strong><a href="https://jwildfire.github.io/study.builder/" rel="noopener">study.builder</a></strong> simulates a clinical trial in the browser with gsm.datasim and R (webR). It started as a tab in safety.viz's demo and had its first release on 24 November; ten releases later, it's at v0.7.0. It's still a ways from a v1.0 release, but I have landed on 3 standard views: study list, study builder and study overview. Planning a full write-up on this one soon.</p>
<p class="nl-links"><a href="https://github.com/jwildfire/study.builder" rel="noopener"><svg class="nl-gh" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg> GitHub</a> <a href="https://jwildfire.github.io/study.builder/" rel="noopener">Demo <span aria-hidden="true">&rarr;</span></a> <span class="nl-rel">Release notes: <a href="https://github.com/jwildfire/study.builder/releases/tag/v0.1.0" rel="noopener">v0.1.0</a> <a href="https://github.com/jwildfire/study.builder/releases/tag/v0.3.0" rel="noopener">v0.3.0</a> <a href="https://github.com/jwildfire/study.builder/releases/tag/v0.3.1" rel="noopener">v0.3.1</a> <a href="https://github.com/jwildfire/study.builder/releases/tag/v0.4.0" rel="noopener">v0.4.0</a> <a href="https://github.com/jwildfire/study.builder/releases/tag/v0.5.0" rel="noopener">v0.5.0</a> <a href="https://github.com/jwildfire/study.builder/releases/tag/v0.5.1" rel="noopener">v0.5.1</a> <a href="https://github.com/jwildfire/study.builder/releases/tag/v0.5.2" rel="noopener">v0.5.2</a> <a href="https://github.com/jwildfire/study.builder/releases/tag/v0.6.0" rel="noopener">v0.6.0</a> <a href="https://github.com/jwildfire/study.builder/releases/tag/v0.6.1" rel="noopener">v0.6.1</a> <a href="https://github.com/jwildfire/study.builder/releases/tag/v0.7.0" rel="noopener">v0.7.0</a></span></p>
</div>
</div>

<div class="nl-pkg">
<a class="nl-thumb" href="https://jwildfire.github.io/safety.viz/" rel="noopener"><img src="/assets/img/projects/safety-viz.jpg" alt="The safety.viz gallery of interactive safety charts" width="800" height="500" loading="lazy"></a>
<div class="nl-body">
<p><strong><a href="https://jwildfire.github.io/safety.viz/" rel="noopener">safety.viz</a></strong> is the JavaScript library of safety charts built for the keynote. Four releases, v1.11.3 to v1.14.0, cleaned up some plumbing. The biggest change was separating the full study demo framework into its own repo, <code>study.viz</code>.</p>
<p class="nl-links"><a href="https://github.com/jwildfire/safety.viz" rel="noopener"><svg class="nl-gh" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg> GitHub</a> <a href="https://jwildfire.github.io/safety.viz/" rel="noopener">Demo <span aria-hidden="true">&rarr;</span></a> <span class="nl-rel">Release notes: <a href="https://github.com/jwildfire/safety.viz/releases/tag/v1.11.3" rel="noopener">v1.11.3</a> <a href="https://github.com/jwildfire/safety.viz/releases/tag/v1.12.0" rel="noopener">v1.12.0</a> <a href="https://github.com/jwildfire/safety.viz/releases/tag/v1.13.0" rel="noopener">v1.13.0</a> <a href="https://github.com/jwildfire/safety.viz/releases/tag/v1.14.0" rel="noopener">v1.14.0</a></span></p>
</div>
</div>

<div class="nl-pkg">
<a class="nl-thumb" href="https://jwildfire.github.io/study.viz/" rel="noopener"><img src="/assets/img/projects/study-viz.jpg" alt="The study.viz page for reviewing one study in one place" width="800" height="500" loading="lazy"></a>
<div class="nl-body">
<p><strong><a href="https://jwildfire.github.io/study.viz/" rel="noopener">study.viz</a></strong> is the new home for reviewing one study in one place: safety.viz's charts, bio.viz's biomarker charts, and an RBQM tab that runs gsm's site metrics in the browser. Its first release, v0.1.0, came on 28 November, and it can open study.builder's simulated studies. Files you load are read in the browser and never uploaded.</p>
<p class="nl-links"><a href="https://github.com/jwildfire/study.viz" rel="noopener"><svg class="nl-gh" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg> GitHub</a> <a href="https://jwildfire.github.io/study.viz/" rel="noopener">Demo <span aria-hidden="true">&rarr;</span></a> <span class="nl-rel">Release notes: <a href="https://github.com/jwildfire/study.viz/releases/tag/v0.1.0" rel="noopener">v0.1.0</a></span></p>
</div>
</div>

<div class="nl-pkg">
<a class="nl-thumb" href="https://jwildfire.github.io/bio.viz/" rel="noopener"><img src="/assets/img/projects/bio-viz.jpg" alt="The bio.viz page of biomarker charts" width="800" height="500" loading="lazy"></a>
<div class="nl-body">
<p><strong><a href="https://jwildfire.github.io/bio.viz/" rel="noopener">bio.viz</a></strong> draws charts for biomarker data. v0.4.1 changes only the license: bio.viz is now under the Apache License 2.0, like gsm.safety, gsm.bio and open.csr.</p>
<p class="nl-links"><a href="https://github.com/jwildfire/bio.viz" rel="noopener"><svg class="nl-gh" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg> GitHub</a> <a href="https://jwildfire.github.io/bio.viz/" rel="noopener">Demo <span aria-hidden="true">&rarr;</span></a> <span class="nl-rel">Release notes: <a href="https://github.com/jwildfire/bio.viz/releases/tag/v0.4.1" rel="noopener">v0.4.1</a></span></p>
</div>
</div>

<div class="nl-pkg">
<a class="nl-thumb" href="https://jwildfire.github.io/gsm.safety/" rel="noopener"><img src="/assets/img/projects/gsm-safety.jpg" alt="The gsm.safety documentation site with its gallery of safety widgets" width="800" height="500" loading="lazy"></a>
<div class="nl-body">
<p><strong><a href="https://jwildfire.github.io/gsm.safety/" rel="noopener">gsm.safety</a></strong> brings safety visualizations into Good Statistical Monitoring workflows. v1.2.0 catches up with safety.viz v1.12.0 and rebuilds the safety census as twelve metrics, each shown with its own denominator. The death count now reads both the death records and discontinuations due to death.</p>
<p class="nl-links"><a href="https://github.com/jwildfire/gsm.safety" rel="noopener"><svg class="nl-gh" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg> GitHub</a> <a href="https://jwildfire.github.io/gsm.safety/" rel="noopener">Demo <span aria-hidden="true">&rarr;</span></a> <span class="nl-rel">Release notes: <a href="https://github.com/jwildfire/gsm.safety/releases/tag/v1.2.0" rel="noopener">v1.2.0</a></span></p>
</div>
</div>

### OpenRBQM

My team at work is in the midst of a massive sprint to finish up our 2026 [OpenRBQM](https://openrbqm.github.io/)[^rbqm] roadmap. We had 2 major releases across multiple packages, with another even bigger release planned in December. Planning more posts and a website refresh for the project soon, hopefully early next year. The whole team working on this is just incredible, by the way. I'll be sharing some of their posts here in the future as well. Total of 10 releases across 5 packages.

<div class="nl-pkg">
<a class="nl-thumb" href="https://gilead-public.github.io/gsm.kri/" rel="noopener"><img src="/assets/img/projects/gsm-kri.jpg" alt="The gsm.kri documentation site" width="800" height="500" loading="lazy"></a>
<div class="nl-body">
<p><strong><a href="https://gilead-public.github.io/gsm.kri/" rel="noopener">gsm.kri</a></strong> v1.8.0 and v1.9.0 add two new reports. IP Monitoring covers IP non-starters and premature treatment discontinuation, with a new interactive report and country metrics for each. Repeat Measurements counts runs of identical vital-sign measurements by site and country. The Premature Deaths report gains a Fatal AE Listing.</p>
<p class="nl-links"><a href="https://github.com/Gilead-Public/gsm.kri" rel="noopener"><svg class="nl-gh" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg> GitHub</a> <a href="https://gilead-public.github.io/gsm.kri/" rel="noopener">Docs <span aria-hidden="true">&rarr;</span></a> <span class="nl-rel">Release notes: <a href="https://github.com/Gilead-Public/gsm.kri/releases/tag/v1.8.0" rel="noopener">v1.8.0</a> <a href="https://github.com/Gilead-Public/gsm.kri/releases/tag/v1.9.0" rel="noopener">v1.9.0</a></span></p>
</div>
</div>

<div class="nl-pkg">
<a class="nl-thumb" href="https://gilead-public.github.io/gsm.datasim/" rel="noopener"><img src="/assets/img/projects/gsm-datasim.jpg" alt="The gsm.datasim documentation site" width="800" height="500" loading="lazy"></a>
<div class="nl-body">
<p><strong><a href="https://gilead-public.github.io/gsm.datasim/" rel="noopener">gsm.datasim</a></strong> v2.1.0 and v2.2.0: simulated vital signs and IP non-starter and discontinuation scenarios, and longitudinal snapshots that now build on the one before instead of starting over. As of v2.2.0 it builds and publishes the shared synthetic test data the other gsm packages use. This one is a key foundational piece of the Sim Study work above.</p>
<p class="nl-links"><a href="https://github.com/Gilead-Public/gsm.datasim" rel="noopener"><svg class="nl-gh" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg> GitHub</a> <a href="https://gilead-public.github.io/gsm.datasim/" rel="noopener">Docs <span aria-hidden="true">&rarr;</span></a> <span class="nl-rel">Release notes: <a href="https://github.com/Gilead-Public/gsm.datasim/releases/tag/v2.1.0" rel="noopener">v2.1.0</a> <a href="https://github.com/Gilead-Public/gsm.datasim/releases/tag/v2.2.0" rel="noopener">v2.2.0</a></span></p>
</div>
</div>

<div class="nl-pkg">
<a class="nl-thumb" href="https://gilead-public.github.io/gsm.core/" rel="noopener"><img src="/assets/img/projects/gsm-core.jpg" alt="The gsm.core documentation site" width="800" height="500" loading="lazy"></a>
<div class="nl-body">
<p><strong><a href="https://gilead-public.github.io/gsm.core/" rel="noopener">gsm.core</a></strong> v1.3.2 and v1.4.0: the test data now downloads on first use from gsm.datasim's published builds instead of shipping inside the package, and a new experimental <code>Input_Rate_Dist()</code> breaks a metric down by category as part of the analytics pipeline. We've got some nice new stuff planned using this functionality ...</p>
<p class="nl-links"><a href="https://github.com/Gilead-Public/gsm.core" rel="noopener"><svg class="nl-gh" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg> GitHub</a> <a href="https://gilead-public.github.io/gsm.core/" rel="noopener">Docs <span aria-hidden="true">&rarr;</span></a> <span class="nl-rel">Release notes: <a href="https://github.com/Gilead-Public/gsm.core/releases/tag/v1.3.2" rel="noopener">v1.3.2</a> <a href="https://github.com/Gilead-Public/gsm.core/releases/tag/v1.4.0" rel="noopener">v1.4.0</a></span></p>
</div>
</div>

<div class="nl-pkg">
<a class="nl-thumb" href="https://gilead-public.github.io/gsm.mapping/" rel="noopener"><img src="/assets/img/projects/gsm-mapping.jpg" alt="The gsm.mapping documentation site" width="800" height="500" loading="lazy"></a>
<div class="nl-body">
<p><strong><a href="https://gilead-public.github.io/gsm.mapping/" rel="noopener">gsm.mapping</a></strong> v1.2.0 and v1.3.0: the mappings behind the new metrics, including a vital signs domain and the fatal adverse event fields.</p>
<p class="nl-links"><a href="https://github.com/Gilead-Public/gsm.mapping" rel="noopener"><svg class="nl-gh" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg> GitHub</a> <a href="https://gilead-public.github.io/gsm.mapping/" rel="noopener">Docs <span aria-hidden="true">&rarr;</span></a> <span class="nl-rel">Release notes: <a href="https://github.com/Gilead-Public/gsm.mapping/releases/tag/v1.2.0" rel="noopener">v1.2.0</a> <a href="https://github.com/Gilead-Public/gsm.mapping/releases/tag/v1.3.0" rel="noopener">v1.3.0</a></span></p>
</div>
</div>

<div class="nl-pkg">
<a class="nl-thumb" href="https://gilead-public.github.io/gsm.reporting/" rel="noopener"><img src="/assets/img/projects/gsm-reporting.jpg" alt="The gsm.reporting documentation site" width="800" height="500" loading="lazy"></a>
<div class="nl-body">
<p><strong><a href="https://gilead-public.github.io/gsm.reporting/" rel="noopener">gsm.reporting</a></strong> v1.1.8 and v1.1.9: a new distributions table for those category breakdowns, and it no longer depends on gsm.kri.</p>
<p class="nl-links"><a href="https://github.com/Gilead-Public/gsm.reporting" rel="noopener"><svg class="nl-gh" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg> GitHub</a> <a href="https://gilead-public.github.io/gsm.reporting/" rel="noopener">Docs <span aria-hidden="true">&rarr;</span></a> <span class="nl-rel">Release notes: <a href="https://github.com/Gilead-Public/gsm.reporting/releases/tag/v1.1.8" rel="noopener">v1.1.8</a> <a href="https://github.com/Gilead-Public/gsm.reporting/releases/tag/v1.1.9" rel="noopener">v1.1.9</a></span></p>
</div>
</div>

## Recommendations

### Articles

I read about AI all the time and have cobbled together a reading list of articles I like in Apple Reminders, saved via (1) a little Chrome plugin I vibed up or (2) a text to Claude. The Chrome plugin also lets me post articles to my website, but I haven't done that much yet. The 3 places I visit directly most days are [Hacker News](https://news.ycombinator.com/) and [Simon Willison's blog](https://simonwillison.net/) (on laptop) and [Substack](https://substack.com/) (on phone).

For this month, I'll mostly just redirect you to this article: **[AI Reading List: New Ways of Working](/2026/11/13/ai-reading-list-ways-of-working.html)** (13 November). It's a round-up of what I'd saved over the last few months on how people work with AI agents, in three parts: code review at volume, agentic engineering practices (skills, CLIs, MCP, memory, loops), and agents as co-workers.

A few articles I flagged after that post:

- **[The Organizational AI Gap](https://www.oneusefulthing.org/p/the-organizational-ai-gap)** - Ethan Mollick, One Useful Thing. Argues that AI is still mostly a one-person tool, and sketches the ways organizations might use it together instead.
- **[AI is moving way too fast](https://www.natesilver.net/p/ai-is-moving-way-too-fast)** - Nate Silver, Silver Bulletin. I've been a Nate Silver follower forever and liked his take on AI. "Uncanny" is a great word to describe it.[^nate]

### A book, a movie, a show and a game

I've got 4 official recommendations from across the media spectrum this month.

- **A Book** - I just finished listening to **Exit Party** by Emily St. John Mandel and really liked it right up until the ending, which was a slight letdown! Great book overall from one of my favorite authors.
- **A Movie** - I finally watched **You Can See Everything** and it was as good as advertised and definitely changed the way I think about the Theranos situation. Ask me about it if you want to hear me ramble on even more than I usually do about AI.
- **A Show** - **Slow Horses**. The most recent season was a 9 out of 10 on the "this is just totally ridiculous" scale, which is just the perfect place for grumpy Gary Oldman and friends to operate. So good.
- **A Game** - I really want to play the new Zelda but haven't had time, so for now I'll recommend a mindless puzzle called **Get Color** from Apple Arcade that scratches my ADHD for 5-minute bursts in just the right way.

---

That's November. If you're building anything in this space, or want to try Sim Study with your team, I'd love to hear about it.

[^ai]: **AI collaboration note** — Jeremy set the structure and wrote the intro, the Sim Study story, the commentary and the recommendations. Claude Code sessions (Opus for the first draft, Fable 5.2 for the clean-up) drafted the release summaries from public release notes, filled in the links, the counts and the thumbnails, and fixed typos. Jeremy edited the result before publication.

[^rbqm]: Since this is the first newsletter, here's a brief RBQM blurb: [OpenRBQM](https://openrbqm.github.io/) is a PHUSE pre-competitive collaboration on open-source software for risk-based quality management in clinical trials, built around the gsm family of R packages.

[^nate]: I was actually an intern at Baseball Prospectus back in college, when he was there! Never met him though.
