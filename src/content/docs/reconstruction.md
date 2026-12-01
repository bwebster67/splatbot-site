---
title: Reconstruction
description: The planned path from captured images to a Gaussian Splatting scene.
section: The system
order: 40
---

## Planned pipeline

The following diagram describes the intended workflow. It is not evidence of a completed reconstruction.

```mermaid
flowchart TD
  A[Captured images] --> B[COLMAP processing]
  B --> C[Camera poses and sparse reconstruction]
  C --> D[gsplat training]
  D --> E[Gaussian scene]
```

## Configuration and execution

**To document:** exact commands, versions, input formats, settings, and saved outputs.

## Evaluation

Add reproducible observations, failure cases, and results as they become available. Distinguish visual impressions from measured performance.
