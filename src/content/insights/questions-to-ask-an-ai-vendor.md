---
author: "igor"
title: "Twelve questions to ask before any AI tool touches client files"
description: "A plain checklist for a managing partner, an office manager or the firm's IT vendor: where data lives, who can see it, what is logged and who holds the keys."
date: "2026-12-03"
topic: "AI and ethics"
minutes: 2
seoTitle: "12 Questions Law Firms Should Ask AI Vendors"
seoDescription: "Use this checklist to ask a legal AI vendor where client data lives, who can see it, what is logged and who retains control of the system."
---

A law firm does not need to become an engineering shop to evaluate software that reads client email. It needs clear answers to a short list of questions, in writing. These are the ones we expect to be asked, and that we would ask in your place.

## Where the data lives

**1. Where is client data stored and processed?** Ask for the specific place: whose server, whose cloud account, which region. "In the cloud" is not an answer.

**2. Who pays the hosting and AI providers?** If the firm pays them directly, the accounts and the data sit under the firm's name. If the vendor pays, ask what happens to the data when the contract ends.

**3. Is client data used to train a model?** The answer should be no, with the provider's terms to back it.

## What the tool can see

**4. What exactly can it read?** A good answer is a list the firm controls: these mailboxes, these matters, these folders, and nothing else.

**5. Whose name are the API permissions in?** Access to a practice management system should be requested from the vendor in the firm's name, and scoped to what the workflow needs.

**6. How do we remove a mailbox or a person from that list?** It should be something the firm can do, and the change should be logged.

## What the tool can do

**7. What can it write, send or file without a person approving it?** For anything that reaches a client, a court or an invoice, the answer you want is: nothing.

**8. What does it do when it is not sure?** It should flag the item and wait.

**9. Can the same work be entered or sent twice?** Ask how duplicates are prevented.

## What is on the record

**10. What is logged?** At least: what was read, what was proposed, who approved it and when. Ask to see a sample.

**11. Does each person have their own login?** Shared logins make a log useless.

## When the relationship ends

**12. Who holds the keys at the end, and what access does the vendor keep?** A firm should be able to carry on, or shut the system off, without asking permission.

## Our own answers

We are a vendor too, so here are ours, briefly. The clerk runs on infrastructure your firm controls: your own server, a VPS or your cloud tenant, paid by your firm directly to the providers. Matter data is retrieved for the task at hand and is not used to train a model. The clerk sees only the mailboxes, matters and folders on your allow-list. Nothing is written to a matter, sent outside the firm or turned into a time entry until a person approves it. Every read, proposal and approval is logged, with a login per person. At handover your firm holds the keys and we remove our access.

We do not hold a SOC 2, HIPAA or ISO certificate, and no software makes a firm "bar compliant". We provide the documentation your firm needs for its own review. The longer version is on the [security page](/security/).
