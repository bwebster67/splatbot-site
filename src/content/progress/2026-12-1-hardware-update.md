---
title: Hardware and Scope Update
description: Overview of hardware status and adjusted scope of the project.
date: 2026-12-1
draft: false
---

## Scope Adjustment

Though I originally considered it a stretch goal, I have been too focused on ensuring some form of autonomous navigation in the end product. After meeting with Dr. Rachel Brown and Dr. Lucas Cordova to brainstorm, I've realized I can be satisfied with a less autonomous form of navigation. Limited by time (one full semester remaining), scope (as I want to ensure high quality reconstruction in the end product first and foremost), and hardware (better navigation would likely require LiDAR), I will opt for the following approach to navigation:

> The robot will be manually piloted around the room, recording its position as it moves. Now having a safe and reliable path around the space, the robot will then autonomously follow the path set, stopping to take pictures at some optimal interval. It will rotate in place at each stop, capturing images of the room from multiple angles at each position. When it reaches the end of the pre-defined path, the images will be able to be uploaded to an external device to perform gaussian splatting.

Time permitting this could be extended to a more complex navigation system, potentially using the manual run to capture information about the room's geometry and dynamically identifying hazards to avoid. However, I expect the method proposed above to be sufficient for producing a high-quality 3DGS reconstruction. Making it more autonomous would just be for cool points :D  

## Hardware Update

I have acquired most of the required hardware and have updated the [Hardware inventory](/docs/hardware/) accordingly. I mistakenly purchased an SD card instead of the MicroSD card necessary for the Raspberry Pi, and have ordered a replacement. I also hadn't realized I needed an HDMI to micro HDMI cable to connect the Raspberry Pi to a monitor, and have ordered that as well. Both will arrive within a couple of days, and I can begin working directly with the Pi.  

In the meantime, I've assembled the chassis! (Pictured below)


![Basic chassis assembled](/media/progress/2026-10-05-hardware-update/basic_chassis.jpg)

