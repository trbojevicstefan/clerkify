---
author: "stefan"
title: "Privacy and data protection lawyers: read how it is built before you read what it does"
description: "A privacy practice will ask about data location, access and logging first. Here are the answers, and then what a clerk does with advisory email."
date: "2026-11-09"
topic: "Practice"
minutes: 2
seoTitle: "AI Deployment for Privacy Law Firms"
seoDescription: "Review the questions privacy and data protection firms ask about data location, access and logging before an AI tool handles advisory email."
---

A privacy lawyer evaluating a tool reads the data flow before the feature list. So this note starts there.

## How it is built

- **Where it runs.** On infrastructure your firm controls: your own server, a VPS or your cloud tenant.
- **What it reads.** Only the mailboxes, matters and folders on an allow-list your firm writes and can change. API scopes are requested from each vendor in your firm's name.
- **What happens to matter data.** It is retrieved for the task at hand. It is not used to train a model.
- **What is logged.** Every read, every proposal and every approval, with a login per person.
- **Who holds the keys.** Your firm, at handover. We remove our access.

What we do not claim: we hold no SOC 2, HIPAA or ISO certificate, and no software makes a firm compliant with any rule. We provide the documentation your firm needs for its own review.

## What it does there

The work in a privacy practice is advisory and arrives by email: is this transfer covered, does this notice need to change, can you look at this DPA by Thursday. Many small questions, answered quickly, and rarely logged.

- The Time Clerk turns advisory email into proposed time entries, for approval.
- The File Clerk files agreements and completed questionnaires to the client matter.
- The Docket Clerk stages regulatory response dates for a person to confirm.

It is ordinary administration. The analysis stays with the lawyer.

## A log you can read

A privacy lawyer will want to see the record, so here is its shape. For one entry: the message read, from an allow-listed mailbox. The entry proposed. The person who approved it and when. And, for a mailbox that is not on the list, a line saying it was not read.

Clio publishes no average rate for this practice, so our calculator uses its national average for lawyers, $362 an hour in October 2026, and says so.

Start with the [security page](/security/), then the [privacy and data protection page](/practice-areas/privacy-data-protection/).
