# Sales Performance Dashboard

## Objective

This project presents an interactive sales performance dashboard for the HCL NASSCOM Data Visualization assignment. It turns the supplied transaction dataset into a clear view of revenue, orders, profit, target achievement, and sales trends.

## Technologies Used

- React and TypeScript
- Vite
- Tailwind CSS
- Recharts
- PapaParse for CSV parsing

## Dashboard Features

- KPI cards for total revenue, orders, profit, average order value, and target achievement, with month-over-month indicators.
- Monthly revenue versus target, regional sales, category mix, top five representatives, and monthly sales trend charts.
- Region, product category, year, and date-range filters that update the dashboard data.
- Recent transactions table with search, status, sales amount, and date.
- Responsive layouts, chart tooltips and legends, and loading/empty states.
- The provided `cleaned_sales.csv` supplies the transaction, customer, product category, quantity, and sales amount data. Region, representative, segment, profit, and target fields are deterministic mock enrichments because they are not present in the source file; transaction dates are mapped across 2024–2025 for the assignment's reporting period.

## How to Run

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`). To create and preview a production build:

```bash
npm run build
npm run preview
```

## Conclusion

The dashboard combines source-based transaction data with clearly identified mock dimensions to demonstrate practical sales reporting. Its filters, KPIs, charts, and transaction table provide a responsive foundation for exploring business performance.
