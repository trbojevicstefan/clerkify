---
author: "stefan"
title: "API or screen: the two ways a clerk connects to your software"
description: "Some systems offer a proper connection and some do not. What each route means, what the vendor has to approve, and why the approval gate is the same either way."
date: "2026-11-30"
topic: "How it works"
minutes: 2
seoTitle: "API vs. Screen Integration for Law Firm Software"
seoDescription: "Compare API access and screen-based workflows, what the software vendor needs to authorize and how attorney approval fits either approach."
---

A clerk has to get information out of your systems and put approved work back in. There are two ways to do that, and an honest answer about your software starts with which one applies.

## Through the API

An API is the connection a vendor provides for other software. It is the proper route: stable, documented and permissioned. The vendor decides what can be read and written, and access is granted in scopes.

Two things are worth knowing before you assume an API means "ready":

- **Access is granted by the vendor.** Some vendors publish their API openly. Others grant it on request, or only on certain plans, or through the firm's account manager. We make the request in your firm's name.
- **Scopes limit what is possible.** If a vendor's API does not expose a field, the clerk cannot write to it that way.

Smokeball and Clio both connect this way in production at our client firms.

## Through the screen

Some systems have no API at all. County land record portals are the common example in real estate practice. There, the clerk uses the site the way a person does: it opens the portal, runs the search, reads the result.

This is slower and it depends on the site not changing. It is also sometimes the only way. At VanHook Law Office the county title searches were taught from a recording of the attorney running them, so the clerk follows the firm's own method.

## What stays the same

The route changes how the clerk reaches the system. It does not change what the clerk is allowed to do when it gets there.

Either way, nothing is written to a matter until a person approves it. Either way, the action is logged. A title search run through the screen lands in the matter as a result for review, not as a conclusion.

## Research tools are a special case

Westlaw, Lexis and similar services are subscriptions with their own terms. Those terms decide what an automated login may do. Where a vendor offers a connector or allows it, the clerk uses that. Where it does not, we build only what your license permits, and we confirm that with you before we start. In either case the clerk fetches and files. What the research means stays with the attorney.

## The question to bring to a call

Tell us what you run. For the common practice management systems we can say on the call which route applies and what the vendor will need to approve. For anything else we check the vendor's own documentation before we answer. The current list is on the [integrations page](/integrations/).
