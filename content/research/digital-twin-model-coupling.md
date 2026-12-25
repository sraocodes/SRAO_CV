---
title: Agricultural Digital Twin Model Coupling
date: '2023-01-01'
period: 2023–2025
theme: crops
weight: 1
featured: true
institution: Forschungszentrum Jülich
role: Research Software Engineer
methods:
- C++/Fortran Integration
- Docker/HPC
- Scientific Computing
summary: Coupled 1D crop models (C/C++) with 3D functional-structural plant models
  (Fortran/CPlantBox) for the PhenoRob project, enabling realistic soil-plant-atmosphere
  simulation.
figure: images/DAA.png
figure_alt: 'Digital Agricultural Avatar: a plant and its coupled model representation'
approach: [simulate, build]
papers: [isp-2026-digital-twins, springer-2025-climate-resilient, aap-2027-uav-precision-farming]
---

**Implementation:** Coupled 1D crop models (C/C++) with 3D Functional-Structural Plant Models (Fortran/CPlantBox), enabling realistic simulation of soil-plant-atmosphere dynamics.

**Implementation:**
- Implemented loose-coupling data exchange with timestep synchronization
- Created mechanistic sink-term for AgroC using dynamic root architecture
- Built cross-platform PyQt5 GUI for model configuration
- Packaged workflows with Docker for HPC deployment

**Scientific Communication:**
- Led monthly project coordination
- Authored review paper on model coupling & digital twins (*in silico Plants* 8(1), diag002, 2026)
- Single-author paper on when the assumed root distribution changes simulated water uptake in AgroC (*Plant and Soil*, accepted 2026)
- Contributed book chapters on LLMs and UAVs in agriculture
