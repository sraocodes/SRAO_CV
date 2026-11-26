---
title: Transferability of Soil-Based Conservation Treatment Rules (REWARD Project)
date: '2025-01-01'
period: 2025–Present
theme: water
weight: 6
featured: false
institution: Indian Institute of Science
role: Research Associate
methods:
- Decision Support
- Land Resource Inventory
- Spatial Cross-validation
summary: Tested whether a simple soil-texture rule can draft the parcel-level conservation
  treatments in watershed project reports, and whether it carries from one watershed to
  the next, across three Karnataka watersheds. Under review.
---

**Context:** In India's watershed programs, every parcel gets a soil-and-water conservation treatment in a detailed project report (DPR), usually some kind of bund or trench. These reports are drafted largely by hand, which delays investment.

**Approach:** Took a transparent soil-texture rule from one expert DPR (Mallyanupura, 4,245 parcels). Applied it unchanged to the neighbouring Harave watershed and to Jantapur, a vertisol watershed about 450 km north. Compared it with logistic-regression and random-forest classifiers using leave-one-micro-watershed-out validation, and coarsened the soil map to see which decisions depend on its resolution.

**What was found:**
- The rule matched 99.4% of parcels in the plan it was built from. That is an in-sample reconstruction, not a prediction
- Applied unchanged to Harave, it matched 85.2%, below the 94.0% you get by giving every parcel the most common treatment. Two causes: the texture-to-treatment convention differs between watersheds, and Harave uses treatments the source plan never contains
- The learned classifiers did no better than the rule, either on transfer or after local re-calibration
- Erosion and slope classes already in the land-resource inventory picked out the two minority treatments well enough to rank parcels for field review

**Status:** Under review at *Environmental Management* (Springer). With P. Ranganath, S. Dharumarajan, S. Murthy, L. Ruiz and S. Muddu.
