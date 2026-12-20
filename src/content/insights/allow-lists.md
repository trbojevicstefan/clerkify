---
author: "stefan"
title: "Allow-lists: deciding which mailboxes a clerk may read"
description: "Least access in practice: a list the firm controls, API permissions requested in the firm's name, and a log entry for every change."
date: "2026-12-01"
topic: "How it works"
minutes: 2
seoTitle: "Mailbox Allow-Lists for Law Firm Automation"
seoDescription: "Learn how a firm-controlled mailbox allow-list, limited API permissions and a change log limit which email an automation can read."
---

The first question a managing partner asks about a clerk that reads email is a fair one: whose email?

The answer is a list. The firm writes it, the firm changes it, and the clerk reads nothing that is not on it.

## What goes on the list

An allow-list names three kinds of things.

- **Mailboxes.** Usually the timekeepers who want their time captured, and shared mailboxes such as billing or intake.
- **Matters.** The clerk can be limited to named matters, or kept out of named ones.
- **Folders.** The document locations it may read from and file to.

Everything else is closed by default. A human resources mailbox, a managing partner's private mailbox, a matter under an ethical wall: if it is not on the list, it is not read.

## Permissions in the firm's name

A practice management system grants access through its API in scopes: matters, contacts, documents, billing and so on. We request those scopes from the vendor in the firm's name and ask only for what the workflow needs. At one of our client firms on Smokeball, the scopes approved were matters, contacts, documents, tasks, billing, memos, activity codes and search.

The same holds for the mailbox. Access is granted by the firm's Microsoft 365 administrator to the mailboxes on the list, and can be withdrawn by the same person.

## Changing the list

People join and leave. A matter closes. A partner decides a mailbox should come off. Each change is made by the firm, takes effect at once, and is written to the log with who made it and when.

## Why the list is the control that matters

Encryption, backups and access reviews all matter. But the simplest protection for information is that the software never reads it in the first place. An allow-list is that protection, and it is one a non-technical partner can read and check in a minute.

There is a working allow-list on our [security page](/security/). Flip a mailbox off and watch what the clerk is allowed to read change.
