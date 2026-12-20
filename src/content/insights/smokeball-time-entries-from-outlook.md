---
author: "stefan"
title: "Smokeball: how a time entry gets from Outlook to the matter"
description: "The path one sent email takes at a firm on Smokeball: read, matched, written up, approved and posted once, with what the vendor has to approve first."
date: "2026-10-31"
topic: "How it works"
minutes: 2
seoTitle: "Time Entries from Outlook to Smokeball"
seoDescription: "Follow a sent email from Outlook through matter matching, a proposed time narrative, attorney approval and a single entry posted to Smokeball."
---

Firms on Smokeball often ask the same thing first: is this a plug-in, or does it change how we use Smokeball? Neither. The clerk works beside Smokeball and writes to it through Smokeball's own API, after a person approves.

Here is the path of one entry.

## 1. The email is sent

An attorney replies to opposing counsel from Outlook, or from a phone. Nothing else is required of them.

## 2. The clerk reads it

Only mailboxes on the firm's allow-list are read. The clerk works out whether the message records billable work. Many do not, and are left alone.

## 3. The matter is picked

The clerk matches the message to a matter in Smokeball: the parties, the subject, the thread. If it cannot tell, it says so and flags the entry for a person.

## 4. The entry is written

One task. A narrative in the timekeeper's own style. The tenths. The activity code the firm uses.

## 5. The attorney approves

Each attorney has a login to a review screen and sees the entries proposed for them, with the source message beside each. Approve, edit or drop.

## 6. It posts to Smokeball, once

The approved entry is written to the matter as a time entry. A stable source ID ties it to the message it came from, so the same email can never post twice. The approval trail records who approved it and when.

## What Smokeball has to approve

API access is granted by Smokeball, through the firm's account manager, in scopes. We request it in the firm's name and ask only for what the workflow needs. At one client firm the approved scopes were matters, contacts, documents, tasks, billing, memos, activity codes and search.

## In production

Campbell Huber, PLLC runs this path from Outlook into Smokeball: more than 2,000 entries that nobody typed. Spencer Law and Dimmich Litigation also run on Smokeball, for intake and for records and correspondence.

We are an independent builder. We are not affiliated with or endorsed by Smokeball. The [Smokeball page](/integrations/smokeball/) has the detail.
