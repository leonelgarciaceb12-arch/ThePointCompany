export type InventoryCapitalProduct = {
  category?: string | null;
  stock?: unknown;
  cost?: unknown;
  active?: boolean;
};

export type InventoryCapitalCategory = {
  category: string;
  units: number;
  products: number;
  capital: number;
  unvaluedUnits: number;
  unvaluedProducts: number;
  percentage: number;
};

export function getInventoryCapitalBreakdown(products: InventoryCapitalProduct[]) {
  const categories = new Map<string, InventoryCapitalCategory>();

  for (const product of products) {
    if (product.active === false) continue;
    const stock = Number(product.stock ?? 0);
    const cost = Number(product.cost ?? 0);
    if (!Number.isFinite(stock) || stock <= 0) continue;

    const category = String(product.category || "Sin categoría").trim() || "Sin categoría";
    const row = categories.get(category) ?? {
      category,
      units: 0,
      products: 0,
      capital: 0,
      unvaluedUnits: 0,
      unvaluedProducts: 0,
      percentage: 0,
    };
    row.units += stock;
    row.products += 1;
    if (Number.isFinite(cost) && cost > 0) row.capital += stock * cost;
    else {
      row.unvaluedUnits += stock;
      row.unvaluedProducts += 1;
    }
    categories.set(category, row);
  }

  const rows = [...categories.values()];
  const totalCapital = rows.reduce((total, row) => total + row.capital, 0);
  const unvaluedUnits = rows.reduce((total, row) => total + row.unvaluedUnits, 0);
  const unvaluedProducts = rows.reduce((total, row) => total + row.unvaluedProducts, 0);
  for (const row of rows) {
    row.percentage = totalCapital > 0 ? (row.capital / totalCapital) * 100 : 0;
  }
  rows.sort((a, b) => b.capital - a.capital || a.category.localeCompare(b.category, "es-AR"));

  return { categories: rows, totalCapital, unvaluedUnits, unvaluedProducts };
}
