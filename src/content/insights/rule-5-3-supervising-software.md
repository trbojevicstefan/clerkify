---
author: "igor"
title: "Model Rule 5.3 and software: supervising help that is not a lawyer"
description: "The duty to supervise nonlawyer assistance reaches outside the firm and, under ABA Formal Opinion 512, to generative AI tools. What supervision looks like in a workflow."
date: "2026-11-08"
topic: "AI and ethics"
minutes: 2
seoTitle: "ABA Model Rule 5.3 and AI Supervision"
seoDescription: "See how ABA Model Rule 5.3 and Formal Opinion 512 inform the way firms supervise AI tools, with examples of review and approval in a workflow."
---

Lawyers have always worked with help that is not a lawyer: paralegals, assistants, investigators, outside vendors. The Model Rules do not forbid it. They make the lawyer responsible for it.

## What the rule asks

Under ABA Model Rule 5.3, lawyers with managerial authority in a firm must have measures in place giving

> reasonable assurance

that a nonlawyer's conduct is compatible with the professional obligations of the lawyer. A lawyer who directly supervises a nonlawyer must make reasonable efforts to ensure the same.

A comment to the rule extends it to nonlawyers outside the firm, with the example of using an internet-based service to store client information. [ABA Formal Opinion 512](https://www.americanbar.org/content/dam/aba/administrative/professional_responsibility/ethics-opinions/aba-formal-opinion-512.pdf) applies the rule to providers of generative AI tools.

## Supervision is a design question

A partner cannot stand behind a paralegal all day, and nobody expects that. Supervision in practice means three things: the assistant knows the limits, the work is checked before it matters, and there is a record.

Software can be supervised the same way, if it is built for it.

- **The limits are written down.** Which mailboxes it may read. What it may write. What it must never send.
- **The work is checked before it matters.** A draft waits for a person. An entry waits for the timekeeper.
- **There is a record.** What was read, what was proposed, who approved it and when.

Software that acts first and reports afterwards cannot be supervised in this sense. It can only be audited.

## What this looks like in a build

Every clerk we build starts from the strict version. Nothing is written to a matter, sent outside the firm or turned into a time entry until a person approves it. The clerk reads only what is on the firm's allow-list. Every read, proposal and approval is logged, with a login per person.

The approval gate is the supervision. The log is the proof of it.

## What we do not say

We do not say that a tool makes a firm compliant with Rule 5.3 or with any rule. Supervision is something a lawyer does. What a tool can do is make it possible, or make it impossible. Ours is built to make it possible, and to leave the evidence.
