---
title: "Cloud-Based Risk Analysis System"
description: "A Google Cloud data pipeline that scores autonomous-vehicle collision risk across 1 TB+ of real highway driving data, at 99.9% uptime."
date: 2024-04-01     # TODO: confirm when you built this
featured: true
tags: ["Apache Beam", "Dataflow", "BigQuery", "Pub/Sub", "Cloud Storage"]
image: ""
imageAlt: ""
art: "pipeline"
demo: ""
github: ""           # add the repo link if it's public
---

## Problem

Assessing collision risk for autonomous vehicles means working through the highD dataset: more than a terabyte of real highway vehicle trajectories. That's too much for one machine, and the analysis has to keep running reliably.

## Approach

- Built a scalable processing pipeline with **Apache Beam**, deployed on **Google Dataflow**.
- Ingested raw trajectory data into **Cloud Storage** and loaded the results into **BigQuery** for fast querying.
- Designed a **Pub/Sub** messaging layer for real-time risk analysis and communication between services.

## Result

- **1 TB+** of driving data processed with **99.9% uptime**.
- **16%** better data-processing efficiency from the Pub/Sub design.
