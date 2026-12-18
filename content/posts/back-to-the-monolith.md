---
title: "Back to the Monolith"
brief: "Why we moved a tire e-commerce with fifteen microservices and a team of eight to a modular monolith, and how it did on Black Friday."
date: "2026-12-18"
readingTime: "6 min read"
lang: "en"
author: "Henrique Martins"
draft: false
---

## What I found

When I joined Pneufree, one of the largest online tire retailers in Brazil and the place where I first [led other engineers](/blog/tech-lead-before-the-title), the storefront ran on EC2 with two versions of the same views side by side. The back end was C# on .NET serving Vue.js views, with Bootstrap and jQuery mixed in, plus a WordPress blog on the side.

Behind that were around 15 microservices and 7 or 8 queues. One service synced with the antifraud provider, another synced MongoDB (used by the new stores) with the ERP's SQL Server and with SAP, and a few MySQL databases were still hanging around. The SAP integrator had been brought in by an account manager and nobody trusted it. There were no tests.

Half of it was serverless and half wasn't. A team of eight had to keep all of it alive, and every change touched three services, two queues and a database nobody fully understood. Scale was never our problem. Nobody felt safe shipping.

The services weren't even independent. They shared data, called each other synchronously and had to be deployed together anyway, so we were paying for microservices and getting the coupling of a monolith. I still don't know how they managed that.

## What we did

It took many steps and a few hiccups, not one big rewrite.

We consolidated the back end into a modular monolith: one codebase with clear module boundaries, one deploy, one place to debug. The storefronts moved to React and Next.js and became consumers of that back end's API, so there were no more views rendered on the server and no more two versions of the same page.

Most of the queues went away. We kept two, consumed by AWS Lambda functions that scaled with the number of messages, wrote to MongoDB, and the site read from there. There were no long-running consumers left to babysit. The API itself ran as C# serverless functions on Lambda, still the same modular codebase.

I rewrote the SAP integrator, mostly because it landed on my desk. It was painful and I learned a lot, and it gave us enough clarity to move the integration to a better partner.

## Black Friday

Our Black Friday peaks were around 200,000 users and about 2 million visits in a day, and the new setup handled it with room to spare. Without the EC2 fleet there was nothing to scale by hand that night, because Lambda took the load. The bill dropped too. We had been spending about US$6,000 a month on that infrastructure, and after the move it was around R$600 a month, a cut of more than 95%.

## What we did with the time

Once the team stopped spending its days keeping the platform alive, people could build other things: a warehouse system with a 3D stock map, a point-of-sale app for the group's physical stores and white-label stores for tire brands. That was where the business needed us, and before the migration we didn't have the hands for it.

## When I'd do it again

Microservices help when many teams need to ship independently. With one team, you probably have one deployable thing anyway.

- Count teams, not features. One team usually means one service with good internal boundaries.
- If services always deploy together, treat them as one service.
- Serverless and a monolith work fine together. A modular codebase deployed as functions gave us a simple codebase and elastic scale.
- Write tests before you refactor. We couldn't have done this without them.
