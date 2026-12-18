"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartContext";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
}

export default function ProductCard({
  id,
  name,
  price,
  image,
}: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="group min-w-0">
      <Link href={`/productos/${id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-neutral-900">

          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            unoptimized
            className="object-cover transition duration-500 group-hover:scale-105"
          />

        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <h3 className="text-sm font-medium">{name}</h3>

          <p className="text-sm text-gray-400">
            ${price.toLocaleString("es-AR")}
          </p>
        </div>
      </Link>

      <button
        type="button"
        onClick={() => addToCart({ id, name, price, image })}
        className="mt-4 min-h-12 w-full border border-white px-4 py-3 text-xs tracking-widest transition hover:bg-white hover:text-black active:bg-white active:text-black sm:text-sm"
      >
        AGREGAR AL CARRITO
      </button>
    </article>
  );
}