---
title: "Adaptive Cruise Control"
description: "Adaptive cruise control and vehicle platooning for the Autoware autonomous-driving stack, using LiDAR and camera-based detection."
date: 2024-04-01
featured: true
tags: ["Autoware", "LiDAR", "YOLO", "Autonomous driving"]
image: "adaptive-cruise-control.webp"
imageAlt: "Simulation view of the adaptive cruise control system showing vehicle speed and following distance"
art: "driving"
demo: "/videos/ACC.mp4"
github: "https://github.com/Mohammad0336/Adaptive_Cruise_Control"
---

## Problem

Can autonomous-vehicle software drive itself on the highway and adapt to changing traffic, improving safety, traffic flow and fuel efficiency along the way?

## Approach

- Extended the open-source **Autoware** stack with adaptive cruise control and platooning.
- Used **LiDAR** and depth-camera sensing, with **YOLO**-based detection, to find vehicles and obstacles, including in adjacent lanes.
- Implemented platooning in lateral, longitudinal and combined lat-long modes, holding a set following distance measured with LiDAR.

## Result

- Vehicles that form and hold platoons, and adapt to cars in adjacent lanes, in simulation.
- Built as a team project.
