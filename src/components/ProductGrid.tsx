"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import { products } from "@/data/products";

export default function ProductGrid() {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <h2 className="text-2xl font-bold tracking-wider sm:text-3xl">
          PRODUCTOS
        </h2>

        <input
          type="search"
          placeholder="Buscar productos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-white/30 bg-black px-5 py-3 text-sm text-white outline-none transition focus:border-white sm:max-w-xs"
          aria-label="Buscar productos"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))
        ) : (
          <p className="col-span-full py-12 text-center text-gray-400">
            No se encontraron productos.
          </p>
        )}
      </div>
    </section>
  );
}