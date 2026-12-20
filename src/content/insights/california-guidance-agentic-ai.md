---
author: "igor"
title: "California's guidance on agentic AI: a person reviews before anything leaves the firm"
description: "One sentence from the State Bar of California's practical guidance covers email, filings and data transfers sent by an AI system. Here is what it asks for."
date: "2026-12-04"
topic: "AI and ethics"
minutes: 2
seoTitle: "California Bar Guidance on Agentic AI"
seoDescription: "See how California Bar guidance addresses human review before an AI system sends emails, filings or data outside a law firm."
---

The State Bar of California publishes [Practical Guidance for the Use of Generative AI in the Practice of Law](https://www.calbar.ca.gov/Portals/0/documents/ethics/Generative-AI-Practical-Guidance.pdf). The 2026 revision addresses a newer kind of tool: an agentic system, meaning software that takes actions and does not only produce text for a person to read.

One sentence in it is worth reading slowly:

> An attorney must not deploy an agentic AI system in a manner that permits autonomous external transmission of client information, including automated communications, filings, or data transfers, without appropriate safeguards and human review.

## What the sentence covers

Three kinds of action are named.

- **Automated communications.** An email to a client, to opposing counsel or to a court clerk, sent by the system.
- **Filings.** Anything lodged with a court or an agency.
- **Data transfers.** Client information moved to another system or another party.

The condition is the same for all three: appropriate safeguards and human review, before the transmission.

## What it does not say

Read on its face, the sentence is about transmission without review. It is aimed at the moment client information leaves the firm, and it leaves drafting, preparing and staging to the firm's judgment under the rest of the guidance.

That is the useful part for anyone designing a workflow. The risk it names is not that software wrote a draft. The risk is that something left the building with nobody having read it.

## The questions that follow for any firm

1. Which actions can the system take without a person? List them. If the list includes sending, filing or transferring client information, that is the list to fix.
2. Where does a draft wait? There should be one place where a person sees it, with the source it was made from.
3. Who approved it, and when? The answer should be in a log, not in someone's memory.
4. What happens when the system is unsure? It should stop and ask.

## How this maps to an approval-first build

Every clerk we build starts from the strict version: nothing is written to a matter, sent outside the firm or turned into a time entry until a person approves it. A firm can relax that later for specific internal workflows. We do not relax it for client-facing communication.

That is the default every Clerkify build starts from. It is a description of how we build, not a claim that any software makes a firm compliant with this guidance or with any rule. Compliance is the firm's own judgment, made on its own review. What we provide is a design that keeps a person at the point where information would leave, and the documentation a firm needs to check that for itself.

You can see the approval gate, and switch an allow-list on and off yourself, on the [security page](/security/).
