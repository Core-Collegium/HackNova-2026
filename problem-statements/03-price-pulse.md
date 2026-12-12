# Track 3: Price Pulse

**Every business has a pricing blind spot.**

## 1. Background

Price is the fastest lever a business has on profit. Large retailers employ pricing teams and buy competitive-intelligence tools that cost more per month than a small shop earns. A small business sets prices by cost plus a margin, by habit, or by copying one competitor it happens to check.

The result: some products are priced too high and do not sell, others are priced too low and lose margin, and the owner does not know which is which.

## 2. Users

| User | What they want | What goes wrong today |
|------|----------------|-----------------------|
| **Small retailer / D2C brand owner** | To know if each product is priced right | Checks two or three competitors by hand, once a month |
| **Marketplace seller** | To stay competitive without a price war | Reacts late to competitor changes |
| **Local service business** (salon, clinic, repair) | To know the local price range for each service | Has no view of the market at all |

These users have little time, no analyst, and a small budget. The product must give an answer, not a dashboard to study.

## 3. The problem in detail

1. **No view of competitor prices.** Manual checks are slow, partial and soon out of date.
2. **Products are hard to compare.** The same item has different names, pack sizes and bundles at each seller. A price comparison is wrong if the products are not the same.
3. **Demand changes are invisible.** Season, festivals, trends and stock-outs change what customers will pay.
4. **Market data is not linked to the business's own numbers.** A competitor price is useful only with your own cost, margin, stock and sales history.
5. **Data without a recommendation.** A chart of competitor prices does not tell an owner what to do on Monday.
6. **Existing tools cost too much** and assume a trained analyst.

## 4. What to build

A market intelligence platform that combines legally accessible market data with the business's own data and recommends a price for each product, with reasons.

### Must have (MVP)

- **Business data import.** Product catalogue with cost, current price, stock and sales history. CSV upload is enough.
- **Market data collection.** Competitor prices from legal sources (see section 7).
- **Product matching.** Link each of the business's products to the same or comparable competitor products. Handle different names and pack sizes by comparing unit price.
- **Price position view.** For each product: where the price sits against the market (lowest, median, highest).
- **Price recommendation.** A suggested price, the expected effect on margin, and the reasons in plain language.
- **Guardrails.** Never recommend a price below cost plus a minimum margin that the owner sets.

### Stretch

- **Demand signals.** Seasonality, festivals, search trends, or stock-outs at competitors.
- **Price elasticity estimate** from the business's own sales history.
- **Alerts.** Notify the owner when a competitor changes a price by more than a threshold.
- **What-if simulator.** "If I drop this price 5%, what happens to revenue and margin?"
- **Positioning advice.** Not only "change the price" but "this product is premium; do not compete on price".
- **Vernacular or chat interface** for owners who do not use dashboards.

## 5. Demo scenario

Your demo must show this story from start to finish:

> **GreenLeaf Organics**, a small online store with 40 products, has falling sales on some items and thin margins on others. The owner does not know why.
>
> 1. The owner uploads the catalogue and three months of sales.
> 2. The system collects competitor prices and matches products.
> 3. The system shows the price position for every product.
> 4. It flags at least one **overpriced** product (above market, falling sales) and one **underpriced** product (below market, strong sales, low margin).
> 5. For each, it recommends a new price with the reason and the expected margin effect.
> 6. The owner runs a what-if on one product and accepts or rejects the recommendation.

## 6. Data

Starter data: [`sample-data/price-pulse/`](../sample-data/price-pulse/). It contains a fictional catalogue, sales history, and competitor listings.

You may add synthetic data, open datasets, and official public APIs.

## 7. Constraints

**"Legally accessible" is part of the problem statement. It is scored.**

Allowed:

- Synthetic data.
- Open datasets with a licence that allows your use.
- Official APIs, used within their terms.
- Public pages where `robots.txt` and the site's terms allow automated access, at a polite request rate.
- Data the business owner enters or uploads.

Not allowed:

- Scraping behind a login or a paywall.
- Bypassing rate limits, CAPTCHAs, or bot protection.
- Ignoring `robots.txt` or terms of service.
- Collecting personal data.

Also:

- State the **source and date** of every market data point. Old data must be marked as old.
- Recommendations must **not** help competitors coordinate prices. The product gives one business advice on its own prices.

## 8. Success metrics

Choose at least one and show the number in your demo.

| Metric | How to measure in a hackathon |
|--------|-------------------------------|
| **Product match accuracy** | Hand-label 30 product pairs. Percentage the system matches correctly. |
| **Guardrail compliance** | Percentage of recommendations at or above the minimum margin. Target: 100%. |
| **Margin impact (simulated)** | Projected change in gross margin if all recommendations are accepted. State your assumptions. |
| **Time to first insight** | Minutes from upload to the first recommendation. |

Be honest: a projected margin gain is a simulation, not a result. Label it that way.

## 9. Business model

Competitive intelligence SaaS for small businesses. Your pitch must answer:

- What can a business with ₹5 lakh monthly revenue pay per month? Price for that.
- What is the cost of data per customer, and does the price cover it?
- Which segment first: marketplace sellers, D2C brands, or local retail? Choose one.
- How does the product show its value in the first week?

## 10. Common traps

- **A scraper with charts.** Collecting prices is the input. The product is the recommendation.
- **Comparing products that are not the same.** A 500 g pack against a 1 kg pack gives a wrong answer. Compare unit prices.
- **"Match the lowest price" as the strategy.** That destroys margin. A good tool sometimes says "raise the price".
- **Ignoring cost.** A recommended price below cost is a failed demo.
- **Illegal data collection.** A demo built on data taken against a site's terms loses marks, however good it looks.
- **Building for an analyst.** The user is a shop owner with ten minutes.
