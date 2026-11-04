export type HierarchyCategory = {
  id: string
  parentId?: string | null
}

export type CategorizedProduct = {
  categoryId?: string | null
}

export function buildCategoryViews<
  C extends HierarchyCategory,
  P extends CategorizedProduct,
>(categories: C[], products: P[], parentSlugById: Map<string, string>) {
  return categories.map((category) => {
    const children = categories.filter(
      (candidate) => candidate.parentId && parentSlugById.get(candidate.parentId) === category.id,
    )
    return {
      category,
      children,
      products: children.length > 0
        ? []
        : products.filter((product) => product.categoryId === category.id),
    }
  })
}
