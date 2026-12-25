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
summary: Tested whether a simple soil-texture rule can draft the plot-level conservation
  treatments in watershed project reports, and whether it carries from one watershed to
  the next, with a wider check across 13 sub-watersheds in Karnataka. In review.
drawing: transfer
approach: [learn]
papers: [disoil-2026-bunding-rule-transfer]
---

**Context:** In India's watershed programs, every parcel gets a soil-and-water conservation treatment in a detailed project report (DPR), usually some kind of bund or trench. These reports are drafted largely by hand, which delays investment.

**Approach:** Took a transparent soil-texture rule from the soil-based recommendations for one watershed (Mallyanupura, 4,218 labelled soil–parcel units) and applied it unchanged to the works entries of neighbouring Harave (2,708 parcels). Then compared recommended bund types across 13 sub-watersheds, with random forests trained locally and on the other twelve.

**What was found:**
- The rule describes every labelled unit in the plan it was read from. That is a description, not a test
- Applied unchanged to Harave, it agreed on 83.8% of parcels, below the 91.9% you get by giving every parcel the most common treatment. Classifiers trained in Mallyanupura made the same predictions as the rule
- Across the 13 sub-watersheds, the rule agreed with the recommended bund type on 72.2% of the labelled farmland area on average, similar to always choosing the most common local type (71.8%)
- Models trained locally reached 83.0%, against 64.1% when trained on the other twelve

**What it means:** Existing plans and soil surveys could give planners a starting draft, but it needs a local check. Agreement with a plan does not show that the structures control erosion.

**Status:** In review at *Discover Soil* (Springer Nature). With P. Ranganath, S. Dharumarajan, S. Murthy, L. Ruiz and S. Muddu.
