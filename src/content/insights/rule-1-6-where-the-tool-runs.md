---
author: "igor"
title: "Confidentiality and AI: the first question is where the tool runs"
description: "Model Rule 1.6(c) asks for reasonable efforts to prevent unauthorized access to client information. For software, that begins with location and access."
date: "2026-11-07"
topic: "AI and ethics"
minutes: 2
seoTitle: "ABA Model Rule 1.6 and AI Confidentiality"
seoDescription: "Explore why data location and access controls matter when applying Model Rule 1.6(c)'s confidentiality framework to software that handles client data."
---

Most worry about AI and confidentiality is about one picture: a lawyer pasting a client's facts into a public chatbot. That picture is real, and it is the easy case. The harder questions are about tools a firm adopts on purpose.

## The duty

ABA Model Rule 1.6(c) says a lawyer

> shall make reasonable efforts to prevent the inadvertent or unauthorized disclosure of, or unauthorized access to, information relating to the representation of a client.

"Reasonable efforts" is a standard, not a checklist. But for software it turns into concrete questions quickly.

## Four questions that follow

1. **Where is the information processed and stored?** On whose server, under whose account.
2. **Who can reach it there?** The vendor's staff, a subcontractor, another customer by mistake.
3. **What is it used for besides the task?** In particular, whether it is used to train a model.
4. **What is the least the tool needs to see?** A tool that needs one mailbox should not be given the firm.

## Our answers

We build so that the answers are short.

- The clerk runs on infrastructure your firm controls: your own server, a VPS or your cloud tenant. Hosting and AI usage are paid by your firm directly to the providers.
- Matter data is retrieved for the task at hand. It is not used to train a model.
- The clerk sees only the mailboxes, matters and folders on your firm's allow-list.
- Access for the people building it is granted by your firm and removed at handover.

## What stays the firm's judgment

Whether those measures are reasonable for a given client and a given kind of information is for the lawyer to decide. Some matters call for more. We provide the documentation a firm needs for that review. We do not hold a SOC 2, HIPAA or ISO certificate, and we do not describe any tool as making a firm compliant.

The [security page](/security/) shows the same four answers in more detail, with a diagram of what stays inside the firm's own walls.
