"use client";

import { useActionState } from "react";
import { searchProducts } from "../action/searchProducts";

export default function ProductForm() {
  const [products, action] = useActionState(searchProducts, []);

  return (
    <>
      <form action={action}>
        <label htmlFor="query">
          Search Product:&nbsp;
          <input
            className="border border-gray-300 rounded-md p-2"
            type="text"
            id="query"
            name="query"
          />
        </label>
        <button type="submit">Submit</button>
      </form>
      <ul>
        {products.map((product) => (
          <li key={product.id}>{product.title}</li>
        ))}
      </ul>
    </>
  );
}
