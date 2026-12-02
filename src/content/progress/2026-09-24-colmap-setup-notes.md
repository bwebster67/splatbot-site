---
title: COLMAP setup notes and next step advice
description: Moving development to Google Colab and collecting guidance for image capture.
date: 2026-09-24
---

I’ve been struggling with ROCm and I don’t want to let that hinder my progress. I am going to switch to developing in Google Colab for now so that I can use a CUDA-enabled GPU. With the pipeline working I can transfer it to a local implementation. 

If I have the compute to do so, it might make sense to. instead of taking a series of photos on the robot, take video (or at least take more photos than I need) and then in post use some sort of algorithm to determine which ones are the “best”. I know this is possible because in a tutorial for a GUI-based GaussianSplatting software he mentioned the program does this. 

<https://youtu.be/2ZX_5bOdKjo?is=UVWryiyPybNNXWgV>

Guidelines from COLMAP docs on how to get “good” images: 

[https://colmap.github.io/tutorial.html#quickstart](https://colmap.github.io/tutorial.html#quickstart)

- Capture images with **good texture**. Avoid completely texture-less images (e.g., a white wall or empty desk). If the scene does not contain enough texture itself, you could place additional background objects, such as posters, etc.
- Capture images at **similar illumination** conditions. Avoid high dynamic range scenes (e.g., pictures against the sun with shadows or pictures through doors/windows). Avoid specularities on shiny surfaces.
- Capture images with **high visual overlap**. Make sure that each object is seen in at least 3 images – the more images the better.
- Capture images from **different viewpoints**. Do not take images from the same location by only rotating the camera, e.g., make a few steps after each shot. At the same time, try to have enough images from a relatively similar viewpoint. Note that more images are not necessarily better and might lead to a slow reconstruction process. If you use a video as input, consider down-sampling the frame rate.
- ANOTHER SITE (https://smartdatascan.com/tutorials/gaussian-splatting-windows/capturing/) SAID “Change the camera’s physical position between shots. Avoid rotating in place without translation, as this limits geometric information and may cause pose estimation to fail.”
