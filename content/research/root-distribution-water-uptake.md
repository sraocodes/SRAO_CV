---
title: When Root Distribution Changes Simulated Water Uptake
date: '2026-02-01'
period: '2026'
theme: crops
weight: 2
featured: false
institution: Independent research
role: Sole author
methods:
- AgroC
- Root water uptake modelling
- 45 seasons of weather data
summary: Crop models have to assume how roots are spread with depth, and it is rarely measured.
  This work shows how to tell, from one simulation, whether that assumption changes the answer.
  Accepted in Plant and Soil.
drawing: profiles
approach: [simulate]
papers: [pls-2026-root-distribution]
---

**The problem:** Most crop models describe roots as a fixed profile with depth. That profile is one of the least measured inputs, so it helps to know when it matters.

**Approach:** Compared pairs of root profiles with the same depth and the same total amount of root, differing only in how the roots are spread. Under the uptake formulation used in AgroC, the difference in seasonal water use splits exactly into two parts: a direct part, which can be computed from one reference simulation, and a feedback through the soil water. This was evaluated over 45 single-season simulations driven by 1981–2025 weather at Patancheru, India, with three drought-response settings.

**What was found:**
- The direct part made up a median of 72% of the difference across the smooth profiles tested, and predicted its direction in 99% of cases
- Root distribution matters when dryness varies with depth in the same layers where the profiles differ
- Average seasonal dryness was a poor guide

**What it is for:** Deciding when better root measurements, or a more detailed root model, are likely to change a simulation.

**Status:** Accepted in *Plant and Soil*, 2026.
