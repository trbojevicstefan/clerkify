---
author: "jovan"
title: "LEDES 1998B: the invoice file your client's e-billing system wants"
description: "What a LEDES file is, why insurers and corporate legal departments ask for it, and how clean time entries make it uneventful."
date: "2026-11-05"
topic: "Billing rules"
minutes: 2
seoTitle: "LEDES 1998B Billing Format Explained"
seoDescription: "Learn what a LEDES 1998B file contains, why legal e-billing systems ask for it and how accurate time entries support a clean export."
---

If your firm bills an insurer or a corporate legal department, the invoice is often not a PDF. It is a file. The client's e-billing system reads it, checks it against the billing guidelines and accepts or rejects each line.

The usual format is LEDES 1998B.

## What it is

LEDES stands for Legal Electronic Data Exchange Standard. The formats are published by the [LEDES Oversight Committee](https://ledes.org/), the same body that maintains the UTBMS code sets today. LEDES 1998B is a plain text file in which each line is one line item of the invoice and the fields are separated by a pipe character. [It has 24 fields](https://ledes.org/ledes-98b-format/), and LEDES.org describes it as the most widely used e-billing standard in the US legal industry.

Among those fields: the invoice and matter identifiers, the date of the work, the timekeeper, the units and the rate, the task code, the activity code and the description.

## Why a line gets rejected

An e-billing system is strict in a way a human reader is not. Typical causes of a rejected line:

- a missing or invalid task or activity code
- a date outside the billing period
- a timekeeper or rate the client has not approved
- a description that breaks a guideline, such as several tasks in one line

None of these is a problem with the file format. They are problems with the time entry that the file faithfully reports.

## Where the fix is

Billing and practice management systems generate the LEDES file from the entries in them. So the quality of the file is decided earlier, when the entry is written.

An entry that is one task, in tenths, with the right codes and a narrative that stands on its own goes through. That is what the Time Clerk proposes, as the work happens, for the timekeeper to approve. We do not build or replace your billing system's export. We make what goes into it cleaner.

For the codes themselves, see [UTBMS task and activity codes, in plain English](/insights/utbms-codes-in-plain-english/).
