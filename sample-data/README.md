# Sample data

**All data here is synthetic.** Company names, employees, products, prices and sales are invented. Any likeness to a real business or person is accidental.

The data is small on purpose. It is enough to run the demo scenario in each track statement. Extend it for a realistic demo.

| Track | Files | What is planted in the data |
|-------|-------|-----------------------------|
| DealFlow | `dealflow/companies.json` | A two-sided match (c001 ↔ c004), a correct supplier (c002), and a supplier that looks right but fails hard constraints (c003: wrong region, no FSSAI, minimum order too high). |
| Human Capital Exchange | `human-capital-exchange/employees.json`, `projects.json` | Skills hidden in project history that the job title does not show (e001, e003, e006), and an obvious match with zero availability (e005). |
| Price Pulse | `price-pulse/catalogue.csv`, `sales_history.csv`, `competitor_listings.csv` | Overpriced products with falling sales (GL005, GL008), underpriced products with rising sales (GL002, GL004), and competitor listings with different pack sizes that need unit-price comparison. |

A good solution finds these cases without being told where they are.
