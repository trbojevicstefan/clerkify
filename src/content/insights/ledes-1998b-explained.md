---
author: "jovan"
title: "LEDES 1998B explained with a sample invoice"
description: "See what a LEDES 1998B file looks like and what to check when an e-billing portal rejects it."
date: "2026-11-05"
topic: "Billing rules"
minutes: 3
seoTitle: "LEDES 1998B File Example and Troubleshooting"
seoDescription: "Read a sample LEDES 1998B invoice, see how the 24 fields work, and check matter IDs, billing codes and totals before you resubmit."
---

A LEDES 1998B file is a plain-text invoice that a client's e-billing portal can read. It starts with `LEDES1998B[]`, followed by a header that names 24 fields. Each fee or expense has its own row, with fields separated by `|` and `[]` at the end.

LEDES stands for Legal Electronic Data Exchange Standard. The [LEDES Oversight Committee's 1998B specification](https://ledes.org/ledes-98b-format/) describes it as the most widely used e-billing format in the US legal industry. Check which format your client's portal requires before you export.

## A sample LEDES 1998B invoice

This fictional example shows two fee rows on one invoice. The file uses a placeholder firm ID and illustrative rates.

```text
LEDES1998B[]
INVOICE_DATE|INVOICE_NUMBER|CLIENT_ID|LAW_FIRM_MATTER_ID|INVOICE_TOTAL|BILLING_START_DATE|BILLING_END_DATE|INVOICE_DESCRIPTION|LINE_ITEM_NUMBER|EXP/FEE/INV_ADJ_TYPE|LINE_ITEM_NUMBER_OF_UNITS|LINE_ITEM_ADJUSTMENT_AMOUNT|LINE_ITEM_TOTAL|LINE_ITEM_DATE|LINE_ITEM_TASK_CODE|LINE_ITEM_EXPENSE_CODE|LINE_ITEM_ACTIVITY_CODE|TIMEKEEPER_ID|LINE_ITEM_DESCRIPTION|LAW_FIRM_ID|LINE_ITEM_UNIT_COST|TIMEKEEPER_NAME|TIMEKEEPER_CLASSIFICATION|CLIENT_MATTER_ID[]
20261201|EX-1001|C-17|M-204|175.00|20261101|20261130|November fees|1|F|0.5|0.00|125.00|20261112|L310||A104|TK-01|Review draft discovery responses|00-0000000|250.00|Example, Avery|ASSOC|CM-928[]
20261201|EX-1001|C-17|M-204|175.00|20261101|20261130|November fees|2|F|0.2|0.00|50.00|20261118|L330||A107|TK-01|Email opposing counsel about deposition dates|00-0000000|250.00|Example, Avery|ASSOC|CM-928[]
```

- **Matter IDs.** `M-204` is the firm's matter number. `CM-928`, in the last field, is the number the client assigned to the same matter.
- **Codes.** `F` marks a fee. `L310` is the written discovery task code and `A104` is the review activity code. The empty expense field keeps its place between the two pipes. See the [guide to UTBMS task and activity codes](/insights/utbms-codes-in-plain-english/) for more examples.
- **Totals.** The first row bills 0.5 hours at $250 for $125. The second bills 0.2 hours at the same rate for $50. Both rows show the $175 invoice total.

## What to check when a LEDES file is rejected

1. **Start with the portal error.** Find the invoice or row it names. If the error points to the format, check for the required version, the header and all 24 fields on each row. [Legal Tracker's posting error guide](https://www.thomsonreuters.com/en-us/help/legal-tracker/law-firm/invoices/ledes-1998-posting-errors) shows how a missing separator can stop a file from posting.
2. **Check the client matter number.** Compare `CLIENT_MATTER_ID` with the number in the client's portal. From the example, sending `M-204` in that last field would put the firm's number where the portal expects `CM-928`. [CounselLink documents this mismatch](https://supportcenter.lexisnexis.com/app/answers/answer_view/a_id/1090630/~/troubleshooting-ledes1998b-for-law-firms-on-counsellink) and identifies the field as column 24.
3. **Reconcile the rows with the approved bill.** Check dates against the billing period, codes and rates against the client's rules, and each line total against the billed units, rate and any adjustment. For each invoice number, add the line totals and compare that sum with the invoice total shown on the rows. [Mitratech describes these validation checks](https://success.mitratech.com/Corridor/Corridor_Help_for_Firm_Submitters/Overview/System_Overview).
4. **Correct the source and export again.** Fix the matter record, time entry or bill in your billing system so the new export reflects the approved invoice. Follow the portal's resubmission process and confirm the new status there. A file can pass the initial format check and still be flagged under the client's billing rules.

## Where the time entry fits

Use [pre-bill review](/insights/pre-bill-review/) to check narratives, matter assignment and codes before exporting. The Time Clerk proposes the entry and its codes for the timekeeper to approve. See [how Clerkify handles approved coded time and bills in Clio](/integrations/clio/#time). Clio's own [LEDES download guide](https://help.clio.com/hc/en-us/articles/14078113389723-Download-LEDES-Invoices) explains how to export the approved invoice for submission to the client's portal.
