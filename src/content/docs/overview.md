---
title: Project overview
description: What SplatBot aims to do, and how this documentation is organized.
section: Start here
order: 1
---

SplatBot is Ben Webster's capstone project: a small wheeled robot intended to navigate a room and capture visual data for a 3D Gaussian Splatting model of the space.

The intended Python pipeline uses COLMAP and gsplat to turn captured images into a reconstructed scene. This website records the build as it develops; it does not yet present validated performance or final results.

## The intended workflow

![Illustrative workflow: robot capture, image processing with COLMAP, and Gaussian reconstruction.](/media/pipeline.svg)

## Explore the documentation

- [Hardware inventory](/docs/hardware/): components, connections, and assembly notes.
- [Software](/docs/software/): the code and environment behind the system.
- [Data capture](/docs/data-capture/): recording procedures and observations.
- [Reconstruction](/docs/reconstruction/): the image-to-scene pipeline.
- [Progress log](/progress/): dated updates and experiments.

## Documentation status

The site structure is ready for ongoing updates. Subsystem pages contain clearly marked prompts until project-specific details are recorded.

For instructions on editing these files, see [Writing documentation](/docs/authoring/).
