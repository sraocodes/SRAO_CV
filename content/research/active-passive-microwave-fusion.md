---
title: Active-Passive Microwave Fusion for Decadal Soil Moisture Monitoring
date: '2025-01-01'
period: 2025–Present
theme: water
weight: 3
featured: true
institution: Indian Institute of Science
role: Research Associate
methods:
- Sentinel-1 SAR / SMAP
- Sensor Fusion
- Time-series Analysis
summary: Fused Sentinel-1 SAR with SMAP-400m passive microwave to bridge the systematic
  monsoon data gap in passive retrievals, producing a decade-long continuous soil moisture
  record (2016–2026) for a 5400-ha watershed in Karnataka, tested at 20 further watersheds.
  Manuscript in preparation.
figure: images/satellite.png
figure_alt: Satellite Earth observation feeding computational analysis
approach: [satellite, learn]
papers: [vzj-2026-smap-400m-karnataka, prep-smap-gap-reconstruction]
---

**Problem:** The VIIRS-downscaled 400 m SMAP product (SMAP-400m) returns valid retrievals on only about 11% of monsoon days over the Harave watershed, against 63% in the dry season — precisely when hydrology is most active. Cloud cover blocks the optical downscaling inputs; this is a loss of the downscaled product, not of the native L-band observations.

**How good is the product itself?** A companion study led by Anjali P. Shaju, on which I am a co-author, checked SMAP-400m against field measurements in 19 Karnataka micro-watersheds during 2023 and 2024. Agreement was moderate overall (median R = 0.59), better in sandy soils and weaker in clay. Accepted in *Vadose Zone Journal*, December 2026.

**Approach:** Calibrated a dry-season empirical transfer function between Sentinel-1 VV backscatter and SMAP-400m soil moisture, selected from four functional forms using the Bayesian Information Criterion and validated by leave-one-year-out cross-validation.

**Key Findings:**
- Reconstruction beats temporal interpolation once gaps exceed about two weeks, and the advantage widens in the monsoon
- Reliable at watershed and monthly scale; it does not recover 400 m spatial pattern
- The decade shows a rainfall-adjusted wetting trend, reported as an association rather than a measured gain in soil-water storage
- Linear model retained for operational use (yields absolute volumetric estimates)
- Sentinel-2 NDVI did not improve calibration — vegetation structure already embedded in SMAP-400m via VIIRS leaf area index
- Fused record validated against independent rainfall and TDR observations in adjacent Mallaiinupura watershed without recalibration

**Output:** 129-month continuous monthly soil moisture record, 2016–2026, covering 58 monsoon months where SMAP-400m was unavailable.

**Regional transfer:** Re-calibrated locally at 20 further Karnataka watersheds; it met the calibration criterion at six, four of which kept positive held-out skill — more often in sandy and loam soils than clay.

**Status:** Manuscript in preparation. With A. P. Shaju, B. Fang, V. Lakshmi, L. Ruiz and S. Muddu.
