---
title: Initial project proposal
description: The original Autonomous Room Scanner proposal, preserved as a record of the project's starting scope.
date: 2026-09-21
---

> **Historical proposal — September 21, 2026.** The project's scope has changed since this proposal was submitted. The goals, hardware choices, technical assumptions, and target dates below reflect the original plan, and do not describe the current implementation or completed work.

[Download the complete original project proposal (PDF)](/downloads/2026-09-21-initial-project-proposal.pdf)

The following is a summary of the original proposal. The PDF preserves the full submitted document, including its references and proposal-template guidance.

## Autonomous Room Scanner

The initial proposal was submitted by Ben Webster for CS 480W, with Fred Agbo listed as faculty advisor.

The motivation was to reduce the manual effort involved in scanning a room. Creating a usable 3D scan requires images from many positions and angles; a small wheeled robot could help capture those images and support reconstruction using Gaussian Splatting. The project also offered a way to explore computer vision through robotics.

The proposed system paired a camera-equipped robot with an external computer. The robot would capture images while being piloted from a nearby laptop, with autonomous room traversal as a possible extension. Reconstruction would run on the external computer, and the resulting scene could be imported into software such as Unity or Blender.

## Original goals and boundaries

The must-have goals were:

- Build a camera-equipped vehicle that could be manually piloted around a room.
- Send camera output to an external computer for reconstruction with COLMAP and Gaussian Splatting, producing a scene usable in Unity.
- Stream a lower-resolution live video feed while the robot moved.

Stretch goals included a servo-controlled camera that could pan vertically, a camera mast, two or three cameras, and autonomous navigation using a Roomba-style traversal algorithm.

The proposal excluded camera positioning that adapted intelligently to the surroundings, advanced navigation sensors such as LiDAR, and automatically removing people from the reconstructed scene.

## Proposed technical approach

### Hardware

The original hardware plan called for a chassis with four wheels and TT motors, potentially using Mecanum wheels for omnidirectional movement. The intent was to assemble the control system rather than use a kit that abstracted away the hardware programming work.

A Raspberry Pi 4 Model B was initially considered for onboard computing. The camera choice was still tentative, including standard versus wide-angle options and whether wide-angle distortion would affect reconstruction. The original PDF records the camera model terminology and specifications considered at that time.

The motor-driver options included an L298N module and the Adafruit DC & Stepper Motor HAT, with the latter favored for controlling four motors. Separate power supplies were planned for the Raspberry Pi and motor driver. Storage and soldering supplies were also anticipated.

### Software

- **Python:** onboard control and the reconstruction pipeline.
- **COLMAP / pycolmap and hloc:** image processing and point-cloud generation, with GPU acceleration to be investigated.
- **gsplat or Nerfstudio:** Gaussian Splatting reconstruction.
- **WebSockets over Wi-Fi:** communication between the robot and an external computer, including remote control.
- **Autonomous navigation:** a tentative semi-random traversal strategy, subject to further research and coverage testing.

The proposal aimed to explore an alternative to manually capturing a room with a smartphone or using expensive professional scanning equipment. Its expectations about quality, speed, and convenience were motivations to investigate, rather than measured results.

## Original milestones

These were the proposal's target dates. Every milestone was marked **Not Started** in the submitted document.

| Target date | Planned deliverable |
| --- | --- |
| October 5, 2026 | A COLMAP and Gaussian Splatting MVP using manually captured images |
| October 12, 2026 | Purchase all necessary hardware |
| November 2, 2026 | Assemble a driveable robot |
| November 16, 2026 | Implement remote control |
| November 30, 2026 | Implement image capture and uploading |

The broader sequence was to establish the reconstruction pipeline, purchase and assemble the hardware, implement remote control, capture images at intervals while moving, transfer them to the external computer, and then explore stretch goals.

## Anticipated challenges

**Reconstruction runtime and GPU support.** The proposal identified compute time and AMD GPU compatibility as risks. The initial plan was to investigate ROCm and test the balance between image count, reconstruction quality, and runtime.

**Camera height and scene coverage.** A camera close to the ground might miss tabletops and shelves. Proposed experiments included a mast roughly three to four feet above the robot, cameras at two different heights, or a servo to change the camera angle.

## Expected deliverables and support

The original intended deliverables were a camera-equipped robot, a COLMAP and Gaussian Splatting pipeline using its images, a public GitHub repository, and a final report.

The plan relied on open-source software. It also identified Professor Rachel Brown as a potential source of computer vision guidance and Professor Calvin Deutschbein for hardware-level programming support.

## References from the proposal

- Bernhard Kerbl, Georgios Kopanas, Thomas Leimkuehler, and George Drettakis. 2023. *3D Gaussian Splatting for Real-Time Radiance Field Rendering*. ACM Transactions on Graphics 42, 4, 1–14. [DOI](https://doi.org/10.1145/3592433).
- [COLMAP: Structure-from-Motion and Multi-View Stereo](https://github.com/colmap/colmap), retrieved September 21, 2026.
