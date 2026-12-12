---
title: "AWS Text-to-Speech Converter"
description: "A Lambda function that turns text into speech with Amazon Polly and stores the audio in S3, provisioned end to end with Terraform."
date: 2024-07-01
featured: true
tags: ["AWS Lambda", "Amazon Polly", "S3", "Terraform", "Python"]
image: ""
imageAlt: ""
art: "speech"
demo: "/videos/tts.mp4"
github: "https://github.com/JadEletry/aws-text-to-speech"
---

## Problem

Convert text to audio on demand, on cloud infrastructure that can be recreated exactly, every time.

## Approach

- A **Python** Lambda function calls **Amazon Polly** to synthesize speech and saves the audio file to a secure **S3** bucket.
- **Terraform** provisions everything: the Lambda function, the S3 bucket, IAM roles and policies, and the permissions for Polly and S3.
- Terraform outputs are exported to JSON so a small Python script can invoke the function with user input.

## Result

- The whole stack comes up with one `terraform apply` and goes away with one `terraform destroy`. Nothing is clicked together by hand.
