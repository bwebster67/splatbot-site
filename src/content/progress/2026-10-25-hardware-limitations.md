---
title: Considering hardware limitations before purchasing
description: Considering mast stability, clearance, and the scope of navigation and reconstruction work.
date: 2026-10-25
---

## Will the robot be able to handle the weight and imbalance of a mast?

i think so! look into further and consider heavier and wider chassis

## How will a mast-equipped robot avoid going under tables?

May be able to do a (likely manual) first-pass with the robot around the room with no mast to map the room, construct and then attach the mast for the construction (or have a telescoping one if you have time to get super fancy.)

## Might be time to make a big decision

I think mapping and then navigating the space is a serious challenge. So is implementing gsplat by myself. Even if I implement gsplat on my own, I will still need to navigate around the room. Might have to pick my battles here. The COLMAP pipeline I built is not wasted effort, not only did I learn, but the scene mapping would use COLMAP anyways.
