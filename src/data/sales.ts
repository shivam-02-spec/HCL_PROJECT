import Papa from "papaparse";

export type Sale = {
  id: string;
  timestamp: number;
  year: number;
  month: number;
  monthLabel: string;
  customer: string;
  category: string;
  product: string;
  region: string;
  representative: string;
  segment: string;
  amount: number;
  target: number;
  profit: number;
  quantity: number;
  status: "Completed" | "Processing" | "Shipped";
};

type SourceSale = {
  transaction_id: string;
  date: string;
  customer_id: string;
  gender: string;
  age: string;
  product_category: string;
  quantity: string;
  price_per_unit: string;
  total_amount: string;
};

const regions = ["North", "South", "East", "West"];
const representatives = [
  "Aarav Mehta",
  "Ananya Iyer",
  "Kabir Shah",
  "Meera Nair",
  "Rohan Das",
  "Sana Khan",
  "Vihaan Rao",
];
const segments = ["Consumer", "Corporate", "Small Business"];
const products: Record<string, string[]> = {
  Beauty: ["Skincare set", "Daily essentials", "Personal care kit"],
  Clothing: ["Casual wear", "Seasonal collection", "Everyday apparel"],
  Electronics: ["Wireless accessory", "Smart device", "Audio essentials"],
};
const monthFormatter = new Intl.DateTimeFormat("en", { month: "short" });

function stableHash(value: number, salt: number) {
  return (value * 17 + salt * 29 + Math.floor(value / 7)) % 997;
}

export async function loadSalesData(): Promise<Sale[]> {
  const response = await fetch("/data/cleaned_sales.csv");
  if (!response.ok) {
    throw new Error(`Could not load sales dataset (${response.status}).`);
  }

  const csv = await response.text();
  const parsed = Papa.parse<SourceSale>(csv, { header: true, skipEmptyLines: true });
  if (parsed.errors.length) {
    throw new Error(`Could not parse sales dataset: ${parsed.errors[0].message}`);
  }

  return parsed.data.map((row, index) => {
    const sourceDate = new Date(`${row.date}T12:00:00`);
    const year = 2024 + (index % 2);
    const date = new Date(year, sourceDate.getMonth(), sourceDate.getDate());
    const amount = Number(row.total_amount);
    const quantity = Number(row.quantity);
    const category = row.product_category;
    const margin = category === "Electronics" ? 0.2 : category === "Beauty" ? 0.32 : 0.27;
    const month = date.getMonth();

    return {
      id: row.transaction_id,
      timestamp: date.getTime(),
      year,
      month,
      monthLabel: monthFormatter.format(date),
      customer: `Customer ${row.customer_id.replace("CUST", "")}`,
      category,
      product: products[category]?.[stableHash(index, 2) % products[category].length] ?? category,
      region: regions[stableHash(index, 3) % regions.length],
      representative: representatives[stableHash(index, 4) % representatives.length],
      segment: segments[stableHash(index, 5) % segments.length],
      amount,
      target: amount / (0.87 + (stableHash(index, 6) % 28) / 100),
      profit: Math.round(amount * (margin + (stableHash(index, 7) % 9) / 1000)),
      quantity,
      status: (["Completed", "Processing", "Shipped"] as const)[stableHash(index, 8) % 3],
    };
  });
}

export const currency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
