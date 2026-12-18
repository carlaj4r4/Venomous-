"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { products } from "@/data/products";
import { useCart } from "@/components/CartContext";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const { addToCart } = useCart();

  const product = products.find(
    (item) => item.id === Number(params.id)
  );

  if (!product) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-black px-4 text-center">
        <h1 className="text-2xl font-bold sm:text-4xl">
          PRODUCTO NO ENCONTRADO
        </h1>

        <Link
          href="/productos"
          className="mt-8 border border-white px-6 py-3 text-sm transition hover:bg-white hover:text-black sm:px-8"
        >
          VOLVER A PRODUCTOS
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16">
      
      {/* Imagen del producto */}
      <div className="w-full overflow-hidden bg-neutral-900">
        <div className="aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Información del producto */}
      <div className="flex flex-col">
        <p className="mb-3 text-xs tracking-[0.3em] text-gray-500 sm:mb-4 sm:tracking-[0.4em]">
          VENOMOUS COLLECTION
        </p>

        <h1 className="text-3xl font-bold tracking-wider sm:text-4xl lg:text-5xl">
          {product.name}
        </h1>

        <p className="mt-5 text-xl sm:mt-6 sm:text-2xl">
          ${product.price.toLocaleString("es-AR")}
        </p>

        <div className="mt-6 border-t border-white/20 pt-6 sm:mt-8">
          <p className="text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
            {product.description}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            addToCart({
              id: product.id,
              name: product.name,
              price: product.price,
              image: product.image,
            })
          }
          className="mt-8 min-h-12 w-full border border-white px-6 py-4 text-xs tracking-widest transition hover:bg-white hover:text-black active:bg-white active:text-black sm:mt-10 sm:text-sm"
        >
          AGREGAR AL CARRITO
        </button>

        <Link
          href="/productos"
          className="mt-6 text-center text-sm text-gray-500 transition hover:text-white"
        >
          ← Volver a productos
        </Link>
      </div>
    </main>
  );
}