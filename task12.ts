// Task 12 — Aggregate Sales Data
// Calculate total sales and per-product sales

interface SaleRecord {
  product: string;
  amount: number;
}

interface SalesSummary {
  totalSales: number;
  productSales: Record<string, number>;
}

function aggregateSales(sales: SaleRecord[]): SalesSummary {
  return sales.reduce<SalesSummary>(
    (summary, { product, amount }) => {
      summary.totalSales += amount;
      summary.productSales[product] = (summary.productSales[product] ?? 0) + amount;
      return summary;
    },
    { totalSales: 0, productSales: {} }
  );
}

// Example Input
const salesData: SaleRecord[] = [
  { product: "A", amount: 100 },
  { product: "B", amount: 200 },
  { product: "A", amount: 50 },
];

// Example Output
const summary = aggregateSales(salesData);
console.log("Task 12 Output:", summary);
// { totalSales: 350, productSales: { A: 150, B: 200 } }
