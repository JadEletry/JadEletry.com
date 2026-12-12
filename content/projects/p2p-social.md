---
title: "P2P Distributed Social Network"
description: "A decentralized social network where posts and private messages travel peer to peer and are recorded on a blockchain, so content can't be quietly changed."
date: 2023-12-01
featured: true
tags: ["Java", "Java NIO", "Blockchain", "RSA", "SQLite"]
image: ""
imageAlt: ""
art: "network"
demo: "/videos/p2pMerged.mp4"
github: "https://github.com/Abbas-Rizvi/p2p-social"
---

## Problem

Centralized social platforms put one company in control of what people post and see, and a single outage takes everything down.

## Approach

- Each node runs a **Java NIO** TCP daemon and exchanges updates about new peers and blockchain changes asynchronously.
- Posts and messages are blocks on a **blockchain**: every new block is hashed and signed with the node's key, then verified by the other nodes before it's accepted.
- Private messages use **RSA** end-to-end encryption, and each node keeps its own state in **SQLite**.

## Result

- A network with no central server, where content is tamper-evident and stays available if any single node goes offline.
- Extensible by design: new features ship as new block types without starting a separate network.
- Built as a team project.
