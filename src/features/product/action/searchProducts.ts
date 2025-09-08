"use server";

import type { Product } from "@/features/product/types";

export async function searchProducts(
  _prevState: Product[],
  formData: FormData
) {
  const query = formData.get("query") as string;
  const res = await fetch(`https://dummyjson.com/products/search?q=${query}`);
  const { products } = (await res.json()) as { products: Product[] };

  return products;
}
