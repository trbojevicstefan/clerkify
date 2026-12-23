---
author: "stefan"
title: "How to file Outlook emails and attachments in Clio Manage"
description: "File an Outlook message to a Clio matter, find its attachments, and review threads when a contact has more than one matter."
date: "2026-10-30"
topic: "How it works"
minutes: 3
seoTitle: "How to File Outlook Emails in Clio Manage"
seoDescription: "File sent and received Outlook emails in Clio Manage, locate attachments, and handle threads when a contact has multiple matters."
---

Use Clio’s Outlook add-in to choose the matter for a message you’re filing by hand. To file new messages and replies from a connected inbox, use Clio’s automated email filing. When one contact has several matters, confirm the matter number before filing a message by hand.

## File a message with the Outlook add-in

1. Open the received message in Outlook. In the Clio add-in, choose **File Email**.
2. Select the matter by its name or number. Expand the thread and select the messages and attachments you want to save, then select **File Email**.
3. In Clio Manage, open the matter. Look under **Communications → Logs** for the email and under **Documents** for the attachments.

For an outgoing message, open the add-in while composing, select **File Email** and choose the matter. The message files when you send it. See [Clio’s Outlook add-in instructions](https://help.clio.com/hc/en-us/articles/9125228224539-Clio-s-Outlook-Add-in).

## Review messages that Clio leaves unfiled

In Clio Manage, open **Manage settings → Communications** to connect your inbox. Automated filing covers new mail from that point on. With default matching, Clio can file by a contact linked to one matter or by an exact matter name or number in the subject or body.

When a synced message has no clear match, open **Inbox → Emails** in Clio Manage, find it under **Unfiled**, and choose **File to matter**. Replies to a filed thread follow it, and attachments are saved in the matter’s **Email Attachments** folder. See [Clio’s automated email filing guide](https://help.clio.com/hc/en-us/articles/53167049724315-Automated-Email-Filing).

**Illustrative example.** A client has an open lease review and an open purchase. Their email says “Updated draft” and carries a file called `scan0012.pdf`. Open the attachment to confirm which transaction it concerns, select the matching matter number, and check that the PDF is in that matter’s Documents tab. If the attachment leaves the matter unclear, hold the message for clarification.

## Filing

A Clerkify File Clerk reads email from approved mailboxes, proposes the Clio matter and applies the firm’s [attachment naming convention](/insights/filing-email-to-matters/). Unclear matches go to a person for review. The clerk files the document after approval.

## Time

Work is captured as it happens: an email sent, a draft edited, a search run, a call taken, a calendar event. For each, the Time Clerk proposes an entry on the right matter, with a narrative in the attorney's own style.

At the end of the day there is one review screen. Bill, edit or drop. Approved entries post to Clio with task and activity code.

## Bills

A Billing Clerk builds the invoice in Clio from approved time. It goes to the client with the attorney's note, after the attorney approves it. A weekly report shows what was captured and what is still unreviewed.

## Dates and drafts

Hearing dates are picked up from daily email and staged for confirmation. First drafts are produced from the firm's own pleadings, contracts and estate documents, for the attorney's review.

## How it connects

Clio publishes its API openly, and the firm authorizes the connection. The clerk writes through that API, and only after approval. Nothing is written to a matter or sent to a client on the clerk's own decision.

## In production

The [VanHook Law Office case study](/results/vanhook-law/) documents a firm using Clio Manage with Microsoft 365. During discovery, before the workflow was built, the team found $2,500 in work already performed and still unbilled.

See the [Clerkify integration for Clio Manage](/integrations/clio/) for how filing, time entries and billing work with attorney approval. Clerkify builds on Clio’s published API as an independent builder.
