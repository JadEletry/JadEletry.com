---
title: "AWS Email Application"
description: "A serverless newsletter pipeline: sign-ups land in DynamoDB, export to CSV in S3, and trigger personalized emails through Lambda and SES."
date: 2024-07-01
featured: true
tags: ["AWS Lambda", "DynamoDB", "S3", "SES", "Terraform"]
image: ""
imageAlt: ""
art: "email"
demo: "/videos/EmailApp.mp4"
github: "https://github.com/JadEletry/aws-email-app"
---

## Problem

Collect newsletter sign-ups and send every subscriber a personalized email, without running or paying for an always-on server.

## Approach

- A **React** sign-up form posts to a **Flask** REST API, which stores each subscription in **DynamoDB**.
- Subscriber lists are exported as CSV files to **S3**; each upload triggers an **AWS Lambda** function that sends personalized emails through **SES**.
- All of the AWS infrastructure is defined in **Terraform**.

## Result

- A pay-per-use pipeline from sign-up to inbox, with no servers to manage and infrastructure that can be rebuilt from code.
