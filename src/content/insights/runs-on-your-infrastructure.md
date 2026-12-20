---
author: "stefan"
title: "What it means for a tool to run on your firm's own infrastructure"
description: "Your server, a VPS or your cloud tenant: what each option is, who pays for it, and what changes when the vendor relationship ends."
date: "2026-10-27"
topic: "How it works"
minutes: 2
seoTitle: "Firm-Controlled Hosting for Legal AI Tools"
seoDescription: "Compare a firm's own server, a VPS and its cloud tenant, including who pays for the infrastructure and what happens at vendor handover."
---

Most software a firm uses runs on the vendor's computers. You log in to their system, your data lives in their account, and you pay them a subscription. That model is convenient, and for a great deal of software it is fine.

For a tool that reads client email, there is another way to arrange things.

## Three places a clerk can run

- **Your own server.** A machine in your office or server room, managed by your IT provider.
- **A VPS.** A virtual private server rented in your firm's name from a hosting company.
- **Your cloud tenant.** The Microsoft or other cloud account your firm already has.

In all three, the account is the firm's. The clerk is software running inside it.

## Who pays whom

Hosting and AI usage are paid by the firm directly to the providers, at cost. There is no markup from us and no per-seat license. The practical effect is that the firm can see exactly what the system costs to run, and the accounts are in its own name.

## What stays inside

Matter data is retrieved for the task at hand, inside the firm's own environment. It is not used to train a model. The log of what was read and approved is kept there too.

## What changes at the end

This is the part people do not think about until later. When a build is finished, the firm holds the keys and we remove our access. The clerk keeps running. If the firm wants to change it, any competent engineer can, because there are written procedures. If the firm wants to switch it off, it can do that without asking anyone.

Nothing is held hostage, because nothing was ever on our side.

## What it asks of the firm

An honest account: someone has to own the account and pay the bills, and the firm's IT provider should know the system exists. For most small firms that is a small job for the IT provider.

The diagram on our [security page](/security/) shows the same idea in one picture: the walls are yours.
