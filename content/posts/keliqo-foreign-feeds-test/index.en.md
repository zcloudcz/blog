---
title: "I ran Keliqo on other people's shop feeds. The products were there, shoppers didn't find them"
date: 2026-12-09T05:30:00+01:00
description: "I tested my AI product search Keliqo on 5 public feeds of other online stores. Why shoppers miss products the store has, what I fixed and what I haven't yet."
tags:
  - keliqo
  - e-commerce
  - testing
image: cover.png
icon: package-search
icons:
  - store
  - list-filter
palette: violet
---

A shopper types what they want into a store's search. The store carries it, and the shopper still gets "we don't have that". I wanted to know how often this happens with my own search, and mostly why.

## How I tested it

[Keliqo](https://keliqo.com) is my AI product search and chat assistant for online stores. It answers only from the store's catalog and pages. Every tool looks good on its maker's own data, so I ran it on someone else's.

I took 5 public feeds of other online stores: car parts, books, flowers, gifts and a Slovak shop selling electric fences. 5,277 items in total. I don't name the stores. The feeds are public, but I only publish aggregate results.

For those feeds there were 158 questions of the kind shoppers write: a specific product, a typo, another language, a price limit, a description of a need, and goods the store doesn't sell at all. A second AI model graded every conversation. It got the conversation, the items shown and the catalog items that should have come up.

For 132 of the 147 questions about goods the store does carry, the right product was among the first three items. That is 90 %. The rest was more interesting.

## Where products get lost

Most errors did not come from the index. In the API run, 15 questions failed. For 10 of them, plain search without the model found the right product. It got lost later, when the question was turned into filters, or in the answer.

A typical case: the shopper types a brand and the assistant turns it into a manufacturer filter. In one feed, though, 40 % of items had no manufacturer, the brand was only in the product name. The filter dropped the right item and the assistant said it had no information.

Categories work the same way. A shopper asked for winter screen wash. The "screen wash" category held only summer products, the winter ones sat in two other categories. The assistant filtered by category and said there was no winter screen wash.

The third group is words. People write "my windows fog up" or "flowers to say sorry". No product description contains those sentences. On the Slovak store, a shopper asked for a battery power unit in Slovak, and the products had the English word "battery" in their names.

## What I fixed and what I haven't

The reply that annoyed me most was for goods the store doesn't sell. The assistant wrote "I have no information, please contact the store", while the shopper was already on that store's website. Now Keliqo says it did not find the item in the offer. In the control run on the API on 13 November 2026, it did so for all 10 such product questions.

It isn't finished. The "not found" answer sometimes comes with cards of unrelated products that the text doesn't mark as alternatives. Questions about "the cheapest" did worst, because Keliqo can't yet sort the whole catalog by price. For the manufacturer and category filters I have a fix written down: look for the brand in the product name too, and treat the category as a preference, not a hard filter. That fix was not in the control run.

## What to check in your own feed

- Does every item have the manufacturer or brand filled in?
- Is one kind of product in one category? Add a second category as an extra, not instead of the first.
- Does the description say what the product is for and who it is for?
- Do the name or description contain the words your shoppers search with, in their language?

That helps any search, not just mine.

## What I take from it

A better index doesn't fix everything. A complete feed and more careful filters do more. A model that turns a question into a filter can hide the right product just as reliably as an empty field in the feed.

The test has limits. It is my own test, not an independent study. The questions came from the catalog data, not from real shoppers. A model gave the verdicts, and we went through disputed cases by hand. Two runs gave the same verdict for 147 of 158 scenarios, but the same three items only 61 % of the time. Another product range may score differently.

All the numbers, the breakdown by question type and the control run are in the article [Why shoppers cannot find products in an online store](https://keliqo.com/en/blog/why-shoppers-cannot-find-products/). Keliqo lives at [keliqo.com](https://keliqo.com), and you can try it on your own website at [app.keliqo.com/vyzkouset](https://app.keliqo.com/vyzkouset). The Free plan includes 100 conversations a month.
