import test from "node:test";
import assert from "node:assert/strict";
import { categories } from "../src/data/categories.ts";
import { products } from "../src/data/products.ts";

test("catalog has unique IDs and at least four categories with two products each", () => {
  assert.equal(new Set(categories.map((c) => c.id)).size, categories.length);
  assert.equal(new Set(products.map((p) => p.id)).size, products.length);
  assert.ok(products.length >= 8);
  assert.ok(
    categories.filter(
      (c) => products.filter((p) => p.categoryId === c.id).length >= 2,
    ).length >= 4,
  );
});
test("every product links to a real category and has valid display data", () => {
  for (const p of products) {
    assert.ok(
      categories.find((c) => c.id === p.categoryId),
      p.id,
    );
    assert.ok(Number.isFinite(p.price) && p.price > 0, p.id);
    assert.ok(p.name.length > 0 && p.quantity.length > 0, p.id);
    assert.ok(p.image.startsWith("data:image/png;base64,"), p.id);
  }
});
test("empty collection is valid and different from an invalid route", () => {
  assert.ok(categories.find((c) => c.id === "room"));
  assert.equal(products.filter((p) => p.categoryId === "room").length, 0);
  assert.equal(
    categories.find((c) => c.id === "999"),
    undefined,
  );
});
