import { describe, expect, it } from "vitest";
import { getInventoryCapitalBreakdown } from "../client/src/lib/inventoryCapital";

describe("desglose de capital de inventario", () => {
  it("agrupa stock por rubro y distribuye el capital conocido", () => {
    const result = getInventoryCapitalBreakdown([
      { category: "Perfumes", stock: 2, cost: "10" },
      { category: "Perfumes", stock: 1, cost: 20 },
      { category: "Audio", stock: 2, cost: 15 },
    ]);

    expect(result.totalCapital).toBe(70);
    expect(result.categories.map(row => row.category)).toEqual(["Perfumes", "Audio"]);
    expect(result.categories[0].percentage).toBeCloseTo(4000 / 70);
    expect(result.categories[1].percentage).toBeCloseTo(3000 / 70);
  });

  it("separa stock con costo cero y no lo incluye en el porcentaje valorizado", () => {
    const result = getInventoryCapitalBreakdown([
      { category: "Perfumes", stock: 2, cost: 50 },
      { category: "Perfumes", stock: 3, cost: 0 },
      { category: "Audio", stock: 4, cost: null },
    ]);

    expect(result.totalCapital).toBe(100);
    expect(result.unvaluedUnits).toBe(7);
    expect(result.unvaluedProducts).toBe(2);
    expect(result.categories.find(row => row.category === "Perfumes")).toMatchObject({
      capital: 100,
      percentage: 100,
      unvaluedUnits: 3,
      unvaluedProducts: 1,
    });
  });

  it("ignora productos inactivos y devuelve cero si no hay costos conocidos", () => {
    const result = getInventoryCapitalBreakdown([
      { category: "Activos", stock: 2, cost: 0 },
      { category: "Baja", stock: 5, cost: 30, active: false },
    ]);

    expect(result.totalCapital).toBe(0);
    expect(result.unvaluedUnits).toBe(2);
    expect(result.categories[0].percentage).toBe(0);
  });
});
