---
author: "stefan"
title: "Audit trails: what a law firm should be able to look up afterwards"
description: "A log is only useful if it answers real questions. The five things worth recording about every action a tool takes in a client file."
date: "2026-10-28"
topic: "How it works"
minutes: 2
seoTitle: "Audit Trails for Law Firm Automation"
seoDescription: "See five details an audit trail should capture so your firm can trace what an automation read, proposed, changed and who approved the action."
---

Six weeks after an invoice goes out, a client questions a line: 0.3 on a Tuesday night. What was that?

There are two ways to answer. One is to search a sent folder and hope. The other is to look it up.

## Five things worth recording

For every action a tool takes in a client file, a firm should be able to see:

1. **What was read.** Which message, document or event, from which mailbox or matter.
2. **What was proposed.** The entry, the filing or the draft, exactly as the tool wrote it.
3. **Who approved it.** A named person, which requires a login per person.
4. **When.** For the read, the proposal and the approval.
5. **What changed.** If the person edited the proposal, both versions.

## What one entry's trail looks like

| When | Who | Event | Detail |
| --- | --- | --- | --- |
| Tue 7:42 pm | clerk | read | Sent email, allow-listed mailbox |
| Tue 7:43 pm | clerk | matched | Hargrove v. Mercy Regional |
| Tue 7:43 pm | clerk | proposed | Time entry 0.4, coded |
| Wed 8:15 am | JM | approved | Narrative unchanged |
| Wed 8:15 am | clerk | posted | Smokeball, with the source ID |

Names and matters here are invented. The shape is the real one.

## What the log is for

- **Answering a client.** The message the entry came from is one lookup away.
- **Supervision.** A partner can see what was approved, by whom, and what was dropped.
- **Finding mistakes.** If a matter was matched wrongly, the trail shows where.
- **Showing what was not read.** A mailbox that is not on the allow-list leaves no read events, and that absence is itself evidence.

## What makes a log trustworthy

It is written by the system, not by the people being logged. It is kept on infrastructure the firm controls. And it is complete: every read, every proposal, every approval, not a sample.

A tool that cannot show you this for a single entry is asking to be trusted. A tool that can is asking to be checked, which is the better arrangement.
