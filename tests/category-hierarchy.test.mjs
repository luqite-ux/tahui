import test from "node:test"
import assert from "node:assert/strict"
import { buildCategoryViews } from "../lib/category-hierarchy.ts"

const categories = [
  { id: "accessories", parentId: null, title: "Accessories" },
  { id: "hats", parentId: "parent-uuid", title: "Hats" },
  { id: "scarves", parentId: "parent-uuid", title: "Scarves" },
]

const products = [
  { _id: "blanket", categoryId: "accessories" },
  { _id: "hat-1", categoryId: "hats" },
  { _id: "scarf-1", categoryId: "scarves" },
]

test("parent category renders child entries instead of unrelated direct products", () => {
  const views = buildCategoryViews(categories, products, new Map([["parent-uuid", "accessories"]]))
  const accessories = views.find((view) => view.category.id === "accessories")
  assert.deepEqual(accessories.children.map((child) => child.id), ["hats", "scarves"])
  assert.deepEqual(accessories.products, [])
})

test("child category keeps its own products", () => {
  const views = buildCategoryViews(categories, products, new Map([["parent-uuid", "accessories"]]))
  const hats = views.find((view) => view.category.id === "hats")
  assert.deepEqual(hats.children, [])
  assert.deepEqual(hats.products.map((product) => product._id), ["hat-1"])
})
