---
title: "Small Apps for Your Own Problems"
brief: "Why I build tiny apps for my own life without trying to turn them into a business, how I work with AI on them, and where AI still struggles."
date: "2026-12-18"
readingTime: "6 min read"
lang: "en"
author: "Henrique Martins"
draft: false
---

## The pyramid flipped

For a long time, software worked like a pyramid. A few people had ideas, a lot of people knew how to build them, and the result reached a lot of people.

Now it's the other way around. Everyone has an idea, usually one that fixes something in their own life, and few people know how to build it properly. So most of those ideas never reach anyone.

AI is changing that. My mom, with a bit of initiative, could open an AI coding tool and build the app she wants, say one that writes good-morning messages for the family group, without knowing what a variable is. She could keep it just for herself.

I don't think every app needs a business model.

## What I've built for myself

- A water app, exactly the way I always wanted one. Nobody had made it like that, and I never had time to code it before.
- An app to help me break a habit and cut screen time. That one's personal, so it stays private.
- [Tai](https://github.com/ohenrydev/tai-showcase), a strength training app for karate practitioners, built on research I would never have found on my own. I train with it, and my karate got better. I also wrote about [karate and ADHD](/blog/karate-e-tdah-o-que-a-ciencia-diz), in Portuguese.
- [Enink](https://github.com/ohenrydev/enink-showcase), to learn to read Japanese on a Kindle.
- [Sumiho](https://github.com/ohenrydev/sumiho-showcase), a content studio I made for one dojo that about nine small businesses use today.

I never asked how to charge for any of them. Each one started because something bugged me every day.

## Free stuff moves the world

I'm a big believer in open source, even though I don't contribute as much as I'd like. Free tools set a floor. When there's a decent free version of something, paid products have to be better to justify the price. Without that, we're stuck with a few companies charging whatever they want because nobody else does what they do.

And someone will look at what you built for yourself and make something better, maybe even a paid product that's actually worth it.

## How I work with AI on these

I work spec-driven and test-driven. I start with a spec, often using a "grill me" style skill that keeps asking me questions until the requirements are clear. Then come the unit tests, then the code, and end-to-end tests once a flow is validated, so I know it does what I actually wanted.

On top of that I keep the same checks I use at work: lint, type checks, `npm audit`, CodeQL and a Trivy scan on container images. At work we go further, with [an AI agent that pentests our own systems](/blog/an-ai-pentest-agent-that-cant-go-rogue).

You'll hear that you need multi-agent orchestration for everything. For small everyday problems, I think that's guru talk. A strong model with a good spec handles most of it without a dozen skills installed.

## Where AI still struggles: design

Writing code is the easy part now. Design is where I spend the most effort.

Models produce decent design, but generic. There are countless styles and patterns out there, and the model gives you their average. That's why so many apps "look like AI made them". Even the creator of Tailwind CSS joked about it, apologizing for a default button color that ended up in almost every AI-generated interface. Tailwind comes set up by default with frameworks like Next.js, so models keep reaching for the default theme.

What works for me is giving the model a real design system: colors, type scale, spacing, components and examples of what good looks like for that specific app. The more specific the reference, the less generic the result.

## Try it

If something in your day annoys you, try building the fix this weekend, just for you. If other people end up using it, great.
